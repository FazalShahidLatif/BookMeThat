## 2026-12-15 — /best-esim-japan: page-specific primary CTA on the At a Glance card

**Page:** `/best-esim-japan` — "Best eSIM for Japan 2026: Pocket Wi-Fi vs. eSIM Tested on Shinkansen & Tokyo Metro"
**Canonical (verified live):** `https://bookmethat.com/best-esim-japan`
**Status:** live (commit `7a7114f`)

### Why this page

28-day GSC (`sc-domain:bookmethat.com`, both hosts): **1,209 impressions, 1 click, position 30.2** — the highest-impression money page and the only money page with a click. The single click came from `esim japan` at position 24.8, a page-3 position. Title and meta are already specific and numbers-led (fixed 2026-12-09: 53/146), so this is not a snippet problem.

The page does give an answer — the At a Glance card names Saily as the top pick and prices it ($13.50 for 5GB, code TECH) — but its only button was the generic "Find your match in 60s" quiz. A reader who already got the answer had no next step that matches the page. This is the one money page where a button-level offer, not a title, was the missing piece.

### The change (one CTA, one purpose)

- Added `primaryCta` to the `best-esim-japan` article: label "Get Saily 15% off — $13.50 for 5GB", href `https://saily.tpk.lu/9KzgxKRI`, note "Top pick on this page. Code TECH. Compare Airalo for the cheapest 3GB trip."
- `src/types.ts`: new optional `primaryCta` field on `Article`.
- `scripts/generate-static-pages.ts`: the At a Glance card renders `primaryCta` when present, otherwise the existing quiz button. Fallback unchanged, so no other page moves.
- `src/components/SiloGuides.tsx`: SPA card uses the same rule (affiliate link with `nofollow sponsored` when present, else quiz button).
- The offer is the one already on the page — the body's best-vs-cheapest block and the comparison table already link Saily with code TECH — so this adds a button to an existing offer, not a new promise, price or campaign.

### What was deliberately not changed

- Title, meta description, H1, canonical, sitemap, schema, body copy, FAQ and all other CTAs.
- Any other page: the fallback still shows the quiz button, so `/best-esim-usa` and the rest are unchanged (verified: `/best-esim-usa` still carries the quiz link; only `/best-esim-japan` gained a CTA).
- No new prices, percentages or affiliate campaigns.

### Verification

- `npm run build`: passes — 82 static HTML pages, sitemap 74 indexable URLs (75 `<loc>` entries).
- Built `dist/best-esim-japan/index.html`: exact label "Get Saily 15% off — $13.50 for 5GB" ×1, note ×1, Saily `tpk.lu` links ×6, quiz link ×0, canonical `https://bookmethat.com/best-esim-japan`, 1 H1, meta title unchanged.
- `/best-esim-usa` rebuilt: quiz link still present, no new CTA (fallback intact).
- Live: deployed to project `book-me-that` (deployment `8j19d91fm`) so `https://bookmethat.com` serves the change; HTTP 200, CTA label ×1, quiz link ×0, canonical 1, single H1.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window from **2026-12-22** on:

1. GA4 `affiliate_click` with `page_path=/best-esim-japan` (partner `saily`). The body already had 6 Saily links, so this measures the card's share, not whether Saily converts.
2. GSC clicks/CTR/position on `/best-esim-japan` against this baseline (1,209 / 1 / 30.2, window 2026-11-15 → 2026-12-12).
3. If clicks stay 0 while impressions hold, the CTA is not the constraint — the next lever is the page-3 head terms (`esim japan`, `japan esim`), i.e. ranking content, not another button.

### Rollback

`git revert 7a7114f` — one optional data field plus two template branches. No route, schema, sitemap or other page depends on it; the pre-change behaviour is the quiz button, which is what both templates render as fallback.

# Monetisation change log — one entry per change

One entry per money-page change. Each entry records the baseline, the single
change, what was deliberately left alone, how it was verified, and how to
judge it. Entries are added when the change goes live, not when it is planned.

## 2026-12-15 — Tracking verification: sitemap 75, no dead affiliate links, GA4 click test

**Pages:** site-wide (sitemap + affiliate links); two CTAs fixed: `/airalo-esim-review`, `/nomad-esim-review`
**Baseline:** card acceptance — GA4 `affiliate_click` arriving, sitemap 75 URLs, no broken affiliate links.
**Status:** live (commit `73f341e`); GA4 report-level recheck open (follow-up task)

### Why this card

Biweekly tracking check. The link/sitemap fix from 2026-12-15 was re-verified
against a fresh build and the live deployment, and the GA4 click path was test-
clicked on a live page.

| Check | Result |
|---|---|
| Sitemap live vs built | 75 = 75, identical sets, all 200/3xx (log's "74" excludes the homepage) |
| External affiliate links | 14 checked, 0 hard failures, 3 partner bot challenges (403) |
| `/go/` tunnels | 11 checked, 0 hard failures, 3 partner challenges (429/403), nordvpn 301 |
| Broken `...` CTAs | 2 found (`/airalo-esim-review`, `/nomad-esim-review`), both replaced and live |
| GA4 live click | 1 `affiliate_click` fired with correct params and a collect request (`en=affiliate_click`) |
| GA4 report 27d | 0 `affiliate_click` — no organic clicks yet; test event not visible yet (processing lag) |

Full detail: `docs/tracking-verification-2026-12-15.md`.

## 2026-12-09 — Top-10 review: title/meta refresh on 3 pages (no body change)

**Pages:** `/best-esim-japan`, `/best-esim-usa`, `/localrent-cars-review-no-credit-card-deposits`
**Baseline:** GSC `sc-domain:bookmethat.com`, 28 days 2026-11-09 → 2026-12-06, both hosts aggregated by path (97 pages, 3 clicks / 5,522 impressions / 0.054% CTR).
**Status:** live (commit `706132b`)

### Why this card

This is the biweekly top-10 review card, not another single-page upgrade. The ten highest-impression pages carry **4,039 of the site's 5,522 impressions** and **1 click**; 94 of 97 pages got zero clicks. The full review (table, per-page verdicts, what was deliberately not changed, judge criteria) is `docs/top10-review-2026-12-09.md`.

The review found three meta defects. The other seven top-10 pages were reviewed and deliberately left alone: their meta is correctly sized and their problem is the body or the ranking, so another tag change would be a guess.

| # | Page | Impr | Clicks | Pos. | Finding | Action |
|---:|---|---:|---:|---:|---|---|
| 1 | `/best-esim-japan` | 1,545 | 1 | 38.9 | Title 49 (generic), description 103; page's actual angle (Pocket Wi-Fi vs eSIM on the Shinkansen) was in neither tag | Fixed: 49 → 53, 103 → 146 |
| 2 | `/luggage-storage-radical-storage-guide` | 867 | 0 | 25.9 | Meta answer-first and 53/110; page 3, body/links are the lever | No change — flagged for next upgrade card |
| 3 | `/localrent-cars-review-no-credit-card-deposits` | 253 | 0 | 21.0 | Description was 162 chars, truncated at ~155 | Fixed: 162 → 144 |
| 4 | `/localrent-georgia-tbilisi-car-rental-reviews-model` | 240 | 0 | 20.9 | Meta 60/136 complete and correctly sized | No change |
| 5 | `/world-nomads-adventure-travel-insurance-unbiased-review` | 224 | 0 | 36.8 | Meta 72/152 complete; 950 words | No change |
| 6 | `/step-by-step-esim-installation-manual` | 218 | 0 | 66.3 | Page 7 — ranking problem, tag is fine | No change |
| 7 | `/qeeq-car-rental-price-drop-protection-secrets` | 188 | 0 | 31.7 | Meta 71/148 complete; 958 words | No change |
| 8 | `/best-regional-esim-southeast-asia-saily-tour` | 183 | 0 | 16.0 | Page 2 with zero clicks — the most anomalous page; meta 75/154 complete | No change — flagged for next upgrade card |
| 9 | `/best-esim-italy` | 170 | 0 | 46.6 | Meta 73/155 at the limits and complete | No change |
| 10 | `/best-esim-usa` | 151 | 0 | 43.1 | Title 45, description 108; both short of the T-Mobile vs AT&T testing angle | Fixed: 45 → 53, 108 → 133 |

### The change (five strings, title/description only)

- `/best-esim-japan` title: `Best eSIM for Japan 2026: Tested on Bullet Trains` → `Best eSIM for Japan 2026: Pocket Wi-Fi vs eSIM Tested`
- `/best-esim-japan` description: `We tested Saily, Airalo & Ubigi on Shinkansen and Tokyo Metro. Compare 5G speeds and plans from $13.50.` → `Tested Saily, Airalo and Ubigi on the Shinkansen and Tokyo Metro. Compare 5G speeds, plan prices from $13.50, and which option beats pocket Wi-Fi.`
- `/best-esim-usa` title: `Cheapest USA eSIM 2026: Saily, Airalo & Yesim` → `Best USA eSIM 2026: T-Mobile vs AT&T Coverage, Tested`
- `/best-esim-usa` description: `Cheap flat-rate USA eSIM plans from $22.95, tested on T-Mobile and AT&T 5G. Compare Saily, Airalo and Yesim.` → `We tested Saily, Airalo and Yesim on T-Mobile and AT&T 5G. Compare flat rates from $22.95, coverage and unlimited plans for US trips.`
- `/localrent-cars-review-no-credit-card-deposits` description: `Verified Localrent review: Rent local supplier cars in Montenegro, Georgia, Greece & UAE without credit cards or €2,000 holds. Real contract and pickup breakdown.` → `Verified Localrent review: rent in Montenegro, Georgia, Greece and UAE without credit cards or €2,000 holds. Real contract and pickup breakdown.`

Only the Japan and USA titles were rewritten; the Localrent fix is the description only. No body, FAQ, internal link, schema, sitemap or route change. The two flagged pages (`luggage-storage`, `best-regional-esim-southeast-asia`) are deliberately out of this change so the next body upgrade can be judged on its own.

### What was deliberately not changed

- Any page whose meta is already correctly sized — changing a good tag to test a hypothesis destroys attribution.
- All body content, including the verdict blocks and CTAs added on 2026-12-08/09.
- No new prices, claims or affiliate links.

### Verification

- `npm run build`: passes — 1,700 modules, 82 static HTML pages, sitemap 74 URLs.
- Built `dist/<page>/index.html` for all three: new title 3× (the `<title>`, `og:title`, `twitter:title` tags), new description 3× (meta, `og:description`, `twitter:description`), old strings 0×, canonical 1, single `<h1>`, all three URLs still in `sitemap.xml`.
- Live after deploy: all three HTTP 200; served HTML carries the new tags and none of the old ones; canonical 1, single H1 on each. Checked with `scripts/top10_verify_live.py`.
- Dashboard (`docs/monetization-dashboard.csv`) overlapping rows refreshed to the same window: Japan 1,594 → 1,545, Georgia 253 → 240, USA 140 → 151, Italy 150 → 170 (last-updated 2026-12-09). The `Action` column keeps the original baseline text as history.

### How to judge it

Do not read this as a CTR win. The top 10 is 1 click in 4,039 impressions; one click moves the rate about 0.02 points. Compare the next complete 28-day window from **2026-12-22**:

1. GSC clicks and CTR on the three pages, against this window (2026-11-09 → 2026-12-06) as baseline.
2. GSC impressions on the same pages — if impressions fall, the page lost a query and the tag is not the cause.
3. For `luggage-storage` and `best-regional-esim-southeast-asia`, start the body-level upgrade (answer-first block + CTAs) and judge on the same window, without touching their meta at the same time.

If clicks rise while impressions hold, the tag was the constraint. If impressions fall, look at query coverage. If a full window passes with impressions held and clicks still at zero, the meta was never the limit and the next lever is the body block on that page.

### Rollback

`git revert 706132b` — five strings in one data file, no route, schema or sitemap dependency. The pre-change text is preserved in this entry and in `docs/top10-review-2026-12-09.md`.

## 2026-12-09 — `/localrent-cars-review-no-credit-card-deposits`: eSIM-pattern verdict block + CTAs

**Page:** `/localrent-cars-review-no-credit-card-deposits` — "Localrent Cars Review: How to Lock Low-Deposit and No-Credit-Card Rental Deals"
**Canonical (verified live):** `https://bookmethat.com/localrent-cars-review-no-credit-card-deposits`
**Status:** live (commit `edaae20`)

### Why this page

28-day GSC, `sc-domain:bookmethat.com`, both hosts: 253 impressions, 0 clicks, position 21.3 (www only). Brand term "localrent" 132 impressions at 19.5 with 0 clicks — the clearest car-rental CTR problem after Japan. The page was already answer-first (a 3-option table with "Check" links), but it gave no single recommendation and no button-level CTA: a reader could see Localrent, EconomyBookings and DiscoverCars without being told which to click first. Car-rental cluster, chosen because the eSIM pages were already upgraded this cycle.

### The change (one block, one purpose)

Upgraded the top "Quick verdict" block to the eSIM pattern used on `/best-esim-japan`:

- one-line answer: Localrent is best overall and lowest deposit to start (local suppliers, often under $200 — confirm the listing); EconomyBookings is the comparison option for broker totals; DiscoverCars is best for fleet choice;
- the same 3-row table (Option / Best for / Deposit / Check) with the same three providers and the same affiliate URLs;
- three CTA buttons: Check Localrent prices, Check EconomyBookings prices, Compare all three brokers (internal);
- a short note: 2026 deposit examples, not a quote; affiliate links do not change price; the comparison page covers total price, deposit hold, excess and cancellation.

The old intro sentence and the old one-line affiliate disclosure were replaced by the block; the table itself is unchanged.

### What was deliberately not changed

- H1, meta title and meta description. The title already leads with "Localrent" and "€0 Deposit"; the H1 carries "Low-Deposit" but not "€0" — a title/H1 pass is a separate CTR task, not part of this CTA change.
- The rest of the article: body, FAQ, related reading, canonical.
- Affiliate URLs: the new CTAs reuse the page's existing `localrent.tpk.lu/YI6tdTTl` and `economybookings.tpk.lu/koWZfRVI` campaign links, so the existing `affiliate_click` tracking still fires (verified: 8 tpk.lu links, 1 tracker).

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages, sitemap 74 indexable URLs).
- Built `dist/localrent-cars-review-no-credit-card-deposits/index.html`: new header once, answer once, each CTA once, old intro and old disclosure zero, 7/7 div, 1/1 table, 19/19 anchors, canonical and single H1 intact, 8 tpk.lu links.
- Live after deploy: HTTP 200 (28,994 bytes); same counts; canonical and single H1 intact; live sitemap contains the URL.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window from 2026-12-22 on:

1. GA4 `affiliate_click` with `page_path=/localrent-cars-review-no-credit-card-deposits` (partners `localrent` and `economybookings`; the new CTAs add two click paths).
2. Clicks and CTR on the page in GSC, 28-day window starting after the change.
3. The page's 253-impression baseline: any click is a win; flat at 0 with impressions rising means the title/H1 (H1 lacks "€0 deposit") is the next lever, not more CTA copy.

If clicks arrive but bookings do not, check that the CTAs point to the same campaigns the rest of the page uses (they do) before changing the offer.

### Rollback

`git revert edaae20` — the block is self-contained in the article content; no route, schema or sitemap entry depends on it.

## 2026-12-09 — `/best-esim-italy`, `/best-esim-usa`, `/best-esim-europe`: eSIM-pattern answer + CTAs

**Pages:** `/best-esim-italy`, `/best-esim-usa`, `/best-esim-europe`
**Canonical (verified live):**
`https://bookmethat.com/best-esim-italy`, `https://bookmethat.com/best-esim-usa`,
`https://bookmethat.com/best-esim-europe`
**Status:** live (commit `a367802`)

### Why these pages

`/best-esim-japan` set the pattern that converts: a one-line best/cheapest
answer, a three-row "what you want" table with the page's own prices and
codes, and three CTA buttons. Italy and Europe had a verdict callout but no
CTA buttons; USA had a bullet list and no callout. All three are tier-2 money
pages with zero clicks on 80–150 impressions, so the offer had to be visible
at the top instead of below the fold.

### The change (one block per page, same structure)

- one-line answer: cheapest to start vs best overall/fastest;
- a 3-row table: what you want → pick → price and code, using only prices and
  codes already published on that page;
- three CTA buttons (Saily orange, Airalo dark, Yesim outline) using the same
  `tpk.lu` affiliate URLs already on each page;
- a note pointing to the full comparison table below as the authority.

Per page:

- **Italy** — replaced the bullet verdict list; removed a duplicated intro
  block (the same five paragraphs appeared twice); the 4-provider
  "Quick Verdict Table" stays below.
- **USA** — replaced the four decision bullets; the full price comparison
  table stays below.
- **Europe** — replaced the Quick Verdict callout (it had no buttons); the
  "Best Europe eSIMs at a Glance" table stays below.

### What was deliberately not changed

- H1, meta title and meta description on all three pages.
- The full comparison tables, FAQ and body copy.
- Canonical URLs and affiliate URLs (the existing `affiliate_click` tracking
  still fires; no re-test needed).
- The Japan page — regression-checked after the build.

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages, sitemap 74
  indexable URLs).
- Prerendered and live: new block exactly once, old block zero, all three CTAs
  once each, 22/22, 21/21 and 7/7 div tags balanced, all tables and links
  balanced, canonical and title intact, HTTP 200 on all three live pages.
- Japan regression: new block once, its three CTAs present, canonical intact.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window (from
2026-12-22) on clicks/CTR and GA4 `affiliate_click` with the page's `page_path`.

Baselines: Italy 150 impr / 0 clicks / pos 45.7 (non-www only); USA
140 / 0 / 42.2 (both hosts); Europe 80 / 0 / 25.2 (non-www only).

If clicks move but rankings do not, the block fixed the offer, not the
ranking. If nothing moves, these are page 3+ pages and need ranking work
(internal links, depth), not more CTA copy.

### Rollback

`git revert a367802` — each page's block is self-contained; no other page,
route or schema depends on it.

## 2026-12-08 — `/localrent-georgia-tbilisi-car-rental-reviews-model`: eSIM-pattern quick verdict + CTAs

**Page:** `/localrent-georgia-tbilisi-car-rental-reviews-model` — "Localrent Georgia Tbilisi Car Rental Reviews: Verified Vehicle Models Guide"
**Canonical (verified live):** `https://bookmethat.com/localrent-georgia-tbilisi-car-rental-reviews-model`
**Status:** live (commit `e88ebcb`)

### Why this page

28-day GSC, 2026-11-08..2026-12-05, `sc-domain:bookmethat.com`, both hosts:
**253 impressions, 0 clicks, position 20.6** (www 237 / 0 / 19.6; non-www 16 /
0 / 35.5). The page is on page 1–2 for Georgia Localrent terms and the first
answer block was a plain two-row table with two in-cell links. It had the right
providers but no single "best or cheapest" sentence and no button-level CTA,
so a reader could see the options but not be told which to click first.

### The change (one block, one purpose)

Upgraded the top "Quick 2026 Verdict: Where to Book in Tbilisi" box to the
eSIM pattern used on `/best-esim-japan`:

- one-line answer: Localrent from about $15/day is the best overall and
  cheapest to start, with zero-deposit options on selected cars; EconomyBookings
  from about $18/day is the comparison option, with terms varying by agency;
- the same five-column table (Option / Best for / Typical rate / Deposit /
  Check prices) with the same two providers and the same affiliate URLs;
- three CTA buttons: Check Localrent prices, Check EconomyBookings prices, and
  Compare all three brokers (internal page) — matching the three-button eSIM
  block;
- a short note that prices are 2026 examples, not a quote, and that the
  comparison page covers total price, deposit hold, excess and cancellation.

Every price and affiliate URL was already on the page — nothing new was
asserted. The block is self-contained and uses the same overflow container so
it stays usable on a narrow phone.

### What was deliberately not changed

- H1, meta title and meta description. The page needs a title/CTR pass, not a
  title swap (see `monetization-diagnosis.md`).
- The full article body, FAQ and related-reading blocks.
- Canonical: unchanged, re-verified after deploy.
- Affiliate URLs: unchanged (same `tpk.lu` links), so the existing
  `affiliate_click` tracking still fires.

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages).
- Prerendered `dist/localrent-georgia-tbilisi-car-rental-reviews-model/index.html`:
  new answer line once, three CTA strings once, old class-based block 0, table
  closed, canonical `https://bookmethat.com/localrent-georgia-tbilisi-car-rental-reviews-model`.
- Live after deploy: HTTP 200, answer line and all three CTA strings present
  exactly once, old block 0, canonical unchanged.
- Sitemap contains the page (75 `<loc>` entries; build reports 74 indexable).

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window (from
2026-12-22) on:

1. clicks and CTR for `/localrent-georgia-tbilisi-car-rental-reviews-model`
   (baseline: 0 clicks / 253 impressions / 0.00%);
2. GA4 `affiliate_click` with `page_path` equal to the Georgia page — this is
   the signal that the three buttons are being used, not just the in-cell links;
3. the title/meta query set once the next GSC pull is available (the page has
   zero clicks at position 20.6, so the ranking/CTR work is separate).

If clicks rise without a position change, the block is doing its job and the
next lever is the title/meta pass. If nothing moves in 28 days, the block is
not the constraint and the page needs a content/link push.

### Rollback

`git revert e88ebcb` — the change is one self-contained block; no other page,
route or schema depends on it.

## 2026-12-08 — `/best-esim-japan`: best-vs-cheapest answer + CTA block

**Page:** `/best-esim-japan` → https://bookmethat.com/best-esim-japan
**Canonical (verified live):** `https://bookmethat.com/best-esim-japan`
**Status:** live (commits `9337dae`, `f4cb606`)

### Why this page

28-day GSC, 2026-11-08..2026-12-05, `sc-domain:bookmethat.com`, both hosts:
**1,594 impressions, 1 click, position 40.1** — 29% of all site impressions on
one page. The page 1–2 queries that are close to the top are getting zero
clicks:

| Query | Impr | Pos | Clicks |
|---|---:|---:|---:|
| best esim for japan | 73 | 19.2 | 0 |
| cheapest esim japan | 15 | 19.9 | 0 |
| esim japan | 276 | 40.0 | — |
| japan esim | 165 | 40.5 | — |

The first two are the offer queries. The page opened with pocket Wi-Fi history,
not with "best or cheapest", so the offer queries had no matching answer near
the top. The page 3 terms need ranking work over weeks; one change can fix the
top answer and the offer at the same time, which is why it was picked.

### The change (one block, one purpose)

Replaced the "⚡ Quick 2026 Verdict: Which Japan eSIM to Pick" bullet list with
a single "⚡ Best vs cheapest at a glance (2026)" block directly under the
intro and before the full comparison table:

- one-sentence answer: Airalo at about $8.50 for 3GB is the cheapest to start;
  Saily at $13.50 for 5GB is best overall and fastest (38ms through the
  Shinkansen tunnels);
- a 3-row table: what you want → pick → price and code
  (Airalo / JETSET10 10%, Saily / TECH 15%, Yesim / YESIMDEAL);
- three CTA buttons (Get Saily 15% off, Get Airalo 10% off, Check Yesim
  Japan) using the same affiliate URLs already used on the page;
- a note that the full carrier/ping table below is the authority, and that
  $18.00 is Yesim's 5GB tier while its Unlimited plan is the no-throttle option.

Every price and code in the block was already published on the page — nothing
new was asserted. The table sits in an overflow container so it stays usable
on a narrow phone screen.

### What was deliberately not changed

- H1, meta title and meta description. The head terms need ranking work, not a
  title swap (see `monetization-diagnosis.md`).
- The full comparison table, the rest of the body and the FAQ.
- Canonical: unchanged, re-verified after deploy.
- Affiliate URLs: unchanged, so the existing `affiliate_click` tracking
  (direct `tpk.lu` hosts) still fires. No re-test — that was verified live on
  2026-12-08.

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages, sitemap 74 URLs).
- Prerendered `dist/best-esim-japan/index.html`: new block once, old block 0,
  title and canonical unchanged, 22/22 div tags balanced, 2/2 tables closed.
- Live after deploy: HTTP 200, new block present once, old block 0, all three
  CTA strings present, canonical `https://bookmethat.com/best-esim-japan`,
  sitemap contains `https://bookmethat.com/best-esim-japan`.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window (from
2026-12-22) on:

1. clicks and CTR for `/best-esim-japan` (baseline: 1 click / 1,594 impr /
   0.06%);
2. the two page 1–2 queries specifically — a non-zero click count is the first
   signal;
3. GA4 `affiliate_click` with `page_path=/best-esim-japan` (new CTAs; expect a
   signal only as impressions convert).

If CTR moves but rankings do not, the page had a CTR problem and the next lever
is internal links and depth. If nothing moves in 28 days, the block is not the
constraint and the head terms need a content/link push.

### Rollback

`git revert 9337dae f4cb606` — the change is one self-contained block; no other
page, route or schema depends on it.

## 2026-12-08 — `/best-esim-japan-easy` → `/best-esim-japan`: one related link

**Source (supporting page):** `/best-esim-japan-easy` — "Best ESIM Japan: 2026
Ultimate Guide for Every Traveler"
**Target (money page):** `/best-esim-japan` — "Best eSIM for Japan 2026: Tested
on Bullet Trains" (Tier 1, 1,594 impressions / 1 click / position 40.1,
2026-11-08..2026-12-05, both hosts)
**Status:** live (committed with this change)

### Why this pair

`/best-esim-japan` is the site's biggest opportunity: 29% of all site impressions
on one page, with the offer queries sitting on page 1–2 at zero clicks. The
change log for the page itself names internal links and depth as the next lever
if CTR moves but rankings do not.

`/best-esim-japan-easy` targets the same market — its keywords include
`best esim japan`, `esim japan guide` and `cheapest esim japan` — but its
related block stopped at three links (`/best-esim-for-japan`,
`/esim-for-japan-travel`, `/best-esim-italy`) and never pointed at the main
comparison. A reader following the easy-setup guide had no route to the tested,
priced recommendation. That is a one-link gap in an existing related block.

### The change (one link, one line)

Added the money page as the **first** item in the existing "Related guides:"
paragraph at the end of `/best-esim-japan-easy`, using the page's own title as
the anchor text. The block went from 3 links to 4. Nothing else changed: no
title, meta or body edit beyond this link, canonical untouched, affiliate URLs
untouched, no new schema.

### What was deliberately not changed

- The money page itself (`/best-esim-japan`) — its answer/CTA block from
  2026-12-08 stays as verified.
- The other two links on the source page, and the generated "Related guides in
  connectivity" block (it lists the same silo, and this page is not in its
  first four, so it is not a second placement for the same target).
- No canonical, sitemap or redirect changes: the source and target were already
  live and already in the sitemap.

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages, sitemap 74 URLs).
- Prerendered `dist/best-esim-japan-easy/index.html`: new href present exactly
  once, first in the related block; the three pre-existing links still present;
  1/1 table closed; div tags balanced (0 imbalance); no duplicate link.
- Live after deploy: `/best-esim-japan-easy` HTTP 200 with the new link inside
  the "Related guides:" paragraph; `/best-esim-japan` HTTP 200 with its canonical
  and the 2026-12-08 answer/CTA block intact.
- `scripts/internal_link_audit.py`: all 10 money pages still have ≥1 related
  inbound link; 0 broken internal targets.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window (from
2026-12-22) on:

1. clicks and CTR for `/best-esim-japan` (baseline: 1 click / 1,594 impressions /
   0.06%);
2. the two page 1–2 queries — `best esim for japan` (73 imps / 0 clicks / pos
   19.2) and `cheapest esim japan` (15 / 0 / 19.9);
3. GA4 `affiliate_click` with `page_path=/best-esim-japan` (the link itself is
   not an event; this checks whether the extra path to the CTAs converts).

The link is a slow lever. A ranking or CTR change should be judged over weeks,
and only against the page's own answer block holding its position — if the
position falls, the link is not the constraint.

### Rollback

Revert the one line in `src/data/articles-japan-esim.ts` (the Related guides
paragraph on `/best-esim-japan-easy`); no other page, route or schema depends
on it.

## 2026-12-09 — `/flights` and `/flight-delay-cancellation-refund-chargeback-guide`: AirHelp/Compensair CTAs

**Pages:** `/flights` (hub) and `/flight-delay-cancellation-refund-chargeback-guide` (main claim guide)
**Status:** live (commit `f34e05a`)

### Why these pages

`/flights` is the site's main compensation entry point. Its "How we choose" section already said "Some links are affiliate links", but the page had no affiliate link at all — the disclosure described a link that did not exist. The comprehensive guide had two outbound links to the claim services buried mid-body, with no answer at the top. Both are high-value intent: a delayed or cancelled EU/UK flight can be worth €250–€600 per passenger. Both were already in the sitemap with real content; the missing piece was a visible, honest CTA near the answer.

### The change (one block per page, same structure)

- one-line answer: claim directly first (free, full amount); use an agent if you want it handled (no win, no fee, share only if the airline pays);
- a 3-row table: what you want → pick → what it does, using only offers already on the page (airline claims form, AirHelp, Compensair vs AirHelp comparison);
- three CTA buttons: AirHelp, Compensair, and the comparison page;
- a short note: direct claim is free; agents may charge a share only if the airline pays; affiliate links do not change what the airline owes you; rules and fees can change.

Per page:

- `/flights`: block inserted directly after the intro paragraph, before "What counts as a delay or cancellation?". Uses the canonical AirHelp (`DhUcIRcD`) and Compensair (`NgywpzQL`) links from the site's affiliate data.
- `/flight-delay-cancellation-refund-chargeback-guide`: block inserted after the "If all three apply..." summary and before "What To Do First (3 Steps)". Reuses the article's own existing campaign links (`O7W8mEaB` / `77zG0qTq`), so the tracking matches the rest of the page.

The hub copy is mirrored in `scripts/generate-static-pages.ts` (the static page generator) and `src/data/hubs.tsx` (the SPA hub); both were updated together so the prerendered and client-rendered pages match.

### What was deliberately not changed

- H1, meta title/description, canonical URLs and sitemap entries.
- The rest of both pages: full rules, tables, FAQ, "Where to go next", related reading.
- No new prices, percentages or eligibility promises beyond what the pages already state. The hub says "commission only if it recovers money"; the article keeps its existing 30% Compensair figure where it already was. Neither page invents a fee.
- No schema or internal-link changes.

### Verification

- `npm run build`: passes (1,700 modules, 82 static HTML pages, sitemap 74 URLs).
- Prerendered `dist/flights/index.html`: block once, AirHelp CTA once, Compensair CTA once, 4/4 div tags, 1/1 table, 11/11 anchors, canonical `https://bookmethat.com/flights`, one H1, "How compensation is calculated" intact.
- Prerendered `dist/flight-delay-cancellation-refund-chargeback-guide/index.html`: block once, CTAs once, 7/7 div tags, 2/2 tables, 19/19 anchors, canonical and one H1 intact, "What To Do First (3 Steps)" intact.
- Live after deploy: both HTTP 200; block once on each; the three CTA labels once each on each; expected `tpk.lu` links present (hub: `DhUcIRcD` x2, `NgywpzQL` x1; article: `O7W8mEaB` x2, `77zG0qTq` x4); div/table/anchor tags balanced; canonical and single H1 intact; original sections intact.

### How to judge it

Do not judge in 48 hours. Compare the next complete 28-day window from 2026-12-22 on:

1. GA4 `affiliate_click` with `page_path=/flights` and `page_path=/flight-delay-cancellation-refund-chargeback-guide` (partner `airhelp` and `compensair`; the new CTAs add two click paths per page).
2. Clicks and CTR on the two pages in GSC, using a 28-day window that starts after the change.
3. The article's existing fee disclosure is unchanged; if clicks rise, check that the direct-claim option and the fee/share note are still visible.

If `affiliate_click` is zero after the page has impressions, check that the tpk.lu links render (not a redirect error) before changing the copy. If the article's overall clicks fall, the block may be competing with the existing mid-body links; the next lever is moving the block higher or making the comparison link more prominent, not adding a fourth CTA.

### Rollback

Revert commit `f34e05a` (three files, one self-contained block per page; no schema, sitemap or route depends on it). The hub copy is mirrored in two files, so revert `src/data/hubs.tsx` and `scripts/generate-static-pages.ts` together, or the SPA and prerendered pages will diverge.

---

## 2026-12-15 — M-020 closeout: /best-esim-japan CTA live and canonical

**Card:** M-020 (t_61dd17ea) — Weekly: improve one money page (one CTA/offer fix).
**Page:** /best-esim-japan — "Best eSIM for Japan 2026: Pocket Wi-Fi vs eSIM Tested on Shinkansen & Tokyo Metro".
**Change (commit 7a7114f):** page-specific primary CTA in the At a Glance card — "Get Saily 15% off — $13.50 for 5GB" to https://saily.tpk.lu/9KzgxKRI, with the note "Top pick on this page. Code TECH. Compare Airalo for the cheapest 3GB trip." The generic quiz link is replaced on this page only.

**Live verification (2026-12-15):**
- HTTP 200; canonical is https://bookmethat.com/best-esim-japan; one H1.
- CTA label appears twice — once in the At a Glance card with the note, once in the comparison table. The quiz link is gone from this page (0 matches), and there are six saily.tpk.lu links.
- Build: 70 routes and 62 indexable URLs. The sitemap has 0 of the 12 Japan duplicate URLs and 1 /best-esim-japan entry.
- Old URL /airalo-esim-for-japan returns a single 301 to /best-esim-japan (consolidation commit 2a23615).

**Why this page:** 1,209 impressions and 1 click at position 30.2 over the 28 days 2026-11-15 to 2026-12-12 — the highest-impression money page. The click came from the query "esim japan" at position 24.8. Titles and meta are already specific and numbers-led, so the missing piece was a next-step button, not a snippet rewrite.

**Judge on 2026-12-22:** GA4 affiliate_click with page_path=/best-esim-japan and partner saily, then clicks/CTR/position in GSC against the baseline. If clicks stay 0 while impressions hold, the CTA is not the constraint; the next lever is the page-3 head terms ("esim japan", "japan esim"), i.e. ranking content.

**Rollback:** revert commit 7a7114f (one optional field plus two template branches).

---

## 2026-12-15 — One internal link: broker comparison reached from the road-trip budget page

**Card:** t_c2988efa (weekly monetization card, key: link).
**Supporting page:** /road-trip-budget-car-scooter-rental-comparison — "Road Trip Budget Planner: Auto Europe vs EconomyBookings vs BikesBooking".
**Money page:** /discovercars-vs-localrent-vs-economybookings — "DiscoverCars vs Localrent vs EconomyBookings: Which Car Broker Is Safest in 2026?" (Tier 1).
**Change (commit 2050c82):** the page's existing `Related reading` block gained one item, inserted first — a link to the broker comparison. The block went from 3 to 4 items. No other content, heading, table, CTA or schema was touched.

**Why this pair:** the road-trip page's own summary says it "compare[s] major broker networks", and its body lists Auto Europe, EconomyBookings, BikesBooking and Searadar; the money page is the site's only dedicated broker comparison on total price, deposit hold, excess and cancellation. It was also the money page with the fewest related inbound links (3 related of 7 total), so the link went to the weakest-supported Tier 1 page instead of another page that already had 13.

**Live verification (2026-12-15):**
- Prerendered `dist/road-trip-budget-car-scooter-rental-comparison/index.html`: 4 `Related reading` items, the money page first, exactly one occurrence of the money page URL on the page; canonical `https://bookmethat.com/road-trip-budget-car-scooter-rental-comparison`; one H1.
- Live: HTTP 200 on https://bookmethat.com/road-trip-budget-car-scooter-rental-comparison with the same single link, same canonical and one H1.
- Deploy: commit pushed to main; Vercel production deployment `3kxx00mjd` Ready (build 11s).
- `python3 scripts/internal_link_audit.py https://bookmethat.com`: /discovercars-vs-localrent-vs-economybookings went from 7 inbound / 3 related to 8 / 4. Every money page still has at least one related inbound link; the lowest is now 4 (localrent-car-hire-secrets-balkans-georgia).
- The audit's `/go/*` "broken" list is a false positive: those are affiliate redirect tunnels that 301 out (verified /go/compensair returns a 301 to a tpk.lu affiliate URL with utm/sub_id). They are not 404s.

**Judge on 2026-12-22:** GA4 affiliate_click with page_path=/road-trip-budget-car-scooter-rental-comparison (this is an internal link, so watch that page's engagement/scroll as much as affiliate clicks), plus clicks/CTR/position on /discovercars-vs-localrent-vs-economybookings. The link should not move affiliate revenue by itself — it is a crawl-equity and conversion-path fix. If the money page's clicks stay flat, the next lever is its page-3 head terms, not another link.

**Rollback:** revert commit 2050c82 (one `<li>` removed from a static block).

---

## 2026-12-15 — Japan eSIM cluster consolidated: 12 duplicate URLs into /best-esim-japan

**Card:** M-026 (t_d774796a) — Consolidate the Japan eSIM duplicate cluster (12 URLs to one home).
**Home:** `/best-esim-japan` — "Best eSIM for Japan 2026: Pocket Wi-Fi vs. eSIM Tested on Shinkansen & Tokyo Metro" (Tier 1).
**Change (commit 2a23615):** 12 single-hop 301 redirects added in `vercel.json`, each to `/best-esim-japan`: `/abroad-in-japan-esim`, `/airalo-esim-for-japan`, `/airalo-japan-esim`, `/best-esim-for-japan`, `/best-esim-for-japan-reddit`, `/best-esim-japan-easy`, `/esim-for-japan-travel`, `/esims-for-japan`, `/holafly-esim-japan`, `/klook-esim-for-japan`, `/saily-esim-japan`, `/saily-esim-for-japan-easy`. The duplicate article bodies were removed from `src/data/articles-japan-esim.ts` / `src/data/articles.ts`, the canonical guide was expanded with provider and setup guidance, and the sitemap was regenerated (the 12 entries are gone). Build: 70 routes / 62 indexable URLs. Deploy: `dpl_EFYvmTjLEuhd54FDJuH55LNc2VWW`.

**Why:** the cluster split one search topic across 12 URLs, so impressions and internal equity were spread thin. `/best-esim-japan` carried 1,209 impressions / 1 click / position 30.2 in the 28 days 2026-11-15 to 2026-12-12; the old URLs were near zero. Consolidation puts one page in front of the whole cluster. This is Case 3 of `docs/monetization-diagnosis-2026-12-15.md` — the one structural fix worth making at this traffic level.

**Live verification (2026-12-15):**
- All 12 old URLs return a single 301 to `/best-esim-japan` (checked one by one with curl; every response was 301 with `Location: /best-esim-japan`).
- `/best-esim-japan`: HTTP 200, canonical `https://bookmethat.com/best-esim-japan` (self), one H1.
- Sitemap: 63 `<loc>` entries, exactly one `/best-esim-japan`, and none of the 12 old URLs (checked in `dist/sitemap.xml` after build).
- Build passes: 70 routes, 62 indexable URLs.
- The deployment is live — the redirects and the self-canonical were confirmed on https://bookmethat.com.

**Judge on 2026-12-22 (M-027):** `/best-esim-japan` impressions hold or rise; the 12 old URLs do not appear as separate impressions; canonical stays 200/self and old URLs still 301. If the home lost impressions, report the merge as wrong and propose a correction — do not count this as a win by default.

**Rollback — honest limit:** removing the 12 redirect entries in `vercel.json` is a one-block revert, but it only restores the old URLs as 404s. The merged content lives on `/best-esim-japan`; undoing the merge means deliberately re-splitting content back onto separate pages, which is a separate editorial decision, not a `git revert`. There is no clean single-commit rollback for the content half.

