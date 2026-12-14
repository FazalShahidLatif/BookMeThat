"""Build the top-10 GA4 page table for the UX baseline report.

Reads docs/ga4-ux-raw-2026-12-15.json (written by ga4_ux_baseline.py) and writes
docs/ga4-ux-top10-2026-12-15.csv plus a printed markdown table.
"""
import csv
import json
from collections import defaultdict

RAW = "docs/ga4-ux-raw-2026-12-15.json"
OUT = "docs/ga4-ux-top10-2026-12-15.csv"


def fnum(v, default=0.0):
    try:
        return float(v)
    except (TypeError, ValueError):
        return default


def main():
    d = json.load(open(RAW, encoding="utf-8"))
    pages = d["pages_90d"]
    devices = d["devices_90d"]
    scroll = {r["dims"][0]: int(r["metrics"].get("eventCount", 0)) for r in d["scroll_90d"]}

    # Top 10 by sessions, ties broken by pageviews then path
    ranked = sorted(pages, key=lambda r: (-fnum(r["metrics"].get("sessions")), -fnum(r["metrics"].get("screenPageViews")), r["dims"][0]))
    top = ranked[:10]

    # Device split per page
    dev = defaultdict(lambda: defaultdict(lambda: {"sessions": 0.0, "views": 0.0, "bounce": 0.0, "dur": 0.0, "engagement": 0.0, "events": 0.0}))
    for r in devices:
        if len(r["dims"]) >= 2:
            dev[r["dims"][1]][r["dims"][0]] = r["metrics"]

    rows = []
    for r in top:
        path = r["dims"][0]
        m = r["metrics"]
        sessions = fnum(m.get("sessions"))
        views = fnum(m.get("screenPageViews"))
        devs = dev.get(path, {})
        mobile = devs.get("mobile", {})
        desktop = devs.get("desktop", {})
        tv = devs.get("smart tv", {})
        rows.append({
            "page": path,
            "sessions": int(sessions),
            "users": int(fnum(m.get("totalUsers"))),
            "pageviews": int(views),
            "views_per_session": round(views / sessions, 2) if sessions else 0,
            "bounce_rate_pct": round(fnum(m.get("bounceRate")) * 100, 1),
            "avg_session_duration_s": round(fnum(m.get("averageSessionDuration")), 1),
            "engagement_rate_pct": round(fnum(m.get("engagementRate")) * 100, 1),
            "events_per_session": round(fnum(m.get("eventsPerSession")), 2),
            "scroll_events_90d": scroll.get(path, 0),
            "scroll_events_per_session": round(scroll.get(path, 0) / sessions, 2) if sessions else 0,
            "desktop_sessions": int(fnum(desktop.get("sessions"))),
            "mobile_sessions": int(fnum(mobile.get("sessions"))),
            "smart_tv_sessions": int(fnum(tv.get("sessions"))),
            "desktop_bounce_pct": round(fnum(desktop.get("bounceRate")) * 100, 1),
            "mobile_bounce_pct": round(fnum(mobile.get("bounceRate")) * 100, 1),
            "desktop_avg_s": round(fnum(desktop.get("averageSessionDuration")), 1),
            "mobile_avg_s": round(fnum(mobile.get("averageSessionDuration")), 1),
        })

    cols = list(rows[0].keys()) if rows else []
    with open(OUT, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)

    print(f"Top {len(rows)} pages by sessions (90 days, 2026-09-16..2026-12-14)")
    print(f"{'page':<58}{'sess':>5}{'views':>6}{'v/s':>5}{'bounce':>8}{'avg_s':>7}{'eng%':>6}{'scroll':>7}{'mob':>5}{'desk':>5}{'tv':>4}")
    for r in rows:
        print(f"{r['page']:<58}{r['sessions']:>5}{r['pageviews']:>6}{r['views_per_session']:>5}"
              f"{r['bounce_rate_pct']:>7.1f}%{r['avg_session_duration_s']:>7.1f}{r['engagement_rate_pct']:>5.1f}%"
              f"{r['scroll_events_90d']:>7}{r['mobile_sessions']:>5}{r['desktop_sessions']:>5}{r['smart_tv_sessions']:>4}")
    print(f"\nWrote {OUT}")


if __name__ == "__main__":
    main()