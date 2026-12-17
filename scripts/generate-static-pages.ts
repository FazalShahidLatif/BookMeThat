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

function sanitizeStaticAffiliateContent(html: string): string {
  return html
    .replace(/https?:\/\/(?:www\.)?localrent\.tpk\.lu\/[a-zA-Z0-9_-]+/gi, '/go/localrent')
    .replace(/https?:\/\/(?:www\.)?qeeq\.tpk\.lu\/[a-zA-Z0-9_-]+/gi, '/go/qeeq')
    .replace(/https?:\/\/(?:www\.)?airhelp\.tpk\.lu\/[a-zA-Z0-9_-]+/gi, '/go/airhelp')
    .replace(/https?:\/\/(?:www\.)?compensair\.tpk\.lu\/[a-zA-Z0-9_-]+/gi, '/go/compensair')
    .replace(/https?:\/\/(?:www\.)?ektatraveling\.tpk\.lu\/[a-zA-Z0-9_-]+/gi, '/go/worldnomads')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=3297|promo_id=3297)[^"\s]*/gi, '/go/klook')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=3813|promo_id=3813)[^"\s]*/gi, '/go/expedia')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=3697|promo_id=3697)[^"\s]*/gi, '/go/wise')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=5328|promo_id=5328)[^"\s]*/gi, '/go/nordvpn')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=2377|promo_id=2377)[^"\s]*/gi, '/go/worldnomads')
    .replace(/https?:\/\/tp\.media\/[rq]\?[^"\s]*(?:p=3801|promo_id=3801)[^"\s]*/gi, '/go/gocity');
}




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
        <li><a href="/flights">Flight delay compensation</a> — what to do if plans change.</li>
                <li><a href="/calculators">Free travel calculators</a> — EU261, eSIM data and car-vs-transfer estimators.</li>
              </ul>
      <p>Use these estimates as a planning frame, then confirm live prices with the providers before booking.</p>`,
  },

  {

    path: 'car-rental',

    title: 'Car Rental Without a Credit Card Deposit | BookMeThat',

    description: 'Compare low- and zero-deposit car rentals. Learn how deposits, insurance and card holds work before you book.',

    content: `<h1>Car Rental Without a Credit Card Deposit: What to Check</h1>
<p>Many travelers need a car but do not have a credit card with enough available credit to cover a rental hold. In some countries, a single rental can place a hold of several thousand euros on your card. That hold is not always the final price, but it can lock up money you need. This hub explains how deposit holds work, who is more likely to offer a low- or zero-deposit rental, and what to check before you book so you do not mistake a "no deposit" claim for a no-cost rental.</p>

<h2>Why the deposit hold matters</h2>
<p>A security deposit or hold is a temporary authorization, not usually a final charge. The rental company places it when you pick up the car and releases it after the vehicle is returned and any damage or fuel charges are settled. The amount depends on the car class, the country, your age, the insurance you choose and the supplier's policy. A hold can reduce your available credit even if you never pay it.</p>
<p>Credit cards, debit cards and cash are treated differently. Some suppliers require a credit card for the hold; some accept debit cards or cash from local companies; others offer a "no deposit" option with a higher daily rate or a different insurance plan. A no-deposit rental may still have a damage deposit, a cash guarantee or a requirement to show a card for the final charge. Read the terms before you assume the hold is zero.</p>

<h2>Who is more likely to offer low- or zero-deposit rentals</h2>
<p>Local rental companies and some broker networks are more flexible than large international counters. Localrent is known for local suppliers and low- or zero-deposit options. QEEQ offers price-drop protection and global supplier choices. Auto Europe and EconomyBookings are brokers that compare multiple suppliers, so the deposit terms depend on the specific supplier you book. DiscoverCars compares many suppliers; each one sets its own policy. GetTransfer is focused on private transfers and chauffeurs, not a standard rental, but it can be useful for point-to-point airport runs. BikesBooking handles scooters and bikes, which have different deposit rules.</p>
<p>The key is not the brand; it is the specific offer. A "no deposit" filter can still show a cash deposit, a local guarantee or a credit card requirement at pickup. Confirm the deposit method and amount in writing before you pay. If a supplier is vague, ask for the terms in the booking email.</p>

<h2>How to compare offers fairly</h2>
<p>Compare the same vehicle class, pickup and drop-off locations, dates, driver age and insurance. A cheap rate for a smaller car is not comparable to a larger car with full insurance. Add up the base price, one-way fee, cross-border fee, extra-driver fee, tolls, parking, fuel policy and the deposit hold. A lower base rate can cost more once the extras are included.</p>
<p>Check the insurance carefully. The base rate often includes basic third-party liability, but collision damage and theft may be excluded or have a high excess. A zero-deposit option may come with a higher excess. Compare what is covered, the excess amount, whether glass and tires are included, and what happens if you damage the car.</p>
<p>Confirm the vehicle type. Some suppliers guarantee the exact model; others guarantee a class. A "similar" car may be larger, smaller or older. Check the mileage limit, the fuel policy and whether cross-border travel is allowed. If you are driving through several countries, the cross-border rules can change the price and the insurance.</p>

<h2>A practical booking checklist</h2>
<ol>
  <li>Filter for low or zero deposit, then confirm the actual deposit method and amount in the booking terms.</li>
  <li>Check whether the supplier accepts a debit card, credit card or cash for the deposit and the final charge.</li>
  <li>Read the insurance excess and what the base rate covers.</li>
  <li>Check one-way, cross-border, extra-driver and young-driver fees.</li>
  <li>Confirm the vehicle class, mileage limit and fuel policy.</li>
  <li>Check the driver's license and International Driving Permit requirements for your route.</li>
  <li>Choose free cancellation if the price difference is small, so you can adjust if your plans change.</li>
  <li>Save the voucher, the supplier's emergency number and the deposit terms.</li>
  <li>At pickup, inspect the car, take date-stamped photos, record the fuel level and mileage, and confirm the hold amount.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
  <li>Assuming "no deposit" means no hold, no cash guarantee and no damage deposit.</li>
  <li>Booking a car class that is not available at the counter.</li>
  <li>Ignoring the insurance excess or assuming the base rate includes full cover.</li>
  <li>Missing one-way or cross-border fees.</li>
  <li>Using a debit card when the supplier requires a credit card.</li>
  <li>Forgetting the International Driving Permit or a local license requirement.</li>
  <li>Not checking the fuel policy and refueling in the wrong state.</li>
</ul>

<h2>How long does the deposit hold last?</h2>
<p>Release times vary by card issuer and supplier. Some companies release the hold within a few hours after the car is returned; others can take several days or weeks, especially with debit cards or bank systems that need manual approval. Do not assume the hold will disappear the same day. Ask the supplier for the expected release time, and check your bank's policy. If a hold is still there after the promised period, contact the supplier with the return date, the final charge and the rental agreement. Keep the evidence; a card dispute is a last resort, not the first step.</p>

<h2>Where to go next</h2>
<ul>
  <li><a href="/discovercars-vs-localrent-vs-economybookings">DiscoverCars vs Localrent vs EconomyBookings</a> — compare the main brokers.</li>
  <li><a href="/localrent-cars-review-no-credit-card-deposits">Localrent: no credit card deposits</a> — how the low-deposit model works.</li>
  <li><a href="/qeeq-car-rental-price-drop-protection-secrets">QEEQ price-drop protection</a> — price changes and cancellation rules.</li>
  <li><a href="/localrent-georgia-tbilisi-car-rental-reviews-model">Localrent in Georgia</a> — a real pickup and driving example.</li>
  <li><a href="/international-ground-logistics-car-rental-transfers">International ground logistics</a> — when to rent and when to take a transfer.</li>
  <li><a href="/renting-cars-montenegro-greece-georgia-safety">Montenegro, Greece &amp; Georgia checklist</a> — what to check before you book.</li>
    <li><a href="/calculators">Free travel calculators</a> — EU261, eSIM data and car-vs-transfer estimators.</li>
  </ul>

<h2>Compare car rental deals</h2>
<p>Compare the main brokers on total price, deposit hold, insurance and support. Check live availability before you book; offers change.</p>
<ul>
  <li><a href="https://localrent.tpk.lu/G4vT6NUE" target="_blank" rel="noopener noreferrer">Localrent</a> — local suppliers and low-deposit options.</li>
  <li><a href="https://economybookings.tpk.lu/koWZfRVI" target="_blank" rel="noopener noreferrer">EconomyBookings</a> — broker comparison and deposit protection.</li>
  <li><a href="/discovercars-vs-localrent-vs-economybookings">Our comparison: DiscoverCars vs Localrent vs EconomyBookings</a> — read the full breakdown before you book.</li>
</ul>
<p>Some links are affiliate links; they do not change the price you pay.</p>

<h2>How we choose</h2>
<p>We compare deposit terms, insurance and excess, vehicle accuracy, one-way and cross-border fees, total cost and support. We note where a "no deposit" offer still requires a cash or local guarantee. Some links are affiliate links; they do not change the price you pay. Confirm the current terms with the supplier before you book. Updated December 2026.</p>`,
  },

  {

    path: 'esim',

    title: 'Travel eSIM Guide 2026: How to Choose & Save',

    description: 'Compare travel eSIMs by price, coverage and speed. Learn how to choose, install and keep your number active.',
    content: `<h1>Travel eSIM Guide 2026: How to Choose, Install and Save</h1>
<p>A travel eSIM is a digital SIM card that you buy and activate before you fly. Instead of paying your home carrier's roaming charges or hunting for a physical SIM at the airport, you install a data plan on your phone and use it like mobile data at your destination. This hub explains how eSIMs work, how to choose the right plan, how to install it without wasting a prepaid purchase, and what to do when you need your home number for bank texts.</p>

<h2>What a travel eSIM actually does</h2>
<p>Most travel eSIMs are data-only. They give you internet for maps, messaging, email, ride-hailing, booking apps and social media. They usually do not give you a local phone number, so you cannot make ordinary local calls or receive SMS on the eSIM unless the plan specifically includes a number. That is fine for most tourists, but it matters if your bank sends a one-time code to your home number.</p>
<p>An eSIM is not the same as a physical SIM. It is a small chip embedded in the phone that can hold multiple mobile plans. You choose which plan is active for data and which line handles calls and texts. Your phone must support eSIM and be carrier-unlocked. If your phone is carrier-locked or does not support eSIM, a travel eSIM will not work, no matter how good the plan is.</p>

<h2>How to choose the right plan</h2>
<p>Start with the destination, not the price. Coverage varies by country, region and network. A plan that works in a major city may be slow or unavailable in rural areas. Check the provider's coverage map for the exact cities and regions you will visit, and prefer a plan that uses a local or regional network with a clear coverage claim.</p>
<p>Next, estimate your data use. A light trip with maps, messaging and email may need 1–3GB. A trip with social media, photo uploads and some video may need 5–10GB. Heavy streaming, tethering or work may need 10–20GB or more. A useful rule: if you use Wi-Fi most of the time, a smaller plan is enough; if you will be offline for days, choose more data or a longer validity period.</p>
<p>Check the validity period as well as the data. A 7-day plan may run out before a long trip; a 30-day plan may cost more than you need. Some plans sell a fixed amount of data, while others sell a daily allowance. A daily plan can be expensive if you use data every day, but it can be cheap for short stays. Read the fair-use policy, especially on "unlimited" plans: many throttle speed after a certain amount or block hot-spot use.</p>
<p>Compare the all-in price, not just the headline rate. Look for activation fees, taxes, top-up rules, hot-spot restrictions and the cost of extra data. A plan that looks cheap per GB can become expensive if you need to top up twice. Check whether the plan works in the countries you are transiting through, not just your final destination.</p>
<p>If you need a phone number for SMS verification, a data-only eSIM will not help. You can keep your home line active for bank texts, use a plan that includes a number, or use a VoIP service. Some banks require the SIM in the phone, so check before you travel. This is one of the most common reasons people buy the wrong eSIM.</p>

<h2>How to install and activate</h2>
<p>Buy the plan on Wi-Fi before you travel and save the QR code or activation details. You can usually install the eSIM at home, but do not activate it until you are ready. Installation steps vary by phone and provider, but the pattern is the same: open the cellular settings, add the eSIM, scan the QR code or enter the activation details, and label the line something like "Travel eSIM."</p>
<p>When you arrive, set the travel eSIM as your data line and turn on data roaming if the provider requires it. Turn off data roaming on your home line to avoid surprise charges. Keep your home line active for calls and SMS if your phone supports dual SIM, or use a Wi-Fi call/app for messages. Test your data before you leave the airport by opening a map and a website. If it does not work, contact support while you still have time and a reliable connection.</p>
<p>Do not delete the eSIM or remove the physical SIM until you return. Some phones require the original SIM for carrier services or bank authentication. Keep the activation email and QR code saved in your cloud notes, not only on the phone.</p>

<h2>How much data do you need?</h2>
<p>A practical breakdown: light use (maps, messaging, email) about 1–3GB for a week; moderate use (social media, photos, some video) about 5–10GB; heavy use (streaming, tethering, work) 10–20GB or more. These are estimates, not guarantees. If you are unsure, choose a plan with a top-up option rather than a much larger plan you will not use. Download offline maps and use Wi-Fi for large downloads to stay within your plan.</p>

<h2>Common mistakes</h2>
<ul>
  <li>Buying an eSIM before checking that your phone is unlocked and eSIM-compatible.</li>
  <li>Installing the eSIM without Wi-Fi and running out of time at the airport.</li>
  <li>Leaving data roaming on for your home line and paying roaming charges.</li>
  <li>Choosing "unlimited" without checking the fair-use and hot-spot rules.</li>
  <li>Assuming a data-only eSIM gives you a phone number for bank texts.</li>
  <li>Deleting the eSIM before the trip ends.</li>
  <li>Not saving the QR code or activation details.</li>
</ul>

<h2>Where to go next</h2>
<ul>
  <li><a href="/best-esim-japan">Best eSIM for Japan</a> — a tested pick for Shinkansen and city use.</li>
  
  <li><a href="/best-esim-europe">Best eSIM for Europe</a> — regional coverage for 30+ countries.</li>
  <li><a href="/best-esim-usa">Best eSIM for the USA</a> — T-Mobile and AT&T testing.</li>
  <li><a href="/best-esim-italy">Best eSIM for Italy</a> — Rome, Florence and train travel.</li>
  <li><a href="/saily-vs-airalo-esim-speed-performance-test">Saily vs Airalo</a> — real speed and latency testing.</li>
  <li><a href="/drimsim-vs-airalo-saily-esim-roaming">Drimsim vs Airalo vs Saily</a> — roaming cost comparison.</li>
  <li><a href="/step-by-step-esim-installation-manual">Step-by-step eSIM installation</a> — a hands-on setup guide.</li>
  <li><a href="/keep-home-number-active-abroad-otp-sms-guide">Keep your home number active</a> — bank 2FA and SMS strategies.</li>
  <li><a href="/nomad-esim-review">Nomad eSIM review</a> — long-stay and digital-nomad use.</li>
    <li><a href="/calculators/esim-data-calculator">eSIM data calculator</a> — estimate your data need and plan size.</li>
  
  
  
  
  
  
  
  
  
  
  
  <li><a href="/cookie-policy">Cookie Policy</a> — how this site uses cookies.</li>
</ul>

<h2>How we choose</h2>
<p>We compare providers on price per GB, real-world speed and latency, coverage across the places you actually visit, setup simplicity, support and fair-use terms. We note promo codes and bundles where they exist. Some links are affiliate links; they do not change the price you pay. Prices and plans change, so confirm the current details before you buy. Updated December 2026.</p>`

  },

  {

    path: 'flights',

    title: 'Flight Delay Compensation Hub: EU261 & US Rules',

    description: 'Check if a delayed, canceled or denied flight qualifies for compensation, and learn how to claim under EU261 and US rules.',

    content: `<div id="global-layout-root">
  <!-- Static Header (matches NavBar structure) -->
  <header class="bg-white border-b border-[#E5E5E1] sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-14">
        <div class="flex items-center gap-6">
          <a href="/" class="flex items-center gap-2 shrink-0" aria-label="BookMeThat Home">
            <svg class="w-8 h-8 text-[#B84200]" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="6" fill="#B84200"/><path d="M8 16L14 22L24 10" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span class="font-serif font-bold text-xl text-gray-900 italic hidden sm:block">BookMeThat</span>
          </a>
          <nav class="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            <a href="/esim" class="min-h-[44px] px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-700 hover:text-[#B84200] transition-colors">eSIM</a>
            <a href="/car-rental" class="min-h-[44px] px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-700 hover:text-[#B84200] transition-colors">Car Rental</a>
            <a href="/flights" class="min-h-[44px] px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-[#B84200] border-b-2 border-[#B84200]">Flights</a>
            <a href="/calculators" class="min-h-[44px] px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-700 hover:text-[#B84200] transition-colors">Calculators</a>
            <a href="/ai-seo" class="min-h-[44px] px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-gray-700 hover:text-[#B84200] transition-colors">AI Planner</a>
          </nav>
        </div>
        <div class="flex items-center gap-3">
          <a href="/contact" class="min-h-[44px] px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-700 hover:text-[#B84200] transition-colors hidden sm:block">Contact</a>
          <a href="https://airhelp.tpk.lu/DhUcIRcD" target="_blank" rel="noopener noreferrer nofollow sponsored" class="min-h-[44px] bg-[#B84200] text-white px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider hover:bg-[#7A2A00] transition-colors">Check Compensation</a>
        </div>
      </div>
    </div>
  </header>

  <main id="main-content" class="flex-1">
    <!-- Hero Section -->
    <section id="hero" class="relative pt-10 pb-16 lg:pb-20" style="background:#F8F7F2;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Left Column: Hero Content + Challenge Box -->
          <div class="lg:col-span-7 space-y-5 sm:space-y-6">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold italic text-gray-900 leading-tight">Flight Delay Compensation Hub: EU261, UK261 &amp; US Rules</h1>
            <p class="text-gray-700 text-base sm:text-lg leading-relaxed max-w-xl">If your flight is delayed, canceled or you are denied boarding, you may be entitled to money or care. The rules depend on the airline, the route, the notice you received and what caused the problem. This hub explains the main claims, how to check eligibility, what evidence to keep and how to claim. It is a practical starting point, not legal advice; rules can change and individual cases vary.</p>

            <!-- Claim Route at a Glance -->
            <div style="background:#F8F7F2;border:2px solid #E5E5E1;padding:1.25rem 1.25rem 1rem;margin:1.5rem 0;border-radius:6px;">
              <h3 style="margin:0 0 .5rem;font:700 13px/1.4 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#B84200;">⚡ Claim route at a glance (2026)</h3>
              <p style="margin:0 0 .75rem;font-size:13px;line-height:1.6;color:#1F2937;"><strong>Best value:</strong> claim directly with the airline first — it is free and you keep the full amount. <strong>Want it handled:</strong> AirHelp or Compensair file the claim for you on a no-win, no-fee basis, and take a share only if the airline pays.</p>
              <div style="overflow-x:auto;margin:0 0 .85rem;">
                <table style="width:100%;border-collapse:collapse;font-size:12px;">
                  <thead>
                    <tr style="background:#FFFFFF;border-bottom:2px solid #E5E5E1;text-align:left;text-transform:uppercase;letter-spacing:.06em;font-size:10px;color:#4B5563;">
                      <th style="padding:8px 6px;">What you want</th>
                      <th style="padding:8px 6px;">Pick</th>
                      <th style="padding:8px 6px;">What it does</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style="border-bottom:1px solid #E5E5E1;">
                      <td style="padding:8px 6px;vertical-align:top;">I want to claim directly and keep the full amount</td>
                      <td style="padding:8px 6px;vertical-align:top;font-weight:700;">Airline claims form</td>
                      <td style="padding:8px 6px;vertical-align:top;">Free; escalate to your national authority if refused</td>
                    </tr>
                    <tr style="border-bottom:1px solid #E5E5E1;">
                      <td style="padding:8px 6px;vertical-align:top;">I want the claim filed for me</td>
                      <td style="padding:8px 6px;vertical-align:top;font-weight:700;"><a href="https://airhelp.tpk.lu/DhUcIRcD" target="_blank" rel="noopener noreferrer nofollow sponsored" style="color:#B84200;text-decoration:underline;">AirHelp</a></td>
                      <td style="padding:8px 6px;vertical-align:top;">Free eligibility check; commission only if it recovers money</td>
                    </tr>
                    <tr style="border-bottom:1px solid #E5E5E1;">
                      <td style="padding:8px 6px;vertical-align:top;">I want to compare the two services first</td>
                      <td style="padding:8px 6px;vertical-align:top;font-weight:700;"><a href="/flight-delay-compensation-compensair-airhelp" style="color:#B84200;text-decoration:underline;">Compensair vs AirHelp</a></td>
                      <td style="padding:8px 6px;vertical-align:top;">See fees, coverage and when each is worth it</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <a href="https://airhelp.tpk.lu/DhUcIRcD" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display:inline-block;background:#B84200;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:4px;">Check your flight on AirHelp →</a>
                <a href="https://compensair.tpk.lu/NgywpzQL" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display:inline-block;background:#111827;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:4px;">Check your flight with Compensair →</a>
                <a href="/flight-delay-compensation-compensair-airhelp" style="display:inline-block;background:#FFFFFF;color:#111827;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:4px;border:1.5px solid #111827;">Compare the two services</a>
              </div>
              <p style="margin:.75rem 0 0;font-size:11px;line-height:1.5;color:#4B5563;">You can still claim directly with the airline first — free. Claims companies may charge a fee or take a share only if the airline pays; check their terms before you submit. These are affiliate links: they do not change what the airline owes you. Rules, fees and claim windows can change, so confirm the details before you rely on them. Updated December 2026.</p>
            </div>

            <!-- Interactive Diagnostic Challenge Box -->
            <div class="bg-white border-l-4 border-[#B84200] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm border-y border-r border-[#E5E5E1]">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-[#B84200] animate-ping"></span>
                  <span class="text-[9px] font-mono font-bold tracking-wider uppercase text-[#B84200]">Interactive Diagnostic Challenge</span>
                </div>
                <h2 class="text-sm font-bold font-serif italic text-gray-950 leading-tight">Are you a smart traveler? Take the 60S Nomad IQ Test</h2>
                <p class="text-xs text-gray-700 font-sans leading-normal">Read real scenarios to spot hidden carrier markup charges and secure a special secret coupon code.</p>
              </div>
              <button class="min-h-[44px] inline-flex items-center justify-center bg-[#1A1A1A] hover:bg-[#B84200] text-white text-[9.5px] font-mono font-bold uppercase py-2.5 px-4 whitespace-nowrap self-start sm:self-center cursor-pointer transition-colors" disabled>Play 60S Challenge →</button>
            </div>

            <!-- Verified Coupon Codes Bar -->
            <div class="flex flex-wrap gap-x-6 gap-y-2 text-[9.5px] font-mono text-gray-700 uppercase tracking-wider font-semibold">
              <span class="flex items-center gap-1"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">%</span> Verified ACTIVE Coupon Codes</span>
              <span class="flex items-center gap-1"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">⌖</span> Direct Car, eSIM &amp; Tour Portals</span>
              <span class="flex items-center gap-1"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">⛨</span> No Hidden Added Commissions</span>
            </div>
          </div>

          <!-- Right Column: CDN Node Simulator + Search Form -->
          <div class="lg:col-span-5">
            <div class="bg-white border border-[#E5E5E1] p-6 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] relative" style="min-height: 400px;">
              <div class="mb-4">
                <h2 class="text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest">Global CDN Node Simulator</h2>
                <h3 class="text-base font-serif font-bold italic mt-0.5 text-gray-900">Configure Local Router Edge</h3>
              </div>
              <div class="grid grid-cols-5 gap-1.5 mb-5">
                <button class="min-h-[44px] p-2 border rounded flex flex-col items-center justify-center text-center select-none bg-[#B84200] border-[#B84200] text-white font-bold" disabled><span class="text-[10px] font-bold block uppercase">FRA</span><span class="text-[8px] font-mono tracking-tighter block mt-0.5 opacity-90 font-semibold">12ms</span></button>
                <button class="min-h-[44px] p-2 border rounded flex flex-col items-center justify-center text-center select-none bg-white border-gray-300 text-gray-800" disabled><span class="text-[10px] font-bold block uppercase">NRT</span><span class="text-[8px] font-mono tracking-tighter block mt-0.5 opacity-90 font-semibold">89ms</span></button>
                <button class="min-h-[44px] p-2 border rounded flex flex-col items-center justify-center text-center select-none bg-white border-gray-300 text-gray-800" disabled><span class="text-[10px] font-bold block uppercase">SFO</span><span class="text-[8px] font-mono tracking-tighter block mt-0.5 opacity-90 font-semibold">156ms</span></button>
                <button class="min-h-[44px] p-2 border rounded flex flex-col items-center justify-center text-center select-none bg-white border-gray-300 text-gray-800" disabled><span class="text-[10px] font-bold block uppercase">SIN</span><span class="text-[8px] font-mono tracking-tighter block mt-0.5 opacity-90 font-semibold">42ms</span></button>
                <button class="min-h-[44px] p-2 border rounded flex flex-col items-center justify-center text-center select-none bg-white border-gray-300 text-gray-800" disabled><span class="text-[10px] font-bold block uppercase">LHR</span><span class="text-[8px] font-mono tracking-tighter block mt-0.5 opacity-90 font-semibold">8ms</span></button>
              </div>

              <!-- Booking Search Form (Static Placeholder) -->
              <form class="space-y-3.5">
                <div>
                  <label class="block text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest mb-1.5">Destination</label>
                  <input type="text" placeholder="Tokyo, Paris, New York..." class="w-full px-4 py-3 border border-[#E5E5E1] bg-white text-gray-900 placeholder-gray-400 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#B84200] focus:border-transparent transition" disabled />
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest mb-1.5">Check-in</label>
                    <input type="date" class="w-full px-4 py-3 border border-[#E5E5E1] bg-white text-gray-900 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#B84200] focus:border-transparent transition" disabled />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest mb-1.5">Check-out</label>
                    <input type="date" class="w-full px-4 py-3 border border-[#E5E5E1] bg-white text-gray-900 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#B84200] focus:border-transparent transition" disabled />
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest mb-1.5">Travelers</label>
                    <select class="w-full px-4 py-3 border border-[#E5E5E1] bg-white text-gray-900 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#B84200] focus:border-transparent transition" disabled>
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                      <option>3 Adults</option>
                      <option>4 Adults</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono font-bold text-gray-700 uppercase tracking-widest mb-1.5">Class</label>
                    <select class="w-full px-4 py-3 border border-[#E5E5E1] bg-white text-gray-900 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#B84200] focus:border-transparent transition" disabled>
                      <option>Economy</option>
                      <option>Premium Economy</option>
                      <option>Business</option>
                      <option>First</option>
                    </select>
                  </div>
                </div>
                <button type="submit" class="w-full min-h-[48px] bg-[#B84200] text-white font-mono font-bold uppercase py-3 px-6 text-sm tracking-widest cursor-pointer transition-colors" disabled>Search Flights &amp; Stays →</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Calculators Section (matches React structure) -->
    <section id="core-calculators" class="py-14 bg-[#F8F7F2] border-b border-[#E5E5E1]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-xl mx-auto space-y-2 mb-8">
          <span class="text-[10px] tracking-widest uppercase text-gray-700 font-bold font-mono">Affiliate Toolbox Cabinet</span>
          <h2 class="text-2xl font-serif font-bold italic text-gray-900">Unified Logistics Cab</h2>
          <p class="text-xs text-gray-700 font-sans leading-relaxed">Responsive estimators to check direct travel costs and secure local conversion codes.</p>
        </div>

        <div class="flex justify-center border-b border-[#E5E5E1] mb-6 overflow-x-auto whitespace-nowrap">
          <a href="/flights" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-[#B84200] text-[#B84200] font-extrabold cursor-pointer select-none">AI Routes &amp; Stays (Expedia)</a>
          <a href="/planner" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">Interactive Nomad Planner</a>
          <a href="/calculators" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">Free Travel Calculators</a>
          <a href="/calculators/car-esim-cost-estimator" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">Car &amp; eSIM Cost Estimator</a>
          <a href="/esim" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">Topical SEO Silos</a>
          <a href="/heatmap" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">AI Keyword Potential Heatmap</a>
          <a href="/faq" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">FAQ Intelligence</a>
          <a href="/challenge" class="min-h-[44px] flex items-center justify-center px-4 sm:px-6 py-2.5 text-[9.5px] uppercase tracking-widest font-mono font-bold border-b-2 border-transparent text-gray-700 hover:text-gray-950 hover:border-gray-300 cursor-pointer select-none">Nomad IQ Challenge (60s)</a>
        </div>

        <!-- Content Area with HubGuide -->
        <div class="bg-white border border-[#E5E5E1] p-6 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] view-enter">
          <div class="hub-guide" style="max-width: 48rem; margin: 0 auto; color: #111827; font-size: 15px; line-height: 1.75;">
            <style>
              .hub-guide { max-width: 48rem; margin: 0 auto; color: #111827; font-size: 15px; line-height: 1.75; }
              .hub-guide h2 { margin: 2rem 0 0.75rem; font-family: Georgia, 'Times New Roman', serif; font-size: 1.55rem; line-height: 1.25; color: #111827; }
              .hub-guide p { margin: 0 0 1rem; }
              .hub-guide ul, .hub-guide ol { margin: 0 0 1rem 1.25rem; padding: 0; }
              .hub-guide li { margin: 0.35rem 0; }
              .hub-guide a { color: #B84200; text-decoration: underline; text-underline-offset: 2px; }
              .hub-guide a:hover { color: #7A2A00; }
              .hub-guide strong { font-weight: 700; }
              @media (min-width: 640px) { .hub-guide { font-size: 16px; } }
            </style>
            <h2>What counts as a delay or cancellation?</h2>
            <p>Under EU Regulation 261/2004, compensation is usually based on your arrival time at the final destination. A delay of three hours or more can qualify, depending on the distance and the reason. A cancellation can qualify, especially if you are notified with little notice. Denied boarding can also qualify when you are moved to another flight or asked to give up your seat. UK261 applies to many UK flights and has similar rules, with some differences. US rules are different: the US Department of Transportation requires refunds for canceled flights in many cases, but there is no fixed EU-style cash compensation for every delay.</p>

            <h2>How compensation is calculated</h2>
            <p>For EU261, the amount is based on the distance of the flight: about €250 for shorter flights, €400 for medium-distance flights and €600 for long-haul flights, with some variations. The exact band depends on the route and the airline's operating country. A delay of three hours or more at the final destination is the usual threshold, but the airline can argue that extraordinary circumstances, such as severe weather or an air traffic control strike, explain the problem. The airline must usually show that it could not have avoided the delay even with reasonable measures.</p>
            <p>A cancellation is often stronger than a delay if you are notified close to the departure time. If you cancel your own flight, you may get a refund or rebooking, but not EU261 compensation. If the airline cancels, ask for your options in writing: refund, rebooking or compensation. Compensation is separate from a refund.</p>

            <h2>How to claim</h2>
            <ol>
              <li>Keep your booking confirmation, tickets, boarding passes, itinerary, receipts and any emails from the airline.</li>
              <li>Note the flight number, dates, routes, scheduled and actual arrival times, and the reason if you know it.</li>
              <li>Check the distance and the delay threshold. Use a calculator or the airline's claims form.</li>
              <li>Contact the airline in writing. Use the claims form or email, and keep a copy.</li>
              <li>If the airline rejects the claim or does not respond, use a claims company or the national enforcement body for the country where the airline is based.</li>
              <li>Follow up and keep records of every reply. Claims companies usually charge a fee or take a percentage, so compare the offer.</li>
            </ol>

            <h2>What airlines may argue</h2>
            <p>Airlines often say the delay was caused by extraordinary circumstances, that the flight was not delayed enough, that the ticket was invalid, or that another carrier operated the flight. They may also argue that you missed the check-in or boarding cutoff. Respond with evidence: booking confirmation, boarding passes, weather or air traffic control notices, and the airline's own communications. Do not accept a vague answer; ask for the specific reason and the policy they are applying.</p>

            <h2>What if the airline says the delay was "extraordinary"?</h2>
            <p>The airline must be able to show that the problem was genuinely outside its control and that it could not have avoided it. Severe weather, air traffic control strikes and security incidents are common examples. A technical fault or a staff shortage is usually not enough, but the exact test depends on the facts. Ask the airline for the specific reason and the evidence it is relying on. Keep the airline's response; if it is vague, ask for the operational reason in writing.</p>

            <h2>Refunds, rebooking and compensation</h2>
            <p>If your flight is canceled, you may have a choice between a refund and rebooking. Under EU261, you may also be entitled to compensation, but the airline may offer care and rebooking first. A refund is not the same as compensation. If you are offered a voucher, read the expiry and conditions. If you are denied boarding, you may be entitled to compensation and care, depending on why you were denied.</p>

            <h2>What care should you expect?</h2>
            <p>Even when compensation does not apply, you may still have rights to care. Under EU261, a delayed flight usually means meals, refreshments and, if you are stuck overnight, accommodation and transport, depending on how long you wait. A cancellation often means rebooking or a refund, plus care while you wait. These entitlements can end when the delay is caused by extraordinary circumstances, so the airline may offer help without cash compensation. Keep every receipt for meals, hotels and transport if you paid for them yourself; some claims can include those costs. If the airline fails to provide care, ask for it in writing and keep the refusal.</p>

            <h2>Where to go next</h2>
            <ul>
              <li><a href="/airhelp-flight-delay-compensation-eu261-guide">EU261 flight delay compensation guide</a> — the main rules and examples.</li>
              <li><a href="/flight-delay-cancellation-refund-chargeback-guide">Delay, cancellation and chargeback guide</a> — refunds, credit cards and escalation.</li>
              <li><a href="/claiming-flight-reimbursement-us-dot-vs-eu261">US DOT vs EU261</a> — compare the US and EU systems.</li>
              <li><a href="/passenger-rights-north-america-asia-pacific-flights">Passenger rights beyond Europe</a> — rules in other regions.</li>
              <li><a href="/smart-jetsetter-booking-savings-compensation-playbook">Smart Jetsetter playbook</a> — booking, delay and claim strategy.</li>
              <li><a href="/expedia-hotel-flight-cart-bundling-hacks">Expedia bundling hacks</a> — when a package can change the claim.</li>
              <li><a href="/calculators/eu261-compensation-calculator">EU261 compensation calculator</a> — check the standard band for your route and delay.</li>
            </ul>

            <h2>How we choose</h2>
            <p>We explain the rules in plain language and link to the guides that cover the details. We note that claims companies take a fee and that outcomes depend on the facts. Some links are affiliate links; they do not change the price you pay. Confirm the current rules with the airline or the relevant authority before you claim. Updated December 2026.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Compliance Desk Section -->
    <section id="compliance-desk" class="py-14 bg-white">
      <div class="max-w-4xl mx-auto px-4 text-center space-y-6">
        <span class="inline-flex items-center gap-1.5 text-[9px] text-gray-700 font-mono font-bold uppercase tracking-widest border border-gray-300 px-2.5 py-1">⛨ Legal Disclosures &amp; Compliance Desk</span>
        <h2 class="text-xl font-serif font-bold italic text-gray-900">Official Regulatory Declarations</h2>
        <p class="text-xs text-gray-700 font-sans leading-relaxed max-w-2xl mx-auto">BookMeThat operates in full transparency with FTC affiliate directories under publisher code 685596. We integrate direct checkout hyperlinks to verified carrier networks, charging zero additional middleman markups.</p>
        <div class="text-left border border-[#E5E5E1] bg-[#F8F7F2] p-4 sm:p-5 text-xs max-h-[300px] overflow-y-auto font-sans leading-relaxed">
          <h3 class="font-bold mb-2">Privacy Policy</h3>
          <p class="mb-4">This page explains what BookMeThat collects, why, and the choices you have. We use analytics and affiliate links; analytics may record page views and device data, and affiliate links may track a click to a partner. We collect information you give us through forms, plus technical data needed to run the site. We do not sell personal data. We use service providers to host, analyze and deliver the site, and we keep data only as long as needed for the service, legal obligations or disputes. You can ask to access, correct or delete your information, or object to certain processing, by emailing the contact address.</p>
          <h3 class="font-bold mb-2">Terms of Service</h3>
          <p class="mb-4">These terms cover your use of the BookMeThat site and guides. The site is for information; it is not a booking engine, insurance policy or travel contract. Always confirm prices, coverage, cancellation and deposit terms with the provider before you pay. You may not use the site to violate law, upload malicious code, or scrape content without permission. Links to partners are provided for convenience; we are not responsible for their acts, omissions or terms.</p>
          <h3 class="font-bold mb-2">Cookie Policy</h3>
          <p class="mb-4">We use cookies for analytics, affiliate tracking, and consent management. Essential cookies are always active. Analytics and marketing cookies require your consent. You can manage preferences via the cookie banner.</p>
          <h3 class="font-bold mb-2">Refund Policy</h3>
          <p>BookMeThat does not sell products directly. Refunds for partner services are subject to their terms. Contact the relevant provider for refund requests.</p>
        </div>
      </div    </section>
  </main>

  <!-- Static Footer -->
  <footer class="bg-white border-t border-[#E5E5E1] mt-auto" id="site-footer">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div class="border-b border-[#E5E5E1] pb-10 space-y-6" id="organic-silos-directory">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="text-[9px] font-mono font-bold text-[#B84200] uppercase tracking-widest bg-[#B84200]/10 px-2 py-0.5 border border-[#B84200]/30">Semantic Knowledge Hub</span>
            <h3 class="text-base font-serif font-bold text-gray-900 mt-1">Complete Directory of In-Depth Travel Guides &amp; Comparators</h3>
          </div>
          <span class="text-[10px] font-mono text-gray-500">48 Live Articles · Direct Carrier Endpoints</span>
        </div>
        <nav aria-label="Organic Guides Silo Directory" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div class="space-y-2">
            <div class="flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-900 uppercase border-b border-[#E5E5E1] pb-1.5"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">📱</span><span>eSIM &amp; Connectivity (12)</span></div>
            <ul class="space-y-1 text-gray-600 list-none p-0 m-0"><li><a href="/best-esim-usa" class="hover:text-[#B84200] transition">Best eSIM for USA</a></li><li><a href="/best-esim-japan" class="hover:text-[#B84200] transition">Best eSIM for Japan</a></li><li><a href="/best-esim-europe" class="hover:text-[#B84200] transition">Best eSIM for Europe</a></li><li><a href="/best-esim-italy" class="hover:text-[#B84200] transition">Best eSIM for Italy</a></li></ul>
          </div>
          <div class="space-y-2">
            <div class="flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-900 uppercase border-b border-[#E5E5E1] pb-1.5"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">🚗</span><span>Car Rental &amp; Transport (12)</span></div>
            <ul class="space-y-1 text-gray-600 list-none p-0 m-0"><li><a href="/localrent-cars-review" class="hover:text-[#B84200] transition">Localrent Review</a></li><li><a href="/discovercars-vs-localrent" class="hover:text-[#B84200] transition">DiscoverCars vs Localrent</a></li><li><a href="/car-rental-insurance-excess" class="hover:text-[#B84200] transition">Insurance Excess Hacks</a></li></ul>
          </div>
          <div class="space-y-2">
            <div class="flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-900 uppercase border-b border-[#E5E5E1] pb-1.5"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">✈️</span><span>Flights &amp; Compensation (12)</span></div>
            <ul class="space-y-1 text-gray-600 list-none p-0 m-0"><li><a href="/airhelp-flight-delay-compensation-eu261-guide" class="hover:text-[#B84200] transition">EU261 Guide</a></li><li><a href="/flight-delay-cancellation-refund-chargeback-guide" class="hover:text-[#B84200] transition">Refund &amp; Chargeback Guide</a></li><li><a href="/claiming-flight-reimbursement-us-dot-vs-eu261" class="hover:text-[#B84200] transition">US DOT vs EU261</a></li></ul>
          </div>
          <div class="space-y-2">
            <div class="flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-900 uppercase border-b border-[#E5E5E1] pb-1.5"><span class="w-3.5 h-3.5 text-[#B84200]" aria-hidden="true">🛡️</span><span>Security &amp; Nomad Finance (12)</span></div>
            <ul class="space-y-1 text-gray-600 list-none p-0 m-0"><li><a href="/digital-nomad-armor-banking-vpn-insurance-blueprint" class="hover:text-[#B84200] transition">Nomad Armor Blueprint</a></li><li><a href="/keep-home-number-active-abroad-otp-sms-guide" class="hover:text-[#B84200] transition">Keep Home Number Active</a></li><li><a href="/step-by-step-esim-installation-manual" class="hover:text-[#B84200] transition">eSIM Installation Manual</a></li></ul>
          </div>
        </nav>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-500">
        <p>&copy; 2026 BookMeThat. All rights reserved.</p>
        <div class="flex items-center gap-4"><a href="/privacy" class="hover:text-[#B84200] transition">Privacy</a><a href="/terms" class="hover:text-[#B84200] transition">Terms</a><a href="/cookie-policy" class="hover:text-[#B84200] transition">Cookies</a><a href="/contact" class="hover:text-[#B84200] transition">Contact</a></div>
      </div>
    </div  </footer>
</div>`,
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
        {
          path: 'calculators',
          title: 'Free Travel Calculators: EU261 & eSIM Data | BookMeThat',
          description: 'Use free EU261, eSIM data and car/eSIM cost calculators to check compensation bands, data needs and trip costs before you book.',
          content: `<h1>Free Travel Calculators</h1>
            <p>Instant answers for the questions that shape a trip: how much a flight disruption may be worth, how much data you need, and whether a car or a transfer costs less. These tools are free, work without an account, and give a clear starting point you can check against the airline, provider or supplier.</p>
            <h2>The three calculators</h2>
            <ul>
              <li><a href="/calculators/eu261-compensation-calculator">EU261 Compensation Estimator</a> — enter a route, what happened, the delay and the stated cause. The tool estimates the standard €250/€400/€600 band and flags the 50% reduction and extraordinary-circumstances risk. It is an estimate, not legal advice.</li>
              <li><a href="/calculators/esim-data-calculator">eSIM Data Calculator</a> — choose trip length, daily use, video and hotspot use. The tool estimates your data need and the plan size to compare, without quoting a live price.</li>
              <li><a href="/calculators/car-esim-cost-estimator">Car &amp; eSIM Cost Estimator</a> — compare self-drive car hire with a private transfer, and compare eSIM data costs across Saily, Airalo and Yesim.</li>
            </ul>
            <h2>How to use them</h2>
            <ol>
              <li>Start with the question you are trying to answer: a claim, a data plan, or a transport choice.</li>
              <li>Enter the facts you know. If a value is unknown, use the closest honest option and check the result.</li>
              <li>Treat the output as a comparison. For compensation, check the airline's written reason and the national enforcement body. For eSIM, check coverage, validity, hotspot rules and fair-use terms. For car hire, confirm the deposit, insurance and total cost in the booking terms.</li>
              <li>Use the result to decide what to check next, not to skip the fine print.</li>
            </ol>
            <h2>Where to go next</h2>
            <ul>
              <li><a href="/flights">Flight delay compensation hub</a> — EU261, UK261 and US DOT rules, claims and evidence.</li>
              <li><a href="/esim">Travel eSIM guide</a> — how to choose, install and keep your home number active.</li>
              <li><a href="/best-esim-japan">Best eSIM for Japan</a> — a tested pick for Shinkansen and city use.</li>
              <li><a href="/car-rental">Car rental without a credit card deposit</a> — deposit holds, low-deposit options and booking checks.</li>
            </ul>
            <p>The EU261 tool is not legal advice. Prices, coverage and plan rules change. Some links on the site are affiliate links and do not change the price. Check the current terms before you act.</p>`,
        },
        {
          path: 'calculators/eu261-compensation-calculator',
          title: 'EU261 Compensation Calculator | Estimate Your Claim | BookMeThat',
          description: 'Estimate the standard EU261 compensation band for a delayed, canceled or denied-boarding flight using route distance, delay and cause.',
          content: `<h1>EU261 Compensation Estimator</h1>
            <p>Use this estimator to check the standard compensation band for a flight that was delayed, canceled or denied boarding. Enter the departure and arrival airports, what happened, the arrival delay, the stated cause and who caused the disruption. The tool calculates the great-circle route distance, selects the EU261 distance band, and shows the standard amount before any reduction or extraordinary-circumstances defence.</p>
            <h2>How the estimate works</h2>
            <ul>
              <li><strong>Distance:</strong> the tool uses the great-circle distance between the two airports. Short routes up to 1,500 km use the €250 band; 1,500–3,500 km use €400; over 3,500 km use €600. Some intra-EU/short-haul rules and operating-carrier details can change the outcome.</li>
              <li><strong>Delay:</strong> a delay of 3 hours or more at the final destination is the usual EU261 threshold. A 2–3 hour delay on a 1,500–3,500 km route, or 3–4 hours on other routes, can trigger a 50% reduction.</li>
              <li><strong>Cancellation or denied boarding:</strong> an airline cancellation or involuntary denied boarding can qualify. A passenger cancellation or voluntary giving up a seat normally does not.</li>
              <li><strong>Cause:</strong> technical faults and crew shortages are usually operational, not extraordinary. Severe weather, air traffic control and security incidents may allow the airline to argue extraordinary circumstances. This tool cannot decide the legal outcome.</li>
            </ul>
            <h2>Example results</h2>
            <ul>
              <li>London–New York, delayed 5 hours, technical fault: over 3,500 km, so the standard band is €600. If the 50% reduction applied, the reduced amount would be €300. The airline may still argue extraordinary circumstances if it can prove the cause.</li>
              <li>London–Paris, delayed 2 hours on a 1,500–3,500 km route: below the 3-hour threshold, so no fixed compensation under the usual delay rule; care and rebooking rights may still apply.</li>
              <li>Short domestic flight, canceled by the airline: the standard band is €250, subject to the facts and any reduction or defence.</li>
            </ul>
            <h2>What this calculator does not do</h2>
            <p>It does not file a claim, decide whether extraordinary circumstances apply, or replace a national enforcement body, the airline's claims team or a solicitor. It also does not account for every national rule, operating-carrier detail or special ticket condition. Keep your booking confirmation, tickets, boarding passes, itinerary, receipts and written communications. If the airline refuses or ignores a valid claim, escalate to the relevant national enforcement body or a claims service.</p>
            <h2>Where to go next</h2>
            <ul>
              <li><a href="/flights">Flight delay compensation hub</a> — the rules, claims process and what to keep.</li>
              <li><a href="/airhelp-flight-delay-compensation-eu261-guide">EU261 flight delay compensation guide</a> — a fuller walkthrough.</li>
              <li><a href="/flight-delay-cancellation-refund-chargeback-guide">Delay, cancellation and chargeback guide</a> — refunds, cards and escalation.</li>
              <li><a href="/claiming-flight-reimbursement-us-dot-vs-eu261">US DOT vs EU261</a> — compare the US and EU systems.</li>
            </ul>
            <p>This is an estimate, not legal advice. Check the current rules with the airline or the relevant authority before relying on the result.</p>`,
        },
        {
          path: 'calculators/esim-data-calculator',
          title: 'eSIM Data Calculator | Estimate Your Data Need | BookMeThat',
          description: 'Estimate your eSIM data need by trip length, daily use, video and hotspot use, then compare the plan size to buy.',
          content: `<h1>eSIM Data Calculator</h1>
            <p>Estimate how much data a trip needs before you compare eSIM plans. Choose the trip length, your typical day, video streaming and whether you will use hotspot/tethering. The tool adds a planning buffer and shows a total data need and a plan size to compare. It does not quote a live price.</p>
            <h2>How the estimate works</h2>
            <ul>
              <li><strong>Base use:</strong> light use is about 0.3 GB/day (maps, messaging, email); moderate is about 1.0 GB/day (social, photos, some video); heavy is about 3.0 GB/day (streaming, hotspot, work).</li>
              <li><strong>Video:</strong> about 0.7 GB per hour at the quality used in this estimate.</li>
              <li><strong>Hotspot/tethering:</strong> about 0.5 GB/day when switched on; some plans restrict or throttle hotspot use.</li>
              <li><strong>Overhead and buffer:</strong> 0.1 GB/day for background/operating use, plus a 20% buffer for uncertainty and background traffic.</li>
            </ul>
            <h2>Example result</h2>
            <p>A 7-day trip with moderate use, 1 hour of video per day and hotspot on gives about 1.6 GB/day before the buffer and roughly 13.4 GB after it. The plan-size comparison suggests a 10 GB plan, with a check of the provider's validity and hotspot rules. A light 3-day trip with Wi-Fi may be under 3 GB, so a 1–3 GB plan can be enough.</p>
            <h2>Plan-size guide</h2>
            <ul>
              <li><strong>1–3 GB:</strong> short, light trips with lots of Wi-Fi; maps, messaging and email.</li>
              <li><strong>5 GB:</strong> about a week of moderate use; social media, photos and some video.</li>
              <li><strong>10 GB:</strong> a week or two of moderate/heavy use, or a longer trip with some streaming.</li>
              <li><strong>20 GB:</strong> longer stays, heavy use or regular hotspot/work use.</li>
              <li><strong>30 GB+ / unlimited:</strong> heavy use, tethering or work; check fair-use and throttling terms.</li>
            </ul>
            <h2>What to check before you buy</h2>
            <ul>
              <li>Coverage for the exact cities and regions you will visit, including transit countries.</li>
              <li>Validity period and whether the plan matches your trip length.</li>
              <li>Hotspot/tethering rules and fair-use/throttling terms.</li>
              <li>Whether the plan includes a phone number for bank texts; many data-only eSIMs do not.</li>
              <li>Activation/QR code, installation steps and support before you fly.</li>
            </ul>
            <h2>Where to go next</h2>
            <ul>
              <li><a href="/esim">Travel eSIM guide</a> — how to choose, install and activate.</li>
              <li><a href="/best-esim-japan">Best eSIM for Japan</a> — a tested pick for Shinkansen and city use.</li>
              <li><a href="/best-esim-europe">Best eSIM for Europe</a> — regional coverage for 30+ countries.</li>
              <li><a href="/best-esim-usa">Best eSIM for the USA</a> — T-Mobile and AT&T testing.</li>
              <li><a href="/best-esim-italy">Best eSIM for Italy</a> — Rome, Florence and train travel.</li>
            </ul>
            <p>Prices and plans change. This is a planning estimate, not a quote. Check coverage, validity, hotspot rules and fair-use terms before you buy.</p>`,
        },
        {
          path: 'calculators/car-esim-cost-estimator',
          title: 'Car & eSIM Cost Estimator | BookMeThat',
          description: 'Compare self-drive car hire with a private transfer and compare eSIM data costs across Saily, Airalo and Yesim.',
          content: `<h1>Car &amp; eSIM Cost Estimator</h1>
            <p>Compare the costs people usually mix when planning a self-drive trip: a rental car versus a private transfer, and an eSIM data plan across Saily, Airalo and Yesim. The calculator uses simple planning inputs and shows a comparison; it is not a live booking quote.</p>
            <h2>How to use the car comparison</h2>
            <ul>
              <li>Enter the total drive distance and the number of rental days.</li>
              <li>The tool compares a self-drive rental estimate (daily rate, insurance waiver and fuel) with a private-transfer estimate (base bid plus distance).</li>
              <li>Add the actual deposit, insurance excess, tolls, parking, one-way/cross-border fees and fuel policy from the booking terms. The estimate is a starting point, not the final price.</li>
            </ul>
            <h2>How to use the eSIM comparison</h2>
            <ul>
              <li>Choose the data volume and trip length to estimate the eSIM cost comparison.</li>
              <li>The tool compares Saily, Airalo and Yesim using planning rates and any shown promo codes; prices and plans change. Check the current price, coverage, validity and hotspot rules before you buy.</li>
            </ul>
            <h2>Where to go next</h2>
            <ul>
              <li><a href="/car-rental">Car rental without a credit card deposit</a> — deposit holds, low-deposit options and booking checks.</li>
              <li><a href="/esim">Travel eSIM guide</a> — how to choose, install and activate.</li>
              <li><a href="/calculators/eu261-compensation-calculator">EU261 compensation estimator</a> — check a flight disruption.</li>
              <li><a href="/calculators/esim-data-calculator">eSIM data calculator</a> — estimate your data need.</li>
            </ul>
            <p>Some links are affiliate links and do not change the price. Confirm current terms with the supplier or provider.</p>`,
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

function atAGlanceCtaHtml(art: any): string {
  if (art && art.primaryCta) {
    var c = art.primaryCta;
    return '<div style="margin-top:.6rem;">'
      + '<a href="' + c.href + '" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display:inline-block;background:#B84200;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:4px;">' + c.label + ' &rarr;</a>'
      + (c.note ? '<div style="margin-top:.4rem;font-size:11px;color:#4b5563;">' + c.note + '</div>' : '')
      + '</div>';
  }
  return '<div style="margin-top:.6rem;"><a href="/?tab=quiz" style="color:#E55B13;font-weight:600;">Find your match in 60s &rarr;</a></div>';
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
      + atAGlanceCtaHtml(art)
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
    ${sanitizeStaticAffiliateContent(art.content)}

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
      function (_m, openTag, close) { return openTag + '\n' + sanitizeStaticAffiliateContent(page.content) + '\n' + close; }
    );
  }

  if (page.path.startsWith('calculators')) {
    const calculatorSchema = {
      '@context': 'https://schema.org',
      '@type': page.path === 'calculators' ? 'WebApplication' : 'SoftwareApplication',
      '@id': `${canonicalUrl}#calculator`,
      name: page.title,
      description: page.description,
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
    };
    html = html.replace(
      '</head>',
      `<script type="application/ld+json">${JSON.stringify(calculatorSchema)}</script></head>`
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
const homeImg = imageByUrl['https://bookmethat.com/'];
const homeEntry = [
  '  <url>',
  '    <loc>https://bookmethat.com/</loc>',
  '    <changefreq>daily</changefreq>',
  '    <priority>1.0</priority>',
  ...(homeImg ? ['    ' + homeImg] : []),
  '  </url>'
].join('\n');

const EXCLUDED_PATHS = new Set([
  // Legal and utility pages: keep them out of the sitemap so crawlers
  // spend their budget on money and guide pages.
  'about', 'contact', 'privacy', 'terms', 'cookie-policy', 'imprint', 'faq', 'disclosure',
  // Duplicate/overlapping guides: one survivor per topic, canonicalised
  // by a 301 in vercel.json.
  'expedia-vacation-bundle-deals-and-hacks',
  'expedia-hotel-flight-cart-bundling-hacks',
  'cheap-regional-esim-southeat-asia-europe',
  'localrent-georgia-tbilisi-car-rental-reviews-model',
]);

const sitemapEntries = [
  homeEntry,
  ...pages
    .filter((pg) => !pg.noindex && !EXCLUDED_PATHS.has(pg.path))
    .map((pg) => {
      const loc = `https://bookmethat.com/${pg.path}`;
      const img = imageByUrl[loc];
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        '    <changefreq>weekly</changefreq>',
        '    <priority>0.8</priority>',
        ...(img ? ['    ' + img] : []),
        '  </url>'
      ].join('\n');
    })
].join('\n\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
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
