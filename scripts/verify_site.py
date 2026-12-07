# -*- coding: utf-8 -*-
"""Playwright 双端（桌面 + 手机）自动化验收集与截图"""
import functools
import http.server
import socketserver
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOT_DIR = Path(r"D:\Antigravity\Rubbish\verify_control_site")


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def run_checks(page, url, is_mobile=False):
    errors = []
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)

    page.goto(url, wait_until="networkidle")
    page.wait_for_timeout(300)

    # Check horizontal overflow
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    assert overflow <= 2, f"Horizontal overflow detected ({'mobile' if is_mobile else 'desktop'}): {overflow}px"

    prefix = "mobile" if is_mobile else "desktop"
    page.screenshot(path=str(SHOT_DIR / f"{prefix}_01_plan.png"), full_page=False)

    # Tab 2: Syllabus
    page.click("#tab-syllabus")
    page.wait_for_timeout(200)
    syl_cnt = page.locator("#syllabus-mount article.card").count()
    assert syl_cnt == 6, f"Expected 6 syllabus module cards, got {syl_cnt}, errors={errors}"

    # Tab 3: Problems (15 cards, open details, zoom SVG modal)
    page.click("#tab-problems")
    page.wait_for_timeout(200)
    assert page.locator("#problems-mount article.problem-card").count() == 15, "Expected 15 problem cards"
    page.screenshot(path=str(SHOT_DIR / f"{prefix}_02_problems_svg.png"), full_page=False)

    # Open first solution details & verify answer banner
    first_sol = page.locator("#prob-P04 details.prob-solution-details")
    first_sol.locator("summary").click()
    page.wait_for_timeout(150)
    assert first_sol.evaluate("el => el.open") is True, "P04 details did not open"

    # Open SVG zoom dialog on P04
    page.locator('#prob-P04 button[data-zoom-svg="p04_rlc_mixed"]').click()
    page.wait_for_timeout(150)
    assert page.locator("#svg-dialog").evaluate("el => el.open") is True, "SVG dialog did not open"
    page.locator('#svg-dialog button[value="close"]').click()
    page.wait_for_timeout(100)

    # Filter test
    page.locator('button[data-prob-filter="频域"]').click()
    page.wait_for_timeout(150)
    assert page.locator("#problems-mount article.problem-card").count() == 3, "Expected 3 frequency-domain problems"
    page.locator('button[data-prob-filter="all"]').click()

    # Tab 4: Bilibili 39P
    page.click("#tab-bilibili")
    page.wait_for_timeout(200)
    assert page.locator("#bilibili-mount .bili-item").count() == 39, "Expected 39 Bilibili items"
    first_href = page.locator('#bilibili-mount .bili-item a').first.get_attribute("href")
    assert "BV1x6qLYHEso/?p=" in first_href, f"Unexpected Bilibili href: {first_href}"
    page.screenshot(path=str(SHOT_DIR / f"{prefix}_03_bilibili.png"), full_page=False)

    # Tab 5: Vocab 36 words & Spell check
    page.click("#tab-vocab")
    page.wait_for_timeout(200)
    assert page.locator("#vocab-mount tbody tr").count() == 36, "Expected 36 vocab rows"
    page.click("#flip-card-btn")
    page.wait_for_timeout(100)
    page.locator('button[data-vocab-mode="spell"]').click()
    page.wait_for_timeout(100)
    page.fill("#spell-input", "open-loop system")
    page.click('#spell-check-form button[type="submit"]')
    page.wait_for_timeout(150)
    assert "拼写正确" in page.locator("#vocab-mount").inner_text()
    page.screenshot(path=str(SHOT_DIR / f"{prefix}_04_vocab.png"), full_page=False)

    # Overflow check after switching tabs
    overflow_end = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    assert overflow_end <= 2, f"End overflow ({prefix}): {overflow_end}px"
    assert not errors, f"Console/Page errors ({prefix}): {errors}"


def main():
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    httpd, port = start_server()
    base_url = f"http://127.0.0.1:{port}/index.html"
    offline_url = (ROOT / "control_exam_review_offline.html").as_uri()

    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            # 1. Desktop check
            ctx_desk = browser.new_context(viewport={"width": 1440, "height": 900})
            run_checks(ctx_desk.new_page(), base_url, is_mobile=False)
            ctx_desk.close()

            # 2. Mobile check (390x844)
            ctx_mob = browser.new_context(viewport={"width": 390, "height": 844})
            run_checks(ctx_mob.new_page(), base_url, is_mobile=True)
            ctx_mob.close()

            # 3. Offline single-file check (file://)
            ctx_off = browser.new_context(viewport={"width": 1280, "height": 800})
            run_checks(ctx_off.new_page(), offline_url, is_mobile=False)
            ctx_off.close()

            browser.close()
        print(f"[OK] Playwright desktop, mobile (390x844), and offline file:// checks all passed! Shots in {SHOT_DIR}")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
