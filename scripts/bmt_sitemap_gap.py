#!/usr/bin/env python3
"""Compare sitemap URLs against the 28-day GSC page report."""
import json
import re
import sys
import urllib.parse
from datetime import date, timedelta

sys.path.insert(0, "scripts")
from gsc_check import session, api, SITE  # noqa: E402
from bmt_sitewide import sitewide_pages  # noqa: E402


def main():
    end = date.today() - timedelta(days=3)
    start = end - timedelta(days=27)
    rows = sitewide_pages(start, end)
    seen = set()
    for r in rows:
        page = r["keys"][0]
        m = re.match(r"^https://(www\.)?bookmethat\.com(/.*)$", page)
        seen.add(m.group(2) if m else page)

    sitemap = open("public/sitemap.xml", encoding="utf-8").read()
    urls = re.findall(r"<loc>(.*?)</loc>", sitemap)
    sitemap_paths = []
    for u in urls:
        m = re.match(r"^https://(www\.)?bookmethat\.com(/.*)$", u)
        sitemap_paths.append(m.group(2) if m else u)

    missing = [p for p in sitemap_paths if p not in seen]
    print(f"sitemap URLs: {len(sitemap_paths)} | paths with 28d GSC data: {len(seen)}")
    print(f"in sitemap but NO impressions in 28d: {len(missing)}")
    for p in sorted(missing):
        print(f"  {p}")
    print(f"\nnot in sitemap but got impressions: {len([p for p in seen if p not in sitemap_paths])}")
    for p in sorted(seen - set(sitemap_paths))[:20]:
        print(f"  {p}")


if __name__ == "__main__":
    main()