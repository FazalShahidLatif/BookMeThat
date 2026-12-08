import csv

PATH = r"C:\Users\accts\bookmethat-repo\docs\monetization-dashboard.csv"
UPDATES = {
    "https://bookmethat.com/best-esim-japan": (1545, 1, "both"),
    "https://bookmethat.com/localrent-georgia-tbilisi-car-rental-reviews-model": (240, 0, "both"),
    "https://bookmethat.com/best-esim-usa": (151, 0, "both"),
    "https://bookmethat.com/best-esim-italy": (170, 0, "non-www only"),
}

with open(PATH, encoding="utf-8-sig", newline="") as f:
    reader = csv.DictReader(f)
    fieldnames = reader.fieldnames
    rows = list(reader)

changed = []
for r in rows:
    page = r.get("Page", "").strip()
    if page in UPDATES:
        impr, clicks, hosts = UPDATES[page]
        r["GSC_Impr_28d"] = str(impr)
        r["GSC_Clicks_28d"] = str(clicks)
        r["GSC_Hosts"] = hosts
        r["Last_Updated"] = "2026-12-09"
        changed.append((page, impr, clicks, hosts))

with open(PATH, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=fieldnames)
    w.writeheader()
    w.writerows(rows)

for c in changed:
    print("updated:", c)
print("rows:", len(rows), "changed:", len(changed))