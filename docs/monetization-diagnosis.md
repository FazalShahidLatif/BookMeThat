# BookMeThat — Weekly Monetisation Diagnosis

**Window:** 2026-11-08 to 2026-12-05 (28 days, final data)
**Property:** `sc-domain:bookmethat.com` (Google Search Console)
**Sitewide:** 5,514 impressions, 3 clicks, 0.054% CTR, avg position 33.8
**Traffic (GA4):** 4 sessions, 4 users, 5 pageviews, **0 affiliate clicks**
**Revenue:** $0 — no affiliate network settlement numbers were supplied

**Supersedes:** the per-page GSC figures in `docs/monetization-dashboard.csv` and
`docs/monetization-baseline.md` §10. Those were pulled from the wrong rows —
see "Why the old numbers were wrong" below.

---

## The one thing worth knowing

`/best-esim-japan` got **1,594 impressions and 1 click** in the window. The
dashboard said **47 impressions and 0 clicks**. It is the single biggest money
page on the site — 29% of everything Google showed us — and the dashboard
understated it by 94%.

That error came from the reporting script, not from the site. It filtered
Search Console on the exact non-`www` URL. But the property covers both
`bookmethat.com` and `www.bookmethat.com`, and the `www` row for this page had
1,547 impressions. The filter threw that row away.

So the site is not as invisible as the dashboard said, and the priority page
was chosen wrong. `/best-esim-italy` looked like the biggest page (150
impressions). It is 10x smaller than `/best-esim-japan`.

---

## Corrected numbers: the 10 money pages

| # | Tier | Page | Impr | Clicks | CTR | Pos | Old dashboard |
|---|------|------|-----:|-------:|----:|----:|--------------:|
| 1 | T1 | `/best-esim-japan` | 1,594 | 1 | 0.06% | 40.1 | 47 / 0 / 60.8 |
| 2 | T1 | `/localrent-cars-review-no-credit-card-deposits` | 253 | 0 | 0.00% | 21.3 | no data |
| 3 | T2 | `/localrent-georgia-tbilisi-car-rental-reviews-model` | 253 | 0 | 0.00% | 20.6 | 16 / 0 / 35.5 |
| 4 | T2 | `/best-esim-italy` | 150 | 0 | 0.00% | 45.7 | 150 / 0 / 45.7 |
| 5 | T2 | `/best-esim-usa` | 140 | 0 | 0.00% | 42.2 | 88 / 0 / 48.2 |
| 6 | T2 | `/best-esim-europe` | 80 | 0 | 0.00% | 25.2 | 80 / 0 / 25.2 |
| 7 | T2 | `/localrent-car-hire-secrets-balkans-georgia` | 61 | 0 | 0.00% | 36.6 | 9 / 0 / 42.1 |
| 8 | T1 | `/discovercars-vs-localrent-vs-economybookings` | 30 | 1 | 3.33% | 14.3 | 5 / 0 / 52 |
| 9 | T1 | `/car-rental` | 26 | 0 | 0.00% | 13.9 | 6 / 0 / 7.5 |
| 10 | T2 | `/renting-cars-montenegro-greece-georgia-safety` | 12 | 0 | 0.00% | 36.9 | no data |
| | | **10-page total** | **2,599** | **2** | **0.077%** | | |

The 10 pages carry 47% of all site impressions and 2 of the 3 sitewide clicks.
The other 2 clicks are on non-money pages (`/saily-vs-airalo-esim-speed-performance-test`, 1 click at position 21.9 on 15 impressions).

Note on hosts: every money page returns a 308 from `www` to `www`→non-`www`,
so the `www` rows are leftover from before the 2026-10-26 redirect and should
consolidate over the next few weeks. The combined number is the right figure
for "how much impression volume did this page get"; the split is temporary.
Three pages report under only one host (`/localrent-cars-review…`,
`/renting-cars-montenegro…` = www only; `/best-esim-europe`,
`/best-esim-italy` = non-`www` only). Watch them: if the split does not
close in 2–3 weeks, the redirect or canonical needs another look.

---

## The three cases

### Case 1 — Impressions without clicks (8 pages)

Google is showing these pages; nobody is clicking. This is a relevance/CTR
problem, not an indexing problem.

| Page | Impr | Clicks | Pos | What the queries say |
|---|---:|---:|----:|---|
| `/localrent-cars-review…` | 253 | 0 | 21.3 | `localrent` 132 @ 19.5, 0 clicks. Brand term sitting on page 2. |
| `/localrent-georgia-…` | 253 | 0 | 20.6 | www row 237 @ 19.6. Page 1–2, zero clicks. |
| `/best-esim-italy` | 150 | 0 | 45.7 | Page 3+. Ranking first. |
| `/best-esim-usa` | 140 | 0 | 42.2 | Page 3+. Ranking first. |
| `/best-esim-europe` | 80 | 0 | 25.2 | Page 1–2, zero clicks. |
| `/localrent-car-hire-secrets…` | 61 | 0 | 36.6 | Page 3+. Ranking first. |
| `/car-rental` | 26 | 0 | 13.9 | Page 2. Too little volume to judge. |
| `/renting-cars-montenegro…` | 12 | 0 | 36.9 | Too low to act on. |

Of these, four are genuinely "on page 1–2 and not clicked" and are worth a
title/meta/CTR pass now: `/localrent-cars-review…` (21.3), `/localrent-georgia…`
(20.6), `/best-esim-europe` (25.2), and `/car-rental` (13.9, small base).

The other four sit at 36–46. For those, the lever is ranking (content depth,
internal links, relevance), not the title tag. Rewriting a title on a page at
position 46 will not produce clicks.

### Case 2 — Clicks without bookings (2 pages)

| Page | Impr | Clicks | Pos |
|---|---:|---:|----:|
| `/best-esim-japan` | 1,594 | 1 | 40.1 |
| `/discovercars-vs-localrent-vs-economybookings` | 30 | 1 | 14.3 |

Two clicks on two pages in 28 days. That is not a conversion-rate problem yet —
it is a sample size problem. With 2 clicks you cannot distinguish "the offer
fails" from "two people clicked by chance". The honest diagnosis is: **there is
no measurable affiliate click stream to convert.**

What the numbers actually show:

- GA4 recorded **4 sessions and 5 pageviews** for the whole window, and **0
  `affiliate_click` events**.
- The `affiliate_click` event is live and was verified in a real browser on
  2026-12-08 (that test happened after this window closed, so it is not in
  these totals). Do not re-test it.
- So the zero is not a broken event. It is that almost nobody arrived and,
  of the few who did, the partner link was not clicked.

Two things are true at once and both matter:

1. **Traffic is too thin to read.** 4 sessions in 28 days is not a business.
   Fix impressions/ranking first; no CTA change will show up in a sample this
   small.
2. **The affiliate click rate is untested at any real volume.** 0 of 4 sessions.
   That is worth watching once traffic exists, but it is not yet a finding.

The one thing that *is* a real signal: `/discovercars` earned a click at
position 14.3 with 3.33% CTR, and `/saily-vs-airalo` earned the third click at
position 21.9. Comparison pages are the only format producing clicks. If the
offer works anywhere, it works in comparison content.

### Case 3 — Neither: no impressions and no clicks (0 pages)

None of the 10 money pages is in this case. Every one has between 12 and 1,594
impressions and is in the index (verified live: all 10 return 200, are
self-canonical, and are in the 75-URL sitemap).

The dashboard's two "no data" rows were a reporting error, not an indexing
problem:
- `/localrent-cars-review…` has **253 impressions** (www only).
- `/renting-cars-montenegro…` has **12 impressions** (www only).

So the good news is that the site is being surfaced at all. The problem is not
"Google does not know these pages" — it is "Google knows them, shows them for
the wrong queries or too far down, and the titles do not earn the click."

---

## Priority order for the next 28 days

Highest impression first, as the task requires. One change per page, measured
against the same window next time.

1. **`/best-esim-japan`** — 1,594 impressions, 1 click, position 40.1. This is
   the whole site in one page. But note the split in its queries:
   - `esim japan` 276 @ 40.0, `japan esim` 165 @ 40.5, `esim for japan` 155 @
     28.4 — these are **ranking** problems (page 3). Content depth and internal
     links, not the title.
   - `best esim for japan` 73 @ 19.2 and `cheapest esim japan` 15 @ 19.9 —
     **page 1–2 with 0 clicks**. That part is a title/CTR problem.
   - Do one page that addresses both: make the top answer cover "best" and
     "cheap" explicitly, and add the price/deposit table. Do not spend the
     whole week on the head term only.
2. **`/localrent-cars-review…`** — 253 impressions, 0 clicks, position 21.3.
   `localrent` brand term at 19.5 with 132 impressions and no clicks is the
   clearest CTR fix on the site after Japan. Check the title and H1 lead with
   "Localrent" and the €0-deposit promise.
3. **`/localrent-georgia-…`** — 253 impressions, 0 clicks, position 20.6.
   Same treatment. The quick-verdict CTA is already there; this is the
   title/meta and the first answer block.
4. **`/best-esim-usa`** and **`/best-esim-italy`** — 140 and 150 impressions,
   positions 42.2 and 45.7. These are page 3. Work them with content depth and
   internal links, not title tweaks. Do not call them the priority — Japan is
   10x bigger.
5. **`/best-esim-europe`** (80 @ 25.2) and **`/car-rental`** (26 @ 13.9) —
   page 1–2 with no clicks. Small volume; fix titles, expect small moves.
6. **`/localrent-car-hire-secrets…`** (61 @ 36.6) and
   **`/renting-cars-montenegro…`** (12 @ 36.9) — page 3+, very low volume.
   Low priority. Link them from the hub; do not rewrite blind.

**Do not** re-run last week's plan of "rewrite title/meta and the intro answer"
on all 10 pages at once. Seven of them are ranking problems; five title rewrites
will not move a page at position 45.

---

## Why the old numbers were wrong (root cause)

`scripts/gsc_check.py` queried `sc-domain:bookmethat.com` but filtered with
`page equals "https://bookmethat.com/best-esim-japan"` — one host only.

The domain property returns two rows per page when both hosts have data:
`www` and non-`www`. An exact match on the non-`www` URL keeps only the smaller
row. Proven on this page:

| Filter | Rows returned | Impressions |
|---|---|---:|
| `equals` non-`www` (old behaviour) | 1 | 47 |
| `equals` `www` | 1 | 1,547 |
| path match, both hosts (new) | 2 | **1,594** |

The fix matches the page **path** with an optional `www` and aggregates the
rows, weighting position by impressions. `scripts/gsc_check.py pages` now does
that and prints both rows so the split stays visible.

Second, smaller issue in the same script: it printed rows without aggregating,
so any future reader could sum the hosts twice. The new output prints one
combined line plus the per-host breakdown.

---

## What to watch

1. **Host consolidation.** The `www` rows should shrink to zero as Google
   recrawls the 308. If `/best-esim-japan` is still split in 2–3 weeks, the
   redirect or canonical is not being honoured.
2. **GA4 under-counting.** Consent Mode v2 starts with `analytics_storage`
   denied, and a returning-visitor consent bug was fixed on 2026-12-08. Until
   that fix has run for a full week, GA4 numbers under-count both sessions and
   affiliate clicks. Treat 4 sessions as a floor, not a total.
3. **Affiliate network numbers.** Bookings, commission and revenue are 0
   because no network settlement data was supplied. That is a data gap, not a
   result. When the first payout report arrives, put it in the Bookings /
   Commission / Revenue columns and the Case 2 diagnosis can finally be
   tested.
4. **`/saily-vs-airalo`** is not one of the 10 money pages but produced a
   click at position 21.9. Comparison content is the working format; consider
   promoting that angle.

---

## Reproduce

```
python3 scripts/gsc_check.py pages
```

That prints the 10 money pages with combined host totals and the per-host
breakdown, for the trailing 28 days.

GA4 (same window):
```
# 4 sessions, 4 users, 5 pageviews, 0 affiliate_click
```