#!/usr/bin/env python3
"""Open the built Nadaku desktop app and check its window really shows Nadaku.

    python desktop/smoke_test.py --built              the app in desktop/dist/ (after build.py)
    python desktop/smoke_test.py PATH/TO/Nadaku.exe     an installed copy
    add --local-site to serve this checkout instead of the live site

The app runs with NADAKU_WINDOW_TEST set, so it writes a report once the page has loaded and closes
itself. Passes when the page is Nadaku, the app started (what the app draws into #view when it starts), the page can
store data and, on Windows, closing the window and opening it again shows the same page (it was hidden, not ended),
the shell's own loading line is gone once the page is there, and the page's colour was kept for the next start.
"""

import argparse
import functools
import http.server
import json
import os
import subprocess
import sys
import tempfile
import threading
import time

DESKTOP = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(DESKTOP)
LIVE_URL = "https://juw12.github.io/nadaku/"


def built_app():
    if sys.platform == "win32":
        return os.path.join(DESKTOP, "dist", "Nadaku", "Nadaku.exe")
    return os.path.join(DESKTOP, "dist", "Nadaku.app", "Contents", "MacOS", "Nadaku")


def serve_site():
    """Serve this checkout (the site is the repository itself) on a free loopback port."""
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=REPO)
    handler.log_message = lambda *args: None
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return "http://127.0.0.1:%d/" % server.server_address[1]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("app", nargs="?", help="the Nadaku program to open")
    parser.add_argument("--built", action="store_true", help="open the app in desktop/dist/")
    parser.add_argument("--local-site", action="store_true", help="serve this checkout instead of the live site")
    args = parser.parse_args()
    app = built_app() if args.built or not args.app else args.app
    if not os.path.isfile(app):
        raise SystemExit("Not found: %s" % app)

    url = serve_site() if args.local_site else LIVE_URL
    folder = tempfile.mkdtemp(prefix="nadaku-smoke-")
    report = os.path.join(folder, "report.json")
    env = dict(os.environ, NADAKU_WINDOW_TEST=report, NADAKU_DESKTOP_URL=url)
    print("Opening %s on %s" % (app, url), flush=True)
    started = time.time()
    process = subprocess.Popen([app], env=env)
    try:
        process.wait(timeout=180)
    except subprocess.TimeoutExpired:
        process.kill()
        raise SystemExit("The app did not close itself within 180 s")
    if not os.path.isfile(report):
        raise SystemExit("The app exited (code %s) without a report" % process.returncode)
    with open(report, encoding="utf-8") as handle:
        result = json.load(handle)
    print(json.dumps(result, indent=2))

    with open(os.path.join(DESKTOP, "shell.json"), encoding="utf-8") as handle:
        version = json.load(handle)["version"]
    problems = []
    if result.get("method") != "window":
        problems.append("no native window (%s)" % (result.get("error") or result.get("method")))
    if "Nadaku" not in str(result.get("title") or ""):
        problems.append("page title is %r" % result.get("title"))
    if not str(result.get("url") or "").startswith(url):
        problems.append("the window is on %r" % result.get("url"))
    if not result.get("app"):
        problems.append("Nadaku did not start in the page (missing: what the app draws into #view when it starts)")
    if not result.get("storage"):
        problems.append("the page cannot store data")
    if sys.platform == "win32" and not result.get("keeps_open"):
        problems.append("closing the window did not keep the page ready (keeps_open is %r)" % result.get("keeps_open"))
    if sys.platform == "win32":
        if result.get("line_left_behind") or result.get("loading_line") not in ("shown, then removed", "not needed"):
            problems.append("the shell's loading line: %r, still in the window: %r"
                            % (result.get("loading_line"), result.get("line_left_behind")))
        if result.get("loading_line") == "shown, then removed" and result.get("line_removed_by") not in (
                "the page drew its first words", "the page was read", "the page finished loading"):
            problems.append("the shell's loading line was not taken away by the page (line_removed_by is %r)"
                            % result.get("line_removed_by"))
        colour = str(result.get("page_colour") or "")
        if len(colour) != 7 or not colour.startswith("#"):
            problems.append("the page's colour was not kept for the next start (page_colour is %r)" % result.get("page_colour"))
    if result.get("version") != version:
        problems.append("the app says version %r, desktop/shell.json says %r" % (result.get("version"), version))
    if problems:
        raise SystemExit("FAILED: " + "; ".join(problems))
    print("OK: Nadaku %s opened in its own window (%s) in %.0f s" % (version, result.get("toolkit"), time.time() - started))


if __name__ == "__main__":
    main()
