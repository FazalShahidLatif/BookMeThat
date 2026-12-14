#!/usr/bin/env python3
"""Sitewide GSC page report for bookmethat.com (28d), aggregated across hosts."""
import json
import re
import sys
import urllib.parse
from collections import defaultdict
from datetime import date, timedelta

sys.path.insert(0, "scripts")
from gsc_check import session, api, SITE  # noqa: E402

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"

def sitewide_pages(start, end, limit=1000):
    body = {
        "startDate": start.isoformat(),
        "endDate": end.isoformat(),
        "dimensions": ["page"],
        "rowLimit": limit,
        "type": "web",
    }
    status, payload = api(session(), f"sites/{urllib.parse.quote(SITE, safe='')}/searchAnalytics/query", method="POST", body=body)
    if status != 200:
        print("HTTP", status, json.dumps(payload)[:2000])
        return []
    return payload.get("rows", [])


def main():
    end = date.today() - timedelta(days=3)
    start = end - timedelta(days=27)
    print(f"sc-domain:bookmethat.com | {start} .. {end}")
    rows = sitewide_pages(start, end)
    print(f"rows: {len(rows)}")

    agg = {}
    for r in rows:
        page = r["keys"][0]
        m = re.match(r"^https://(www\.)?bookmethat\.com(/.*)$", page)
        path = m.group(2) if m else page
        clicks = float(r.get("clicks", 0))
        impr = float(r.get("impressions", 0))
        pos = float(r.get("position", 0))
        a = agg.setdefault(path, {"clicks": 0.0, "impr": 0.0, "wpos": 0.0, "hosts": []})
        a["clicks"] += clicks
        a["impr"] += impr
        a["wpos"] += pos * impr
        a["hosts"].append(page)

    total_c = sum(v["clicks"] for v in agg.values())
    total_i = sum(v["impr"] for v in agg.values())
    print(f"\n=== total: impr {total_i:,.0f} clicks {total_c:,.0f} ctr {total_c/total_i*100 if total_i else 0:.3f}% ===")

    ranked = sorted(agg.items(), key=lambda kv: -kv[1]["impr"])
    print("\n=== top 40 pages by impressions ===")
    print(f"{'page':<70}{'impr':>8}{'clicks':>8}{'pos':>8}")
    for path, v in ranked[:40]:
        print(f"{path[:70]:<70}{v['impr']:>8.0f}{v['clicks']:>8.0f}{(v['wpos']/v['impr'] if v['impr'] else 0):>8.1f}")

    print(f"\n=== pages with clicks ({sum(1 for v in agg.values() if v['clicks']>0)}) ===")
    for path, v in ranked:
        if v["clicks"] > 0:
            print(f"{path[:80]:<82}{v['impr']:>7.0f}{v['clicks']:>5.0f}")

    print(f"\n=== distinct paths: {len(agg)} | paths with 0 clicks: {sum(1 for v in agg.values() if v['clicks']==0)} ===")
    print(f"=== impressions on 0-click paths: {sum(v['impr'] for v in agg.values() if v['clicks']==0):,.0f} ===")
    print("\n=== 20 lowest-impression paths (possible noindex/crawl gaps) ===")
    for path, v in sorted(ranked, key=lambda kv: kv[1]["impr"])[:20]:
        print(f"{path[:90]:<92}{v['impr']:>6.0f}{v['clicks']:>4.0f}")

if __name__ == "__main__":
    main()