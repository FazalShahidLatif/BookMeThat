#!/usr/bin/env python3
"""Query-level GSC detail for the highest-impression pages, to separate
'page 1-2 but no clicks' (CTR/title problem) from 'page 3+' (ranking problem)."""
import json
import re
import sys
import urllib.parse
from datetime import date, timedelta

sys.path.insert(0, "scripts")
from gsc_check import session, api, SITE  # noqa: E402

PATHS = [
    "/best-esim-japan",
    "/luggage-storage-radical-storage-guide",
    "/localrent-cars-review-no-credit-card-deposits",
    "/world-nomads-adventure-travel-insurance-unbiased-review",
    "/qeeq-car-rental-price-drop-protection-secrets",
    "/best-esim-italy",
    "/best-regional-esim-southeast-asia-saily-tour",
    "/best-esim-usa",
    "/flight-delay-cancellation-refund-chargeback-guide",
    "/localrent-georgia-tbilisi-car-rental-reviews-model",
]


def main():
    end = date.today() - timedelta(days=3)
    start = end - timedelta(days=27)
    print(f"sc-domain:bookmethat.com | {start} .. {end} | query level\n")
    for path in PATHS:
        regex = r"^https://(www\.)?bookmethat\.com" + re.escape(path) + r"$"
        body = {
            "startDate": start.isoformat(),
            "endDate": end.isoformat(),
            "dimensions": ["query"],
            "rowLimit": 200,
            "dimensionFilterGroups": [{
                "filters": [{"dimension": "page", "operator": "includingRegex", "expression": regex}]
            }],
        }
        status, payload = api(
            session(),
            f"sites/{urllib.parse.quote(SITE, safe='')}/searchAnalytics/query",
            method="POST",
            body=body,
        )
        if status != 200:
            print(f"--- {path} HTTP {status} ---")
            continue
        rows = payload.get("rows", [])
        print(f"--- {path}  ({len(rows)} queries) ---")
        if not rows:
            print("    no query data")
            continue
        # sort by impressions desc, then show the first 12 with position < 30
        rows.sort(key=lambda r: -float(r.get("impressions", 0)))
        page1 = [r for r in rows if float(r.get("position", 99)) < 20]
        print(f"    queries in top 20: {len(page1)} | of those, with clicks: "
              f"{sum(1 for r in page1 if float(r.get('clicks', 0)) > 0)}")
        for r in rows[:12]:
            q = r["keys"][0][:70]
            print(f"    {float(r.get('impressions', 0)):>7.0f} impr {float(r.get('clicks', 0)):>4.0f} clk "
                  f"pos {float(r.get('position', 0)):>5.1f}  {q}")


if __name__ == "__main__":
    main()