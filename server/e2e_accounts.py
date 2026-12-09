"""Two-device check of Nadaku accounts and sync in real browsers.

Needs Python with Playwright (pip install playwright, then: playwright install chromium).
Usage: python e2e_accounts.py [base_url] [api_url] [screenshot_folder]
  base_url  where the app is served (default http://localhost:8765/)
  api_url   sync server to use on localhost (default http://127.0.0.1:8787); ignored on the live site
  screenshot_folder  optional; phone-size pictures of the account card are written there
One throwaway account is created and deleted at the end.
"""
import secrets
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

from playwright.sync_api import sync_playwright

base_url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
api_url = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:8787"
is_local = "localhost" in base_url or "127.0.0.1" in base_url
shots = Path(sys.argv[3]) if len(sys.argv) > 3 else None
if shots:
    shots.mkdir(parents=True, exist_ok=True)

username = "e2e-" + secrets.token_hex(4)
password = "First-" + secrets.token_hex(6)
new_password = "Second-" + secrets.token_hex(6)
results = []


def shot(page, name, full_page=True):
    if shots:
        page.screenshot(path=str(shots / name), full_page=full_page)


def check(name, passed, detail=""):
    results.append(bool(passed))
    print(f"{'PASS' if passed else 'FAIL'}  {name}  {detail}")


def open_device(browser, width, height, color_scheme="light", level=6):
    context = browser.new_context(viewport={"width": width, "height": height}, color_scheme=color_scheme)
    if is_local:
        context.add_init_script(f"localStorage.setItem('nadaku.api', '{api_url}')")
    page = context.new_page()
    page.on("dialog", lambda dialog: dialog.accept())
    page.on("pageerror", lambda error: print("PAGE ERROR:", str(error)[:300]))
    page.goto(base_url + "index.html#home")
    page.click(f'[data-level="{level}"]')
    page.wait_for_function("location.hash === '#home'")
    return page


def study(page, hanzi, xp):
    """Stands in for a study session: one reviewed word and some XP, saved the way the app saves."""
    page.evaluate(
        """([hanzi, xp]) => {
            const now = Date.now();
            state.cards[hanzi] = { s: 3, d: 5, reps: 1, lapses: 0, last: now, due: now + 86400000 };
            state.log.push([now, hanzi, 3, 0.9, 0.9]);
            addXP(xp);
            saveState();
        }""",
        [hanzi, xp],
    )


def cards(page):
    return "".join(sorted(page.evaluate("Object.keys(state.cards)")))


def open_account_card(page):
    page.evaluate("location.hash = 'me'")
    page.wait_for_selector("#account-card")


def fill_and_submit(page, name, secret, mode="signin", recovery=None):
    open_account_card(page)
    if mode != "signin":
        page.click(f'[data-ac-mode="{mode}"]')
    page.fill("#ac-name", name)
    if recovery:
        page.fill("#ac-recovery", recovery)
    page.fill("#ac-password", secret)
    page.click('#ac-form button[type="submit"]')


def sync_now(page):
    open_account_card(page)
    page.click("#ac-sync")
    page.wait_for_function("!accountSyncing")
    page.wait_for_timeout(300)


def no_sideways_scroll(page):
    return page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()

    # ---- device A: a phone, new learner, creates the account ----
    phone = open_device(browser, 390, 844)
    study(phone, "我", 30)
    open_account_card(phone)
    shot(phone, "account_phone_guest.png")
    guest_fits = no_sideways_scroll(phone)
    fill_and_submit(phone, username, password, mode="signup")
    phone.wait_for_selector("#ac-code", timeout=30000)
    recovery_code = phone.inner_text("#ac-code").strip()
    shot(phone, "account_phone_recovery.png")
    code_fits = no_sideways_scroll(phone)
    phone.click("#ac-saved")
    phone.wait_for_selector("#ac-sync")
    shot(phone, "account_phone_signed_in.png")
    check("phone: create account, recovery code shown, signed-in card", len(recovery_code) == 19 and phone.inner_text(".ac-who b") == username, recovery_code[:4] + "-…")
    check("phone 390 px: account screens have no sideways scroll", guest_fits and code_fits and no_sideways_scroll(phone))

    # ---- device B: a computer that already has guest progress, signs in ----
    laptop = open_device(browser, 1280, 800, level=3)
    study(laptop, "你", 20)
    fill_and_submit(laptop, username, "wrong-" + password)
    laptop.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    check("computer: wrong password is refused with a message", laptop.evaluate("account === null"), laptop.inner_text("#ac-error"))
    fill_and_submit(laptop, username, password)
    laptop.wait_for_selector("#ac-sync", timeout=30000)
    check("computer: after sign-in it has the phone's word and its own guest word, and the account's level",
          cards(laptop) == "你我" and laptop.evaluate("state.level") == 6 and laptop.evaluate("state.xp") >= 50,
          f"cards {cards(laptop)} level {laptop.evaluate('state.level')} xp {laptop.evaluate('state.xp')}")
    shot(laptop, "account_laptop_signed_in.png", full_page=False)

    sync_now(phone)
    check("phone: 'sync now' brings the computer's word over", cards(phone) == "你我" and phone.evaluate("state.xp") >= 50, f"cards {cards(phone)} xp {phone.evaluate('state.xp')}")

    # ---- background sync: study on the computer, reopen the app on the phone ----
    study(laptop, "他", 10)
    laptop.wait_for_function("account && account.dirty === false", timeout=20000)
    phone.reload()
    phone.wait_for_function("Boolean(state.cards['他'])", timeout=20000)
    check("automatic: a change on the computer uploads by itself and shows on the phone when the app is reopened", cards(phone) == "他你我", cards(phone))

    # ---- study on both while apart, then both sync ----
    study(phone, "她", 5)
    study(laptop, "它", 5)
    phone.wait_for_function("account && account.dirty === false", timeout=20000)
    laptop.wait_for_function("account && account.dirty === false", timeout=20000)
    sync_now(phone)
    sync_now(laptop)
    check("both devices studied at the same time: nothing lost on either", cards(phone) == cards(laptop) == "他你她它我", f"{cards(phone)} / {cards(laptop)}")

    # ---- one more device signs in with a code shown on the phone, no password ----
    open_account_card(phone)
    phone.click("#ac-link-device")
    phone.wait_for_selector("#ac-link-code", timeout=30000)
    link_code = phone.inner_text("#ac-link-code").strip()
    shot(phone, "account_phone_link_code.png")
    link_fits = no_sideways_scroll(phone)
    phone.click('[data-ac-panel=""]')
    tablet = open_device(browser, 820, 1180)
    open_account_card(tablet)
    tablet.click('[data-ac-mode="link"]')
    shot(tablet, "account_tablet_code_form.png", full_page=False)
    tablet.fill("#ac-name", username)
    tablet.fill("#ac-link-input", "111111" if link_code.replace(" ", "") == "000000" else "000000")
    tablet.click('#ac-form button[type="submit"]')
    tablet.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    wrong_link_refused = tablet.evaluate("account === null")
    tablet.fill("#ac-link-input", link_code)
    tablet.click('#ac-form button[type="submit"]')
    tablet.wait_for_selector("#ac-sync", timeout=30000)
    tablet_cards = cards(tablet)
    tablet.click("#ac-signout")
    tablet.wait_for_selector("#ac-name")
    tablet.click('[data-ac-mode="link"]')
    tablet.fill("#ac-name", username)
    tablet.fill("#ac-link-input", link_code)
    tablet.click('#ac-form button[type="submit"]')
    tablet.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    check("code from the phone: a wrong code is refused, the right one signs a third device in without the password and brings the progress, and it works once",
          len(link_code) == 7 and link_fits and wrong_link_refused and tablet_cards == "他你她它我" and tablet.evaluate("account === null"),
          f"cards {tablet_cards}")
    tablet.context.close()

    # ---- forgotten password: recovery code on a third device (dark phone) ----
    third = open_device(browser, 390, 844, color_scheme="dark")
    fill_and_submit(third, username, new_password, mode="recover", recovery="AAAA-BBBB-CCCC-DDDD")
    third.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    wrong_code_refused = third.evaluate("account === null")
    third.fill("#ac-recovery", recovery_code.lower())
    third.fill("#ac-password", new_password)
    third.click('#ac-form button[type="submit"]')
    third.wait_for_selector("#ac-code", timeout=30000)
    fresh_code = third.inner_text("#ac-code").strip()
    shot(third, "account_phone_dark_recovery.png")
    third.click("#ac-saved")
    third.wait_for_selector("#ac-sync")
    shot(third, "account_phone_dark_signed_in.png")
    check("recovery: a wrong code is refused; the right code sets a new password, gives a new code and restores the progress",
          wrong_code_refused and fresh_code != recovery_code and len(fresh_code) == 19 and cards(third) == "他你她它我", cards(third))
    check("dark phone: no sideways scroll", no_sideways_scroll(third))

    sync_now(laptop)
    laptop.wait_for_selector("#ac-name")
    check("recovery signs the other devices out, and their progress stays on the device", laptop.evaluate("account === null") and cards(laptop) == "他你她它我")
    fill_and_submit(laptop, username, password)
    laptop.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    old_refused = laptop.evaluate("account === null")
    fill_and_submit(laptop, username, new_password)
    laptop.wait_for_selector("#ac-sync", timeout=30000)
    check("the old password no longer works, the new one does", old_refused and laptop.evaluate("account.username") == username)

    # ---- change password inside the app ----
    final_password = "Third-" + secrets.token_hex(6)
    laptop.click('[data-ac-panel="password"]')
    laptop.fill("#ac-current", new_password)
    laptop.fill("#ac-new", final_password)
    laptop.click('#ac-form button[type="submit"]')
    laptop.wait_for_selector("#ac-sync", timeout=30000)
    sync_now(third)
    third.wait_for_selector("#ac-name")
    check("change password: this device stays signed in, the other one is signed out", laptop.evaluate("account !== null") and third.evaluate("account === null"))

    # ---- reset progress on one device reaches the other ----
    fill_and_submit(third, username, final_password)
    third.wait_for_selector("#ac-sync", timeout=30000)
    laptop.click("#reset")
    laptop.wait_for_function("account && account.dirty === false && Object.keys(state.cards).length === 0", timeout=20000)
    sync_now(third)
    check("reset on one signed-in device clears the progress on the other after sync", cards(third) == "" and third.evaluate("state.xp") == 0, f"cards '{cards(third)}'")

    # ---- sign out, then delete the test account ----
    open_account_card(third)
    third.click("#ac-signout")
    third.wait_for_selector("#ac-name")
    check("sign out returns to the guest card", third.evaluate("account === null && localStorage.getItem('nadaku.account') === null"))

    open_account_card(laptop)
    laptop.click('[data-ac-panel="delete"]')
    laptop.fill("#ac-current", final_password)
    laptop.click('#ac-form button[type="submit"]')
    laptop.wait_for_selector("#ac-name", timeout=30000)
    fill_and_submit(laptop, username, final_password)
    laptop.wait_for_selector("#ac-error:not([hidden])", timeout=30000)
    check("delete account: the account is gone from the server", laptop.evaluate("account === null"), laptop.inner_text("#ac-error"))

    browser.close()

print(f"\nE2E {'PASS' if all(results) else 'FAIL'} {sum(results)}/{len(results)}  account {username}")
