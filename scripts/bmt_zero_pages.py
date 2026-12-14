#!/usr/bin/env python3
"""Inspect the 18 sitemap URLs with zero 28-day GSC impressions:
title, word count, and how many times the URL appears in its own HTML."""
import html
import re
import sys
import urllib.request

BASE = "https://bookmethat.com"
ZERO_IMPR = [
    "/about", "/abroad-in-japan-esim", "/airalo-esim-for-japan", "/airalo-japan-esim",
    "/best-esim-for-japan", "/best-esim-for-japan-reddit", "/best-esim-japan-easy",
    "/cookie-policy", "/disclosure", "/esim-for-japan-travel", "/esims-for-japan",
    "/holafly-esim-japan", "/imprint", "/klook-esim-for-japan", "/saily-esim-for-japan-easy",
    "/saily-esim-japan", "/terms", "/thailand-bangkok-phuket-complete-travel-guide",
]


def fetch(path):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "ignore")


def meta(h, tag):
    m = re.search(tag, h, flags=re.I | re.S)
    return html.unescape(re.sub(r"\s+", " ", m.group(1))).strip() if m else ""


def main():
    print(f"{'path':<52}{'words':>6}{'selflinks':>10}  title")
    for p in ZERO_IMPR:
        try:
            h = fetch(p)
        except Exception as e:
            print(f"{p:<52}ERR {e}")
            continue
        text = re.sub(r"<script.*?</script>", " ", h, flags=re.S | re.I)
        text = re.sub(r"<style.*?</style>", " ", text, flags=re.S | re.I)
        text = re.sub(r"<[^>]+>", " ", text)
        words = len(html.unescape(text).split())
        title = meta(h, r"<title>(.*?)</title>")
        h1 = meta(h, r"<h1[^>]*>(.*?)</h1>")
        links = len(set(re.findall(r'href="[^"]*' + re.escape(p) + r'[^"]*"', h)))
        print(f"{p:<52}{words:>6}{links:>9}  {title[:70]}")
        if h1 and h1 != title:
            print(f"{'':<52}{'':>6}{'':>9}  H1: {h1[:90]}")


if __name__ == "__main__":
    main()