"""Print a readable summary of the GA4 UX raw snapshot."""
import json

path = "docs/ga4-ux-raw-2026-12-15.json"
d = json.load(open(path, encoding="utf-8"))

print("windows:", json.dumps(d["windows"], indent=1))
print("\nscroll 90d rows:", len(d["scroll_90d"]),
      "total events:", sum(int(r["metrics"].get("eventCount", 0)) for r in d["scroll_90d"]))
print("scroll 28d rows:", len(d["scroll_28d"]),
      "total events:", sum(int(r["metrics"].get("eventCount", 0)) for r in d["scroll_28d"]))
print("\naffiliate 90d:", d["affiliate_90d"])
print("affiliate 28d:", d["affiliate_28d"])
print("\nclick 90d rows:", len(d["click_90d"]),
      "total:", sum(int(r["metrics"].get("eventCount", 0)) for r in d["click_90d"]))
for r in sorted(d["click_90d"], key=lambda x: -int(x["metrics"].get("eventCount", 0)))[:25]:
    print("  ", r["metrics"]["eventCount"], r["dims"][0] if r["dims"] else "(none)")
print("\nclick 28d:", d["click_28d"])
print("\nlanding 90d:")
for r in d["landing_90d"][:15]:
    print("  ", r["dims"][0], r["metrics"])
print("\nchannel 90d:")
for r in d["source_90d"]:
    print("  ", r["dims"][0], r["metrics"])