"""Query GA4 Data API for affiliate_click events using the service account.

Writes results to stdout and to a JSON file. No secrets printed.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, timedelta

try:
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import padding
    from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature
except ImportError:  # pragma: no cover
    sys.exit("cryptography module not installed")

SA_KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"
OUT = r"C:/Users/accts/bookmethat-repo/scripts/ga4_sa_probe_output.json"
SCOPE = "https://www.googleapis.com/auth/analytics.readonly"


def b64url(data: bytes) -> str:
    return urllib.parse.quote_from_bytes(data, safe="-_").replace("=", "")


def sign_jwt(key_json, scope=SCOPE, minutes=60):
    from cryptography.hazmat.primitives.asymmetric import rsa
    now = int(time.time())
    header = {"alg": "RS256", "typ": "JWT", "kid": key_json.get("private_key_id")}
    claims = {
        "iss": key_json["client_email"],
        "scope": scope,
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + minutes * 60,
    }
    signing_input = (
        b64url(json.dumps(header, separators=(",", ":")).encode())
        + "."
        + b64url(json.dumps(claims, separators=(",", ":")).encode())
    )
    private_key = load_pem_private_key(
        key_json["private_key"].replace("\\n", "\n").encode(), password=None
    )
    sig = private_key.sign(signing_input.encode(), padding.PKCS1v15(), hashes.SHA256())
    return signing_input + "." + b64url(sig)


def get_access_token():
    key_json = json.load(open(SA_KEY, encoding="utf-8"))
    jwt = sign_jwt(key_json)
    payload = urllib.parse.urlencode(
        {
            "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
            "assertion": jwt,
        }
    ).encode()
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=payload,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)["access_token"]
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        print("OAUTH (SA) FAILED:", e.code, body[:400])
        raise


HOST_FILTER = {
    "filter": {
        "fieldName": "hostName",
        "stringFilter": {"matchType": "CONTAINS", "value": "bookmethat.com"},
    }
}


def run_report(token, body, retries=4):
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport"
    data = json.dumps(body).encode()
    for attempt in range(retries):
        req = urllib.request.Request(
            url,
            data=data,
            headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            print("HTTP", e.code, e.read()[:500])
            return {}
        except Exception as e:
            if attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise
    return {}


def rows(rep):
    names = [h["name"] for h in rep.get("metricHeaders", [])]
    out = []
    for row in rep.get("rows", []):
        dims = [d.get("value", "") for d in row.get("dimensionValues", [])]
        vals = [v.get("value", "0") for v in row.get("metricValues", [])]
        out.append((dims, dict(zip(names, vals))))
    return out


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


def aff_filter():
    return {
        "dimensionFilter": {
            "andGroup": {
                "filterGroups": [
                    {
                        "filters": [
                            {
                                "filter": {
                                    "fieldName": "eventName",
                                    "stringFilter": {"matchType": "EXACT", "value": "affiliate_click"},
                                }
                            }
                        ]
                    }
                ]
            }
        }
    }


def main():
    token = get_access_token()
    print("SA access token OK, length", len(token))

    today = date(2026, 12, 15)
    wide_start = today - timedelta(days=27)

    results = {}

    # A) broad: are ANY events visible for this property/host?
    rep = query(token, ["eventName"], ["eventCount", "totalUsers"], wide_start, today + timedelta(days=1), 200)
    print("\n=== all events (host=bookmethat.com), 2026-11-18..2026-12-16, top 40 ===")
    events_a = []
    for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0)))[:40]:
        print(f"  {float(m['eventCount']):>8}  users={m.get('totalUsers','?'):>6}  {dims[0]}")
        events_a.append({"event": dims[0], "count": m["eventCount"], "users": m.get("totalUsers")})
    results["all_events_27d"] = events_a

    # B) affiliate_click only, by page_path, including today + yesterday
    rep = query(
        token,
        ["eventName", "pagePath"],
        ["eventCount"],
        today - timedelta(days=2),
        today + timedelta(days=1),
        500,
        extra=aff_filter(),
    )
    print("\n=== affiliate_click by pagePath, 2026-12-13..2026-12-16 ===")
    events_b = []
    for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0))):
        print(f"  {m['eventCount']:>6}  {dims[1] if len(dims) > 1 else ''}")
        events_b.append({"page": dims[1] if len(dims) > 1 else "", "count": m["eventCount"]})
    results["affiliate_click_by_page"] = events_b

    # C) affiliate_click by date (event date) to see if any day has counts
    rep = query(
        token,
        ["eventName", "date"],
        ["eventCount"],
        today - timedelta(days=2),
        today + timedelta(days=1),
        500,
        extra=aff_filter(),
    )
    print("\n=== affiliate_click by date, 2026-12-13..2026-12-16 ===")
    events_c = []
    for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0))):
        print(f"  {m['eventCount']:>6}  date={dims[1]}")
        events_c.append({"date": dims[1], "count": m["eventCount"]})
    results["affiliate_click_by_date"] = events_c

    # D) sessions/traffic on today (to see if the day is processed at all)
    rep = query(token, ["date"], ["sessions", "totalUsers", "eventCount"], today, today + timedelta(days=1), 100)
    print("\n=== today (2026-12-15) session totals ===")
    events_d = []
    for dims, m in sorted(rows(rep), key=lambda x: -float(x[1].get("eventCount", 0))):
        print(f"  {dims[0]}  sessions={m.get('sessions','?')} users={m.get('totalUsers','?')} events={m.get('eventCount','?')}")
        events_d.append({"date": dims[0], "sessions": m.get("sessions"), "users": m.get("totalUsers"), "events": m.get("eventCount")})
    results["today_totals"] = events_d

    json.dump(results, open(OUT, "w", encoding="utf-8"), indent=2)
    print("\nwrote", OUT)


if __name__ == "__main__":
    main()