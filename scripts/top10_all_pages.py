#!/usr/bin/env python3
"""Full 28-day page pull for bookmethat.com via service account (read-only)."""
import json
import sys
import urllib.parse
from datetime import date, timedelta

from google.auth.transport.requests import AuthorizedSession
from google.oauth2 import service_account

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
SITE = "sc-domain:bookmethat.com"


def api(s, path, method="GET", body=None):
    url = "https://www.googleapis.com/webmasters/v3/" + path
    kwargs = {"timeout": 60}
    if body is not None:
        kwargs["json"] = body
    r = s.request(method, url, **kwargs)
    if r.status_code != 200:
        print("HTTP", r.status_code, r.text[:600])
        sys.exit(1)
    return r.json()


s = AuthorizedSession(
    service_account.Credentials.from_service_account_file(KEY, scopes=["https://www.googleapis.com/auth/webmasters"])
)
end = date.today() - timedelta(days=3)
start = end - timedelta(days=27)
prev_end = start - timedelta(days=1)
prev_start = prev_end - timedelta(days=27)
print("window:", start, "->", end)

body = {
    "startDate": start.isoformat(),
    "endDate": end.isoformat(),
    "dimensions": ["page"],
    "rowLimit": 25000,
    "dataState": "final",
}
data = api(s, f"sites/{urllib.parse.quote(SITE, safe='')}/searchAnalytics/query", "POST", body)
rows = data.get("rows", [])
print("rows:", len(rows))
rows.sort(key=lambda r: -r["impressions"])
out = {
    "window": [start.isoformat(), end.isoformat()],
    "rows": [
        {"page": r["keys"][0], "clicks": r["clicks"], "impressions": r["impressions"],
         "ctr": r["ctr"], "position": r["position"]}
        for r in rows
    ],
}
json.dump(out, open(r"C:\Users\accts\scratchpad\bmt_pages_latest.json", "w"), indent=1)
print("saved")
print("\nTOP 25 BY IMPRESSIONS")
print(f"{'#':>2} {'clk':>4} {'impr':>7} {'ctr%':>6} {'pos':>6}  page")
for i, r in enumerate(rows[:25], 1):
    print(f"{i:>2} {r['clicks']:>4} {r['impressions']:>7} {r['ctr']*100:>6.2f} {r['position']:>6.1f}  {r['keys'][0]}")