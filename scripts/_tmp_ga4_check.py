#!/usr/bin/env python3
"""GA4 data check for BookMeThat: is there any data at all, and what is in the window?"""
import json, time, urllib.parse, urllib.request, sys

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


def run(tok, payload, label):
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
        print("HTTP", e.code, e.read().decode()[:500])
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
    for x in out[:30]:
        print("  ", x)
    return out


tok = token_for(KEY, "https://www.googleapis.com/auth/analytics.readonly")

print("### any data at all? last 90 days")
run(tok, {"dateRanges": [{"startDate": "2026-09-15", "endDate": "2026-12-14"}],
          "metrics": [{"name": "sessions"}, {"name": "totalUsers"}, {"name": "screenPageViews"}]},
     "90-day totals")

print("\n### event names, last 90 days")
run(tok, {"dateRanges": [{"startDate": "2026-09-15", "endDate": "2026-12-14"}],
          "dimensions": [{"name": "eventName"}],
          "metrics": [{"name": "eventCount"}],
          "orderBys": [{"metric": {"metricName": "eventCount"}, "desc": True}],
          "limit": 100},
     "events 90d")

print("\n### the task window 2026-12-15..2026-12-22")
run(tok, {"dateRanges": [{"startDate": "2026-12-15", "endDate": "2026-12-22"}],
          "metrics": [{"name": "sessions"}, {"name": "totalUsers"}, {"name": "screenPageViews"}]},
     "window totals")

print("\n### window events by name")
run(tok, {"dateRanges": [{"startDate": "2026-12-15", "endDate": "2026-12-22"}],
          "dimensions": [{"name": "eventName"}],
          "metrics": [{"name": "eventCount"}],
          "limit": 100},
     "window events")

print("\n### baseline pages for the fixed pages, 2026-11-15..2026-12-14")
run(tok, {"dateRanges": [{"startDate": "2026-11-15", "endDate": "2026-12-14"}],
          "dimensions": [{"name": "pagePath"}],
          "metrics": [{"name": "sessions"}, {"name": "screenPageViews"}, {"name": "affiliate_click"}],
          "orderBys": [{"metric": {"metricName": "screenPageViews"}, "desc": True}],
          "limit": 50},
     "top pages baseline")