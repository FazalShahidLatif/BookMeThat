import { useEffect } from 'react';
import { AFFILIATES } from '../data/affiliates';

/**
 * GA4 outbound-click tracking.
 *
 * Fires a single `outbound_click` event whenever a visitor leaves the site for
 * another domain, or clicks one of our own /go/:id affiliate redirect links.
 *
 * Why a delegated listener instead of hooks on every link:
 *  - covers all 150+ affiliate links and the /go/:id redirect tunnel with one rule
 *  - no changes needed in the many link components
 *  - works for links added later
 *
 * Parameters sent to GA4:
 *  link_url      full URL the visitor clicked
 *  link_domain   hostname of the destination
 *  link_text     visible link text (or image alt / aria-label), trimmed to 120 chars
 *  outbound      always "true" (matches GA4's outbound-click naming)
 *  partner_id    for /go/:id links, the affiliate id
 *  partner_name  for /go/:id links, the human-readable partner name
 *  partner_url   for /go/:id links, the direct partner URL from our affiliate map
 */

const partnerById = new Map(AFFILIATES.map((partner) => [partner.id, partner]));

function track(eventName: string, params: Record<string, unknown>) {
  const w = window as any;
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  } else if (w.dataLayer) {
    // The gtag library is deferred until after window.load. If a click somehow
    // arrives before it, queue the event in the same queue the library reads.
    w.dataLayer.push({ event: eventName, ...params });
  }
}

function linkText(link: HTMLAnchorElement): string {
  const direct = (link.textContent || '').replace(/\s+/g, ' ').trim();
  if (direct) return direct.slice(0, 120);

  const imageAlt = link.querySelector('img[alt]')?.getAttribute('alt');
  if (imageAlt && imageAlt.trim()) return imageAlt.trim().slice(0, 120);

  return (link.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 120);
}

export default function OutboundClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
          if (event.defaultPrevented || event.button !== 0) return;

          const target = event.target as Element | null;
          const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
          if (!link) return;

          const href = link.getAttribute('href');
          if (!href || href.startsWith('#')) return;
          if (/^(mailto:|tel:|javascript:|data:)/i.test(href)) return;

          let url: URL;
          try {
            url = new URL(href, window.location.href);
          } catch {
            return;
          }

          const sameOrigin = url.origin === window.location.origin;
          const isRedirectLink = sameOrigin && url.pathname.startsWith('/go/');
          if (sameOrigin && !isRedirectLink) return;

          const partnerId = isRedirectLink ? decodeURIComponent(url.pathname.split('/')[2] || '') : undefined;
          const partner = partnerId ? partnerById.get(partnerId) : undefined;

          const params: Record<string, unknown> = {
            link_url: url.href,
            link_domain: url.hostname,
            link_text: linkText(link),
            outbound: true,
            page_path: window.location.pathname,
          };

          if (isRedirectLink) {
            params.partner_id = partnerId;
            if (partner) {
              params.partner_name = partner.name;
              if (/^https?:\/\//i.test(partner.url)) params.partner_url = partner.url;
            }
          }

          // Track only. The existing /go/ redirect handler owns navigation and modal
          // behaviour, so this listener must not preventDefault or redirect.
          track('outbound_click', params);
        };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
}