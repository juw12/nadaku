"""Nadaku for Windows and macOS: the Nadaku web app in its own window.

    Windows  Microsoft Edge WebView2 (part of Windows 10 and 11), through pywebview
    macOS    the system WebKit (WKWebView), through pywebview

The window opens https://juw12.github.io/nadaku/ and keeps its browser data (what you saved in it) in a per-user
folder, so everything is still there the next time Nadaku opens. Because the window loads the live site, every
push to main reaches the desktop app on its next launch; the app shell itself only changes when
desktop/shell.json gets a new version. The very first start needs a connection (offline.html is shown and
moves on by itself once there is one); after that the site's own offline copy opens the window. Links to other sites open in the default browser. Without WebView2
Nadaku opens in the default browser instead.

Opening Nadaku while its window is open brings that window to the front; `Nadaku --stop` closes it.

On Windows, closing the window only hides it for KEEP_SECONDS: Nadaku stays ready, so opening it again shows the
same page at once. Measured on a busy office PC on 2026-12-09: a real exit followed by a new start within a few
minutes left the window blank for 3 to 6 minutes, because the page's first read of its saved data got no answer
while the PC was still busy with the browser data of the run that had just ended. After KEEP_SECONDS without
being opened again, Nadaku exits for real. NADAKU_KEEP_SECONDS overrides the time; 0 turns it off.

On Windows the window shows its own line "Loading Nadaku..." from the moment it opens until the page has drawn
its first words (the shell asks the page a few times a second; the page being read or fully loaded also ends
it). Measured on the same PC: the window was on screen after 2 to 5 s, the browser part (WebView2) needed until
10 s to start, and on one start the page's files then took until 40 s to arrive, with nothing drawn before
that. The line and the window take the colour the page had last time
(page-colour.json), so a dark page no longer starts as a white window. Showing a hidden window again also asks
the page to look for a new version (at most every ten minutes, the page's own rule).

Automated checks: NADAKU_WINDOW_TEST=<report.json> makes the window write a report once the page has
loaded and then close itself; NADAKU_DESKTOP_URL overrides the address.
"""

import hmac
import json
import os
import secrets
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser

TITLE = "Nadaku"
APP_URL = os.environ.get("NADAKU_DESKTOP_URL") or "https://juw12.github.io/nadaku/"
DEFAULT_SIZE = (1280, 860)
MIN_SIZE = (420, 560)
LIGHT_BACKGROUND = "#fff8f3"
DARK_BACKGROUND = "#fff8f3"
CONTROL_FILE = "window.json"
SIZE_FILE = "window-size.json"
OPENED_FILE = "opened.json"
COLOUR_FILE = "page-colour.json"
LOADING_TEXT = {"en": "Loading Nadaku\u2026", "id": "Memuat Nadaku\u2026"}
LOADING_LINE_SECONDS = 600  # the shell's own loading line never stays longer than this
LOADING_LINE_LOOK_MS = 300  # how often the shell asks the page whether it has drawn something
# 1 once the page (not the empty start page) has drawn its first words or picture.
PAINTED_SCRIPT = (
    "(location.protocol !== 'about:'"
    " && performance.getEntriesByName('first-contentful-paint').length > 0) ? 1 : 0"
)
PAGE_COLOUR_SCRIPT = (
    "(function () { var parts = [document.body, document.documentElement];"
    " for (var i = 0; i < parts.length; i++) { var colour = getComputedStyle(parts[i]).backgroundColor;"
    " if (/^rgb\\(/.test(colour)) { return colour; } } return ''; })()"
)
TEST_TIMEOUT = 60
KEEP_SECONDS = 15 * 60  # how long a closed window stays ready before Nadaku really exits (Windows)
PAGE_SCRIPT = (
    "JSON.stringify({title: document.title, url: location.href, userAgent: navigator.userAgent,"
    " app: !!(document.getElementById('view') && document.getElementById('view').children.length),"
    " storage: (function () { try { localStorage.setItem('nadaku.desktop.check', '1');"
    " return localStorage.getItem('nadaku.desktop.check') === '1'; } catch (e) { return false; } })(),"
    " ready: document.readyState, width: window.innerWidth, height: window.innerHeight})"
)


def log(message):
    if sys.stdout is not None:
        print("[nadaku] " + message, flush=True)


def here():
    """Folder with this program's own files (the PyInstaller bundle, or this checkout)."""
    return getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))


def read_version():
    """The shell's version: desktop/shell.json, bundled next to the program."""
    try:
        with open(os.path.join(here(), "shell.json"), encoding="utf-8") as handle:
            return str(json.load(handle)["version"])
    except (OSError, ValueError, KeyError):
        return "0.0.0"


VERSION = read_version()


def data_dir():
    """Per-user folder for the window's browser data and its own small settings."""
    home = os.path.expanduser("~")
    if sys.platform == "win32":
        return os.path.join(os.environ.get("LOCALAPPDATA") or os.path.join(home, "AppData", "Local"), "Nadaku")
    if sys.platform == "darwin":
        return os.path.join(home, "Library", "Application Support", "Nadaku")
    return os.path.join(os.environ.get("XDG_DATA_HOME") or os.path.join(home, ".local", "share"), "nadaku")


def system_prefers_dark():
    try:
        if sys.platform == "win32":
            import winreg

            with winreg.OpenKey(winreg.HKEY_CURRENT_USER,
                                r"Software\Microsoft\Windows\CurrentVersion\Themes\Personalize") as key:
                return winreg.QueryValueEx(key, "AppsUseLightTheme")[0] == 0
        if sys.platform == "darwin":
            result = subprocess.run(["defaults", "read", "-g", "AppleInterfaceStyle"],
                                    capture_output=True, text=True, timeout=5)
            return "dark" in result.stdout.lower()
    except (OSError, ValueError, subprocess.SubprocessError):
        pass
    return False


def saved_size(folder):
    try:
        with open(os.path.join(folder, SIZE_FILE), encoding="utf-8") as handle:
            data = json.load(handle)
        width, height = int(data["width"]), int(data["height"])
    except (OSError, ValueError, KeyError, TypeError):
        return DEFAULT_SIZE
    if MIN_SIZE[0] <= width <= 8000 and MIN_SIZE[1] <= height <= 8000:
        return width, height
    return DEFAULT_SIZE


def save_size(folder, width, height):
    try:
        width, height = int(width), int(height)
        if width < MIN_SIZE[0] or height < MIN_SIZE[1]:
            return
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, SIZE_FILE), "w", encoding="utf-8") as handle:
            json.dump({"width": width, "height": height}, handle)
    except (OSError, ValueError, TypeError):
        pass


def screen_work_area():
    """(width, height) of the primary screen's work area in window units, or None."""
    try:
        if sys.platform == "win32":
            import ctypes
            from ctypes import wintypes

            rect = wintypes.RECT()
            if ctypes.windll.user32.SystemParametersInfoW(0x0030, 0, ctypes.byref(rect), 0):  # SPI_GETWORKAREA
                return rect.right - rect.left, rect.bottom - rect.top
        if sys.platform == "darwin":
            from AppKit import NSScreen  # comes with pywebview

            frame = NSScreen.mainScreen().visibleFrame()
            return int(frame.size.width), int(frame.size.height)
    except Exception:  # sizing is cosmetic
        return None
    return None


def fit_size(size, work_area):
    width, height = size
    if work_area:
        width = min(width, work_area[0] - 40)
        height = min(height, work_area[1] - 40)
    return max(width, MIN_SIZE[0]), max(height, MIN_SIZE[1])


def online(url, timeout=6):
    """True when there is a network to load Nadaku from (the window then loads it; otherwise the offline page).

    Any HTTP answer counts, also an error such as 407 from an office proxy that wants a sign-in: this check
    cannot sign in to such a proxy, but the window itself can, so the window should get to try.
    """
    try:
        request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "NadakuDesktop/" + VERSION})
        with urllib.request.urlopen(request, timeout=timeout):
            return True
    except urllib.error.HTTPError:
        return True
    except Exception:
        return False


def opened_before(folder):
    """True once the window has shown the Nadaku site; from then on the site's own offline copy opens it."""
    return os.path.isfile(os.path.join(folder, OPENED_FILE))


def remember_opened(folder):
    try:
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, OPENED_FILE), "w", encoding="utf-8") as handle:
            json.dump({"opened": int(time.time())}, handle)
    except OSError:
        pass


def keep_seconds():
    """Seconds a closed window stays ready. 0 = closing the window exits at once (always so outside Windows)."""
    if sys.platform != "win32":
        return 0
    try:
        return max(0, int(os.environ["NADAKU_KEEP_SECONDS"]))
    except (KeyError, ValueError):
        return KEEP_SECONDS


def loading_text():
    """The shell's loading line in the words the page itself would use: English on an English Windows, else Indonesian."""
    try:
        import ctypes

        primary_language = ctypes.windll.kernel32.GetUserDefaultUILanguage() & 0x3FF
        return LOADING_TEXT["en" if primary_language == 0x09 else "id"]
    except Exception:
        return LOADING_TEXT["en"]


def parse_page_colour(value):
    """'rgb(27, 26, 23)' -> '#1b1a17'. None for anything else (also for a see-through colour)."""
    text = str(value or "").strip().lower()
    if not text.startswith("rgb(") or not text.endswith(")"):
        return None
    try:
        red, green, blue = (int(part) for part in text[4:-1].split(","))
    except ValueError:
        return None
    if not all(0 <= part <= 255 for part in (red, green, blue)):
        return None
    return "#%02x%02x%02x" % (red, green, blue)


def saved_page_colour(folder):
    """The background colour the page had last time, as '#rrggbb', or None."""
    try:
        with open(os.path.join(folder, COLOUR_FILE), encoding="utf-8") as handle:
            colour = str(json.load(handle)["background"])
    except (OSError, ValueError, KeyError, TypeError):
        return None
    if len(colour) == 7 and colour.startswith("#") and all(c in "0123456789abcdef" for c in colour[1:]):
        return colour
    return None


def save_page_colour(folder, colour):
    try:
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, COLOUR_FILE), "w", encoding="utf-8") as handle:
            json.dump({"background": colour}, handle)
    except OSError:
        pass


def is_dark(colour):
    red, green, blue = (int(colour[index:index + 2], 16) for index in (1, 3, 5))
    return (red * 299 + green * 587 + blue * 114) / 1000 < 128


def offline_page():
    path = os.path.join(here(), "offline.html")
    return "file:///" + path.replace("\\", "/").lstrip("/") if os.path.isfile(path) else None


# ------------------------------------------------------- one window at a time
class WindowControl:
    """Loopback endpoint of the open window: 'show' brings it to the front, 'quit' closes it."""

    def __init__(self, folder, on_show, on_quit):
        self.path = os.path.join(folder, CONTROL_FILE)
        self.token = secrets.token_hex(16)
        self.on_show = on_show
        self.on_quit = on_quit
        self.server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.server.bind(("127.0.0.1", 0))
        self.server.listen(4)
        os.makedirs(folder, exist_ok=True)
        with open(self.path, "w", encoding="utf-8") as handle:
            json.dump({"pid": os.getpid(), "port": self.server.getsockname()[1], "token": self.token}, handle)
        threading.Thread(target=self._serve, name="nadaku-window-control", daemon=True).start()

    def _serve(self):
        while True:
            try:
                connection, _address = self.server.accept()
            except OSError:
                return
            with connection:
                try:
                    connection.settimeout(2)
                    line = connection.makefile("r", encoding="utf-8").readline().strip()
                except (OSError, UnicodeDecodeError):
                    continue
                token, _space, command = line.partition(" ")
                action = {"show": self.on_show, "quit": self.on_quit}.get(command)
                if not action or not hmac.compare_digest(token, self.token):
                    continue
                try:
                    connection.sendall(b"ok\n")
                except OSError:
                    pass
            try:
                action()
            except Exception as error:
                log("control %s failed: %s" % (command, error))

    def close(self):
        try:
            self.server.close()
        except OSError:
            pass
        try:
            with open(self.path, encoding="utf-8") as handle:
                mine = json.load(handle).get("token") == self.token
            if mine:
                os.remove(self.path)
        except (OSError, ValueError):
            pass


def send_to_window(folder, command, timeout=2.0):
    """Ask an open Nadaku window to 'show' itself or 'quit'. True if one answered."""
    try:
        with open(os.path.join(folder, CONTROL_FILE), encoding="utf-8") as handle:
            info = json.load(handle)
        port, token, pid = int(info["port"]), str(info["token"]), int(info.get("pid") or 0)
    except (OSError, ValueError, KeyError, TypeError):
        return False
    if command == "show" and sys.platform == "win32" and pid:
        try:
            import ctypes

            ctypes.windll.user32.AllowSetForegroundWindow(pid)
        except (OSError, AttributeError):
            pass
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=timeout) as connection:
            connection.settimeout(timeout)
            connection.sendall(("%s %s\n" % (token, command)).encode("utf-8"))
            reply = connection.makefile("r", encoding="utf-8").readline().strip()
    except (OSError, UnicodeDecodeError):
        return False
    if reply == "ok" and command == "quit" and pid:
        deadline = time.time() + 15
        while time.time() < deadline and process_alive(pid):
            time.sleep(0.2)
    return reply == "ok"


def process_alive(pid):
    if sys.platform == "win32":
        import ctypes

        kernel32 = ctypes.windll.kernel32
        handle = kernel32.OpenProcess(0x00100000, False, pid)  # SYNCHRONIZE
        if not handle:
            return False
        try:
            return kernel32.WaitForSingleObject(handle, 0) != 0
        finally:
            kernel32.CloseHandle(handle)
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    return True


# ------------------------------------------------------------ the window
def webview2_runtime():
    """Version of the installed Microsoft Edge WebView2 runtime, or None (Windows only)."""
    if sys.platform != "win32":
        return None
    import platform
    import winreg

    clients = [
        "{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}",  # WebView2 Runtime
        "{2CD8A007-E189-409D-A2C8-9AF4EF3C72AA}",  # Beta
        "{0D50BFEC-CD6A-4F9A-964C-C7416E3ACB10}",  # Dev
        "{65C35B14-6C1D-4122-AC46-7148CC9D6497}",  # Canary
    ]
    for client in clients:
        for hive in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
            native = hive == winreg.HKEY_CURRENT_USER or platform.machine() == "x86"
            path = r"SOFTWARE\%sMicrosoft\EdgeUpdate\Clients\%s" % ("" if native else "WOW6432Node\\", client)
            try:
                with winreg.OpenKey(hive, path) as key:
                    version = str(winreg.QueryValueEx(key, "pv")[0])
            except OSError:
                continue
            if version and version != "0.0.0.0":
                return version
    return None


def bring_to_front(window):
    if sys.platform == "win32":
        try:
            import ctypes

            user32 = ctypes.windll.user32
            hwnd = int(window.native.Handle.ToInt64())
            if user32.IsIconic(hwnd):
                user32.ShowWindow(hwnd, 9)  # SW_RESTORE
            user32.SetForegroundWindow(hwnd)
            return
        except Exception:
            pass
    else:
        window.restore()
    window.show()


def write_report(path, **fields):
    fields.setdefault("pid", os.getpid())
    fields.setdefault("version", VERSION)
    temporary = path + ".tmp"
    with open(temporary, "w", encoding="utf-8") as handle:
        json.dump(fields, handle, indent=2)
    os.replace(temporary, path)


def run_window(url, folder, report_path):
    """Show Nadaku in a native window until it is closed. Returns False when this system can't."""
    if sys.platform == "win32":
        runtime = webview2_runtime()
        if not runtime:
            log("Microsoft Edge WebView2 runtime not found")
            return False
        gui = "edgechromium"
    elif sys.platform == "darwin":
        runtime = None
        gui = "cocoa"
    else:
        return False
    try:
        import webview
    except ImportError as error:
        log("pywebview is not available: %s" % error)
        return False

    # Let the page save files and send other sites to the default browser.
    webview.settings["ALLOW_DOWNLOADS"] = True
    webview.settings["OPEN_EXTERNAL_LINKS_IN_BROWSER"] = True

    start_url = url if (report_path or opened_before(folder) or online(url)) else (offline_page() or url)
    width, height = fit_size(saved_size(folder), screen_work_area())
    # Automated checks use a throwaway folder so they never touch a person's own data or their open window.
    base = os.path.dirname(os.path.abspath(report_path)) if report_path else folder
    background = saved_page_colour(base) or (DARK_BACKGROUND if system_prefers_dark() else LIGHT_BACKGROUND)
    window = webview.create_window(
        TITLE,
        start_url,
        width=width,
        height=height,
        min_size=MIN_SIZE,
        background_color=background,
        text_select=True,
        zoomable=True,
        focus=not report_path,
    )
    state = {"tested": False, "opened": False, "quitting": False, "hidden": 0, "keeping": False,
             "line": None, "line_state": "not shown", "coloured": False}
    keep = keep_seconds()

    def on_window_thread(action):
        """Run something that touches the window on the window's own thread (Windows)."""
        from System import Func, Type  # pythonnet, comes with pywebview on Windows

        form = window.native
        if form.InvokeRequired:
            form.Invoke(Func[Type](action))
        else:
            action()

    def remove_loading_line(why):
        """Take the shell's loading line away; the page draws its own words from here on."""
        def remove():
            label, state["line"] = state["line"], None
            timer, state["line_timer"] = state.get("line_timer"), None
            if timer is not None:
                timer.Stop()
                timer.Dispose()
            if label is not None:
                window.native.Controls.Remove(label)
                label.Dispose()
                state["line_state"] = "shown, then removed"
                state["line_removed_by"] = why

        if state["line"] is None:
            return
        try:
            on_window_thread(remove)
        except Exception as error:  # the line is cosmetic; the window must go on
            log("the loading line could not be removed: %s" % error)

    def show_loading_line():
        """Windows: words in the window while the browser part starts (measured: about 8 s of empty window)."""
        from System.Drawing import ColorTranslator, ContentAlignment, Font
        from System.Windows.Forms import DockStyle, Label, Timer

        def add():
            form = window.native
            browser = getattr(getattr(form, "browser", None), "webview", None)
            if browser is None or window.events.loaded.is_set():
                state["line_state"] = "not needed"
                return
            label = Label()
            label.AutoSize = False
            label.Dock = DockStyle.Fill
            label.TextAlign = ContentAlignment.MiddleCenter
            label.Text = loading_text()
            label.Font = Font("Segoe UI", 13.0)
            label.BackColor = ColorTranslator.FromHtml(background)
            label.ForeColor = ColorTranslator.FromHtml("#b9aea4" if is_dark(background) else "#7a6a5e")
            form.Controls.Add(label)
            label.BringToFront()
            state["line"] = label
            state["line_state"] = "shown"

            # The line stays until the page has drawn something of its own; the shell asks the page a few times a
            # second. Measured 2026-12-09 in the installed app: the page's files started to arrive after 10 s, but
            # nothing was drawn until 40 s. A line taken away at "starts to arrive" left 30 s of empty window.
            asked = {"task": None, "parsed_hook": False}

            def page_parsed(*_):
                try:
                    if str(browser.Source).startswith("about:"):
                        return
                except Exception:
                    pass
                remove_loading_line("the page was read")

            def look(*_):
                if state["line"] is None:
                    return
                try:
                    core = browser.CoreWebView2
                    if core is None:
                        return
                    if not asked["parsed_hook"]:
                        asked["parsed_hook"] = True
                        core.DOMContentLoaded += page_parsed
                    task = asked["task"]
                    if task is None:
                        asked["task"] = core.ExecuteScriptAsync(PAINTED_SCRIPT)
                    elif task.IsCompleted:
                        asked["task"] = None
                        if not task.IsFaulted and not task.IsCanceled and str(task.Result).strip() == "1":
                            remove_loading_line("the page drew its first words")
                except Exception as error:  # the page being read or fully loaded still takes the line away
                    log("the page could not be asked whether it has drawn: %s" % error)
                    timer.Stop()

            timer = Timer()
            timer.Interval = LOADING_LINE_LOOK_MS
            timer.Tick += look
            state["line_timer"] = timer
            state["line_handlers"] = (look, page_parsed)  # kept alive for the browser part
            timer.Start()

        def give_up_later():
            time.sleep(LOADING_LINE_SECONDS)
            remove_loading_line("the time limit")

        try:
            on_window_thread(add)
        except Exception as error:
            log("the loading line could not be shown: %s" % error)
            return
        threading.Thread(target=give_up_later, name="nadaku-line", daemon=True).start()

    def remember_page_colour():
        """Keep the page's background colour, so the next start opens in it."""
        try:
            colour = parse_page_colour(window.evaluate_js(PAGE_COLOUR_SCRIPT))
        except Exception:
            colour = None
        if colour:
            save_page_colour(base, colour)

    def ask_for_update():
        try:
            window.evaluate_js("typeof checkForUpdate === 'function' && checkForUpdate()")
        except Exception:
            pass

    def quit_now():
        state["quitting"] = True
        window.destroy()

    def show_again():
        if state["hidden"]:
            state["hidden"] = 0
            window.show()
            threading.Thread(target=ask_for_update, name="nadaku-update", daemon=True).start()
        bring_to_front(window)

    def quit_if_still_hidden(hidden_at):
        try:
            window.evaluate_js("typeof stopAudio === 'function' && stopAudio()")  # a hidden window makes no sound
        except Exception:
            pass
        remember_page_colour()
        time.sleep(keep)
        if state["hidden"] == hidden_at:
            quit_now()

    def on_form_closing(sender, args):
        """Windows: the person closing the window hides it; Nadaku itself, sign-out and shutdown really close it."""
        if state["quitting"] or not keep or args.CloseReason != state["by_person"]:
            return
        args.Cancel = True
        sender.Hide()
        state["hidden"] = time.time()
        threading.Thread(target=quit_if_still_hidden, args=(state["hidden"],), name="nadaku-keep", daemon=True).start()

    def on_shown():
        if sys.platform == "win32" and state["line_state"] == "not shown":
            show_loading_line()
        if keep and not state["keeping"]:
            from System.Windows.Forms import CloseReason  # pythonnet, loaded by pywebview on Windows

            state["by_person"] = CloseReason.UserClosing
            state["keeping"] = True
            window.native.FormClosing += on_form_closing

    control = WindowControl(base, on_show=show_again, on_quit=quit_now)

    def remember_size():
        try:
            save_size(folder, window.width, window.height)
        except Exception:
            pass

    def closing_keeps_the_page():
        """Close the window the way a person does, open it again, and say whether the same page is still there."""
        from System import Func, Type  # pythonnet, comes with pywebview on Windows

        try:
            window.evaluate_js("window.nadakuKeepCheck = 'kept'")
            form = window.native
            form.Invoke(Func[Type](form.Close))
            hidden = bool(state["hidden"]) and not form.Visible
            show_again()
            time.sleep(0.5)
            shown = bool(form.Visible) and not state["hidden"]
            same_page = window.evaluate_js("window.nadakuKeepCheck") == "kept"
            return hidden and shown and same_page
        except Exception as error:
            log("the keep-open check failed: %s" % error)
            return False

    def self_test():
        deadline = time.time() + TEST_TIMEOUT
        page = {}
        settled = 0
        while time.time() < deadline:
            try:
                page = json.loads(window.evaluate_js(PAGE_SCRIPT) or "{}")
            except Exception as error:
                page = {"error": str(error)}
            # Wait until a fully loaded Nadaku page stays put for a moment.
            settled = settled + 1 if page.get("app") and page.get("ready") == "complete" else 0
            if settled >= 3:
                break
            time.sleep(0.5)
        renderer = gui
        if sys.platform == "win32":
            renderer = getattr(sys.modules.get("webview.platforms.winforms"), "renderer", gui)
        if keep:
            page["keeps_open"] = closing_keeps_the_page()
        if sys.platform == "win32":
            page["loading_line"] = state["line_state"]
            page["line_left_behind"] = state["line"] is not None
            page["line_removed_by"] = state.get("line_removed_by")
            remember_page_colour()
            page["page_colour"] = saved_page_colour(base)
        write_report(report_path, method="window", toolkit=renderer, runtime=runtime, **page)
        quit_now()

    def on_loaded():
        remove_loading_line("the page finished loading")
        if not state["coloured"]:
            state["coloured"] = True
            threading.Thread(target=remember_page_colour, name="nadaku-colour", daemon=True).start()
        if not report_path and not state["opened"]:
            try:
                if str(window.get_current_url() or "").startswith(url):
                    state["opened"] = True
                    remember_opened(folder)
            except Exception:
                pass
        if report_path and not state["tested"]:
            state["tested"] = True
            threading.Thread(target=self_test, name="nadaku-window-test", daemon=True).start()

    window.events.closing += remember_size
    window.events.loaded += on_loaded
    window.events.shown += on_shown
    storage = os.path.join(base, "WebView2") if sys.platform == "win32" else None
    try:
        webview.start(gui=gui, private_mode=False, storage_path=storage)
    except Exception as error:
        log("the window failed: %s" % error)
        return False
    finally:
        control.close()
    return True


def main(argv=None):
    args = list(sys.argv[1:] if argv is None else argv)
    folder = data_dir()
    if "--version" in args:
        print("Nadaku %s" % VERSION)
        return 0
    if "--stop" in args:
        send_to_window(folder, "quit")
        return 0
    report_path = os.environ.get("NADAKU_WINDOW_TEST") or None
    if not report_path and send_to_window(folder, "show"):
        return 0  # already open: brought to the front
    if run_window(APP_URL, folder, report_path):
        return 0
    if report_path:
        write_report(report_path, method="none", error="no native window on this system")
        return 1
    webbrowser.open(APP_URL)
    return 0


if __name__ == "__main__":
    sys.exit(main())
