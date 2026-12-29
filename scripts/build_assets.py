"""Build the generated assets of the portfolio.

Outputs:
  assets/cv/CV-Muh-Khaidir-Nur-ID.pdf  from cv.html
  assets/cv/CV-Muh-Khaidir-Nur-EN.pdf  from cv.html?lang=en
  assets/og.png                        from scripts/og.html (1200x630 link preview)

Usage: python3 scripts/build_assets.py   (needs: pip install playwright && playwright install chromium)
Rerun it after changing js/data.js so that the PDF CVs match the website.
"""

from __future__ import annotations

import functools
import http.server
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CV_DIR = ROOT / "assets" / "cv"
CV_FILES = {"id": "CV-Muh-Khaidir-Nur-ID.pdf", "en": "CV-Muh-Khaidir-Nur-EN.pdf"}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args) -> None:
        pass


def start_server() -> tuple[http.server.ThreadingHTTPServer, str]:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}"


def wait_ready(page) -> None:
    page.wait_for_load_state("networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(300)


def build_cvs(browser, base: str) -> None:
    CV_DIR.mkdir(parents=True, exist_ok=True)
    page = browser.new_page()
    for lang, name in CV_FILES.items():
        page.goto(f"{base}/cv.html?lang={lang}")
        wait_ready(page)
        page.emulate_media(media="print")
        page.pdf(path=str(CV_DIR / name), format="A4", print_background=True, prefer_css_page_size=True)
        overflow = page.evaluate("document.querySelector('.page').scrollHeight - 297 * 96 / 25.4")
        print(f"wrote {CV_DIR / name}")
        if overflow > 1:
            print(f"  warning: the CV is {overflow:.0f}px longer than one A4 page; shorten js/data.js or cv.html")
    page.close()


def build_og(browser, base: str) -> None:
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.goto(f"{base}/scripts/og.html")
    wait_ready(page)
    out = ROOT / "assets" / "og.png"
    page.screenshot(path=str(out))
    print(f"wrote {out}")
    page.close()


def main() -> None:
    server, base = start_server()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            build_cvs(browser, base)
            build_og(browser, base)
            browser.close()
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
