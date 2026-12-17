#!/usr/bin/env python3
"""Check what the 28 'click' events carry, and whether affiliate_click exists under another name."""
import json, time, urllib.parse, urllib.request

KEY = r"C:\Users\accts\scratchpad\bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"


def token_for(key_path, scope):
    from google.auth import crypt, jwt
    signer = crypt.RSASigner.from_service_account_file(key_path)
    now = int(time.time())
    key = json.load(open(key_path, encoding="utf-8"))
    assertion = jwt.encode(signer, {
        "iss": key["client_email"], "scope": scope,
        "aud": "https://oauth2.googleapis.com/token", "iat": now, "exp": now + 3600})
    data = urllib.parse.urlencode(
        {"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": assertion}).encode()
    req = urllib.request.Request("https://oauth2.googleapis.com/token", data=data)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read())["access_token"]


def run(tok, payload, label, limit=100):
    print("\n" + "=" * 70)
    print(label)
    req = urllib.request.Request(
        f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPERTY}:runReport",
        data=json.dumps(payload).encode(), method="POST",
        headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            r = json.loads(resp.read())
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode()[:400])
        return []
    dnames = [h["name"] for h in r.get("dimensionHeaders", [])]
    mnames = [h["name"] for h in r.get("metricHeaders", [])]
    out = []
    for row in r.get("rows", []):
        dims = [d["value"] for d in row.get("dimensionValues", [])]
        met = [m["value"] for m in row.get("metricValues", [])]
        rec = dict(zip(dnames, dims))
        rec.update(dict(zip(mnames, met)))
        out.append(rec)
    if not out:
        print("(no rows)")
    for x in out[:limit]:
        print("  ", x)
    return out


tok = token_for(KEY, "https://www.googleapis.com/auth/analytics.readonly")
R = {"startDate": "2026-09-15", "endDate": "2026-12-14"}

run(tok, {"dateRanges": [R],
          "dimensions": [{"name": "eventName"}, {"name": "customEvent:link_domain"}, {"name": "pagePath"}],
          "metrics": [{"name": "eventCount"}],
          "limit": 100}, "click/click-like events with link_domain")

run(tok, {"dateRanges": [R],
          "dimensions": [{"name": "eventName"}, {"name": "customEvent:partner"}],
          "metrics": [{"name": "eventCount"}],
          "limit": 100}, "events with partner param")