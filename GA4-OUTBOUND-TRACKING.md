# GA4 Affiliate-Click Tracking

## What was added

- `src/components/OutboundClickTracker.tsx` — one delegated click listener, mounted once in `src/App.tsx`.
- Fires a single `affiliate_click` GA4 event when a visitor clicks:
  - a `/go/:id` affiliate redirect link on this site, or
  - a direct partner link on a tracked domain (`tpk.lu`, `tp.media`, or a partner host from the `AFFILIATES` map).
- Internal links (`/`, `/planner`, `#anchors`) are ignored, so the event means "left for an affiliate partner".
- The listener runs in the capture phase, so it still fires when the `/go/` modal handler calls `preventDefault()` and shows the redirect interstitial.

## Event parameters

| Parameter | Example | Notes |
|---|---|---|
| `partner` | `localrent` | Stable partner id; use this for breakdowns |
| `partner_name` | `Localrent Cars` | Human-readable name |
| `link_url` | `https://localrent.tpk.lu/YI6tdTTl` | Destination. For `/go/` links this is the partner's direct URL, not the `/go/` path |
| `link_domain` | `localrent.tpk.lu` | Destination hostname |
| `link_text` | `Localrent Cars` | Visible link text, image alt, or aria-label; max 120 chars |
| `page_path` | `/car-rental` | Page path where the click happened |
| `page_location` | `https://bookmethat.com/car-rental` | Full page URL where the click happened |
| `redirect_id` | `localrent` | Only on `/go/` links; the id in the `/go/` path |

Modified clicks (Ctrl/Cmd + click, middle click) still count as one click. The listener does not block the default action.

## Consent

GA4 runs under Consent Mode v2 with `analytics_storage` denied by default. The event is sent only after the visitor accepts analytics (Accept Optimal Cookies). If the Events report shows nothing, check that the banner was accepted and that an ad blocker is not blocking `googletagmanager.com`.

## Where to see it

- GA4 → Admin → Events (custom events can take up to 24 hours to appear).
- Explore → Free form: dimension **Event name** = `affiliate_click`, metric **Event count**, breakdown by **partner** or **link_domain**.
- Use `link_text` to see which partner card or CTA gets clicks, and `page_path` to see which money page produced them.

## Verification

Tested in a real browser against the production bundle:

1. Open a money page and accept the cookie banner.
2. Click a Localrent/EconomyBookings link on the car rental hub or Localrent review.
3. Confirm one `affiliate_click` event with `partner=localrent` (or `economybookings`) and the correct `page_path`, then check the GA4 collect request for `en=affiliate_click`.
4. Internal link → 0 events. Direct tpk.lu link → 1 event with the partner id from the host. `/go/:id` link → 1 event with the mapped partner and the direct partner URL as `link_url`.

The first implementation exposed two bugs, both fixed: external links were being treated as internal (the filter used the wrong origin check), and a second inline handler in `index.html` fired a second event. Only the tracker remains as the single source of truth.

## Files

- `src/components/OutboundClickTracker.tsx` — the listener and event parameters
- `src/App.tsx` — mounts the tracker once at the app root
- `index.html` — no inline click handler; the tracker is the only listener
