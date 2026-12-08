# Monetisation change log — one entry per change

One entry per money-page change. Each entry records the baseline, the single
change, what was deliberately left alone, how it was verified, and how to
judge it. Entries are added when the change goes live, not when it is planned.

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