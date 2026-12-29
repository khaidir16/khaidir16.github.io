"""Mengabari mesin pencari pendukung IndexNow (Bing, Yandex, dan lainnya) tentang semua halaman di peta situs.

Jalankan setelah perubahan tayang: python3 scripts/indexnow.py
"""
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOST = "khaidir16.github.io"
ENDPOINT = "https://api.indexnow.org/indexnow"


def fetch(url):
    with urllib.request.urlopen(url, timeout=30) as response:
        return response.read().decode()


def main():
    # Kunci IndexNow memang harus bisa dibaca publik di akar situs.
    key = next(path.stem for path in ROOT.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", path.stem))
    if fetch(f"https://{HOST}/{key}.txt").strip() != key:
        raise SystemExit("Berkas kunci belum tayang.")
    sitemaps = re.findall(r"^Sitemap: (\S+)", (ROOT / "robots.txt").read_text(), re.M)
    urls = [url for sitemap in sitemaps for url in re.findall(r"<loc>(.*?)</loc>", fetch(sitemap))]
    body = json.dumps({"host": HOST, "key": key, "urlList": urls}).encode()
    request = urllib.request.Request(ENDPOINT, data=body, headers={"Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(request, timeout=30) as response:
        print(f"{len(urls)} alamat dikirim, jawaban {response.status}")


if __name__ == "__main__":
    main()
