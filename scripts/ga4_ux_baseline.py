"""BookMeThat — GA4 engagement baseline for the top pages (property 514028007).

Reads the existing web stream G-W3YTBFV1LS and writes a raw JSON snapshot plus a
printed table to stdout. No credentials are printed.

Windows:
  - 90 days: 2026-09-16 .. 2026-12-14 (the only window with a usable sample)
  - 28 days: 2026-11-17 .. 2026-12-14 (the current month, near-zero traffic)
  - 7 days:  2026-12-08 .. 2026-12-14  (spot check)

Usage: python scripts/ga4_ux_baseline.py [--out docs/ga4-ux-raw-2026-12-15.json]
"""
import json
import os
import subprocess
import sys
import tempfile
import time
import base64
import urllib.parse
import urllib.request
import urllib.error
from datetime import date, timedelta

KEY = r"C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json"
PROPERTY = "514028007"
HOST = "bookmethat.com"
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else "docs/ga4-ux-raw-2026-12-15.json"

END = date(2026, 12, 14)  # yesterday, when this report was pulled
W90 = (date(2026, 9, 16), END)
W28 = (date(2026, 11, 17), END)
W7 = (date(2026, 12, 8), END)

CORE_METRICS = ["sessions", "totalUsers", "screenPageViews", "bounceRate",
               "averageSessionDuration", "engagementRate", "eventsPerSession"]
ENGAGEMENT_METRIC = "averageEngagementTime"


def b64(data):
    return base64.urlsafe_b64encode(json.dumps(data).encode()).decode().rstrip("=")


def make_token():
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
        "dimensionFilter": {
            "filter": {"fieldName": "hostName", "stringFilter": {"matchType": "CONTAINS", "value": HOST}}
        },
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
        return {"http_error": e.code, "body": e.read().decode("utf-8", "replace")[:800]}


def unpack(rep):
    names = [h["name"] for h in rep.get("metricHeaders", [])]
    out = []
    for row in rep.get("rows", []):
        dims = [d.get("value", "") for d in row.get("dimensionValues", [])]
        vals = [v.get("value", "0") for v in row.get("metricValues", [])]
        out.append((dims, dict(zip(names, vals))))
    return out


def table(rep, title, max_rows=500):
    print(f"\n=== {title} ===")
    if "http_error" in rep:
        print("  ERROR:", rep["http_error"], rep["body"][:300])
        return []
    rows = []
    for d, m in sorted(unpack(rep), key=lambda x: -float(x[1].get("sessions", 0) or 0)):
        rows.append((d, m))
    for d, m in rows[:max_rows]:
        print("  ", " | ".join(d), " ", {k: round(float(v), 4) if k not in ("totalUsers", "screenPageViews", "sessions", "eventCount", "eventsPerSession") else v for k, v in m.items()})
    return rows


def event_counts(start, end, event_name, dims=("pagePath",), limit=200):
    filt = {"filter": {"fieldName": "eventName",
                      "stringFilter": {"matchType": "EXACT", "value": event_name}}}
    rep = run(list(dims), ["eventCount"], start, end, limit, extra={"dimensionFilter": filt})
    if "http_error" in rep:
        print(f"  ERROR querying {event_name}:", rep["http_error"], rep["body"][:200])
        return []
    return [(d, m) for d, m in unpack(rep)]


def main():
    snapshot = {"property": PROPERTY, "stream_measurement_id": "G-W3YTBFV1LS",
                "host_filter": HOST, "end_date": END.isoformat(),
                "windows": {}, "pages_90d": [], "pages_28d": [],
                "devices_90d": [], "scroll_90d": [], "scroll_28d": [],
                "affiliate_90d": [], "affiliate_28d": [], "click_90d": [], "click_28d": [],
                "landing_90d": [], "source_90d": []}

    print(f"GA4 property {PROPERTY} | stream G-W3YTBFV1LS | host contains {HOST} | data through {END}")

    # Totals per window
    totals = {}
    for label, (s, e) in (("7d", W7), ("28d", W28), ("90d", W90)):
        rep = run([], CORE_METRICS, s, e, 1)
        if "http_error" in rep:
            print("TOTALS ERROR:", rep)
            totals[label] = None
            continue
        m = unpack(rep)[0][1]
        sessions = float(m.get("sessions", 0) or 0)
        views = float(m.get("screenPageViews", 0) or 0)
        m["_views_per_session"] = round(views / sessions, 3) if sessions else None
        totals[label] = {k: m.get(k) for k in CORE_METRICS + ["_views_per_session"]}
        print(f"\n--- TOTALS {label} ({s} .. {e}) ---")
        print("  ", totals[label])
    snapshot["windows"] = totals

    # Page-level, 90 days
    rep = run(["pagePath"], CORE_METRICS + [ENGAGEMENT_METRIC], *W90, 500)
    if "http_error" in rep:
        print("\nPAGE 90d with averageEngagementTime failed; retrying without it")
        rep = run(["pagePath"], CORE_METRICS, *W90, 500)
    rows = table(rep, "PAGE LEVEL — 90 days, top by sessions")
    snapshot["pages_90d"] = [{"dims": d, "metrics": m} for d, m in rows]

    # Page-level, 28 days
    rep = run(["pagePath"], CORE_METRICS, *W28, 500)
    rows = table(rep, "PAGE LEVEL — 28 days, top by sessions")
    snapshot["pages_28d"] = [{"dims": d, "metrics": m} for d, m in rows]

    # Device split for the 90-day window, at page level
    rep = run(["deviceCategory", "pagePath"], CORE_METRICS, *W90, 500)
    rows = table(rep, "DEVICE x PAGE — 90 days")
    snapshot["devices_90d"] = [{"dims": d, "metrics": m} for d, m in rows]

    # Scroll events (90% depth, enhanced measurement) by page
    for label, win in (("90d", W90), ("28d", W28)):
        ev = event_counts(*win, "scroll")
        print(f"\n=== SCROLL EVENTS ({label}) ===")
        for d, m in sorted(ev, key=lambda x: -float(x[1].get("eventCount", 0) or 0))[:50]:
            print("  ", m.get("eventCount"), d[0] if d else "(no page)")
        snapshot[f"scroll_{label}"] = [{"dims": d, "metrics": m} for d, m in ev]

    # affiliate_click by page and partner
    for label, win in (("90d", W90), ("28d", W28)):
        ev = event_counts(*win, "affiliate_click")
        print(f"\n=== AFFILIATE_CLICK ({label}) ===")
        print("  rows:", len(ev))
        snapshot[f"affiliate_{label}"] = [{"dims": d, "metrics": m} for d, m in ev]

    # click events by page (internal/CTA clicks)
    for label, win in (("90d", W90), ("28d", W28)):
        ev = event_counts(*win, "click")
        print(f"\n=== CLICK EVENTS ({label}) ===")
        for d, m in sorted(ev, key=lambda x: -float(x[1].get("eventCount", 0) or 0))[:50]:
            print("  ", m.get("eventCount"), d[0] if d else "(no page)")
        snapshot[f"click_{label}"] = [{"dims": d, "metrics": m} for d, m in ev]

    # Landing pages and session sources, 90 days
    rep = run(["landingPage"], CORE_METRICS, *W90, 100)
    rows = table(rep, "LANDING PAGES — 90 days")
    snapshot["landing_90d"] = [{"dims": d, "metrics": m} for d, m in rows]

    rep = run(["sessionDefaultChannelGroup"], ["sessions", "totalUsers", "engagementRate", "averageSessionDuration"], *W90, 50)
    rows = table(rep, "SESSION CHANNEL GROUP — 90 days")
    snapshot["source_90d"] = [{"dims": d, "metrics": m} for d, m in rows]

    os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(snapshot, f, indent=2)
    print(f"\nWrote {OUT}")


if __name__ == "__main__":
    main()