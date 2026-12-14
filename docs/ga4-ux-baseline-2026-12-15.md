# BookMeThat — GA4 Engagement Baseline and UX Diagnosis

**Date:** 2026-12-15
**Key:** `ux-baseline`
**Repo:** `C:/Users/accts/bookmethat-repo`
**Live site:** https://bookmethat.com
**GA4 property:** `514028007` (bookmethat.com)
**Data stream:** `G-W3YTBFV1LS`
**GA4 windows:** 90 days `2026-09-16 → 2026-12-14`; 28 days `2026-11-17 → 2026-12-14`; 7 days `2026-12-08 → 2026-12-14`
**Host filter:** `hostName` contains `bookmethat.com`
**Credentials (not printed):** BookMeThat service account, `C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json`
**Scripts:** `scripts/ga4_ux_probe.py`, `scripts/ga4_ux_baseline.py`, `scripts/ga4_ux_top10.py`, `scripts/ga4_ux_flags.py`, `scripts/print_ux_summary.py`, `scripts/inspect_dist_pages.py`
**Raw data:** `docs/ga4-ux-raw-2026-12-15.json`; top-10 table `docs/ga4-ux-top10-2026-12-15.csv`; 3+ session page list `docs/ga4-ux-low-engagement-2026-12-15.csv`

**Read this first:** this is a baseline, not a verdict. The 90-day window has 135 sessions and 187 page views. The last 28 days have 6 sessions and 7 page views. At that volume, almost every page-level rate is a handful of people, and a 0% or 100% bounce rate is an artifact of the sample, not a user behaviour finding. The useful outputs are the page list, the direction of the differences, and the measurement fixes. Bounce rate is diagnostic, not a ranking score; a quick answer can be a good bounce. The action to measure is the affiliate click or the booking, not time on page.

---

## 1. What the numbers say

### 1.1 Totals

| Window | Sessions | Users | Page views | Bounce rate | Avg session duration | Engagement rate | Events / session | Views / session |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 7 days (2026-12-08 → 12-14) | 2 | 1 | 2 | 0.0% | 440.6s | 100.0% | 4.00 | 1.00 |
| 28 days (2026-11-17 → 12-14) | 6 | 5 | 7 | 0.0% | 181.5s | 100.0% | 5.17 | 1.17 |
| 90 days (2026-09-16 → 12-14) | 135 | 129 | 187 | 71.9% | 21.1s | 28.1% | 4.73 | 1.39 |

The 90-day row is the only one with a usable sample. The recent rows are tiny: 6 sessions in 28 days and 2 in 7 days. Their 0% bounce and 100% engagement are not evidence that the site suddenly became engaging; they mean every one of those few sessions produced an engagement event (a 10-second+ engagement or an interaction). The 181.5s and 440.6s averages are also driven by one or two long sessions.

Traffic is also channel-skewed. Over 90 days:

| Session default channel group | Sessions | Share | Engagement rate | Avg session duration |
|---|---:|---:|---:|---:|
| Direct | 117 | 86.7% | 25.6% | 16.7s |
| Organic Search | 15 | 11.1% | 46.7% | 58.5s |
| Organic Social | 1 | 0.7% | 100.0% | 16.4s |
| Referral | 1 | 0.7% | 0.0% | 0.0s |
| Unassigned | 1 | 0.7% | 0.0% | 0.0s |

Direct is 86.7% of sessions. Organic Search is only 15 sessions in 90 days, but those sessions are more engaged (46.7% engagement, 58.5s average) than Direct (25.6%, 16.7s). That is the closest thing to a positive signal in the data: when people arrive from search, they stay and read. The site does not yet get enough search sessions to act on at scale.

Landing pages show the same pattern. The home page is the landing page for 41 sessions (30.4% of all sessions) with 71 page views, 53.7% bounce, 19.4s average, 46.3% engagement and 5.02 events per session. `/best-esim-usa` is the landing page for 8 sessions with 15 page views, 37.5% bounce, 13.7s, 62.5% engagement and 5.5 events per session. `/viator-vs-getyourguide-vs-klook` is the landing page for 6 sessions, all 6 page views, 100% bounce, 2.93s and 0% engagement.

### 1.2 Why the recent window is near-empty — two separate explanations

There are two reasons the last 28 days can look like this, and they need to be separated before any UX conclusion is drawn:

1. **Real traffic collapse.** The site may simply have had almost no visitors in the last month.
2. **Consent/tracking coverage.** The site starts with analytics storage denied. `index.html` (lines 70–80) sets `analytics_storage: denied` by default, and `src/App.tsx` (lines 41–66) only re-applies a saved choice; the banner appears after 1.5 seconds when nothing is saved. A visitor who never clicks accept — or who chooses "Reject Non-Core" — is not measured in behaviour reports. If the recent drop coincides with a consent-banner change, a cookie-clearing change, or a rollout where more visitors reject, GA4 will show near-zero even when the site is getting traffic.

I cannot tell which from GA4 alone. The next step is a consent-acceptance count (how many visitors accept vs reject, from the banner event or server logs) and a fresh test pageview with cookies accepted. Until then, treat the 28-day near-zero as a data-coverage warning, not as proof that traffic disappeared.

### 1.3 Event inventory and the affiliate-click gap

Over 90 days the event inventory is: `page_view` 187, `session_start` 135, `first_visit` 127, `scroll` 99, `user_engagement` 63, `click` 28. There is no `affiliate_click` event anywhere in the 90-day or 28-day data. The 28-day window has only `user_engagement` 10, `page_view` 7, `session_start` 6, `first_visit` 5, `scroll` 3.

The generic `click` events are not affiliate clicks. In 90 days they total 28: 12 on `/localrent-cars-review-no-credit-card-deposits`, 6 on `/safetywing-vs-world-nomads-heymondo`, 5 on `/discovercars-vs-localrent-vs-economybookings`, and 5 on `/esim`. Those are likely internal CTA/link clicks. There are no `affiliate_click` rows in either window, so the site cannot currently report affiliate clicks at all. This is the same blocker the 2026-12-15 monetization diagnosis found: 0 affiliate events across 6 sessions, with an unresolved consent/event-delivery question.

This matters for the UX work: until `affiliate_click` is proven to fire and reach reporting, page engagement can be measured but the money action cannot.

---

## 2. Top 10 pages by sessions (90 days)

`averageEngagementTime` is not a valid metric in this property's Data API (the API rejects it with "Did you mean engagementRate? Field averageEngagementTime is not a valid metric"). The engagement-time measure used here is **average session duration**, the page-level duration the API does expose. It is not the same as "time on page" — it is the average session duration associated with the page. Scroll depth is measured as the number of `scroll` events (GA4 enhanced measurement fires at 90% depth) per session; it is a 90%-reach proxy, not a distribution of scroll depths.

| Page | Sessions | Users | Views | Views / session | Bounce | Avg session | Engagement | Events / session | Scroll events (90d) | Scroll / session | Desktop sessions | Mobile sessions | Smart TV sessions |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 50 | 46 | 57 | 1.14 | 48.0% | 24.0s | 52.0% | 3.54 | 18 | 0.36 | 37 | 5 | 8 |
| `/best-esim-usa` | 13 | 13 | 23 | 1.77 | 23.1% | 11.3s | 76.9% | 4.31 | 7 | 0.54 | 9 | 5 | 1 |
| `/luggage-storage-radical-storage-guide` | 7 | 7 | 10 | 1.43 | 42.9% | 9.5s | 57.1% | 4.00 | 6 | 0.86 | 4 | 2 | 1 |
| `/viator-vs-getyourguide-vs-klook` | 6 | 6 | 6 | 1.00 | 100.0% | 2.9s | 0.0% | 3.50 | 3 | 0.50 | 1 | 1 | 4 |
| `/esim` | 5 | 5 | 5 | 1.00 | 20.0% | 7.4s | 80.0% | 4.00 | 1 | 0.20 | 1 | 2 | 2 |
| `/car-rental` | 5 | 5 | 4 | 0.80 | 40.0% | 20.6s | 60.0% | 2.80 | 1 | 0.20 | 3 | 1 | 1 |
| `/discovercars-vs-localrent-vs-economybookings` | 4 | 4 | 3 | 0.75 | 75.0% | 6.3s | 25.0% | 4.50 | 2 | 0.50 | 3 | 0 | 1 |
| `/yesim-mobile-deep-dive-review-unlimited-data` | 3 | 3 | 5 | 1.67 | 33.3% | 24.1s | 66.7% | 6.00 | 3 | 1.00 | 2 | 0 | 1 |
| `/localrent-car-hire-secrets-balkans-georgia` | 3 | 3 | 3 | 1.00 | 100.0% | 4.0s | 0.0% | 4.33 | 2 | 0.67 | 2 | 0 | 1 |
| `/localrent-cars-review-no-credit-card-deposits` | 3 | 3 | 3 | 1.00 | 33.3% | 5.4s | 66.7% | 6.00 | 1 | 0.33 | 1 | 1 | 1 |

Four more pages sit on a 3-session tie at 11th–14th: `/localrent-georgia-tbilisi-car-rental-reviews-model` (3 sessions, 33.3% bounce, 66.7% engagement, 3.0s), `/planner` (3 sessions, 66.7% bounce, 33.3% engagement, 7.2s), `/safetywing-vs-world-nomads-heymondo` (3 sessions, 33.3% bounce, 66.7% engagement, 4.1s), and `/ultimate-global-travel-connectivity-blueprint` (3 sessions, 100% bounce, 0.0% engagement, 3.0s). They are in the 3+ session CSV.

### 2.1 What the top 10 shows

- **`/best-esim-usa` is the strongest page.** 13 sessions, 23 views (1.77 views/session), 23.1% bounce, 76.9% engagement, 11.3s average, 4.31 events/session, 7 scroll events (0.54 per session). It is the only page in the top 10 with bounce under 30% and engagement above 75%. This is the page to copy as the template.
- **`/` is the largest page by a wide margin.** 50 sessions (37.0% of all 90-day sessions) but only 57 views (1.14 per session), 48% bounce, 52% engagement, 24.0s average, 3.54 events/session, 18 scroll events (0.36 per session). It carries 18.2% of all page views (57 of 187) and 18.2% of all scroll events (18 of 99). It is the site's front door and its biggest single-source of both traffic and bounces.
- **`/luggage-storage-radical-storage-guide` is the second-most-engaged substantial page.** 7 sessions, 10 views, 42.9% bounce, 57.1% engagement, 9.5s, 6 scroll events (0.86 per session — the highest scroll-per-session in the top 10). It is a 1,247-word page; the engagement is not a thin-content artefact.
- **`/viator-vs-getyourguide-vs-klook` and `/localrent-car-hire-secrets-balkans-georgia` are the clearest low-engagement pages.** Both have 100% bounce, 0% engagement, and short averages (2.9s and 4.0s). `/viator` has 6 sessions and 3 scroll events; the secrets page has 3 sessions and 2 scroll events. They are 1,093 and 1,457 words respectively in the built page, so the problem is not missing content — it is what happens before the content is read.
- **`/esim` and `/car-rental` have low views per session (1.00 and 0.80) but decent engagement** (80% and 60%). They are single-page stops; the site is not routing those visitors onward.
- **The device split is directional, not additive.** For `/`, desktop has 37 sessions (59.5% bounce, 28.0s), mobile 5 (0.0% bounce, 30.9s), and smart TV 8 (25.0% bounce, 1.66s). For `/best-esim-usa`, desktop 9 (22.2%, 12.0s), mobile 5 (0.0%, 7.1s), smart TV 1 (100%, 3.57s). The "smart tv" category is anomalous: it has 8 sessions on the home page but a 1.66s average, which looks like TV browsers, embedded webviews or bots rather than readers. It should be excluded from UX conclusions until it is identified. Mobile and desktop are too small (5 and 9 sessions on the strongest page) to support separate mobile/desktop strategies yet.

---

## 3. High-traffic / low-engagement pages

A page is flagged when it has 3+ sessions in 90 days **and** either engagement rate below 40% or bounce rate at/above 75%. Five of the 14 pages with 3+ sessions meet that test:

| Page | Sessions | Views | Views / session | Bounce | Engagement | Avg session | Events / session |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/viator-vs-getyourguide-vs-klook` | 6 | 6 | 1.00 | 100.0% | 0.0% | 2.9s | 3.50 |
| `/discovercars-vs-localrent-vs-economybookings` | 4 | 3 | 0.75 | 75.0% | 25.0% | 6.3s | 4.50 |
| `/localrent-car-hire-secrets-balkans-georgia` | 3 | 3 | 1.00 | 100.0% | 0.0% | 4.0s | 4.33 |
| `/planner` | 3 | 3 | 1.00 | 66.7% | 33.3% | 7.2s | 3.67 |
| `/ultimate-global-travel-connectivity-blueprint` | 3 | 3 | 1.00 | 100.0% | 0.0% | 3.0s | 3.33 |

The other 9 pages with 3+ sessions are not low-engagement by these thresholds: `/`, `/best-esim-usa`, `/luggage-storage...`, `/esim`, `/car-rental`, `/yesim-mobile...`, `/localrent-cars-review...`, `/localrent-georgia...`, and `/safetywing...`.

The low-engagement pages are all substantial built pages (1,093–1,457 words), so this is not a thin-content problem. It is a "the visitor does not get to the answer, or the page ends without a next step" problem. `/viator` and the Localrent secrets page are the strongest candidates because they combine 100% bounce with 0% engagement and short sessions; `/discovercars` is close behind at 75% bounce and 25% engagement.

---

## 4. Scroll depth and the 90% proxy

Over 90 days there are 99 `scroll` events across 53 page paths. That is 52.9% of the 187 page views and 73.3% of the 135 sessions. The top scroll contributors are:

| Page | Scroll events (90d) | Sessions | Scroll per session |
|---|---:|---:|---:|
| `/` | 18 | 50 | 0.36 |
| `/best-esim-usa` | 7 | 13 | 0.54 |
| `/luggage-storage-radical-storage-guide` | 6 | 7 | 0.86 |
| `/planner` | 3 | 3 | 1.00 |
| `/viator-vs-getyourguide-vs-klook` | 3 | 6 | 0.50 |
| `/yesim-mobile-deep-dive-review-unlimited-data` | 3 | 3 | 1.00 |
| `/cheap-regional-esim-southeat-asia-europe` | 2 | 2 | 1.00 |
| `/discovercars-vs-localrent-vs-economybookings` | 2 | 4 | 0.50 |
| `/faq` | 2 | 2 | 1.00 |
| `/gettransfer-airport-chauffeurs-bidding-guide` | 2 | 2 | 1.00 |
| `/international-ground-logistics-car-rental-transfers` | 2 | 2 | 1.00 |
| `/localrent-car-hire-secrets-balkans-georgia` | 2 | 3 | 0.67 |
| `/localrent-georgia-tbilisi-car-rental-reviews-model` | 2 | 3 | 0.67 |
| `/road-trip-budget-car-scooter-rental-comparison` | 2 | 2 | 1.00 |
| `/smart-jetsetter-booking-savings-compensation-playbook` | 2 | 2 | 1.00 |
| `/travelpayouts-operational-blueprint` | 2 | 2 | 1.00 |
| `/ultimate-global-travel-connectivity-blueprint` | 2 | 3 | 0.67 |
| `/utm` | 2 | 2 | 1.00 |
| all other pages | 1 each | 1 each | 1.00 |

The 28-day window has 3 scroll events, all on one page (the raw snapshot has one row). That is too few to interpret.

Two cautions: the `scroll` event is a 90%-depth event, not a depth distribution, so it cannot tell you whether people read 50% or 95% of a page; and a page with a short layout may fire it once per visitor while a long page may fire once per session. It is a reach proxy, not a time-on-page measure. `/yesim`, `/planner`, `/faq`, and several 2-session pages show 1.00 scroll per session because they have only one session and one scroll; that is not a stable rate.

---

## 5. Mobile vs desktop

The device dimension is available at page level, but the sample is too small for a mobile/desktop strategy. The useful rows for the top 10:

| Page | Desktop sessions (bounce / avg) | Mobile sessions (bounce / avg) | Smart TV sessions (bounce / avg) |
|---|---|---|---|
| `/` | 37 (59.5% / 28.0s) | 5 (0.0% / 30.9s) | 8 (25.0% / 1.66s) |
| `/best-esim-usa` | 9 (22.2% / 12.0s) | 5 (0.0% / 7.1s) | 1 (100% / 3.57s) |
| `/luggage-storage...` | 4 (25.0% / 12.0s) | 2 (50.0% / 6.6s) | 1 (100% / 5.39s) |
| `/viator-vs-getyourguide-vs-klook` | 1 (100% / 0.0s) | 1 (100% / 5.03s) | 4 (100% / 3.13s) |
| `/esim` | 1 (0.0% / 19.5s) | 2 (0.0% / 7.1s) | 2 (50.0% / 1.57s) |
| `/car-rental` | 3 (33.3% / 32.2s) | 1 (100% / 3.94s) | 1 (0.0% / 2.13s) |
| `/discovercars...` | 3 (66.7% / 6.4s) | 0 | 1 (100% / 5.74s) |
| `/yesim-mobile...` | 2 (0.0% / 33.9s) | 0 | 1 (100% / 4.41s) |
| `/localrent-car-hire-secrets...` | 2 (100% / 3.29s) | 0 | 1 (100% / 5.53s) |
| `/localrent-cars-review...` | 1 (0.0% / 4.0s) | 1 (0.0% / 9.3s) | 1 (100% / 2.75s) |

The only defensible reading: desktop carries the bulk of the home-page traffic (37 of 50) and has the higher bounce (59.5% vs 0.0% on the 5 mobile sessions), while the smart TV rows are anomalous and should be quarantined. Mobile has better rates on the pages where it appears, but 5 sessions on the home page and 5 on `/best-esim-usa` is not a mobile finding. Re-run this split once the site has 100+ sessions per device before acting on it.

---

## 6. Top 3 UX hypotheses, tied to specific pages

Each hypothesis is a guess about the cause, with the page evidence and a test that could falsify it. None of them should be implemented as a blanket site change; each is scoped to the page named, and each is measured on the 2026-12-22 window or the next 28 days with a larger sample.

### Hypothesis 1 — The homepage asks for too many decisions at once

**Pages:** `/` (50 sessions, 48% bounce, 24.0s, 18 scroll events), with the device split showing 37 desktop sessions at 59.5% bounce and 5 mobile sessions at 0% bounce.

**Evidence:** The live homepage is a 25,998px-tall page with 330 links and 40 buttons, and the body opens with a global header, a language switcher, a "SAVE UP TO 40%" promise, a featured eSIM card, "Plan the whole trip" links, a flight-compensation claim, a zero-deposit car-rental comparison, a diagnostic challenge, a coupon-code block, a CDN node simulator, and an affiliate-silo navigation. The prerendered homepage has a different H1 ("Plan a Cheaper, Smarter Trip") from the live H1 ("Direct Travel Deals & Promo Code Vault."), which is itself a consistency issue to check. The page carries 18 of the site's 99 scroll events but only 57 page views, so it is not being read deeply per visit.

**Hypothesis:** A visitor arriving from search or direct lands on a portal with at least four competing offers (eSIM, car rental, flight compensation, coupon vault) plus a consent banner that appears after 1.5 seconds. The first screen does not answer "what should I do first?" Desktop visitors, who make up most of the home-page traffic, leave before the secondary offers; the small mobile sample that does engage stays longer. The 48% home-page bounce is the aggregate of that split.

**Test:** Reduce the first screen to one primary action (e.g. "Find a cheap eSIM for your destination") with two secondary links (car rental, flight compensation) below it. Move the cookie banner to a non-blocking bar or delay it until after the first interaction. Keep the rest of the page intact. Measure 14 days: home-page bounce, scroll events, views/session, and `affiliate_click` on `/best-esim-usa` and `/car-rental`. Falsified if bounce does not fall and scroll/engagement do not move.

**Do not** change the page title or meta in this test; the hypothesis is about the first screen, not the snippet.

### Hypothesis 2 — Comparison pages lead with a matrix instead of an answer

**Pages:** `/viator-vs-getyourguide-vs-klook` (6 sessions, 100% bounce, 2.9s, 0% engagement, 3 scroll events) and `/discovercars-vs-localrent-vs-economybookings` (4 sessions, 75% bounce, 6.3s, 25% engagement, 2 scroll events).

**Evidence:** Both built pages are long and specific — the Viator page is 1,093 words with the exact title "Viator vs GetYourGuide vs Klook 2026: Tour Pricing, Cancellation & Skip-the-Line Access"; the DiscoverCars page is 1,170 words with "Which Car Broker Is Safest in 2026?" in the H1. Both live-render the correct H1 and article body in the browser. Yet both have near-zero engagement and 1.00 or 0.75 views per session. The Viator page has 4 smart TV sessions and only 1 desktop + 1 mobile session; the DiscoverCars page has 3 desktop sessions and no mobile sessions.

**Hypothesis:** The comparison is presented as a table/matrix that requires the reader to scan several columns, and the direct answer ("which one should I choose for this trip") is not in the first screen or the first 100 words. A visitor who wants a quick answer leaves before the table; a visitor who is willing to read stays, which is why the 25% engagement on DiscoverCars is not zero. The Viator page's 100% bounce may also be partly the 4-session smart TV segment, which is anomalous; the desktop and mobile rows are 1 session each, so the 100% is not stable.

**Test:** Add a 3-bullet "short answer" box immediately under the H1 (one line per marketplace: best for X, price/cancellation note, who it is not for), plus a "best for" line and a single primary CTA. Keep the full comparison table below it. Measure 14 days: scroll events, engagement rate, views/session, and `click` events on the page. Falsified if the short-answer box does not increase scroll or the page's engagement rate.

**Caveat:** With 6 and 4 sessions, this test is directional. Do not conclude the comparison format is wrong until the page has 30+ sessions.

### Hypothesis 3 — How-to and "secrets" pages end without a next step

**Pages:** `/localrent-car-hire-secrets-balkans-georgia` (3 sessions, 100% bounce, 4.0s, 0% engagement, 2 scroll events), `/planner` (3 sessions, 66.7% bounce, 7.2s, 33.3% engagement), and `/ultimate-global-travel-connectivity-blueprint` (3 sessions, 100% bounce, 3.0s, 0% engagement).

**Evidence:** The Localrent secrets page is 1,457 words and its H1 is a specific promise ("Renting Under-$20 Cars in Montenegro, Greece & Georgia"). It has 2 scroll events across 3 sessions and 0% engagement. `/planner` has 3 sessions, 3 page views, 66.7% bounce, 33.3% engagement and 3.67 events/session. `/ultimate-global` has 3 sessions, 3 page views, 100% bounce, 0% engagement and 3.33 events/session. These pages answer a query and then stop; the site does not show a clear next page or an affiliate next step in the data.

**Hypothesis:** The content satisfies the immediate query, but the page has no contextual next-step card (a related comparison, a calculator, or a relevant affiliate offer) near the end or after the answer. A visitor who got what they came for leaves without clicking, and a visitor who did not get it leaves because the next step is not obvious. The 100% bounce on the secrets and ultimate-global pages is consistent with "answer received, nothing to click"; the 66.7% bounce on `/planner` is consistent with a partial answer.

**Test:** Add one contextual next-step card at the end of each page: one related page link and one relevant affiliate CTA, both below the final answer and above the footer. Do not add a generic "related posts" block. Measure 14 days: scroll events, engagement rate, `click` events, and `affiliate_click` (once tracking is proven). Falsified if the next-step card does not increase scroll or clicks.

**Caveat:** These pages have 3 sessions each. The hypothesis is plausible from the page structure and the zero engagement, but the sample cannot prove causation. Run it on one page first (the Localrent secrets page), then scale.

---

## 7. What must be fixed before any of this becomes actionable

1. **Prove `affiliate_click` end to end.** Make one test click with cookies accepted, then confirm the event appears in GA4 within 48 hours. If it does not, the event path or consent gate is broken, and every conversion number on the site is unreadable. This is the same blocker as the 2026-12-15 monetization diagnosis.
2. **Measure consent acceptance.** Add or read a banner event (accept / reject) so the GA4 coverage can be compared with actual visitors. Without it, a near-zero 28-day window cannot be distinguished from a tracking outage.
3. **Get the affiliate network numbers.** Bookings, commission and revenue stay at zero until someone pastes the network reports. That is a data gap, not a result.
4. **Quarantine the "smart tv" device category.** It has 8 home-page sessions with a 1.66s average. Identify whether it is TV browsers, embedded webviews or bots; if it is not human readers, exclude it from UX conclusions.
5. **Fix the homepage H1 inconsistency.** The prerendered homepage has "Plan a Cheaper, Smarter Trip"; the live browser shows "Direct Travel Deals & Promo Code Vault." Decide which one is canonical and make the prerendered and live pages match. This is an SEO/consistency issue, not an engagement finding, but it affects what the search result and the first screen promise.
6. **Re-run the 28-day split when the site has 100+ sessions per device.** The current mobile/desktop rows are too small to act on.

---

## 8. Ordered actions for the next 28 days

One change per item, each judged on the 2026-12-22 window or the next full 28 days.

1. **Tracking test first.** Prove `affiliate_click` with a consent-accepting test click. If it does not appear in GA4 within 48 hours, stop and fix the event path before any CTA or page test. This is a prerequisite, not a page change.
2. **Hypothesis 1 on `/`.** One primary hero action, two secondary links, non-blocking banner. Measure home bounce, scroll, views/session, and affiliate clicks on the two money pages. Do not change the title.
3. **Hypothesis 2 on `/viator-vs-getyourguide-vs-klook` first.** Add the short-answer box and best-for line; keep the table. Then repeat on `/discovercars...` only if the first page shows a lift. Measure scroll, engagement, views/session, and `click` events.
4. **Hypothesis 3 on `/localrent-car-hire-secrets-balkans-georgia` first.** Add one contextual next-step card (one related page + one affiliate CTA). Then `/planner` and `/ultimate-global` only if the first page shows a lift. Measure scroll, engagement, `click` events, and affiliate clicks.
5. **Do not touch the page 3+ money pages** (Italy, USA, Europe, the Balkans secrets page at position 39.9, Montenegro) this cycle. They need ranking work, and a UX change there will be confounded with a ranking change.
6. **Ask for the network numbers and the consent-acceptance count.** Both are data gaps. Until they arrive, the zeros are placeholders.

**Do not** add another per-page CTA across the site. The top 10 already has CTAs on most pages; at 135 sessions there is no power to tell whether another one helps.

---

## 9. What I did not change

No page edits, no CTA additions, no title rewrites, no build, no deploy. The previous three weeks already changed six pages with no measurable effect, and 135 sessions over 90 days cannot justify another broad change. The three hypotheses above are scoped tests, each with a falsification condition, and the first action is a tracking test, not a page edit.

---

## 10. Reproduce

```bash
cd /c/Users/accts/bookmethat-repo

# Raw pull (90d / 28d / 7d totals, page-level, device x page, scroll, affiliate_click, click, landing, channel)
python3 scripts/ga4_ux_baseline.py

# Top-10 table with scroll and device columns
python3 scripts/ga4_ux_top10.py

# 3+ session pages and the low-engagement flags
python3 scripts/ga4_ux_flags.py

# Human-readable summary of the raw JSON
python3 scripts/print_ux_summary.py

# Prerendered page title/H1/word-count check
python3 scripts/inspect_dist_pages.py "" viator-vs-getyourguide-vs-klook discovercars-vs-localrent-vs-economybookings localrent-car-hire-secrets-balkans-georgia best-esim-usa
```

Credentials: BookMeThat service account, `C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json`. The old OAuth token at `C:/Users/accts/AppData/Local/hermes/google_token.json` still fails refresh with `invalid_grant`; the service-account path is the one that works.

**Honest status:** the 90-day baseline is real and reproducible; the 28-day near-zero is a data-coverage warning as much as a traffic finding; the top 10 and the five low-engagement pages are listed; the three hypotheses are scoped and falsifiable; no site was changed.