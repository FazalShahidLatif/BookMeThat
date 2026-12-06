# BookMeThat — Performance Status Report

**Date:** 28 October 2026
**Scope:** bookmethat.com only
**Project:** Google Cloud Console `bookmethat-513700` (Project #624501594514)
**Config:** `scripts/google-cloud-config.json`

---

## 1. Current Live Site Status

| Check | Result |
|---|---|
| Site URL (non-www) | https://bookmethat.com/ → HTTP 200 OK |
| Site URL (www) | https://www.bookmethat.com/ → 308 → bookmethat.com/ (single redirect, no loop) |
| ERR_TOO_MANY_REDIRECTS | **Resolved** — no loop, single redirect only |
| Adsterra Ads | **4/4 slots SERVING** (verified via verify-ads-live.mjs) |
| Build Status | Clean — 62 routes, 54 indexable URLs |
| Git Branch | main (in sync with origin/main) |

---

## 2. Google Search Console — Performance (7 Days Back vs Current)

### 2.1 GSC 28-Day Window (15 Sep – 11 Oct 2026) — Baseline

| Metric | Value |
|---|---|
| Impressions | 1,664 |
| Clicks | 2 |
| CTR | 0.12% |
| Average Position | 38.6 |

### 2.2 GSC Updated Window (Sep 17 – Oct 14, 2026) — After Bot Filter Off

| Metric | Value | Change vs Baseline |
|---|---|---|
| Impressions | 1,792 | +128 (+7.7%) |
| Clicks | 3 | +1 (+50%) |
| CTR | 0.17% | +0.05 pts |
| Average Position | 37.3 | -1.3 places (better) |

### 2.3 GSC 90-Day Query Data

| Query | Impressions | Position |
|---|---|---|
| "best esim" | 53 | 71.3 |
| "best travel esim" | 28 | 73.9 |
| "best esim for travel" | 23 | 82.9 |
| "american esim travel" | 11 | 84.8 |
| "airalo vs saily" | 3 | 47.5 |
| Site-wide total | 278 | — |

### 2.4 Top Pages by Impressions (90-Day)

| Page | Impressions | Position | Clicks |
|---|---|---|---|
| /best-esim-usa | 331 | 76.0 | 0 |
| /luggage-storage-radical-storage-guide | 335 | 32.1 | 0 |
| /localrent-georgia-tbilisi-car-rental-reviews-model | 192 | 14.9 | 0 |
| /flight-delay-compensation-compensair-airhelp | 55 | 20.2 | 0 |
| /best-esim-japan | 54 | 44.3 | 0 |
| /claiming-flight-reimbursement-us-dot-vs-eu261 | 22 | 10.5 | 0 |
| /flights | 34 | 7.4 | 0 |
| /esim | 17 | 48.2 | 0 |

### 2.5 Country Mix (GSC)

| Country | Impressions | Clicks |
|---|---|---|
| United States | 637 | 1 |
| United Arab Emirates | 15 | 0 |
| Australia | 33 | 0 |
| Poland | 12 | 1 |
| Other | ~5 | 0 |

---

## 3. Google Analytics 4 — Performance

### 3.1 GA4 28-Day Window (Sep 19 – Oct 16, 2026) — After Bot Filter Off

| Metric | Value |
|---|---|
| Sessions | 87 |
| Users | 82 |
| Pageviews | 126 |
| Bounce Rate | 78.2% |
| Avg Session Duration | 15s |

### 3.2 GA4 Traffic Sources

| Source | Sessions | Share |
|---|---|---|
| Direct | 70 | 80% |
| Organic Search | 14 | 16% |
| Organic Social | 1 | 1% |
| Referral | 1 | 1% |
| Unassigned | 1 | 1% |

### 3.3 GA4 Countries

| Country | Sessions |
|---|---|
| United States | 43 |
| Pakistan | 15 |
| China | 14 |
| India | 7 |
| Germany | 2 |
| Canada | 1 |

### 3.4 GA4 Device Split

| Device | Sessions | Bounce | Avg Duration |
|---|---|---|---|
| Desktop | ~70 | ~78% | ~15s |
| Mobile | ~17 | ~78% | ~15s |

### 3.5 Bot Traffic (Historical)

| Metric | Value |
|---|---|
| Total sessions (pre-filter) | 112 |
| "Smart TV" bot sessions | 59 (53%) |
| Human sessions | 53 |
| Human pageviews | 81/month |

---

## 4. Adsterra Ads — Live Status

| Slot ID | Zone | Size | Status |
|---|---|---|---|
| ad-slot-article-top | leaderboard | 728×90 | **SERVING** |
| ad-slot-article-mid | rectangle | 300×250 | **SERVING** |
| ad-slot-footer | leaderboard | 728×90 | **SERVING** |
| ad-slot-footer-tall | skyscraper | 160×600 | **SERVING** (xl only) |

**Revenue:** $0.00 (traffic too low for meaningful ad revenue — ~81 pageviews/month)

---

## 5. Affiliate Links (Travelpayouts)

| Metric | Value |
|---|---|
| Total /go/ links | 27 |
| Working redirects | 27/27 (301) |
| Dead links fixed | 19 (previously 404/SPA fallback) |
| Affiliate revenue | $0.00 |

---

## 6. SERP API Rank Tracking

| Metric | Value |
|---|---|
| Keywords tracked | 10 |
| Portfolio sites tracked | 12 |
| Schedule | Monthly (1st, 8:00 AM) via Windows Task Scheduler |
| Script | scripts/serp_rank_tracker.py |
| Digest | SERP-RANKING-DIGEST.md |

---

## 7. SEO Fixes Applied (Recent)

| Fix | Commit | Status |
|---|---|---|
| CTR title rewrites (homepage, /flights, /esim) | Multiple | Live |
| /best-esim-usa title + answer block | d27b37a | Live |
| /flights + /esim silo titles | 68a4e82 | Live |
| 13 promo codes corrected | — | Live |
| 3 journey pages (Georgia, Japan, SE Asia) | — | Live |
| Sitemap auto-generation (55 URLs) | — | Live |
| Hero rewrite (value prop + search widget) | 2d9346f | Live |
| Bounce monitor script | 41f85c7 | Committed |
| Redirect loop fix (catch-all removed) | 21be3a7 | Live |
| Privacy-policy 301 → /privacy | c9c4f22 | Live |
| /home, /index.html, /about → 200 | 9317315 | Live |

---

## 8. Google Cloud Console Configuration

| Field | Value |
|---|---|
| Project ID | bookmethat-513700 |
| Project Number | 624501594514 |
| Service Account | support@saasskul-xyz.iam.gserviceaccount.com |
| GSC Property | https://www.bookmethat.com/ |
| GA4 Property ID | 514028007 |
| OAuth Token | C:\Users\accts\AppData\Local\hermes\google_token.json |
| Config File | scripts/google-cloud-config.json |

**Note:** Current OAuth token has YouTube scopes only. GSC/GA4 scopes need to be added via OAuth consent screen re-authorization for the bookmethat-513700 project.

---

## 9. Revenue Summary

| Source | Revenue | Target | Gap |
|---|---|---|---|
| Adsterra | $0.00 | $500/mo | $500 |
| Travelpayouts Affiliate | $0.00 | $500/mo | $500 |
| **Total** | **$0.00** | **$500/mo** | **$500** |

**Key constraint:** ~53 human sessions/month. Display ads need ~125,000 pageviews/month for $500. Affiliate needs ~10× more traffic.

---

## 10. Action Items

1. **Re-authorize OAuth** for bookmethat-513700 with GSC + GA4 scopes
2. **Add sc-domain:bookmethat.com** in Search Console (manual UI action)
3. **Update ads.txt** with Adsterra publisher line
4. **Continue SERP rank tracking** (monthly automated)
5. **Build more journey pages** for affiliate revenue
6. **Monitor bounce rate** via bounce-monitor.py (monthly)