"""List high-traffic/low-engagement pages from the GA4 raw snapshot.

High traffic = 3+ sessions in 90 days. Low engagement = engagement rate under 40%
or bounce rate at/above 75%. Writes docs/ga4-ux-low-engagement-2026-12-15.csv.
"""
import csv
import json

RAW = "docs/ga4-ux-raw-2026-12-15.json"
OUT = "docs/ga4-ux-low-engagement-2026-12-15.csv"


def fnum(v, default=0.0):
    try:
        return float(v)
    except (TypeError, ValueError):
        return default


def main():
    d = json.load(open(RAW, encoding="utf-8"))
    rows = []
    for r in d["pages_90d"]:
        path = r["dims"][0]
        m = r["metrics"]
        sessions = int(fnum(m.get("sessions")))
        if sessions < 3:
            continue
        bounce = fnum(m.get("bounceRate")) * 100
        engagement = fnum(m.get("engagementRate")) * 100
        rows.append({
            "page": path,
            "sessions": sessions,
            "users": int(fnum(m.get("totalUsers"))),
            "pageviews": int(fnum(m.get("screenPageViews"))),
            "views_per_session": round(fnum(m.get("screenPageViews")) / sessions, 2) if sessions else 0,
            "bounce_rate_pct": round(bounce, 1),
            "engagement_rate_pct": round(engagement, 1),
            "avg_session_duration_s": round(fnum(m.get("averageSessionDuration")), 1),
            "events_per_session": round(fnum(m.get("eventsPerSession")), 2),
        })
    rows.sort(key=lambda r: (-r["sessions"], -r["pageviews"], r["page"]))
    low = [r for r in rows if r["engagement_rate_pct"] < 40 or r["bounce_rate_pct"] >= 75]
    with open(OUT, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print(f"Pages with 3+ sessions: {len(rows)}")
    print(f"High-traffic/low-engagement: {len(low)}")
    print(f"{'page':<62}{'sess':>5}{'views':>6}{'v/s':>5}{'bounce':>8}{'eng%':>6}{'avg_s':>7}")
    for r in rows:
        flag = "  <-- LOW" if (r["engagement_rate_pct"] < 40 or r["bounce_rate_pct"] >= 75) else ""
        print(f"{r['page']:<62}{r['sessions']:>5}{r['pageviews']:>6}{r['views_per_session']:>5}"
              f"{r['bounce_rate_pct']:>7.1f}%{r['engagement_rate_pct']:>5.1f}%{r['avg_session_duration_s']:>7.1f}{flag}")
    print(f"\nWrote {OUT}")


if __name__ == "__main__":
    main()