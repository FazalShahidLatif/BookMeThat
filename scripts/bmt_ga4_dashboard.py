"""BookMeThat GA4 dashboard pull (service account, property 514028007).

Prints, for the last 28 days, scoped to the bookmethat.com host:
  - totals (sessions, users, views)
  - affiliate_click by page_path
  - affiliate_click by partner
  - top pages by page_view

No credentials printed.
"""
import json
import sys
import time
import urllib.parse
import urllib.request
from datetime import date, timedelta

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"
HOST = "bookmethat.com"


def token_for(key_path, scope="https://www.googleapis.com/auth/analytics.readonly"):
    key = json.load(open(key_path, encoding="utf-8"))
    from google.auth import crypt, jwt

    signer = crypt.RSASigner.from_service_account_file(key_path)
    now = int(time.time())
    assertion = jwt.encode(
        signer,
        {
            "iss": key["client_email"],
            "scope": scope,
            "aud": "https://oauth2.googleapis.com/token",
            "iat": now,
            "exp": now + 3600,
        },
    )
    data = urllib.parse.urlencode(
        {
            "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
            "assertion": assertion,
        }
    ).encode()
    req = urllib.request.Request("https://oauth2.googleapis.com/token", data=data)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read())["access_token"]


def run_report(tok, dims, metrics, start, end, limit=500, extra=None):
    body = {
        "dateRanges": [{"startDate": start.isoformat(), "endDate": end.isoformat()}],
        "dimensions": [{"name": d} for d in dims],
        "metrics": [{"name": m} for m in metrics],
        "limit": str(limit),
        "dimensionFilter": {
            "filter": {
                "fieldName": "hostName",
                "stringFilter": {"matchType": "CONTAINS", "value": HOST},
            }
        },
    }
    if extra:
        body.update(extra)
    req = urllib.request.Request(
        f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport",
        data=json.dumps(body).encode(),
        method="POST",
        headers={
            "Authorization": f"Bearer {tok}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read())
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode()[:800])
        return {}


def unpack(rep):
    names = [h["name"] for h in rep.get("metricHeaders", [])]
    out = []
    for row in rep.get("rows", []):
        dims = [d.get("value", "") for d in row.get("dimensionValues", [])]
        vals = [v.get("value", "0") for v in row.get("metricValues", [])]
        out.append((dims, dict(zip(names, vals))))
    return out


def main():
    tok = token_for(KEY)
    if len(sys.argv) > 2:
        start = date.fromisoformat(sys.argv[1])
        end = date.fromisoformat(sys.argv[2])
    else:
        end = date.today() - timedelta(days=1)
        start = end - timedelta(days=27)
    print(f"GA4 property {PROPERTY} | host contains {HOST} | {start} .. {end}")

    print("\n=== totals ===")
    rep = run_report(tok, [], ["sessions", "totalUsers", "screenPageViews"], start, end, 1)
    for dims, m in unpack(rep):
        print(f"  sessions={m.get('sessions')} users={m.get('totalUsers')} views={m.get('screenPageViews')}")

    print("\n=== affiliate_click by page_path ===")
    af = {
        "dimensionFilter": {
            "filter": {
                "fieldName": "eventName",
                "stringFilter": {"matchType": "EXACT", "value": "affiliate_click"},
            }
        }
    }
    for dims, m in sorted(
        unpack(run_report(tok, ["pagePath"], ["eventCount"], start, end, 500, extra=af)),
        key=lambda x: -float(x[1].get("eventCount", 0)),
    ):
        print(f"  {m['eventCount']:>6}  {dims[0][:80]}")

    print("\n=== affiliate_click by partner ===")
    for dims, m in sorted(
        unpack(run_report(tok, ["partner"], ["eventCount"], start, end, 500, extra=af)),
        key=lambda x: -float(x[1].get("eventCount", 0)),
    ):
        print(f"  {m['eventCount']:>6}  {dims[0]}")

    print("\n=== event inventory (last 28d, top 25) ===")
    for dims, m in sorted(
        unpack(run_report(tok, ["eventName"], ["eventCount"], start, end, 25)),
        key=lambda x: -float(x[1].get("eventCount", 0)),
    )[:25]:
        print(f"  {m['eventCount']:>6}  {dims[0]}")


if __name__ == "__main__":
    main()