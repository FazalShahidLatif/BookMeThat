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

Verified live on 2026-12-08 against https://bookmethat.com with
`python3 scripts/internal_link_audit.py`. The script fetches every URL in the
sitemap, records the internal links on each page, splits inbound links by
whether they sit in a related block (`related-reading`, `bm-related`, or a
"Related guides" line), and checks that every internal target returns 200.

| Page | Tier | Pages linking in | Of those, from a related block | Status |
|---|---|---|---|---|
| /best-esim-japan | T1 | 18 | 14 | 200 |
| /car-rental | T1 | 17 | 14 | 200 |
| /localrent-cars-review-no-credit-card-deposits | T1 | 14 | 13 | 200 |
| /discovercars-vs-localrent-vs-economybookings | T1 | 7 | 3 | 200 |
| /localrent-georgia-tbilisi-car-rental-reviews-model | T2 | 8 | 7 | 200 |
| /renting-cars-montenegro-greece-georgia-safety | T2 | 6 | 5 | 200 |
| /localrent-car-hire-secrets-balkans-georgia | T2 | 5 | 4 | 200 |
| /best-esim-europe | T2 | 7 | 6 | 200 |
| /best-esim-usa | T2 | 5 | 3 | 200 |
| /best-esim-italy | T2 | 26 | 25 | 200 |

All 10 money pages have at least one related inbound link. The weakest is
`/discovercars-vs-localrent-vs-economybookings` with 3 related sources (still
well above the one-link requirement). The audit also found 0 broken internal
targets across the site.

The `/localrent-car-hire-secrets-balkans-georgia` quick-verdict block links to
the broker comparison (`/discovercars-vs-localrent-vs-economybookings`); the
`/best-esim-europe` verdict block instead links to the Saily vs Airalo speed
test, which is the correct comparison for that page.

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

- Tracking: implemented and built; real-click verification passed 2026-12-08, and a returning-visitor consent bug was found and fixed the same day (section 10).
- Pages: Tier 1 and Tier 2 are built, canonical, in the sitemap, and internally linked.
- Revenue: $0. This is a baseline, not a result.

## 10. Weekly update — 2026-12-08

**Window:** 2026-11-08 to 2026-12-05 (28 days, final data). GSC is unchanged from the baseline because the window has not rolled; GA4 is the new signal this week.

**Site totals (GA4, 2026-11-01 to 2026-12-08):** 9 page views, 7 sessions. No `affiliate_click` events in reports yet.

**Money pages:** all 10 still 0 affiliate clicks in the 28-day window. Bookings, commission and revenue are $0 because no affiliate network dashboard numbers have been supplied — these are zeros, not measured earnings.

**What changed this week**

1. Quick-verdict CTA blocks were added to `/localrent-georgia-tbilisi-car-rental-reviews-model` and `/renting-cars-montenegro-greece-georgia-safety` (previous run).
2. Internal links: all 10 money pages have 3–25 related inbound links and 0 broken internal targets (audit script).
3. **Consent fix (this run).** Returning visitors who had already accepted were still measured as "denied" by GA4: the saved choice was never re-applied on load, and the banner only appears when nothing is stored, so they never re-choose. Fixed in `src/App.tsx` (re-apply the saved choice with `gtag('consent','update')` on mount), built, committed `c2a7d82`, pushed and live-verified. A returning visitor with saved consent now sends `pscdl=noapi` (granted) instead of `pscdl=denied`.
4. Affiliate click still fires with partner params after the fix: `en=affiliate_click`, `ep.partner=localrent`, `ep.link_url=https://localrent.tpk.lu/YI6tdTTl`, `ep.link_text=Zero-Deposit Cars →`.

**Verification click (excluded from the dashboard):** one real click on the `/car-rental` ZERO-DEPOSIT CARS CTA on 2026-12-08, used to confirm the fix end to end. It is test traffic and is not counted in `Clicks_28d`.

**GA4 reporting lag:** the Data API still shows no events for 2026-12-08 (only an earlier yesim page view), so the verification click and this week's sessions are not yet in reports. Re-check in 24–48 hours; if `affiliate_click` still does not appear, the problem is on the GA4 side (processing or a data filter), not the site.

**This week's one decision:** `/best-esim-italy` — 150 impressions (most in the eSIM cluster) at position 45.7 with 0 clicks. Title/meta, intro answer and a price/deposit verdict table. Expected: impressions hold, CTR improves.

**Next:** after the consent fix, the next 28-day window should show the first real affiliate clicks if any traffic clicks. If it stays zero, the constraint is traffic volume (9 page views in 38 days), not the offer.

---

## 11. Weekly update — 2026-12-15

**Window:** 2026-11-15 to 2026-12-12 (28 days, final data; GSC lags 2–3 days).
All 12 dashboard rows now carry a read — the two `/flights` pages were "not pulled"
before this run.

**Site totals across the 12 money pages** (GSC `sc-domain:bookmethat.com`, both
hosts aggregated by path):

| Measure | Value |
|---|---|
| Impressions | 2,629 |
| Clicks | 1 |
| CTR | 0.038% |
| Weighted position | 32.5 |
| Pages with zero clicks | 11 of 12 |

Not comparable with the 2026-12-09 note (top-10 pages, 4,039 impressions,
different page set and a different window). This row set is the 12 dashboard
pages only.

**Per page (GSC impressions / clicks / position):**

| Page | Impr | Clicks | Pos |
|---|---:|---:|---:|
| `/best-esim-japan` | 1,209 | 1 | 30.2 |
| `/localrent-cars-review-no-credit-card-deposits` | 276 | 0 | 19.2 |
| `/best-esim-italy` | 224 | 0 | 45.1 |
| `/best-esim-usa` | 209 | 0 | 44.4 |
| `/flight-delay-cancellation-refund-chargeback-guide` | 191 | 0 | 43.6 |
| `/best-esim-europe` | 148 | 0 | 42.7 |
| `/localrent-georgia-tbilisi-car-rental-reviews-model` | 173 | 0 | 26.2 |
| `/discovercars-vs-localrent-vs-economybookings` | 72 | 0 | 13.4 |
| `/localrent-car-hire-secrets-balkans-georgia` | 56 | 0 | 39.9 |
| `/car-rental` | 24 | 0 | 15.2 |
| `/flights` | 34 | 0 | 28.8 |
| `/renting-cars-montenegro-greece-georgia-safety` | 13 | 0 | 34.7 |

Direction vs the previous read: `/best-esim-japan` 1,545→1,209 impressions but
position 40.1→30.2 (the one click held). The eSIM cluster gained impressions
(europe 80→148, italy 170→224, usa 151→209) while positions slipped 25.2→42.7,
45.7→45.1, 42.2→44.4. `/localrent-georgia...` fell 253→173 impressions.

**GA4 (property 514028007, host filter `bookmethat.com`):**

- 2026-11-17 → 2026-12-14: 6 sessions, 5 users, 7 page views.
- 2026-11-01 → 2026-12-14: 8 sessions, 7 users, 10 page views.
- `affiliate_click` events: **0**, on every `page_path` and every `partner`, in
  both windows.

**Bookings / commission / revenue:** 0 in the dashboard. No affiliate network
dashboard numbers have been supplied (Travelpayouts, Localrent, Airalo, AirHelp
etc. merchant dashboards). These are zeros, not measured earnings; they move
only when network numbers are pasted in.

**What the read says — data only.** The three-case diagnosis is on the review
card; this is the evidence it starts from:

- *Impressions, no clicks:* 11 of 12 pages. The cluster sits at position 13–45
  with a single click on 2,629 impressions. That is the plan's first case
  (title/meta/CTR or ranking), not an offer problem.
- *Clicks, no bookings:* 1 click sitewide, on `/best-esim-japan`. There is no
  bookings data to compare it with, so this case cannot be judged yet.
- *Neither:* does not apply to any row — every page has impressions except the
  two `/flights` pages at 34 and 191, which are visible and simply low-volume.

**Tracking integrity — two things to settle before the next read**

1. `affiliate_click` is 0, yet the 2026-12-08 verification click was confirmed
   at the network level (`en=affiliate_click`, `ep.partner=localrent`). Either
   the event is not reaching GA4 reports, or the visitor had analytics denied.
   The site starts with `analytics_storage: 'denied'` (`index.html:75`,
   `src/App.tsx:3110`) and grants only after the banner is accepted, so a zero
   can mean "not measured" as easily as "no clicks". `Clicks_28d = 0` must be
   read as *not recorded*, not *proven zero*, until a consent-accepting test
   click shows up in a report.
2. The OAuth token at `C:/Users/accts/AppData/Local/hermes/google_token.json`
   now fails refresh with `invalid_grant`, so `scripts/google_report.py` and
   `scripts/ga4_affiliate_check.py` cannot run. This read used the BookMeThat
   service account (`scripts/bmt_ga4_dashboard.py`, works). Re-authorizing the
   OAuth token would restore the two older scripts; the service-account path is
   the reliable one and is what the dashboard update uses.

**Also noted:** GSC's sitemap report still shows 75 submitted / 0 indexed. The
pages are ranking at positions 13–45, so that figure is the sitemap-report
count, not the real index state. Flagged, not acted on.

**Decision this week:** none. One click on 2,629 impressions does not justify a
page change. The next action belongs to the review card (diagnosis) and the
one-money-page card (single CTA/offer fix).

**Next:** re-pull on the 2026-12-22 window, which is the first full window
after the 2026-12-09 `/flights` and eSIM/CTA changes.
