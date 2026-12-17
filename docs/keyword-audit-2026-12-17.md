# BookMeThat — keyword audit and decision (2026-12-17)

**Key:** keyword-audit
**Repo:** `C:/Users/accts/bookmethat-repo`
**Site:** https://bookmethat.com
**Inputs:** 5 CSV exports from the user's keyword tool, all "broad match, US", dated 2026-12-17.

---

## Bottom line

1. **Use the data, but only a small part of it.** The 5 files hold 945 keyword rows. Only about 26 of them are worth a new page right now. The rest are either off-topic, duplicate the same search intent, or have numbers you should not plan around yet.
2. **Three clusters are worth building:** eSIM by country (best money, because the site already sells eSIM links), luggage storage by city/airport (commercial, but no luggage partner yet), and a small set of destination travel guides (top funnel, feeds the eSIM/car/flights pages).
3. **Do not build 342 travel-guide pages, do not build a page for every luggage city, and do not use the local-rent file.** It is mostly Spanish-language office/shop rentals, not car rental.

This is a decision and a plan, not a claim that pages are live. Nothing has been published yet. The board task is M-030.

---

## 1. What was in the files

| File | Rows | What it actually contains | Verdict |
|---|---:|---|---|
| `travel-guide_broad-match_us_2026-12-17.csv` | 372 | Mostly "X travel guide" for countries and cities, but also book-brand terms (Lonely Planet, Rick Steves, Dorling Kindersley), video game/TV terms (Octopath Traveler, Torn City, Fellow Travelers), and specific venues/museums | **Partly usable** — about 250 genuine destination guides, the rest not |
| `luggage-storage_broad-match_us_2026-12-17.csv` | 353 | "Luggage storage [city/airport]" plus a few competitor-brand searches (LuggageHero, Bounce) | **Usable** — strong commercial cluster, but no luggage partner on the site yet |
| `local-rent_broad-match_us_2026-12-17.csv` | 14 | 13 Spanish-language commercial real-estate/office rental terms ("locales comerciales en renta") plus one car term ("rent a car locally") | **Discard** — wrong topic for a US travel affiliate site |
| `best-esim_broad-match_us_2026-12-17.csv` | 156 | "Best eSIM for X" / "best eSIM X", plus a few generic and IoT/enterprise terms | **Usable as a keyword list** — see the warning in section 4 |
| `best-esim_broad-match_us_2026-12-17 (1).csv` | 50 | Same intent, different seed set; no keyword overlap with the file above | **Usable** — this is the more reliable metric set |

Totals: 945 rows. eSIM rows: 206. Luggage rows: 350 (3 are brand searches). Travel-guide rows: 342 (327 after removing brand/game/venue terms). Local-rent: 14, of which 1 is on-topic.

No keyword appears in more than one file, so there is no duplicate-row problem between files. There are, however, many near-duplicates inside the files (see section 4).

---

## 2. What is usable, and what is not

### eSIM — use it

The site already has `/best-esim-europe`, `/best-esim-italy`, `/best-esim-japan`, `/best-esim-usa` and two Southeast Asia pages. The gap is country pages for everywhere else. "Best eSIM for Mexico" and similar are commercial searches with a clear next step (buy a data plan), which is exactly what the existing eSIM pages do well.

Use **12 pages** first (section 3). Do not make a page for every one of the 206 rows; many are low-volume variants of a country you already cover (for example "best esim for south korea" belongs on the Korea page, and "best esim in japan" belongs on the Japan page).

### Luggage storage — use it, but check the money path first

350 rows, top cities at 1,000 searches a month, difficulty 15–29, pay-per-click about $0.80–$2.30. That is a real commercial cluster: people who land at an airport or station and need to store a bag.

The problem is monetization depth. The site has a Radical Storage affiliate link, but no dedicated luggage-storage comparison or partner page, so these pages would earn less directly than an eSIM page with a purchase path. These pages can still earn from display ads and from links to the eSIM/car/flights pages, but they are not the same as an eSIM page with a purchase link. So: build a small number (6 in Wave 1–2), make each page genuinely useful (what is available, prices, opening hours, security, nearby options), and add a luggage-storage partner or a clear "book storage" CTA before treating these as money pages.

Do **not** build pages for competitor-brand searches such as "luggagehero - luggage storage penn station" or "bounce luggage storage capitol hill". Those are searches for another company's brand. They are not a content opportunity for us.

### Travel guides — use only a handful

342 rows match "travel guide". Most are legitimate country guides (Egypt, Patagonia, Bhutan, Bosnia, Madagascar, Jamaica, Singapore, Nepal, Chile, and many more). But the file also contains book-brand searches, game/TV searches, and one-off venues. And the site's own rule is **no thin content**: every article must be at least 900 words. Publishing 300 short guides would break that rule and add pages that do not rank.

Use **7 guides** in this plan (section 3), then wait for data before adding more. Each one must be a full guide (where to go, when, how to get around, cost, eSIM/car/flights links), not a 400-word summary.

### Local rent — discard the file

Only "rent a car locally" (590 searches, difficulty 21, about $1.50 CPC) is relevant. Keep it as a secondary phrase on the existing car-rental hub or the Localrent review; it is not enough for a new page. The other 13 rows are Spanish terms for renting commercial premises or offices — a different business and a different audience.

---

## 3. The decision: 26 pages in three waves

Metrics are from the CSVs. "Source" shows which file the row came from. Wave 1 is the first batch; Wave 2 waits for Wave 1 data; Phase 3 is a watch list, not a commitment.

### Wave 1 — build first (12 pages)

| Page | Target keyword | Volume | Difficulty | CPC | Source |
|---|---|---:|---:|---:|---|
| `/best-esim-mexico` | best esim for mexico | 1,000 | 22 | $3.45 | esim_a |
| `/best-esim-vietnam` | best esim for vietnam | 880 | 22 | $2.55 | esim_a |
| `/best-esim-australia` | best esim australia | 720 | 25 | $3.47 | esim_a |
| `/best-esim-canada` | best esim for canada | 590 | 15 | $2.92 | esim_a |
| `/best-esim-greece` | best esim for greece | 590 | 21 | $3.11 | esim_a |
| `/best-esim-korea` | best esim for korea | 590 | 21 | $2.57 | esim_a |
| `/luggage-storage-manhattan` | luggage storage manhattan | 1,000 | 19 | $1.57 | luggage |
| `/luggage-storage-seattle-airport` | seattle airport luggage storage | 720 | 15 | $0.80 | luggage |
| `/luggage-storage-lax` | luggage storage at lax los angeles | 880 | 25 | $0.98 | luggage |
| `/egypt-travel-guide` | egypt travel guide | 1,000 | 25 | $3.46 | travel |
| `/patagonia-travel-guide` | patagonia travel guide | 1,000 | 20 | $2.45 | travel |
| `/bhutan-travel-guide` | bhutan travel guide | 1,000 | 22 | $2.34 | travel |

Why these: they combine real search volume with a difficulty the site can realistically attack, and each has a clear reason to exist. The eSIM pages have a purchase path. The luggage pages have a clear visitor need. The guides are strong top-funnel terms with decent pay-per-click, and they link to the money pages.

### Wave 2 — build after Wave 1 data (14 pages)

| Page | Target keyword | Volume | Difficulty | CPC | Source |
|---|---|---:|---:|---:|---|
| `/best-esim-portugal` | best esim for portugal | 590 | 22 | $3.07 | esim_a |
| `/best-esim-brazil` | best esim for brazil | 480 | 16 | $3.03 | esim_a |
| `/best-esim-germany` | best esim for germany | 480 | 21 | $3.84 | esim_a |
| `/best-uk-esim` | best uk esim | 210 | 19 | $3.79 | esim_a |
| `/best-esim-spain` | best esim spain | 210 | 22 | $3.39 | esim_a |
| `/best-esim-argentina` | best esim for argentina | 320 | 9 | $3.19 | esim_b |
| `/luggage-storage-madrid` | luggage storage madrid | 590 | 21 | $1.26 | luggage |
| `/luggage-storage-rome` | luggage storage rome | 590 | 22 | $1.37 | luggage |
| `/luggage-storage-boston` | boston luggage storage | 590 | 23 | $1.57 | luggage |
| `/luggage-storage-chicago` | luggage storage chicago | 1,000 | 25 | $1.48 | luggage |
| `/bosnia-herzegovina-travel-guide` | travel guide bosnia herzegovina | 1,000 | 17 | $1.50 | travel |
| `/madagascar-travel-guide` | madagascar travel guide | 1,000 | 22 | $1.98 | travel |
| `/nepal-travel-guide` | nepal travel guide | 880 | 20 | $1.58 | travel |
| `/chile-travel-guide` | chile travel guide | 1,000 | 25 | $1.90 | travel |

Note: Argentina comes from the `esim_b` file, whose numbers are less reliable (section 4). It has low difficulty (9), so it is a reasonable early win, but validate the volume before treating it as a major page.

### Phase 3 — watch list, not a promise

These are usable but held back until the first waves are measured, because they either have higher difficulty, lower volume, or overlap an existing page:

- eSIM: Iceland (390/22/$2.84), Ireland (390/23/$3.10), Norway (260/13/$3.05), Panama (260/19/$2.72), Hong Kong (260/22/$2.71), Kenya (260/20/$3.01), Guatemala (260/4/$3.19), El Salvador (210/12/$2.93).
- Luggage: San Diego (1,000/29), Las Vegas (720/29), New Orleans (720/27), Miami Beach (590/26), Barcelona (590/29), San Francisco airport (720/24).
- Guides: Singapore (1,000/21/$1.01), Jamaica (1,000/23/$1.70), Ecuador (1,000/20/$1.10), Ghana (880/19/$1.49), Malaysia (880/23/$1.34), Guatemala (480/17/$1.23), New Orleans (590/17/$1.00), Wyoming (590/21/$1.81).

---

## 4. Data-quality warnings — read before you plan around these numbers

1. **The two eSIM files do not agree on difficulty.** The 50-row file shows difficulty 15–28 for the same intent; the 156-row file shows 0–14 for most rows, and one row gives a 9-word query ("esim south america bolivia coverage which works best 2026") a volume of 3,600 with difficulty 0 and pay-per-click $0.00. That combination is not believable for a specific long query. Use the 50-row file for planning and the 156-row file only as a list of keyword ideas. Validate any top pick in Google Keyword Planner before you commit budget or a content slot.
2. **The travel-guide file contains non-content rows.** Book-brand terms (Lonely Planet, Rick Steves, National Geographic, Dorling Kindersley, Eyewitness, Moon, Monocle, The Vice), video game/TV terms (Octopath Traveler 1/2, Torn City, Dragon Traveler, Fellow Travelers, Tracee Ellis Ross), and specific venues/museums (for example Jensen Beach Causeway, Marsh-Billings, Fort Pulaski, Fort Sumter and Playas de Bonita). These are not guide topics for this site. They were filtered out of the slate.
3. **Duplicate intent is everywhere.** "Best esim for korea", "best esim for south korea" and "best esim korea" are one page. "Luggage storage manhattan" and "manhattan luggage storage" are one page. "Luggage storage chicago" and "chicago luggage storage" are one page. "Luggage storage at lax los angeles", "luggage storage los angeles" and "lax airport luggage storage" are one page. Writing separate pages for each would split the same intent and weaken all of them.
4. **The local-rent file is mislabeled.** It is mostly Spanish commercial real estate. Only one row is car rental.
5. **Zero or near-zero pay-per-click is common** on informational rows (for example "cape verde islands travel guide" at $0.00). That does not mean the keyword is bad; it means the ad auction is weak. For an affiliate site, search volume and intent matter more than CPC. I still used CPC as a secondary signal only.

---

## 5. What happens next (and how it is measured)

1. **Board:** add M-030 "Keyword audit: build the eSIM, luggage-storage and travel-guide slate" in Backlog. Acceptance: the slate in this document is approved, Wave 1 pages are written at 900+ words, live with self-canonicals and sitemap entries, and internal links go to the existing eSIM/luggage/guide hubs.
2. **Build order:** one cluster at a time. eSIM first (money path exists), then luggage (needs a partner/CTA decision), then guides (top funnel). Do not mix clusters in one release.
3. **Measurement:** for each page, record the target keyword, GSC impressions/clicks/position at 28 days, and GA4 `affiliate_click` if the page has a partner link. Compare each page with its own pre-launch baseline (zero), not with the site average. The Japan eSIM consolidation (M-027) is the reference for how a merge should be judged.
4. **Kill/scale rule:** if a page has impressions but no clicks after 28 days, fix the title/meta and the answer above the fold before writing a new page. If it has clicks but no affiliate clicks, the page is attracting the wrong intent or the CTA is missing. Do not add pages to fix a page that is not working.
5. **No page without a reason.** Every new URL must map to one row in this table, and every row must have a 900+ word plan. If a keyword cannot support that, it stays in the watch list.

---

## 6. What is not done

- No new pages have been written or published. This document is the audit and the decision.
- No luggage-storage partner or CTA has been added. That is a separate decision and should be made before the luggage pages are built.
- The `esim_b` metrics are not validated. Wave 1 and most of Wave 2 come from the `esim_a` file for that reason; Argentina is the one Wave 2 row from `esim_b`.
- The local-rent file is not used except for "rent a car locally" as a secondary phrase.
