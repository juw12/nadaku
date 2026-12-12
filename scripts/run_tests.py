"""Runs the Nadaku self-tests in a headless browser and takes screenshots of the newest pages.

    python scripts/run_tests.py                 serve this checkout on a free port and test it
    python scripts/run_tests.py <base_url>      test a site that is already up (for example the live one)
    python scripts/run_tests.py --shots <dir>   also save screenshots at 1280 and 390 px into <dir>

Exit code 1 when a check fails, a page throws an error, or a page scrolls sideways at 390 px.
"""
import functools
import http.server
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent

# A learner with mistakes, three mocks and an exam date, so the new pages have something to show.
SEED = """
() => {
  const paper = flattenPaper(6, "A");
  const reading = paper.sections.find((s) => s.id === "R").questions.slice(0, 14);
  const listening = paper.sections.find((s) => s.id === "L").questions.slice(0, 6);
  state.onboarded = true;
  state.level = 6;
  state.examLevel = 6;
  state.mistakes = {};
  [...reading, ...listening].forEach((q, i) => {
    state.mistakes[mistakeId(6, "A", q.key)] = { n: 1 + (i % 3), ok: i % 4 === 0 ? 1 : 0, r: examKey(q) === 0 ? 1 : 0, at: Date.now() - i * 1000 };
  });
  const mock = (total, L, R, W, date) => ({ level: 6, set: "A", mode: "full", sections: ["L", "R", "W"], date, scores: { L, R, W }, total, passed: total >= 180, seconds: 7000, responses: {} });
  state.examAttempts = [mock(151, 55, 41, 55, Date.now() - 3 * DAY), mock(166, 60, 46, 60, Date.now() - 2 * DAY), mock(175, 64, 49, 62, Date.now() - DAY)];
  const day = new Date(Date.now() + 35 * DAY);
  state.examDate = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
}
"""
PAGES = ["home", "sprint", "skills/1", "skills/4", "skills/7", "skills/9", "skills/10", "skills/11", "exam", "exam/guide", "exam/course", "exam/course/4", "exam/answers", "exam/mistakes", "exam/hskk-course", "exam/hskk-course/advanced/1", "exam/hskk-course/h6", "exam/hskk-course/h6/2", "exam/hskk-course/h3", "exam/hskk-course/h4/2",
         "exam/resources", "exam/resources/4", "exam/resources/7-9",
         "exam/syllabus/6", "exam/syllabus/6/chars", "exam/syllabus/6/grammar", "exam/syllabus/6/topics", "exam/syllabus/6/tasks", "exam/syllabus/7-9/words/3", "exam/cards/6", "exam/cards/7-9", "exam/level", "practice", "me", "course", "course/l1", "course/l4", "course/l5", "course/l7b"]


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    handler.log_message = lambda *args: None
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}/"


def main():
    args = sys.argv[1:]
    shots = None
    if "--shots" in args:
        position = args.index("--shots")
        shots = Path(args[position + 1])
        shots.mkdir(parents=True, exist_ok=True)
        del args[position:position + 2]
    server = None
    if args:
        base_url = args[0]
    else:
        server, base_url = serve()
    problems = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page()
        page.on("pageerror", lambda error: problems.append(f"PAGE ERROR in the tests: {error}"))
        # The checks start while the page is still fetching audio; the title, not the load event, says they are done.
        page.goto(base_url + "index.html?test=1", wait_until="domcontentloaded")
        page.wait_for_function("document.title.startsWith('TESTS ')", timeout=900000)
        title = page.title()
        print(title)
        for line in page.inner_text("#test-results").splitlines():
            if line.startswith("FAIL"):
                print(line[:600])
        if not title.startswith("TESTS PASS"):
            problems.append(title)
        page.close()

        for width, height in ((1280, 900), (390, 844)):
            context = browser.new_context(viewport={"width": width, "height": height})
            page = context.new_page()
            page.on("pageerror", lambda error, width=width: problems.append(f"PAGE ERROR at {width}: {error}"))
            page.goto(base_url + "index.html")
            page.wait_for_function("typeof route === 'function' && typeof loadExamData === 'function'")
            page.evaluate("() => loadExamData()")
            page.evaluate(SEED)
            for name in PAGES:
                page.evaluate("(hash) => { location.hash = hash; route(); }", name)
                page.wait_for_timeout(500)
                if name.startswith(("exam/syllabus", "exam/cards", "exam/level")):
                    # These pages fetch the list of their level first.
                    page.wait_for_selector("#syl-list, #syl-card, #lvl-list", timeout=15000)
                overflow = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                print(f"{name} at {width}: sideways scroll {overflow} px")
                if overflow > 0 and width == 390:
                    problems.append(f"{name} scrolls sideways by {overflow} px at 390")
                if shots:
                    page.screenshot(path=str(shots / f"{name.replace('/', '_')}_{width}.png"), full_page=True)
                # Lesson pages: open every worked example and check again, since the answers hold tables and long text.
                # The resources page: open the topic, grammar and missing-word lists and the three PDF lists.
                opened = page.evaluate("() => { const all = [...document.querySelectorAll('details.cr-reveal, .res-syllabus details, .res-cover details, .res-pdfs details')]; all.forEach((d) => { d.open = true; }); return all.length; }")
                if opened:
                    page.wait_for_timeout(200)
                    overflow = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                    print(f"{name} at {width} with {opened} answers open: sideways scroll {overflow} px")
                    if overflow > 0 and width == 390:
                        problems.append(f"{name} with the answers open scrolls sideways by {overflow} px at 390")
                    if shots:
                        page.screenshot(path=str(shots / f"{name.replace('/', '_')}_open_{width}.png"), full_page=True)
            context.close()
        if shots:
            # The start page as it looks when the scripts have not arrived: the loading line, then the reload button.
            context = browser.new_context(viewport={"width": 390, "height": 844})
            page = context.new_page()
            page.route("**/*.js", lambda route: route.abort())
            page.goto(base_url + "index.html")
            page.wait_for_selector("#boot-slow:not([hidden])", timeout=15000)
            page.screenshot(path=str(shots / "start_slow_390.png"))
            context.close()
        browser.close()
    if server:
        server.shutdown()
    for problem in problems:
        print("PROBLEM:", problem[:600])
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
