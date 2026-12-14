"""GA4 engagement baseline probe for BookMeThat (property 514028007, stream G-W3YTBFV1LS).

Prints totals + event inventory over several windows so the baseline can be sized
before any page-level table is drawn. No credentials are printed.
"""
import base64
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import urllib.error
from datetime import date, timedelta

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"


def make_token():
    import subprocess
    import tempfile
    import os
    key = json.load(open(KEY, encoding="utf-8"))
    now = int(time.time())
    header = {"alg": "RS256", "typ": "JWT", "kid": key.get("private_key_id", "")}
    claims = {
        "iss": key["client_email"],
        "scope": "https://www.googleapis.com/auth/analytics.readonly",
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + 3600,
    }
    b64 = lambda d: base64.urlsafe_b64encode(json.dumps(d).encode()).decode().rstrip("=")
    signing_input = b64(header) + "." + b64(claims)
    with tempfile.NamedTemporaryFile("w", suffix=".pem", delete=False) as f:
        f.write(key["private_key"])
        pem = f.name
    try:
        proc = subprocess.run(["openssl", "dgst", "-sha256", "-sign", pem],
                              input=signing_input.encode(), capture_output=True, check=True)
    finally:
        os.unlink(pem)
    sig = base64.urlsafe_b64encode(proc.stdout).decode().rstrip("=")
    assertion = signing_input + "." + sig
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                                    "assertion": assertion}).encode(),
        headers={"Content-Type": "application/x-www-form-urlencoded"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)["access_token"]


TOKEN = make_token()


def run(dims, metrics, start, end, limit=500, extra=None):
    body = {
        "dateRanges": [{"startDate": start.isoformat(), "endDate": end.isoformat()}],
        "dimensions": [{"name": d} for d in dims],
        "metrics": [{"name": m} for m in metrics],
        "limit": str(limit),
    }
    if extra:
        body.update(extra)
    req = urllib.request.Request(
        f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport",
        data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode("utf-8", "replace")[:600])
        return {}


def unpack(rep):
    names = [h["name"] for h in rep.get("metricHeaders", [])]
    out = []
    for row in rep.get("rows", []):
        dims = [d.get("value", "") for d in row.get("dimensionValues", [])]
        vals = [v.get("value", "0") for v in row.get("metricValues", [])]
        out.append((dims, dict(zip(names, vals))))
    return out


def show(label, dims, metrics, start, end, limit=500, extra=None):
    print(f"\n=== {label} ===")
    rep = run(dims, metrics, start, end, limit, extra)
    if not rep:
        print("  (no rows or error)")
        return
    for d, m in unpack(rep):
        print("  ", " | ".join(d), " ", m)


if __name__ == "__main__":
    end = date.today() - timedelta(days=1)
    for days in (7, 28, 90):
        start = end - timedelta(days=days - 1)
        print(f"\n########## WINDOW {start} .. {end} ({days} days) ##########")
        show("TOTALS", [], ["sessions", "totalUsers", "screenPageViews", "bounceRate",
                           "averageSessionDuration", "engagementRate", "eventsPerSession"],
             start, end, 1)
        show("EVENTS", ["eventName"], ["eventCount"], start, end, 50)