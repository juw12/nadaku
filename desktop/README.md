# Nadaku for Windows and Mac

A small native window around the live site (https://juw12.github.io/nadaku/): Microsoft Edge WebView2 on Windows, the system
WebKit on macOS, both through [pywebview](https://pywebview.flowrl.com/). The window keeps its own browser data
(what you saved in it), so it is all still there the next time Nadaku opens. Because it loads the live
site, every push to `main` reaches the installed app on its next start; only a change to this folder needs a new build.

| File | What it is |
| --- | --- |
| `nadaku_app.py` | the program: one window, remembers its size, a second start brings the open window forward; on Windows a closed window stays ready for 15 minutes (`NADAKU_KEEP_SECONDS`, 0 = off), `Nadaku --stop` exits at once; until the page has drawn its first words it shows a native loading line in the page's last colour (1.0.4), and a hidden window checks for a new version when shown again |
| `shell.json` | the shell's version (bump it when this folder changes) |
| `build.py` | builds the app for the system it runs on |
| `nadaku.spec`, `nadaku.iss` | PyInstaller recipe, Windows installer (Inno Setup 6, per user, no admin rights) |
| `smoke_test.py` | opens the built app and checks its window shows Nadaku |
| `offline.html` | shown when the site cannot be reached on the very first start |

```
python -m pip install pyinstaller pillow pywebview
python desktop/build.py
python desktop/smoke_test.py --built --local-site
```

`.github/workflows/apps.yml` does the same on Windows, an Apple-chip Mac and an Intel Mac, installs and uninstalls
the Windows setup, and publishes the files that passed to the
[apps release](https://github.com/juw12/nadaku/releases/tag/apps). The download links never change.
