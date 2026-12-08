# Monetisation change log — one entry per change

One entry per money-page change. Each entry records the baseline, the single
change, what was deliberately left alone, how it was verified, and how to
judge it. Entries are added when the change goes live, not when it is planned.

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

