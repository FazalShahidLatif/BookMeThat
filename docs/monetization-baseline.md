# BookMeThat — Monetization Baseline

**Date:** 2026-12-08
**Site:** https://bookmethat.com
**Property:** `sc-domain:bookmethat.com` (Google Search Console)
**GSC window:** 2026-11-08 to 2026-12-05 (28 days, final data; GSC lags 2–3 days)
**Revenue at baseline:** $0. No bookings or commission have been reported by any affiliate network yet.

---

## 1. Sitewide GSC baseline (28 days)

| Measure | Value |
|---|---|
| Impressions | 5,303 |
| Clicks | 3 |
| CTR | 0.0566% |
| Average position | 33.8 |

That is the whole site: 3 clicks in 28 days. The money pages are not the only problem — the site as a whole has very little search traffic. The first job is to make the pages that already get impressions earn them, not to add more pages.

## 2. Money-page baseline

`Clicks_28d` in `docs/monetization-dashboard.csv` is **affiliate clicks from GA4**, per the plan. It is 0 for every page at baseline because the event is new and no affiliate click has been recorded yet. The GSC columns in the Action text are search clicks, impressions, and average position for the same 28-day window.

| Tier | Page | GSC clicks | GSC impressions | Position | Affiliate clicks |
|---|---|---|---|---|---|
| T1 | /best-esim-japan | 0 | 47 | 60.8 | 0 |
| T1 | /car-rental | 0 | 6 | 7.5 | 0 |
| T1 | /localrent-cars-review-no-credit-card-deposits | no data | no data | — | 0 |
| T1 | /discovercars-vs-localrent-vs-economybookings | 0 | 5 | 52 | 0 |
| T2 | /localrent-georgia-tbilisi-car-rental-reviews-model | 0 | 16 | 35.5 | 0 |
| T2 | /renting-cars-montenegro-greece-georgia-safety | no data | no data | — | 0 |
| T2 | /localrent-car-hire-secrets-balkans-georgia | 0 | 9 | 42.1 | 0 |
| T2 | /best-esim-europe | 0 | 80 | 25.2 | 0 |
| T2 | /best-esim-usa | 0 | 88 | 48.2 | 0 |
| T2 | /best-esim-italy | 0 | 150 | 45.7 | 0 |

Two pages have no GSC row at all in the window. That usually means no impressions (or too little data to report), not necessarily a 404 — the pages are 200 and in the sitemap.

## 3. What the numbers say

- **Impressions without clicks:** most money pages have impressions but 0 clicks, and several sit at position 40–60. That is the plan's first case: a title/meta/CTR or ranking issue, not an offer issue.
- **Position 7.5 with 6 impressions:** /car-rental is ranked well but almost invisible in the data. This is an impressions/indexation problem, not a CTR problem.
- **No data:** two pages need an indexation check before any CTA work; do not assume they are ranking.
- **Affiliate clicks:** 0 in the 28-day baseline window. The test clicks happened after the window closed and are recorded in section 4; they do not change the 28-day totals.

## 4. Tracking baseline — real-click test (passed 2026-12-08)

Test: opened `/renting-cars-montenegro-greece-georgia-safety` on the live site, accepted the cookie banner, and clicked the new **Check Localrent →** CTA with a real mouse click. The page fired one GA4 `affiliate_click` with `partner=localrent`, `partner_name=Localrent Cars`, `link_url=https://localrent.tpk.lu/YI6tdTTl`, `page_path=/renting-cars-montenegro-greece-georgia-safety`. The GA4 collect request in the browser resource timing contained `en=affiliate_click` and `ep.partner=localrent`.

A second real click on **Check EconomyBookings →** produced `partner=economybookings` with the same `page_path`. Internal links fire no event by design. The event is live end to end, not just queued.

## 5. Sitemap and indexation

- Sitemaps API: `https://bookmethat.com/sitemap.xml` is registered, last submitted 2026-12-08, **75 URLs**, 0 warnings, 0 errors, not pending.
- GSC indexed count for the sitemap: **0**. That is expected this early and is the main thing to watch; submit alone does not index a site.
- All 10 money pages are 200, self-canonical, and in the sitemap (verified before this baseline).

## 6. Internal links

All 10 money pages have inbound internal links from related pages (counts from the built HTML):

| Page | Inbound internal links |
|---|---|
| /best-esim-japan | 19 |
| /car-rental | 20 |
| /localrent-cars-review-no-credit-card-deposits | 14 |
| /discovercars-vs-localrent-vs-economybookings | 9 |
| /localrent-georgia-tbilisi-car-rental-reviews-model | 8 |
| /renting-cars-montenegro-greece-georgia-safety | 7 |
| /localrent-car-hire-secrets-balkans-georgia | 5 |
| /best-esim-europe | 7 |
| /best-esim-usa | 5 |
| /best-esim-italy | 32 |

The four Tier 1 pages are covered with 9–20 inbound links each. The two new Tier 2 quick-verdict blocks also add a link from each to the broker comparison page.

## 7. Changes made in this baseline

1. Replaced the old inline `affiliate_click` handler with the single `OutboundClickTracker` component, firing `affiliate_click` for `/go/` and direct partner links.
2. Added a quick-verdict CTA block with Localrent + EconomyBookings and a comparison-page link to:
   - `/localrent-georgia-tbilisi-car-rental-reviews-model`
   - `/renting-cars-montenegro-greece-georgia-safety`
3. The Italy eSIM page already had a quick-verdict table in the working tree; it is included in the build.
4. Rebuilt and regenerated the static pages and sitemap (75 URLs).
5. Re-submitted the sitemap in GSC (HTTP 204).

## 8. How to update this baseline (weekly, 30–45 minutes)

1. Re-run `python3 scripts/gsc_check.py pages` for the current 28-day GSC numbers.
2. Pull GA4 `affiliate_click` counts by `partner` and `page_path` (Explore → Free form).
3. Update `Clicks_28d`, `Bookings`, `Commission`, `Revenue`, `CTR`, and `Position` in the CSV.
4. Apply the plan's three-case diagnosis:
   - impressions but no clicks → title/meta/CTR/position;
   - clicks but no bookings → offer/CTA/price/expectation;
   - neither → indexation/ranking; improve, merge, or retire.
5. Log one action and its expected effect in the Action column.

## 9. Honest status

- Tracking: implemented and built; real-click verification pending.
- Pages: Tier 1 and Tier 2 are built, canonical, in the sitemap, and internally linked.
- Revenue: $0. This is a baseline, not a result.
