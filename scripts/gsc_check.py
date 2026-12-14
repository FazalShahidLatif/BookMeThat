#!/usr/bin/env python3
"""BookMeThat GSC helper using the BookMeThat service account.

Reads sitemap status and submits the sitemap; optionally pulls 28-day page data
for the Tier 1/Tier 2 money pages.

Usage:
  python3 scripts/gsc_check.py sites
  python3 scripts/gsc_check.py sitemaps
  python3 scripts/gsc_check.py submit
  python3 scripts/gsc_check.py pages
"""
import json
import re
import sys
import urllib.parse
from datetime import date, timedelta

from google.auth.transport.requests import AuthorizedSession
from google.oauth2 import service_account

KEY_PATH = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
SITE = "sc-domain:bookmethat.com"
SITEMAP = "https://bookmethat.com/sitemap.xml"
SCOPES = ["https://www.googleapis.com/auth/webmasters"]

MONEY_PAGES = [
    "https://bookmethat.com/best-esim-japan",
    "https://bookmethat.com/car-rental",
    "https://bookmethat.com/localrent-cars-review-no-credit-card-deposits",
    "https://bookmethat.com/discovercars-vs-localrent-vs-economybookings",
    "https://bookmethat.com/localrent-georgia-tbilisi-car-rental-reviews-model",
    "https://bookmethat.com/renting-cars-montenegro-greece-georgia-safety",
    "https://bookmethat.com/localrent-car-hire-secrets-balkans-georgia",
    "https://bookmethat.com/best-esim-europe",
    "https://bookmethat.com/best-esim-usa",
    "https://bookmethat.com/best-esim-italy",
    "https://bookmethat.com/flights",
    "https://bookmethat.com/flight-delay-cancellation-refund-chargeback-guide",
]


def session():
    creds = service_account.Credentials.from_service_account_file(KEY_PATH, scopes=SCOPES)
    return AuthorizedSession(creds)


def api(s, path, method="GET", body=None):
    url = "https://www.googleapis.com/webmasters/v3/" + path
    kwargs = {"timeout": 30}
    if body is not None:
        kwargs["json"] = body
    r = s.request(method, url, **kwargs)
    try:
        payload = r.json() if r.content else {}
    except ValueError:
        payload = {"text": r.text[:1000]}
    return r.status_code, payload


def main():
    command = sys.argv[1] if len(sys.argv) > 1 else "sites"
    s = session()
    status, payload = api(s, f"sites/{urllib.parse.quote(SITE, safe='')}/sitemaps")
    print("sitemaps HTTP", status)
    if status != 200:
        print(json.dumps(payload, indent=2)[:2000])
        return

    print(json.dumps(payload, indent=2)[:4000])

    if command == "sites":
        return

    status, detail = api(
        s,
        f"sites/{urllib.parse.quote(SITE, safe='')}/sitemaps/"
        f"{urllib.parse.quote(SITEMAP, safe='')}",
    )
    print("sitemap detail HTTP", status)
    if status == 200:
        print(json.dumps(detail, indent=2)[:2000])
    else:
        print(json.dumps(detail, indent=2)[:1000])

    if command == "sitemaps":
        return

    if command == "submit":
        status, payload = api(
            s,
            f"sites/{urllib.parse.quote(SITE, safe='')}/sitemaps/"
            f"{urllib.parse.quote(SITEMAP, safe='')}",
            method="PUT",
        )
        print("submit HTTP", status, json.dumps(payload, indent=2)[:1000])
        return

    if command == "pages":
        end = date.today() - timedelta(days=3)
        start = end - timedelta(days=27)

        # The property is sc-domain:bookmethat.com, which returns BOTH hosts.
        # An exact page filter on the non-www URL silently drops the www rows
        # for the same page (they carry the majority of impressions for at
        # least one page). So match the path with an optional www host and
        # aggregate the two rows into one, instead of filtering on one host.
        for page in MONEY_PAGES:
            path = urllib.parse.urlparse(page).path
            regex = r"^https://(www\.)?bookmethat\.com" + re.escape(path) + r"$"
            body = {
                "startDate": start.isoformat(),
                "endDate": end.isoformat(),
                "dimensions": ["page"],
                "dimensionFilterGroups": [
                    {"filters": [{"dimension": "page", "operator": "includingRegex",
                                 "expression": regex}]}
                ],
                "rowLimit": 50,
            }
            status, payload = api(
                s,
                f"sites/{urllib.parse.quote(SITE, safe='')}/searchAnalytics/query",
                method="POST",
                body=body,
            )
            if status != 200:
                print(page, "HTTP", status, json.dumps(payload)[:2000])
                continue
            rows = payload.get("rows", [])
            if not rows:
                print(page, "no data")
                continue

            # Aggregate across hosts, weighted by impressions for position.
            clicks = sum(r.get("clicks", 0) for r in rows)
            impr = sum(r.get("impressions", 0) for r in rows)
            wpos = sum(r.get("position", 0) * r.get("impressions", 0) for r in rows)
            pos = round(wpos / impr, 1) if impr else 0.0
            hosts = ", ".join(sorted({r["keys"][0] for r in rows}))
            print(f"{path} clicks {clicks} impr {impr} ctr "
                  f"{round(clicks / impr * 100, 2) if impr else 0.0} pos {pos} | {hosts}")
            for r in rows:
                print(f"    {r['keys'][0]} clicks {r.get('clicks', 0)} "
                      f"impr {r.get('impressions', 0)} pos {round(r.get('position', 0), 1)}")


if __name__ == "__main__":
    main()
