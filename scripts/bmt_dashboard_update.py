"""Update docs/monetization-dashboard.csv from the 2026-12-15 GSC/GA4 read.

GSC numbers come from scripts/gsc_check.py pages (sc-domain:bookmethat.com,
28 days 2026-11-15 -> 2026-12-12, both hosts aggregated by path).
GA4 affiliate_click = 0 for every page (scripts/bmt_ga4_dashboard.py).
Bookings/commission/revenue stay 0: no affiliate network dashboard numbers
have been supplied, so they are zeros, not measured earnings.
"""
import csv
import sys
from pathlib import Path

CSV_PATH = Path(r"C:/Users/accts/bookmethat-repo/docs/monetization-dashboard.csv")
TODAY = "2026-12-15"
WINDOW = "28d 2026-11-15->2026-12-12"

# path -> (gsc_impressions, gsc_clicks, position)
GSC = {
    "/best-esim-japan": (1209, 1, 30.2),
    "/car-rental": (24, 0, 15.2),
    "/localrent-cars-review-no-credit-card-deposits": (276, 0, 19.2),
    "/discovercars-vs-localrent-vs-economybookings": (72, 0, 13.4),
    "/localrent-georgia-tbilisi-car-rental-reviews-model": (173, 0, 26.2),
    "/renting-cars-montenegro-greece-georgia-safety": (13, 0, 34.7),
    "/localrent-car-hire-secrets-balkans-georgia": (56, 0, 39.9),
    "/best-esim-europe": (148, 0, 42.7),
    "/best-esim-usa": (209, 0, 44.4),
    "/best-esim-italy": (224, 0, 45.1),
    "/flights": (34, 0, 28.8),
    "/flight-delay-cancellation-refund-chargeback-guide": (191, 0, 43.6),
}

# previous values, for the "was ..." note
PREV = {
    "/best-esim-japan": "1,545 impr / 1 click / pos 40.1",
    "/car-rental": "26 / 0 / 13.9",
    "/localrent-cars-review-no-credit-card-deposits": "253 / 0 / 21.3",
    "/discovercars-vs-localrent-vs-economybookings": "30 / 1 / 14.3",
    "/localrent-georgia-tbilisi-car-rental-reviews-model": "253 / 0 / 20.6",
    "/renting-cars-montenegro-greece-georgia-safety": "12 / 0 / 36.9",
    "/localrent-car-hire-secrets-balkans-georgia": "61 / 0 / 36.6",
    "/best-esim-europe": "80 / 0 / 25.2",
    "/best-esim-usa": "151 / 0 / 42.2",
    "/best-esim-italy": "170 / 0 / 45.7",
    "/flights": "not pulled",
    "/flight-delay-cancellation-refund-chargeback-guide": "not pulled",
}


def path_of(url):
    return url.replace("https://bookmethat.com", "")


def main():
    rows = list(csv.DictReader(CSV_PATH.open(encoding="utf-8", newline="")))
    fields = list(rows[0].keys())

    seen = set()
    for row in rows:
        path = path_of(row["Page"])
        seen.add(path)
        if path not in GSC:
            print("NO GSC ROW FOR", path)
            continue
        impr, clicks, pos = GSC[path]
        ctr = f"{clicks / impr * 100:.2f}%" if impr else "0.00%"
        prev = PREV.get(path, "?")
        if prev == "not pulled":
            note = (
                f" | {TODAY} read ({WINDOW}): first GSC pull - {impr:,} impr / "
                f"{clicks} click(s) / pos {pos}. The /flights CTAs went live 2026-12-09, "
                f"so only 4 of these 28 days are post-change. GA4 affiliate_click 0 "
                f"(sitewide 6 sessions / 7 users / 10 views in the window). "
                f"Bookings, commission and revenue 0 - no affiliate network dashboard "
                f"numbers were supplied, so these are zeros, not measured earnings."
            )
        else:
            note = (
                f" | {TODAY} read ({WINDOW}): GSC {impr:,} impr / {clicks} click(s) / "
                f"pos {pos} (was {prev}); GA4 affiliate_click 0 - sitewide only "
                f"6 sessions / 7 users / 10 views in the window and no affiliate_click "
                f"events at all. Bookings, commission and revenue 0 - no affiliate "
                f"network dashboard numbers were supplied, so these are zeros, not "
                f"measured earnings."
            )
        row["Clicks_28d"] = "0"
        row["Bookings"] = "0"
        row["Commission"] = "0"
        row["Revenue"] = "0"
        row["CTR"] = ctr
        row["Position"] = f"{pos:.1f}"
        row["Last_Updated"] = TODAY
        row["GSC_Impr_28d"] = f"{impr:,}"
        row["GSC_Clicks_28d"] = str(clicks)
        row["Action"] = row["Action"].split(" | 2026-12-15 read")[0].rstrip() + note

    missing = set(GSC) - seen
    if missing:
        print("MISSING FROM CSV:", missing)
        sys.exit(1)

    with CSV_PATH.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    print(f"updated {len(rows)} rows; totals: "
          f"{sum(v[1] for v in GSC.values())} clicks / "
          f"{sum(v[0] for v in GSC.values()):,} impressions")


if __name__ == "__main__":
    main()