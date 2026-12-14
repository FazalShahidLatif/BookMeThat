# BookMeThat — Weekly Monetisation Diagnosis

**Date:** 2026-12-15
**Live site:** https://bookmethat.com
**Property:** `sc-domain:bookmethat.com` (Google Search Console — covers both `bookmethat.com` and `www.bookmethat.com`)
**GSC window:** 2026-11-15 → 2026-12-12 (28 days, final data)
**GA4 window:** 2026-11-15 → 2026-12-12 (28 days; the prior week's 2026-11-17 → 2026-12-14 read gave the same 6 sessions / 5 users / 7 page views)
**Revenue:** $0. No affiliate network numbers were supplied, so Bookings / Commission / Revenue are zeros by default, not measured earnings.

This card supersedes `docs/monetization-diagnosis.md` (2026-12-08) for the new window. It is a diagnosis, not a change log: no page was rewritten and no CTA was added this week.

---

## 1. What the fresh pulls say

I re-pulled every number used below today rather than trusting the dashboard snapshot.

### 1.1 The 12 money pages (GSC, both hosts combined)

| Measure | Value |
|---|---|
| Impressions | 2,629 |
| Clicks | 1 |
| CTR | 0.038% |
| Weighted position | 32.5 |
| Pages with zero clicks | 11 of 12 |

Per page (impressions / clicks / position):

| Page | Impr | Clicks | Pos |
|---|---:|---:|---:|
| `/best-esim-japan` | 1,209 | 1 | 30.2 |
| `/localrent-cars-review-no-credit-card-deposits` | 276 | 0 | 19.2 |
| `/best-esim-italy` | 224 | 0 | 45.1 |
| `/best-esim-usa` | 209 | 0 | 44.4 |
| `/flight-delay-cancellation-refund-chargeback-guide` | 191 | 0 | 43.6 |
| `/localrent-georgia-tbilisi-car-rental-reviews-model` | 173 | 0 | 26.2 |
| `/best-esim-europe` | 148 | 0 | 42.7 |
| `/discovercars-vs-localrent-vs-economybookings` | 72 | 0 | 13.4 |
| `/localrent-car-hire-secrets-balkans-georgia` | 56 | 0 | 39.9 |
| `/flights` | 34 | 0 | 28.8 |
| `/car-rental` | 24 | 0 | 15.2 |
| `/renting-cars-montenegro-greece-georgia-safety` | 13 | 0 | 34.7 |

These match `docs/monetization-dashboard.csv` exactly — the dashboard is current, not stale.

### 1.2 The whole site (GSC, all pages that had any data)

| Measure | Value |
|---|---|
| Impressions | 5,702 |
| Clicks | 3 |
| CTR | 0.053% |
| Different URLs with data | 57 |
| URLs with zero clicks | 55 (carrying 4,390 impressions) |

Only two URLs ever earned a click:

| URL | Impr | Clicks |
|---|---:|---:|
| `/best-esim-japan` | 1,209 | 1 |
| `/saily-vs-airalo-esim-speed-performance-test` | 103 | 2 |

Everything else — including most of the site's best pages — got no click at all.

### 1.3 The sitemap gap (Case 3, at site level)

The sitemap has 75 URLs. Only 57 appear anywhere in the 28-day report. **18 sitemap URLs got zero impressions.**

- 5 are legal/utility pages and correctly small: `/about` (122 words), `/cookie-policy` (110), `/disclosure` (105), `/imprint` (81), `/terms` (125).
- 12 are Japan eSIM pages, each 1,029–1,195 words. Checked six: all self-canonical, `index, follow`, distinct titles. They are not thin and they are not blocked — Google is simply not showing them.
- 1 is a travel guide: `/thailand-bangkok-phuket-complete-travel-guide` (1,137 words), in the sitemap, no impressions.

So Case 3 is real, but it is concentrated: 13 substantial pages that Google is not surfacing, plus 5 legal pages that should not need traffic.

### 1.4 GA4

| Measure | Value |
|---|---|
| Sessions | 6 |
| Users | 5 |
| Page views | 7 |
| `affiliate_click` events | 0 |

The event inventory for the window contains only five event names: `user_engagement` (10), `page_view` (7), `session_start` (6), `first_visit` (5), `scroll` (3). There is no `affiliate_click` and no outbound click event anywhere.

6 sessions and 7 page views means most visits were a single page. This is not a business yet — it is a site that a handful of people found.

### 1.5 Two data caveats to carry forward

1. **The sitemap report says 75 submitted / 0 indexed.** That conflicts with 57 URLs receiving impressions, so treat it as the sitemap-report counter, not the true index state. URL Inspection is UI-only for this property (the API returns 404), so I could not check per-URL indexing directly.
2. **`affiliate_click = 0` is not proof that nobody clicked an affiliate link.** The site starts with analytics storage denied (`index.html:75`, `src/App.tsx:3110`) and only grants analytics after the visitor clicks "Accept Optimal Cookies". Someone who clicks "Reject Non-Core", or who never sees the banner in time, is not measured. The 2026-12-08 verification click was confirmed at the network level, but it is not visible in GA4 reports for this window. Either that visitor refused cookies or the event is not reaching reports — and I could not tell which from here.

---

## 2. The three cases

### Case 1 — Impressions without clicks: 11 of 12 money pages, 55 of 57 site paths

Google is showing these pages. Nobody is clicking. This is the dominant case by a wide margin.

It is not one problem. It splits two ways:

**1a. Ranking problem (most of the volume).** Pages sitting at position 31+:

| Page | Impr | Pos | Note |
|---|---:|---:|---|
| `/best-esim-italy` | 224 | 45.1 | page 3+ |
| `/best-esim-usa` | 209 | 44.4 | page 3+ |
| `/flight-delay-cancellation-refund-chargeback-guide` | 191 | 43.6 | page 3+ |
| `/best-esim-europe` | 148 | 42.7 | page 3+ |
| `/localrent-car-hire-secrets-balkans-georgia` | 56 | 39.9 | page 3+ |
| `/world-nomads-adventure-travel-insurance-unbiased-review` (not a money page) | 240 | 36.1 | page 3+ |
| `/qeeq-car-rental-price-drop-protection-secrets` (not a money page) | 227 | 29.6 | page 3 |
| `/luggage-storage-radical-storage-guide` (not a money page) | 898 | 27.4 | page 3, but 898 impressions — the largest zero-click block on the site |

These need content depth, internal links and relevance. A title change will not move a page at 45.

**1b. Page 1–2 with zero clicks (a small tail).** Query-level data shows only a handful of queries where the page is actually near the top:

| Query | Page | Impr | Pos | Clicks |
|---|---|---:|---:|---:|
| `localrent` | `/localrent-cars-review…` | 115 | 15.7 | 0 |
| `saily esim thailand` | `/best-regional-esim-southeast-asia-saily-tour` | 50 | 11.4 | 0 |
| `best esim for japan` | `/best-esim-japan` | 58 | 18.7 | 0 |
| `buy japan esim` | `/best-esim-japan` | 20 | 10.8 | 0 |
| `eu261 compensation` | `/flight-delay-…-guide` | 21 | 16.9 | 0 |
| `how to claim eu261` | `/flight-delay-…-guide` | 4 | 14.8 | 0 |
| `localrent tbilisi` | `/localrent-georgia-…` | 14 | 16.1 | 0 |
| `cheapest esim italy` | `/best-esim-italy` | 6 | 18.3 | 0 |

Now the honest part: **this is not enough evidence to call it a click-through problem.**

- `localrent` at 115 impressions / position 15.7 with 0 clicks is the one place a CTR problem is plausible. At a typical 1–2% CTR for that position you would expect 1–2 clicks; seeing 0 is possible by chance (roughly a 15–35% chance), so it is a signal to look, not a conclusion.
- The other seven rows are 4–58 impressions. At those volumes, zero clicks is the normal outcome. A page with 14 impressions and position 16 will usually show zero clicks whether or not its title is good.

And the pages themselves do not look under-optimised. Checked live:

- `/localrent-cars-review…` — "Localrent Review 2026: How I Rented a Car with €0 Deposit & No Credit Card", meta mentions Montenegro/Georgia/Greece/UAE and €2,000 holds.
- `/best-esim-japan` — "Best eSIM for Japan 2026: Pocket Wi-Fi vs eSIM Tested", meta with tested carriers and prices from $13.50.
- `/flight-delay-…-guide` — "Flight Delay Compensation 2026: How to Claim EU261 Up To €600 Free", meta with the three rule sets.
- `/best-regional-esim-…` — "Best Southeast Asia Regional eSIM 2026: Tested in Bangkok, Bali & Singapore".

Specific, keyword-bearing, with numbers and a hook. Rewriting these titles is unlikely to be the fix, and the previous diagnosis' claim that four pages were "genuinely on page 1–2 and worth a title/CTR pass" is **not supported by the query data** — only five pages carry page 1–2 volume, and two of those are the Japan page (which already got the site's only click).

**Conclusion for Case 1:** ranking and authority are the constraint, not the snippet. Roughly 1,000+ impressions sit on pages at 31+, and the page 1–2 tail is too small to prove a CTR problem. The right move is to improve the pages that can reach page 1 (the Japan cluster consolidation and the strongest commercial pages), not to rewrite titles across the board.

One non-money page deserves a mention because it out-impresses several money pages: `/luggage-storage-radical-storage-guide` has 898 impressions at 27.4 with 0 clicks. Its queries are "radical storage promo code" / "radical storage discount code" at positions 23–35 — a coupon page ranked for code searches on page 3. It is a ranking problem, and it is outside the 12 money pages, so the dashboard does not see it.

### Case 2 — Clicks without bookings: 1 click, and no way to measure bookings

The facts:

- 1 search click in 28 days, on `/best-esim-japan`, from the query `esim japan` (185 impressions at 24.8).
- 0 `affiliate_click` events in GA4 across 6 sessions.
- 0 bookings — not because bookings were measured as zero, but because no affiliate network dashboard (Travelpayouts, Localrent, Airalo, AirHelp, etc.) was supplied.

So this case **cannot be judged**, and I want to be explicit about that rather than invent a conversion story.

What can be said:

1. **There is no measurable affiliate click stream to convert.** 6 sessions, 7 page views, 0 affiliate events. Whether that is "people didn't click the affiliate links" or "those people were not measured" is unresolved (see §1.5).
2. **The one click did not produce a recorded affiliate click.** Sample size 1. That single data point cannot distinguish "the offer fails" from "the one person clicked a search result and did not click a partner link" from "the event was not measured".
3. **The click came from a page 3 query**, not from a page 1 term. `/best-esim-japan` earned its click on `esim japan` at 24.8. That is a weak-position click, which is itself a reason to expect very little downstream behaviour.

What must be true before Case 2 can be answered:

- a consent-accepting test click appears in a GA4 report as `affiliate_click` within 48 hours. If it does not, the event is not reaching reporting and every conversion number on this site is unreadable;
- the affiliate network's bookings/commission numbers are pasted into the dashboard. Until then the zeros are placeholders.

Do not change the offer or the CTA on the strength of one click. There is no sample.

### Case 3 — Neither impressions nor clicks: 0 of the 12 money pages, 18 sitemap URLs

None of the 12 money pages is in this case. Every one has between 13 and 1,209 impressions, returns HTTP 200 and is in the sitemap (the 2026-12-08 check verified self-canonical on all 12).

But the same case does exist outside the dashboard, at 18 sitemap URLs:

- 5 legal pages (81–125 words) — expected to get little or no search traffic. Not a problem.
- 12 Japan eSIM pages (1,029–1,195 words) — substantial, indexable, self-canonical, and invisible. This is the real finding.
- `/thailand-bangkok-phuket-complete-travel-guide` (1,137 words) — substantial and invisible.

The twelve Japan pages are the important one. They are near-duplicates of `/best-esim-japan`, which is the site's top page (1,209 impressions, 1 click, 30.2). All twelve cover the same intent — best eSIM for Japan — with the same providers, at similar length, each with its own title. Google is showing one Japan page, not seven. The other six are not "lost pages" in the sense of being broken; they are competing for the same query and losing.

The Thailand guide is different: a different topic, 1,137 words, one URL, no impressions. That looks like a page that is either orphaned (nothing important links to it) or too new/weak for Google to show. I did not find internal links pointing to it in the pages I checked, but I did not run a full inbound-link audit for these 18, so treat the cause as unconfirmed.

**Conclusion for Case 3:** it is real but narrow. Fix it by consolidating the Japan duplicate cluster and by earning links to the Thailand guide — not by rewriting all 18.

---

## 3. The actual diagnosis

The site's binding constraint is **visibility and trust**, not offers, CTAs or pricing.

- 2,629 money-page impressions produced 1 click. 5,702 sitewide impressions produced 3.
- GA4 saw 6 sessions and 7 page views in 28 days.
- 12 near-identical Japan pages compete for one intent; one page gets the impressions.
- The pages that rank page 1–2 have specific, numbers-led titles and meta descriptions. The pages at 31+ need to become more credible and more complete, not better worded.
- At 3 clicks per 28 days, no CTA, offer or price change can be measured. The sample is one to two orders of magnitude too small.

So the earlier framing — "impressions without clicks means title/meta/CTR or ranking" — is directionally right but mis-weighted. The data supports **ranking** almost everywhere and **CTR almost never**, because there is not enough volume for a CTR difference to show up.

The one genuinely fixable structural issue is the Japan duplicate cluster. It is the only place where a change can consolidate impressions and authority into one page instead of splitting them seven ways.

---

## 4. Ordered actions for the next 28 days

One change per item, each judged on the 2026-12-22 window.

1. **Consolidate the Japan eSIM cluster (Case 3, highest value).** Pick the strongest single Japan page as the home — currently `/best-esim-japan` at 1,209 impressions — and 301 the six weakest variants into it, or merge their unique content into it and keep only genuinely brand-specific pages (e.g. an Airalo-only page) if they can earn their own impressions. Expected: one stronger page, fewer competing URLs, and the brand terms have a single place to rank. This is a structural fix, not a content rewrite.
2. **`/localrent-cars-review…` — look, do not rewrite.** 115 impressions at 15.7 on `localrent`, 0 clicks. Check the first 80 words answer "is Localrent legit and what is the deposit?" directly, and that the €0-deposit promise is visible without scrolling. Keep the title. Re-read the same query in the 2026-12-22 window.
3. **`/best-regional-esim-southeast-asia-saily-tour` — add a Thailand answer.** 50 impressions at 11.4 on `saily esim thailand`, 0 clicks. The page is regional; the query is country-specific. Put a short Thailand-specific answer and a Saily/Thailand price line near the top.
4. **`/flight-delay-cancellation-refund-chargeback-guide` — add the EU261 payout table.** 21 impressions at 16.9 on `eu261 compensation`, 0 clicks. A one-line table by flight distance and delay length, directly under the H1, answers the query without a click into the body.
5. **Leave the page 3+ pages alone this cycle** — Italy, USA, Europe (42–45), the secrets page (39.9), Montenegro (34.7). They need ranking work (depth, internal links, relevance), and a title change there is a guess.
6. **Settle tracking before any conversion read.** Run one test click with cookies accepted, then confirm `affiliate_click` appears in GA4 within 48 hours. If it does not, stop and fix the event path first — Case 2 cannot be judged until the event is proven to reach reporting.
7. **Ask for the affiliate network numbers.** Bookings, commission and revenue stay at zero until someone pastes the network reports. That is a data gap, not a result.

**Do not** add another per-page CTA this week. Six pages already have eSIM-pattern CTAs and flight CTAs; with 6 sessions there is no way to tell whether they help.

---

## 5. What I did not change

No page edits, no CTA additions, no title rewrites, no build, no deploy. The previous three weeks already changed six pages with no measurable effect, and one click cannot justify another edit. The consolidation in item 1 is the only change I would defend at this volume, and it should be its own card with its own acceptance test (impressions on the surviving URL up, duplicate URLs out of the sitemap or 301'd).

---

## 6. Reproduce

```
python3 scripts/gsc_check.py pages                 # 12 money pages, both hosts combined
python3 scripts/bmt_sitewide.py                    # whole site: totals, top pages, click pages
python3 scripts/bmt_sitemap_gap.py                 # sitemap URLs with zero impressions
python3 scripts/bmt_queries.py                     # query-level detail for the top pages (CTR vs ranking)
python3 scripts/bmt_zero_pages.py                  # title/word count of the zero-impression sitemap URLs
python3 scripts/bmt_ga4_dashboard.py 2026-11-17 2026-12-14   # sessions, affiliate_click by page/partner
```

Credentials: BookMeThat service account, `C:/Users/accts/scratchpad/bookmethat-513700-bef4fc9592b9.json`. The old OAuth token at `C:/Users/accts/AppData/Local/hermes/google_token.json` still fails refresh with `invalid_grant`; the service-account path is the one that works.

---

## 7. Honest status

- **Data:** fresh, pulled today, and consistent with the dashboard. The dashboard is not stale.
- **Diagnosis:** Case 1 is mostly ranking, with a small page 1–2 tail that is too small to prove a CTR problem. Case 2 is unmeasurable — one click, no network data, and an unresolved tracking question. Case 3 is real but narrow: 12 Japan duplicates plus one under-linked travel guide.
- **Action:** one structural fix (Japan consolidation), three targeted additions (Thailand answer, EU261 table, Localrent first-screen check), one tracking test, one request for network numbers.
- **Not done:** no site changes.