import { useEffect } from 'react';
import { AFFILIATES } from '../data/affiliates';
import type { AffiliatePartner } from '../types';

/**
 * GA4 affiliate_click tracking.
 *
 * Fires one `affiliate_click` event when a visitor clicks an affiliate link:
 *   - a /go/:id redirect link on this site
 *   - any direct partner link (tpk.lu, tp.media, or a known partner domain)
 *
 * Why a delegated capture listener:
 *   - covers every affiliate link, including ones added later
 *   - capture phase runs before the /go/ modal handler's preventDefault, so
 *     the click is recorded even though the visitor is then shown the modal
 *   - the listener only reports; it never prevents default or navigates
 *
 * Event parameters:
 *   partner         stable partner id (e.g. localrent, airalo, expedia)
 *   partner_name    human-readable partner name
 *   link_url        destination the visitor was sent to (for /go/ links, the
 *                   partner's direct URL, not the /go/ path)
 *   link_domain     destination hostname
 *   link_text       visible link text (or image alt / aria-label), max 120 chars
 *   page_path       path of the page where the click happened
 *   page_location   full URL of the page where the click happened
 */

const partnerById = new Map(AFFILIATES.map((partner) => [partner.id, partner]));
const partnerByHost = new Map<string, AffiliatePartner>();
for (const partner of AFFILIATES) {
  try {
    partnerByHost.set(new URL(partner.url).hostname, partner);
  } catch {
    // A malformed partner URL should not break tracking for the other links.
  }
}

const TRACKED_HOST_SUFFIXES = ['tpk.lu', 'tp.media'];

function partnerFromHost(hostname: string): AffiliatePartner | undefined {
  const host = hostname.toLowerCase();
  const direct = partnerByHost.get(host);
  if (direct) return direct;

  for (const suffix of TRACKED_HOST_SUFFIXES) {
    if (!host.endsWith(suffix)) continue;
    const labels = host.split('.').filter((label) => label !== 'tpk' && label !== 'lu' && label !== 'media');
    const label = labels.find((part) => part !== 'www') || labels[0] || '';
    const byId = partnerById.get(label);
    if (byId) return byId;
    const byName = AFFILIATES.find((partner) =>
      partner.name.toLowerCase().includes(label.toLowerCase())
    );
    if (byName) return byName;
  }
  return undefined;
}

function linkText(link: HTMLAnchorElement): string {
  const direct = (link.textContent || '').replace(/\s+/g, ' ').trim();
  if (direct) return direct.slice(0, 120);

  const imageAlt = link.querySelector('img[alt]')?.getAttribute('alt');
  if (imageAlt && imageAlt.trim()) return imageAlt.trim().slice(0, 120);

  return (link.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 120);
}

function track(params: Record<string, unknown>) {
  const w = window as any;
  if (typeof w.gtag === 'function') {
    w.gtag('event', 'affiliate_click', params);
  } else if (w.dataLayer) {
    // The gtag library is deferred until after window.load. If a click arrives
    // before it, queue the same command the library would read.
    w.dataLayer.push({ event: 'affiliate_click', ...params });
  }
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
      const redirectMatch = sameOrigin ? url.pathname.match(/^\/go\/([^/]+)/) : null;
      const redirectId = redirectMatch ? decodeURIComponent(redirectMatch[1]) : undefined;
      const hostPartner = partnerFromHost(url.hostname);

      const partner = redirectId ? partnerById.get(redirectId) : hostPartner;
      if (!partner && !redirectId) return;

      const partnerId = partner?.id || redirectId || '';
      const partnerName = partner?.name || redirectId || '';
      const isRedirect = Boolean(redirectId);
      const partnerUrl = partner?.url;
      const destination = isRedirect && partnerUrl ? new URL(partnerUrl) : url;
      const params: Record<string, unknown> = {
        partner: partnerId,
        partner_name: partnerName,
        link_url: destination.href,
        link_domain: destination.hostname,
        link_text: linkText(link),
        page_path: window.location.pathname,
        page_location: window.location.href,
      };
      if (isRedirect) params.redirect_id = redirectId;

      track(params);
    };

    // Capture phase: runs before the /go/ handler calls preventDefault().
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
}
