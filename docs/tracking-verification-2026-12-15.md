# Tracking verification — 2026-12-15

Card: `t_ea06860f` (Biweekly: verify affiliate clicks and sitemap)
Live site: https://bookmethat.com
Build: `73f341e` (fix: replace two placeholder eSIM CTAs with working links)

## 1. Sitemap — PASS

- Live `/sitemap.xml`: **75 URLs**
- Built `dist/sitemap.xml`: **75 URLs**
- Sets identical (no URL only on one side), every URL returns 200/301/302.
- The build log prints "74 indexable URLs" because it counts article pages and
  emits the homepage separately; 74 + homepage = 75. The XML itself has 75.

## 2. Affiliate links — PASS (with bot challenges, not broken links)

Built HTML contains 14 distinct external partner links and 11 distinct `/go/`
tunnels. Checked with HTTP GET (following redirects):

- Hard failures (404, 400, 410, 5xx, network): **0**
- Bot challenges (401/403/429) that still land on a live partner domain: **6**
  - `economybookings.tpk.lu/koWZfRVI` → economybookings.com (403)
  - `gocity.tpk.lu/u1mHhjxd` → gocity.com (403)
  - `saily.tpk.lu/9KzgxKRI` → saily.com (403)
  - `/go/expedia` → expedia.com (429)
  - `/go/gocity` → gocity.com (403)
  - `/go/klook` → klook.com (403)

These are partner anti-bot/rate-limit responses, not dead links. The 2026-12-09
browser test already loaded the three tpk.lu challenge URLs in a real browser
and landed on the partner sites. `/go/nordvpn` returns 301 to nordvpn.com.

### Fixed in this build

Two CTAs had literal `...` placeholders (broken links) that slipped through the
sanitizer:

- `/airalo-esim-review` — "Get Airalo eSIM (Code APAC15)" now points to
  `/go/airalo` (verified: `airalo.tpk.lu/X5knsFOB` → 200 → airalo.com).
- `/nomad-esim-review` — "Get Nomad eSIM" now points to `https://nomad.com`
  (direct link). Nomad's affiliate program runs on Impact.com, not TravelPayouts,
  so there is no tracked `/go/` destination for it; this is a direct brand link
  with no affiliate cookie.

Live check after deploy: both pages serve the new links and contain no `...`
placeholder.

## 3. GA4 `affiliate_click` — mechanism verified, report arrival pending

Live click test on the deployed `/airalo-esim-review` page, with analytics
consent granted:

- The site's own tracker fired **one** `affiliate_click` event.
- Parameters: `partner=airalo`, `link_url=https://airalo.tpk.lu/X5knsFOB`,
  `link_domain=airalo.tpk.lu`, `link_text="Get Airalo eSIM (Code APAC15) →"`,
  `page_path=/airalo-esim-review`, `redirect_id=airalo`.
- A collect request to `google-analytics.com/g/collect` was observed with
  `en=affiliate_click` and all of the above parameters.

GA4 property `514028007` (bookmethat.com, stream `G-W3YTBFV1LS`):

- 32 events in the last 27 days (page_view, session_start, user_engagement,
  first_visit, scroll) — the property is receiving traffic.
- **0 `affiliate_click` events** in that 27-day report.
- The test click's event is not yet visible in the Data API or Realtime report
  (the Realtime endpoint rejected the date payload in this environment; the
  standard report has not caught up). This is consistent with report processing
  lag on a low-traffic property, not with a missing event in the browser.

Conclusion: the click event fires and leaves the browser with correct parameters.
Report-level confirmation needs one recheck after GA4 processing catches up
(suggested 2026-12-17/18). Note the banner defaults to
`analytics_storage: denied`; the event only reaches GA4 after a visitor accepts
analytics, so organic clicks are the real test.

## 4. What is not claimed

- No GA4 report line showing `affiliate_click` yet — that is the one open item,
  tracked in the follow-up recheck task.
- The 403/429 partner responses were not clicked through in a browser for this
  run; they were classified from their final partner URLs and the 2026-12-09
  browser evidence.