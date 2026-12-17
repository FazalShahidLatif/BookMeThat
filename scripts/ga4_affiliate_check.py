"""Query GA4 for affiliate_click events. No secrets printed."""
import json
import time
import urllib.parse
import urllib.request
from datetime import date, timedelta

TOKEN_PATH = r"C:\Users\accts\AppData\Local\hermes\google_token.json"
PROPERTY = "514028007"
HOST_FILTER = {
    "filter": {
        "fieldName": "hostName",
        "stringFilter": {"matchType": "CONTAINS", "value": "bookmethat.com"},
    }
}


def get_access_token():
    d = json.load(open(TOKEN_PATH, encoding="utf-8"))
    payload = {
        "client_id": d["client_id"],
        "client_secret": d["client_secret"],
        "refresh_token": d["refresh_token"],
        "grant_type": "refresh_token",
    }
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=urllib.parse.urlencode(payload).encode(),
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)["access_token"]
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        # Log only the OAuth error codes, never the token or client secret.
        try:
            parsed = json.loads(body)
            print("OAUTH REFRESH FAILED:", parsed.get("error"), "-", parsed.get("error_description"))
        except Exception:
            print("OAUTH REFRESH FAILED: non-JSON response", e.code)
        raise


def run_report(token, body, retries=4):
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport"
    data = json.dumps(body).encode()
    for attempt in range(retries):
        req = urllib.request.Request(
            url, data=data, headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
            }
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            print("HTTP", e.code, e.read()[:300])
            return {}
        except Exception as e:  # transient EOF etc.
            if attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise
    return {}


def query(token, dims, metrics, start, end, limit=1000, extra=None):
    body = {
        "dateRanges": [{"startDate": start.isoformat(), "endDate": end.isoformat()}],
        "dimensions": [{"name": d} for d in dims],
        "metrics": [{"name": m} for m in metrics],
        "limit": str(limit),
        "dimensionFilter": HOST_FILTER,
    }
    if extra:
        body.update(extra)
    return run_report(token, body)


def rows(rep):
    names = [h["name"] for h in rep.get("metricHeaders", [])]
    out = []
    for row in rep.get("rows", []):
        dims = [d.get("value", "") for d in row.get("dimensionValues", [])]
        vals = [v.get("value", "0") for v in row.get("metricValues", [])]
        out.append((dims, dict(zip(names, vals))))
    return out


token = get_access_token()
print("token ok, length", len(token))

end = date.today() - timedelta(days=1)
start = end - timedelta(days=27)

# 1) All events in the window, top 40 by count
rep = query(token, ["eventName"], ["eventCount"], start, end, 200)
print(f"\n=== events {start}..{end} (top 40) ===")
total_events = 0
for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0)))[:40]:
    c = float(m["eventCount"])
    total_events += c
    print(f"  {c:>7}  {dims[0]}")
print("  -- events counted in top 200:", total_events)

# 2) affiliate_click specifically by partner
rep = query(
    token,
    ["eventName", "partner"],
    ["eventCount"],
    start,
    end,
    500,
    extra={"dimensionFilter": {
        "andGroup": {
            "filterGroups": [
                {
                    "filters": [
                        {"filter": {"fieldName": "eventName", "stringFilter": {"matchType": "EXACT", "value": "affiliate_click"}}}
                    ]
                }
            ]
        }
    }},
)
print("\n=== affiliate_click by partner ===")
seen = 0
for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0))):
    seen += 1
    print(f"  {m['eventCount']:>6}  partner={dims[1] if len(dims) > 1 else dims[0]}")
print("  distinct partner rows:", seen)

# 3) affiliate_click by page
rep = query(
    token,
    ["eventName", "pagePath"],
    ["eventCount"],
    start,
    end,
    100,
    extra={"dimensionFilter": {
        "andGroup": {
            "filterGroups": [
                {
                    "filters": [
                        {"filter": {"fieldName": "eventName", "stringFilter": {"matchType": "EXACT", "value": "affiliate_click"}}}
                    ]
                }
            ]
        }
    }},
)
print("\n=== affiliate_click by page (top 15) ===")
for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0)))[:15]:
    print(f"  {m['eventCount']:>6}  {dims[1]}")

# 4) total sessions for context
rep = query(token, ["eventName"], ["eventCount", "totalUsers"], start, end, 200)
print("\n=== session/user context (top 8 events) ===")
for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0)))[:8]:
    print(f"  {m['eventCount']:>7} events  users={m.get('totalUsers','?'):>6}  {dims[0]}")