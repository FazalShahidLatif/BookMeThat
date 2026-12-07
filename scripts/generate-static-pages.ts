import fs from 'fs';

import path from 'path';

import { ARTICLES } from '../src/data/articles';



const distPath = path.resolve(process.cwd(), 'dist');

const templatePath = path.join(distPath, 'index.html');



if (!fs.existsSync(templatePath)) {

  console.log('No dist/index.html found, skipping static generation.');

  process.exit(0);

}



const template = fs.readFileSync(templatePath, 'utf-8');



const pages: Array<{ path: string; title: string; description: string; noindex?: boolean; content?: string }> = [

  {

    path: 'planner',

    title: 'Travel Budget Planner & Vacation Estimator 2026 | BookMeThat',

    description: 'Design custom travel itineraries and calculate real-time savings on regional cellular eSIM data, local car rentals, and airport transfers.',

    content: `<h1>Travel Budget Planner &amp; Vacation Estimator</h1>
      <p>Estimate the real cost of a trip before you book — eSIM data, a car or scooter, airport transfers, and daily spending — so your budget matches what the trip actually costs rather than what the flight ticket alone suggests.</p>
      <h2>What Goes Into a Real Trip Budget</h2>
      <ul>
        <li><strong>Connectivity:</strong> a travel eSIM for data, priced per country or region.</li>
        <li><strong>Ground transport:</strong> a rental car, scooter, or transfers.</li>
        <li><strong>Stay and food:</strong> the largest line for most trips.</li>
        <li><strong>Activities and insurance:</strong> tours, entries, and cover.</li>
      </ul>
      <h2>Start With</h2>
      <ul>
        <li><a href="/esim">Travel eSIM deals</a> — data costs by destination</li>
        <li><a href="/car-rental">Car and scooter rentals</a> — deposits and total cost</li>
        <li><a href="/flights">Flight delay compensation</a> — what to do if plans change</li>
      </ul>
      <p>Use these estimates as a planning frame, then confirm live prices with the providers before booking.</p>`,
  },

  {

    path: 'car-rental',

    title: 'Car Rental With No Deposit 2026: Compare Zero-Hold Companies | BookMeThat',

    description: 'Avoid the €3,000 card hold. Compare Localrent, QEEQ and Auto Europe car hire and find rentals with no credit card deposit at all.',

    content: `<h1>Direct Local Car Rentals &amp; Scooter Deals (No Credit Card Deposit)</h1>
      <p>Book a car or scooter with the exact model you asked for, low or zero security deposits, and no surprise insurance upsells at the counter. This hub compares the broker networks and local rental companies that actually honor those terms, so you can compare rates on the same basis instead of guessing.</p>
      <h2>What to Compare Before You Book</h2>
      <ul>
        <li><strong>Deposit policy:</strong> whether the hold is a true charge or an imprint, and when it releases.</li>
        <li><strong>Insurance included:</strong> what the base rate covers versus what you must add at the desk.</li>
        <li><strong>Vehicle accuracy:</strong> whether they guarantee the exact model or just a class.</li>
        <li><strong>One-way and cross-border fees:</strong> the extras that quietly change the total.</li>
      </ul>
      <h2>Where to Compare</h2>
      <ul>
        <li><a href="/go/autoeurope">Auto Europe</a> — multi-country broker comparison</li>
        <li><a href="/go/localrent">Localrent</a> — local companies, low-deposit rentals</li>
        <li><a href="/go/economybookings">EconomyBookings</a> — budget brokers</li>
        <li><a href="/go/bikesbooking">BikesBooking</a> — scooters and bikes</li>
        <li><a href="/go/gettransfer">GetTransfer</a> — meet-and-greet transfers and rentals</li>
        <li><a href="/go/qeeq">QEEQ</a> — price-drop protection on rentals</li>
      </ul>
      <h2>Guides</h2>
      <ul>
        <li><a href="/discovercars-vs-localrent-vs-economybookings">DiscoverCars vs Localrent vs EconomyBookings</a></li>
        <li><a href="/localrent-cars-review-no-credit-card-deposits">Localrent: no credit card deposits</a></li>
        <li><a href="/qeeq-car-rental-price-drop-protection-secrets">QEEQ price-drop protection</a></li>
      </ul>
      <p>Prices and deposit rules change often, so confirm the terms on the provider page before you pay. Some links are affiliate links; they do not change the price you pay.</p>`,
  },

  {

    path: 'esim',

    title: 'Cheap Travel eSIM Deals 2026: Compare Saily, Airalo & Yesim | BookMeThat',

    description: 'Compare cheap eSIM data plans for your destination. Real prices, real speeds and working discount codes for 150+ countries — updated every month.',
    content: `<h1>Cheap Travel eSIM Deals 2026: Compare Saily, Airalo &amp; Yesim</h1>
      <p>Compare cheap eSIM data plans for your destination. This hub gathers tested provider comparisons, setup guides and regional picks so you can choose the right plan before you fly. Prices and speeds are checked regularly, and every plan links to a full walkthrough.</p>

      <h2>Most-Read eSIM Comparisons</h2>
      <ul>
        <li><a href="/saily-vs-airalo-esim-speed-performance-test">Saily vs Airalo: real speed, latency and price-per-GB test</a></li>
        <li><a href="/drimsim-vs-airalo-saily-esim-roaming">Drimsim vs Airalo vs Saily: roaming costs compared</a></li>
        <li><a href="/best-esim-japan">Best eSIM for Japan</a></li>
        <li><a href="/best-esim-italy">Best eSIM for Italy</a></li>
        <li><a href="/best-esim-usa">Best eSIM for the USA</a></li>
        <li><a href="/best-esim-europe">Best eSIM for Europe (30+ countries)</a></li>
      </ul>

      <h2>Setup, Savings &amp; Keeping Your Number Active</h2>
      <ul>
        <li><a href="/step-by-step-esim-installation-manual">Step-by-step eSIM installation manual</a></li>
        <li><a href="/keep-home-number-active-abroad-otp-sms-guide">Keep your home number active for bank 2FA SMS</a></li>
        <li><a href="/cheap-regional-esim-southeat-asia-europe">Cheap regional eSIMs for Southeast Asia &amp; Europe</a></li>
        <li><a href="/best-regional-esim-southeast-asia-saily-tour">Best regional eSIM for Southeast Asia (Saily tour)</a></li>
        <li><a href="/yesim-mobile-deep-dive-review-unlimited-data">Yesim mobile deep dive: unlimited data</a></li>
        <li><a href="/nomad-esim-review">Nomad eSIM review for digital nomads</a></li>
      </ul>

      <h2>How We Choose</h2>
      <p>We compare providers on data price per GB, real-world speed and latency, coverage across the destinations you actually visit, and how easy activation is. Where a plan is part of a bundle or has a promo code, we say so. Links marked as affiliate may earn a commission, at no extra cost to you.</p>`

  },

  {

    path: 'flights',

    title: 'Flight Delay Compensation 2026: Claim Up To €600 Free | BookMeThat',

    description: 'Claim up to €600 for a delayed or canceled flight. Check your eligibility in 30 seconds and learn how to claim free under EU261, UK261 and US DOT rules.',

    content: `<h1>EU261 Flight Delay Compensation &amp; Claim Help</h1>
      <p>If your flight is delayed, canceled, or you were denied boarding, EU Regulation 261/2004 can entitle you to between €250 and €600 (roughly $270–$650) depending on the distance and how much you were delayed. This hub explains who qualifies, what counts, and how to claim — with partners that handle the paperwork for you.</p>
      <h2>How Compensation Is Calculated</h2>
      <ul>
        <li><strong>Distance:</strong> under 1,500 km = €250; 1,500–3,500 km = €400; over 3,500 km = €600 (with extra bands for certain routes).</li>
        <li><strong>Delay:</strong> 3+ hours at your final destination generally qualifies, subject to extraordinary-circumstances rules.</li>
        <li><strong>Cancellation:</strong> usually eligible unless the airline proves extraordinary circumstances.</li>
      </ul>
      <h2>Claim Help</h2>
      <ul>
        <li><a href="/go/airhelp">AirHelp</a> — submit a claim and they handle the process</li>
        <li><a href="/go/compensair">Compensair</a> — flight delay and cancellation claims</li>
      </ul>
      <h2>Guides</h2>
      <ul>
        <li><a href="/airhelp-flight-delay-compensation-eu261-guide">EU261 flight delay compensation guide</a></li>
        <li><a href="/flight-delay-cancellation-refund-chargeback-guide">Delay, cancellation and chargeback guide</a></li>
        <li><a href="/airhelp-assignment-agreements">AirHelp assignment agreements explained</a></li>
      </ul>
      <p>Rules vary by airline, route and circumstances, and extraordinary circumstances can reduce or remove entitlement. Check your specific case before claiming.</p>`,
  },

  {

    path: 'about',

    title: 'Regulatory Compliance, FTC & Privacy Terms | BookMeThat',

    description: 'Publisher terms, GDPR-compliant privacy policy, FTC affiliate disclosures, and editorial guidelines for BookMeThat services.',

    content: `<h1>About BookMeThat</h1>
<p>BookMeThat is a travel comparison site. We publish practical guides on travel eSIMs, low-deposit car rentals and flight-delay compensation, so readers can compare the same costs and terms before they book.</p>
<p>Our reviews focus on real-world price, coverage, setup steps and the fine print that changes the total: deposits, insurance excess, roaming charges and cancellation rules. Where a page includes an affiliate link, the price does not change, and the relationship is disclosed.</p>
<p>We are a small editorial team. We correct errors, update prices and keep the comparison criteria visible. If you spot a wrong price or a broken guide, contact us through the address on the contact page. Updated December 2026.</p>`
  },

  {

    path: 'contact',

    title: 'Contact Editorial Desk & Publisher Information | BookMeThat',

    description: 'Contact BookMeThat editorial staff, partnership representatives, and corporate headquarters.',

    content: `<h1>Contact the BookMeThat Desk</h1>
<p>This is the contact desk for partnership, press, support and privacy inquiries. Include your name, the organization you represent, and the specific issue so we can route it correctly.</p>
<p>For editorial and affiliate questions, mention the guide or page you are asking about. For privacy or data requests, include the email address you use and any account details needed to verify your request.</p>
<p>Email: accts.pak@gmail.com</p>
<p>We aim to respond to legitimate requests within a reasonable time. This page is a summary of how to reach us; the privacy and terms pages explain how information is handled. Updated December 2026.</p>`
  },

  {

    path: 'privacy',

    title: 'Privacy Policy & Data Rights | BookMeThat',

    description: 'Comprehensive GDPR, CCPA, and global privacy policy for BookMeThat visitors and customers.',

    content: `<h1>Privacy Policy</h1>
<p>This page explains what BookMeThat collects, why, and the choices you have. We use analytics and affiliate links; analytics may record page views and device data, and affiliate links may track a click to a partner.</p>
<p>We collect information you give us through forms, plus technical data needed to run the site. We do not sell personal data. We use service providers to host, analyze and deliver the site, and we keep data only as long as needed for the service, legal obligations or disputes.</p>
<p>You can ask to access, correct or delete your information, or object to certain processing, by emailing the contact address. We will respond within the time required by applicable law. Updated December 2026.</p>`
  },

  {

    path: 'terms',

    title: 'Terms of Service & Usage Agreement | BookMeThat',

    description: 'Review the official terms of service and conditions governing your access to BookMeThat travel resources.',

    content: `<h1>Terms of Service</h1>
<p>These terms cover your use of the BookMeThat site and guides. The site is for information; it is not a booking engine, insurance policy or travel contract. Always confirm prices, coverage, cancellation and deposit terms with the provider before you pay.</p>
<p>You may not use the site to violate law, upload malicious code, or scrape content without permission. Links to partners are provided for convenience; we are not responsible for their acts, omissions or terms.</p>
<p>If part of these terms is found invalid, the rest remains in effect. These terms are governed by the laws applicable to the site operator, and disputes will be handled in the courts for that jurisdiction. Updated December 2026.</p>`
  },

  {

    path: 'ai-seo',

    title: 'AI Travel Route Planner & SEO Engine | BookMeThat',

    description: 'AI-assisted travel itinerary builder for flights, accommodations, and transit hubs with real-time saving hacks.',

    noindex: true,

    content: `<h1>AI-Powered Trip &amp; Route Planner</h1>
      <p>Generate a practical trip plan: a suggested route, rough flight and stay budgets, and a day-by-day outline you can adjust. It is a planning starting point, not a booking engine — confirm prices and availability with the providers before you pay.</p>
      <h2>What It Helps With</h2>
      <ul>
        <li>Picking a route and rough timing for your trip.</li>
        <li>Estimating flight and accommodation ranges for your budget tier.</li>
        <li>Suggesting where an eSIM, rental car, or transfer fits the plan.</li>
      </ul>
      <p>For connectivity costs, see the <a href="/esim">eSIM hub</a>; for ground transport, the <a href="/car-rental">car rental hub</a>.</p>`,
  },

  {

    path: 'heatmap',

    title: 'Global Travel Intelligence & Deal Heatmap | BookMeThat',

    description: 'Real-time interactive matrix comparing regional eSIM speeds, rental car deposit rules, and flight compensation win-rates.',

    noindex: true,

    content: `<h1>Travel Keyword &amp; Topic Insights</h1>
      <p>A plain-language overview of the topics this site covers and how they cluster: travel eSIMs and regional data plans, direct local car rentals and deposits, and EU261 flight delay compensation. Use it to find the guide that matches what you are trying to figure out.</p>
      <h2>Topic Areas</h2>
      <ul>
        <li><strong>Connectivity:</strong> eSIM providers, regional plans, setup, and keeping your home number active.</li>
        <li><strong>Ground transport:</strong> car and scooter rentals, deposits, insurance, and transfers.</li>
        <li><strong>Passenger rights:</strong> flight delays, cancellations, and claims.</li>
      </ul>
      <p>Start with the <a href="/esim">eSIM hub</a>, <a href="/car-rental">car rental hub</a>, or <a href="/flights">flights hub</a> depending on your trip.</p>`,
  },

  {

    path: 'challenge',

    title: 'Interactive Travel IQ Quiz & Safety Checklist | BookMeThat',

    description: 'Test your knowledge on flight passenger compensation rights, eSIM coverage, and rental car deposit secrets.',

    noindex: true,

    content: `<h1>Digital Nomad IQ Speed Challenge</h1>
      <p>Test your travel-knowledge speed on eSIM data roaming, car-rental insurance, and flight-delay compensation. Answer as many as you can in the time given, then see where you landed and what to review.</p>
      <p>It is a quick self-check, not a certification. For the details behind each answer, start with the <a href="/esim">eSIM hub</a>, the <a href="/car-rental">car rental hub</a>, and the <a href="/flights">flights hub</a>.</p>`,
  },
  {

    path: 'cookie-policy',
    title: 'Cookie Policy & Tracking Technologies | BookMeThat',
    description: 'Comprehensive overview of cookies, tracking technologies, GDPR/CCPA compliance, and user data controls on BookMeThat.',
    content: `<h1>Cookie Policy</h1>
<p>Like many sites, BookMeThat uses cookies and similar technologies to keep the site working, measure traffic, and support affiliate links. Some cookies are necessary; others are used for analytics or advertising and may depend on consent where required.</p>
<p>You can control cookies in your browser settings. Blocking some cookies may affect site features. If you consent to analytics or advertising, those tools may set or read cookies in line with their policies.</p>
<p>We may update this page when the tools or legal requirements change. The version shown is the current policy; check the date before relying on it. Updated December 2026.</p>`
  },
  {
    path: 'disclosure',
    title: 'Affiliate Disclosure & Commercial Transparency | BookMeThat',
    description: 'FTC and EU-compliant disclosure of affiliate relationships, advertising partnerships, and commercial terms.',
    content: `<h1>Affiliate Disclosure</h1>
<p>BookMeThat earns money through affiliate links and advertising. When you click some links and make a purchase or booking, we may receive a commission. This does not change the price you pay.</p>
<p>We label affiliate relationships where required and try to recommend based on the same criteria we would use for a reader: price, coverage, terms and service. A commission is not a reason to hide a drawback.</p>
<p>This page is a disclosure, not a promise of a particular ranking. Prices, plans and partner terms change; confirm the current details with the provider. Updated December 2026.</p>`
  },
  {
    path: 'imprint',
    title: 'Impressum & Contact Information | BookMeThat',
    description: 'Legal registration details, corporate information, contact channels, and data protection officer contact for BookMeThat.',
    content: `<h1>Impressum &amp; Contact</h1>
<p>BookMeThat is a travel affiliate and content publisher operating at bookmethat.com. The responsible person is Fazal Shahid Latif. The site is hosted on Vercel and served through a global CDN.</p>
<p>For legal, data-protection or advertising inquiries, use the contact details on the contact page. This page is a summary of the business information required for transparency; the privacy policy and terms explain how data and site use are handled. Updated December 2026.</p>`
  },
  {
    path: 'faq',

    title: 'Frequently Asked Questions & Travel Guide | BookMeThat',

    description: 'Answers to common questions about buying direct eSIMs, rental car zero deposit policies, and claiming flight delay compensation.',
    content: `<h1>Travel eSIM, Car Rental &amp; Flight Compensation FAQ</h1>
      <p>Straight answers to the questions visitors ask most: how travel eSIMs work and activate, how to rent a car without a credit card deposit, and how much you can claim for a delayed or canceled flight under EU rules.</p>
      <h2>eSIMs</h2>
      <p>A travel eSIM activates digitally over the internet (QR code or app) and lets you use data without swapping your home SIM. Keep your home line active for bank SMS codes by following the keep-your-number guide.</p>
      <h2>Car Rentals</h2>
      <p>Some local rental companies let you reserve with a low or zero deposit and pay on arrival, and some guarantee the exact model rather than a class. Check the deposit method and insurance included before booking.</p>
      <h2>Flight Compensation</h2>
      <p>Under EU261, delays of 3+ hours at your final destination, cancellations, and denied boarding can qualify for €250–€600 depending on distance, subject to extraordinary-circumstances rules.</p>
      <p>For step-by-step answers, see the <a href="/esim">eSIM hub</a>, the <a href="/car-rental">car rental hub</a>, and the <a href="/flights">flights hub</a>.</p>`,
  },
];


// Pages that must never appear in search results. The client-side check in

// App.tsx is invisible to crawlers, so it has to be stamped here too — these

// pages were ranking on page 1 for our own commercial keywords and pulling

// visitors away from pages that actually sell something.

const NOINDEX_PREFIXES = ['travelpayouts-', 'utm', 'ai-seo', 'heatmap', 'challenge'];

const isNoIndex = (path: string) =>

  NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(p));




function relatedGuidesHtml(art) {
  var same = ARTICLES.filter(function (a) { return a.silo === art.silo && a.id !== art.id; });
  var pick = same.slice(0, 4);
  if (!pick.length) return '';
  var links = pick.map(function (a) { return '<li><a href="/' + a.slug + '">' + a.title + '</a></li>'; }).join('');
  var hub = art.silo === 'connectivity' ? '/esim' : art.silo === 'transport' ? '/car-rental' : art.silo === 'booking' ? '/flights' : '/about';
  return '<div class="bm-related" style="margin:2rem 0 0;padding:1.25rem;border:1px solid #E5E5E1;background:#FAF9F6;">'
    + '<h3 style="margin:0 0 .5rem;font-size:1rem;font-weight:700;">Related guides in ' + art.silo + '</h3>'
    + '<ul style="margin:0 0 .75rem;padding-left:1.1rem;line-height:1.6;">' + links + '</ul>'
    + '<p style="margin:0;font-size:.85rem;"><a href="' + hub + '" style="color:#E55B13;font-weight:600;">Browse the full ' + art.silo + ' hub &rarr;</a></p>'
    + '</div>';
}

function atAGlanceHtml(art: any) {
  var a = art.atAGlance;
  var style = 'margin:1rem 0 0;padding:1rem;border:1px solid #E5E5E1;background:#FAF9F6;';
  if (a) {
    return '<div style="' + style + '">'
      + '<div style="font:700 11px/1 sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#E55B13;margin-bottom:.5rem;">At a Glance</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:.6rem;font-size:.82rem;">'
      + '<div style="border:1px solid #E5E5E1;background:#fff;padding:.5rem;"><div style="color:#6b6b66;font-size:10px;text-transform:uppercase;letter-spacing:.05em;">Top pick</div><div style="font-weight:700;font-size:.9rem;">' + a.topPick + '</div><div style="color:#444;">' + a.bestFor + '</div></div>'
      + (a.runnerUp ? '<div style="border:1px solid #E5E5E1;background:#fff;padding:.5rem;"><div style="color:#6b6b66;font-size:10px;text-transform:uppercase;letter-spacing:.05em;">Runner-up</div><div style="font-weight:700;font-size:.9rem;">' + a.runnerUp + '</div></div>' : '')
      + '<div style="border:1px solid #E5E5E1;background:#fff;padding:.5rem;"><div style="color:#6b6b66;font-size:10px;text-transform:uppercase;letter-spacing:.05em;">Compare before booking</div><div>' + (a.note || 'Check price, coverage and deposit terms.') + '</div></div>'
      + '</div>'
      + '<div style="margin-top:.6rem;"><a href="/?tab=quiz" style="color:#E55B13;font-weight:600;">Find your match in 60s &rarr;</a></div>'
      + '</div>';
  }
  return '<div style="' + style + 'font-size:.85rem;color:#333;"><strong style="color:#111;">At a glance:</strong> this guide compares the top options in the ' + art.silo + ' space on real price, coverage and terms — start with the quickest answer, then compare before you book. <a href="/?tab=quiz" style="color:#E55B13;font-weight:600;">Find your match in 60s &rarr;</a></div>';
}
// Add all articles

for (const art of ARTICLES) {

  const slug = art.slug.toLowerCase();

  pages.push({

    path: slug,

    title: art.metaTitle || `${art.title} | BookMeThat`,

    description: art.metaDescription || art.summary || 'Comprehensive travel analysis and insider booking advice from BookMeThat.',

    noindex: isNoIndex(slug),

    content: `<h1>${art.title}</h1>
    ${atAGlanceHtml(art)}
    ${art.content}

    ${relatedGuidesHtml(art)}`

  });

}



// Generate an index.html for each page

for (const page of pages) {

  const pageDir = path.join(distPath, page.path);

  if (!fs.existsSync(pageDir)) {

    fs.mkdirSync(pageDir, { recursive: true });

  }



  const canonicalUrl = `https://bookmethat.com/${page.path}`;

  let html = template;



  html = html.replace(/<title>[\s\S]*?<\/title>/gi, `<title>${page.title}</title>`);

  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi, `<link rel="canonical" href="${canonicalUrl}" />`);

  html = html.replace(/<link\s+rel="alternate"\s+hreflang="([^"]*)"\s+href="[^"]*"\s*\/?>/gi, `<link rel="alternate" hreflang="$1" href="${canonicalUrl}" />`);

  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/gi, `<meta name="description" content="${page.description}" />`);

  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/gi, `<meta property="og:title" content="${page.title}" />`);

  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/gi, `<meta property="og:description" content="${page.description}" />`);

  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/gi, `<meta property="og:url" content="${canonicalUrl}" />`);

  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/gi, `<meta name="twitter:title" content="${page.title}" />`);

  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/gi, `<meta name="twitter:description" content="${page.description}" />`);

  html = html.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/gi, `<meta name="twitter:url" content="${canonicalUrl}" />`);



  if (page.noindex) {

    html = html.replace(

      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/gi,

      '<meta name="robots" content="noindex, nofollow, noarchive" />'

    );

  }



  if (page.content) {

    html = html.replace(
      /(<div id="root">)[\s\S]*?(<\/div>\s*<\/body>)/,
      function (_m, openTag, close) { return openTag + '\n' + page.content + '\n' + close; }
    );

  }

  fs.writeFileSync(path.join(pageDir, 'index.html'), html, 'utf-8');

}



// Ensure ai-catalog.json and .well-known files are present in dist

const publicCatalogPath = path.resolve(process.cwd(), 'public', 'ai-catalog.json');

if (fs.existsSync(publicCatalogPath)) {

  const distWellKnown = path.join(distPath, '.well-known');

  if (!fs.existsSync(distWellKnown)) {

    fs.mkdirSync(distWellKnown, { recursive: true });

  }

  const catalogData = fs.readFileSync(publicCatalogPath, 'utf-8');

  fs.writeFileSync(path.join(distPath, 'ai-catalog.json'), catalogData, 'utf-8');

  fs.writeFileSync(path.join(distPath, 'ard.json'), catalogData, 'utf-8');

  fs.writeFileSync(path.join(distWellKnown, 'ai-catalog.json'), catalogData, 'utf-8');

  fs.writeFileSync(path.join(distWellKnown, 'ard.json'), catalogData, 'utf-8');

  console.log('Successfully mirrored ai-catalog.json and .well-known manifests to dist directory.');

}



console.log(`Successfully generated static HTML pages for ${pages.length} routes.`);

// ============================================================
// Sitemap generation
// ------------------------------------------------------------
// Derived from the same `pages` array as the static HTML, so a
// new article is included automatically. Previously this file was
// edited by hand and new pages were silently missed.
// Image tags are carried over from the previous sitemap so the
// existing image SEO is preserved.
// ============================================================
const SITEMAP_PATH = path.resolve(process.cwd(), 'public', 'sitemap.xml');

const imageByUrl: Record<string, string> = {};
if (fs.existsSync(SITEMAP_PATH)) {
  const prev = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  for (const m of prev.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)) {
    const img = m[2].match(/<image:image>[\s\S]*?<\/image:image>/);
    if (img) imageByUrl[m[1].trim()] = img[0];
  }
}

// The homepage is not part of `pages` (it is the Vite entrypoint), so it is
// emitted explicitly and kept first.
const today = new Date().toISOString().slice(0, 10);
const homeImg = imageByUrl['https://bookmethat.com/'];
const homeEntry = [
  '  <url>',
  '    <loc>https://bookmethat.com/</loc>',
  `    <lastmod>${today}</lastmod>`,
  '    <changefreq>daily</changefreq>',
  '    <priority>1.0</priority>',
  ...(homeImg ? ['    ' + homeImg] : []),
  '  </url>'
].join('\n');

const sitemapEntries = [
  homeEntry,
  ...pages
    .filter((pg) => !pg.noindex)
    .map((pg) => {
      const loc = `https://bookmethat.com/${pg.path}`;
      const img = imageByUrl[loc];
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        '    <priority>0.8</priority>',
        ...(img ? ['    ' + img] : []),
        '  </url>'
      ].join('\n');
    })
].join('\n\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;

fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(SITEMAP_PATH, sitemapXml, 'utf-8');
console.log(`Generated sitemap.xml with ${pages.filter((pg) => !pg.noindex).length} indexable URLs.`);

// ============================================================
// Homepage: inject real content + keep meta so "/" is not a JS-only shell
// ============================================================
const HOME_CONTENT = `<h1>Plan a Cheaper, Smarter Trip</h1>
  <p>BookMeThat compares travel eSIM data plans, direct local car and scooter rentals with low or zero deposits, and EU261 flight-delay compensation — so you see the real cost of a trip before you pay. Start with one of the three hubs below, or search what you need.</p>

  <h2>Compare Before You Book</h2>
  <ul>
    <li><a href="/esim">Travel eSIM deals</a> — data prices and speeds by country and region, plus setup guides and how to keep your home number active for bank SMS.</li>
    <li><a href="/car-rental">Car &amp; scooter rentals</a> — zero-hold companies, deposit policies, insurance included, and total-cost comparisons.</li>
    <li><a href="/flights">Flight delay compensation</a> — EU261/UK261/US DOT eligibility, how much you can claim, and how to claim for free.</li>
  </ul>

  <h2>Popular Guides</h2>
  <ul>
    <li><a href="/best-esim-japan">Best eSIM for Japan</a> — tested plans and prices for a Japan trip.</li>
    <li><a href="/saily-vs-airalo-esim-speed-performance-test">Saily vs Airalo</a> — real speed, latency and price-per-GB comparison.</li>
    <li><a href="/discovercars-vs-localrent-vs-economybookings">DiscoverCars vs Localrent vs EconomyBookings</a> — which broker gives the best total and deposit terms.</li>
    <li><a href="/airhelp-flight-delay-compensation-eu261-guide">EU261 flight delay compensation guide</a> — who qualifies and how to claim.</li>
  </ul>

  <h2>How We Choose</h2>
  <p>We compare providers on the total price you actually pay, the deposit and cancellation terms, and whether the listed price is the price at the counter. Affiliate links do not change the price. Prices and policies change often, so confirm with the provider before booking.</p>
`;

{
  let html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
  html = html.replace(
    /(<div id="root">)[\s\S]*?(<\/div>\s*<\/body>)/,
    function (_m, openTag, close) { return openTag + "\n" + HOME_CONTENT + "\n" + close; }
  );
  fs.writeFileSync(path.join(distPath, 'index.html'), html, 'utf-8');
  console.log('Homepage content injected into dist/index.html');
}
