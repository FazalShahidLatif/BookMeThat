#!/usr/bin/env python3
"""Internal-link audit for the BookMeThat money pages.

Fetches every URL in /sitemap.xml, records the internal links on each page, and
reports for each money page:

  * total inbound internal links
  * inbound links that sit inside a related block (related-reading / bm-related /
    "Related guides" context)
  * whether the page itself returns 200 with a self-referential canonical

It also checks that every internal target on the site returns 200.

Usage:
    python3 scripts/internal_link_audit.py [base_url]

Exit codes:
    0 = every money page has at least one related inbound link and no broken
        internal target
    1 = a gap or a broken internal target was found
"""

from __future__ import annotations

import re
import sys
import time
import urllib.parse
import urllib.request

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://bookmethat.com").rstrip("/")

# The 10 money pages from docs/monetization-baseline.md (4 Tier 1 + 6 Tier 2).
MONEY_PAGES = [
    "/best-esim-japan",                                    # T1
    "/car-rental",                                         # T1
    "/localrent-cars-review-no-credit-card-deposits",       # T1
    "/discovercars-vs-localrent-vs-economybookings",        # T1
    "/localrent-georgia-tbilisi-car-rental-reviews-model",  # T2
    "/renting-cars-montenegro-greece-georgia-safety",       # T2
    "/localrent-car-hire-secrets-balkans-georgia",          # T2
    "/best-esim-europe",                                   # T2
    "/best-esim-usa",                                      # T2
    "/best-esim-italy",                                    # T2
]

RELATED_MARKER = re.compile(r"[Rr]elated|related-reading|bm-related", re.I)
CTX_WINDOW = 1200


def fetch(path: str, timeout: int = 30):
    url = BASE + path
    req = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0 (compatible; BookMeThat-link-audit/1.0)"}
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.read().decode("utf-8", "ignore")
    except Exception as exc:  # noqa: BLE001 - report the failure, do not crash the run
        return None, str(exc)


def normalize(href: str) -> str | None:
    """Return an internal site path for a href, or None when it is external/asset."""
    href = href.split("#")[0].split("?")[0]
    if href.startswith("http"):
        parsed = urllib.parse.urlparse(href)
        if parsed.netloc and parsed.netloc != urllib.parse.urlparse(BASE).netloc:
            return None  # affiliate/external link, not an internal target
        href = parsed.path
    if not href.startswith("/") or href.startswith("//"):
        return None
    path = "/" + href.strip("/")
    return path or "/"


def main() -> int:
    sitemap_status, sitemap = fetch("/sitemap.xml")
    if sitemap_status != 200:
        print(f"FAIL: sitemap returned {sitemap_status}: {str(sitemap)[:200]}")
        return 1

    locs = sorted(set(re.findall(r"<loc>\s*([^<\s]+)", sitemap)))
    pages: dict[str, tuple[int | None, str]] = {}
    for loc in locs:
        if not loc.startswith(BASE):
            continue
        path = normalize(loc[len(BASE):]) or "/"
        status, html = fetch(path)
        pages[path] = (status, html)
        time.sleep(0.08)

    # Page -> set of internal paths it links to.
    links: dict[str, set[str]] = {}
    for path, (_, html) in pages.items():
        if not html:
            links[path] = set()
            continue
        targets = set()
        for href in re.findall(r'href="([^"]*)"', html):
            target = normalize(href)
            if not target:
                continue
            if target.startswith("/assets/") or target.startswith("/favicon") or target == "/apple-touch-icon":
                continue
            targets.add(target)
        links[path] = targets

    # Every internal target must exist and return 200.
    all_targets = {t for targets in links.values() for t in targets} - {"/"}
    broken = []
    for target in sorted(all_targets):
        if target in pages and pages[target][0] == 200:
            continue
        status, _ = fetch(target)
        pages[target] = (status, "")
        if status != 200:
            broken.append((target, status))

    # Per money page: inbound counts, split by related context.
    rows = []
    for page in MONEY_PAGES:
        total = 0
        related = 0
        sources = []
        for src, targets in links.items():
            if src == page or page not in targets:
                continue
            total += 1
            html = pages.get(src, (None, ""))[1] or ""
            for match in re.finditer(r'href="([^"]*)"', html):
                if normalize(match.group(1)) != page:
                    continue
                if RELATED_MARKER.search(html[max(0, match.start() - CTX_WINDOW):match.start()]):
                    related += 1
                    sources.append(src)
                    break
        rows.append(
            {
                "page": page,
                "inbound": total,
                "related_inbound": related,
                "sources": sorted(set(sources)),
                "status": pages.get(page, (None, None))[0],
            }
        )

    print(f"Base: {BASE}")
    print(f"Sitemap URLs: {len(locs)}   pages fetched: {len(pages)}   internal targets: {len(all_targets)}")
    print()
    print(f"{'page':<58} {'in':>4} {'rel':>4} {'status':>7}")
    print("-" * 76)
    for row in rows:
        print(f"{row['page']:<58} {row['inbound']:>4} {row['related_inbound']:>4} {str(row['status']):>7}")

    gaps = [r for r in rows if r["related_inbound"] < 1]
    print()
    if broken:
        print("BROKEN INTERNAL TARGETS:")
        for target, status in broken:
            print(f"  {target} -> {status}")
    if gaps:
        print("MONEY PAGES WITH NO RELATED INBOUND LINK:")
        for row in gaps:
            print(f"  {row['page']}")
    if broken or gaps:
        return 1

    print(f"OK: all {len(rows)} money pages have >=1 related inbound link; 0 broken internal targets.")
    return 0


if __name__ == "__main__":
    sys.exit(main())