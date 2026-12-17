"""Print the exact scroll-event table from the raw GA4 snapshot."""
import json

d = json.load(open("docs/ga4-ux-raw-2026-12-15.json", encoding="utf-8"))
rows = sorted(d["scroll_90d"], key=lambda r: -int(r["metrics"].get("eventCount", 0)))
total = sum(int(r["metrics"].get("eventCount", 0)) for r in rows)
print("rows:", len(rows), "total:", total)
for r in rows:
    print(f"{int(r['metrics'].get('eventCount', 0)):>3}  {r['dims'][0] if r['dims'] else '(none)'}")
print("\n28d:")
print("rows:", len(d["scroll_28d"]), "total:", sum(int(r["metrics"].get("eventCount", 0)) for r in d["scroll_28d"]))
for r in d["scroll_28d"]:
    print(f"{int(r['metrics'].get('eventCount', 0)):>3}  {r['dims'][0] if r['dims'] else '(none)'}")