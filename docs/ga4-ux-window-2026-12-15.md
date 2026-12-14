# BookMeThat — GA4 window check and pre-window baseline (2026-12-15)

**Key:** `ga4-ux-window`
**Property:** `514028007` · **Stream:** `G-W3YTBFV1LS`
**Requested window:** 2026-12-15 → 2026-12-22 (closes 2026-12-22)
**Pulled:** 2026-12-14 (data through 2026-12-14)

## 1. The window is still open — no rows are expected yet

A pull for `2026-12-15 → 2026-12-22` returns **no rows** (totals and per-event).
That is the calendar, not a tracking failure: the window ends 2026-12-22 and
GA4 also lags ~24–48h. The after-values must be read **on or after
2026-12-23**. Until then there is no money metric to claim.

## 2. The property is NOT tracking-out — it has real data

Last 90 days (2026-09-15 → 2026-12-14), property 514028007:

| Metric | Value |
|---|---:|
| Sessions | 139 |
| Total users | 133 |
| Page views | 193 |
| `page_view` | 193 |
| `session_start` | 139 |
| `first_visit` | 131 |
| `scroll` | 102 |
| `user_engagement` | 63 |
| `click` | 28 |
| `affiliate_click` | **0** |

So a near-zero window cannot be blamed on a dead tag: page views, sessions,
scrolls and engagements are arriving normally. The gap is specific to
`affiliate_click` and to consent (see §4–5).

## 3. Per-page baseline for the pages changed on 2026-12-15

Own baseline, 2026-11-15 → 2026-12-14 (not the site average):

| Page | Sessions | Page views | First visit | Scroll |
|---|---:|---:|---:|---:|
| `/viator-vs-getyourguide-vs-klook` | 6 | 6 | 6 | 3 |
| `/luggage-storage-radical-storage-guide` | 4 | 10 | 4 | 6 |
| `/flights` | not in top 50 | not in top 50 | — | — |

The two fixed pages are very low-traffic (6 and 10 page views in 30 days), so
any after-window comparison needs the same low-volume read: differences of one
or two sessions are noise. The 90-day site average (135 sessions) must not be
used as the comparator.

## 4. `affiliate_click` = 0 across 90 days — the money event is not arriving

The tracker is live in the built bundle (`dist/assets/index-*.js` contains
`affiliate_click`) and mounted at `src/App.tsx:1890`
(`OutboundClickTracker`), deployed 2026-12-08 (`effc048`). GA4 still returns
**0 `affiliate_click` rows** for 2026-09-15 → 2026-12-14, while 28 `click`
events and 193 page views exist.

Possible causes, unverified: the event name differs in the deployed path, the
capture listener is not attached on the routes where affiliate links sit, or
the events are dropped before reporting. This must be resolved **before**
2026-12-22, otherwise the window cannot answer whether the 2026-12-15 fixes
moved affiliate revenue.

## 5. Consent accept/reject is not recorded in GA4

There is no `consent_*` (or similarly named) event in the property: the full
90-day event list is exactly `page_view`, `session_start`, `first_visit`,
`scroll`, `user_engagement`, `click`. The cookie banner exists
(`#gdpr-cookie-banner` in `src/App.tsx`) but its accept/reject choice is not
sent to GA4.

Consequence: a low window cannot be split into "users declined" vs "no users".
Until a consent event (or a Consent Mode ping) is added, the only safe reading
is the raw event counts in §2.

## 6. What to run on 2026-12-23 (exact query)

```
property 514028007, dateRanges 2026-12-15..2026-12-22
dimensions: pagePath
metrics: sessions, screenPageViews, totalUsers
plus, same window:
dimensions: eventName, pagePath
metrics: eventCount
filter eventName in (affiliate_click, click, scroll, user_engagement, page_view)
compare each page with its own 2026-11-15..2026-12-14 baseline (§3)
record the after values in docs/ux-fixes-2026-12-15.md §3
```

Do not report a money result until `affiliate_click` rows exist for the window.