"""Probe whether averageEngagementTime is a valid metric in this property."""
import json
import subprocess
import tempfile
import os
import time
import base64
import urllib.parse
import urllib.request
import urllib.error

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"


def b64(d):
    return base64.urlsafe_b64encode(json.dumps(d).encode()).decode().rstrip("=")


def token():
    k = json.load(open(KEY, encoding="utf-8"))
    now = int(time.time())
    h = {"alg": "RS256", "typ": "JWT", "kid": k.get("private_key_id", "")}
    c = {"iss": k["client_email"], "scope": "https://www.googleapis.com/auth/analytics.readonly",
         "aud": "https://oauth2.googleapis.com/token", "iat": now, "exp": now + 3600}
    si = b64(h) + "." + b64(c)
    with tempfile.NamedTemporaryFile("w", suffix=".pem", delete=False) as f:
        f.write(k["private_key"]); pem = f.name
    try:
        p = subprocess.run(["openssl", "dgst", "-sha256", "-sign", pem],
                           input=si.encode(), capture_output=True, check=True)
    finally:
        os.unlink(pem)
    sig = base64.urlsafe_b64encode(p.stdout).decode().rstrip("=")
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                                    "assertion": si + "." + sig}).encode(),
        headers={"Content-Type": "application/x-www-form-urlencoded"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)["access_token"]


def run(dims, metrics, start="2026-09-16", end="2026-12-14", limit=10):
    body = {"dateRanges": [{"startDate": start, "endDate": end}],
            "dimensions": [{"name": d} for d in dims],
            "metrics": [{"name": m} for m in metrics],
            "limit": str(limit)}
    req = urllib.request.Request(
        f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport",
        data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {token()}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        return {"http_error": e.code, "body": e.read().decode("utf-8", "replace")[:500]}


for metric in ("averageEngagementTime", "averageSessionDuration", "engagementRate"):
    rep = run(["pagePath"], [metric], limit=5)
    print("\n==", metric, "==")
    if "http_error" in rep:
        print("ERROR", rep["http_error"], rep["body"][:300])
    else:
        for row in rep.get("rows", [])[:5]:
            print(row.get("dimensionValues"), row.get("metricValues"))