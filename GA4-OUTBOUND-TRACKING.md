# GA4 Outbound-Click Tracking

## What was added

- `src/components/OutboundClickTracker.tsx` — one delegated click listener, mounted once in `src/App.tsx`.
- Fires a single `outbound_click` GA4 event when a visitor clicks:
  - any link to a different domain, or
  - any `/go/:id` affiliate redirect link on this site.
- Internal links (`/`, `/planner`, `#anchors`) are ignored, so the event means "left the site or went to a partner".
- This is the only outbound-click listener. An earlier inline handler added with the best-pick card work was removed so one click fires one event, not two.

## Event parameters

| Parameter | Example | Notes |
|---|---|---|
| `link_url` | `https://www.example.com/...` | Full destination URL |
| `link_domain` | `www.example.com` | Hostname |
| `link_text` | `Saily eSIM` | Visible text, image alt, or aria-label; max 120 chars |
| `outbound` | `true` | Always true |
| `page_path` | `/` | Page path where the click happened |
| `partner_id` | `expedia` | Only for `/go/:id` links |
| `partner_name` | `Expedia Group` | Only for `/go/:id` links |
| `partner_url` | `https://...` | Only for `/go/:id` links whose partner entry has a direct URL |

Modified clicks (Ctrl/Cmd + click, middle click) are left to the browser and are not counted here, so one click is one event.

## Consent

GA4 runs under Consent Mode v2 with `analytics_storage` denied by default. The event is sent only after the visitor accepts analytics (Accept All / analytics granted). If the Events report shows nothing, check that the banner was accepted and that an ad blocker is not blocking `googletagmanager.com`.

## Where to see it

- GA4 → Admin → Events (custom events can take up to 24 hours to appear).
- Explore → Free form: dimension **Event name** = `outbound_click`, metric **Event count**, breakdown by **partner_name** or **link_domain**.
- Use `link_text` to see which partner card or CTA gets clicks, and `link_domain` to compare partner sites.

## Verification

Built and tested in a headless browser against the production bundle:

- external link → 1 `outbound_click` with `link_domain = www.example.com`
- `/go/expedia` → 1 `outbound_click` with `partner_id = expedia`, `partner_name = Expedia Group`
- internal link → 0 events

The first test run exposed a filter bug (external links were being treated as internal); it was fixed and the test passed.

## Files

- `src/components/OutboundClickTracker.tsx` — the listener and event parameters
- `src/App.tsx` — mounts the tracker once at the app root