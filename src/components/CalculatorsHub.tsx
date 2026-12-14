import React, { useState } from 'react';
import {
  Plane,
  Smartphone,
  Car,
  Link2,
  Check,
  ArrowRight,
  Info,
} from 'lucide-react';

export default function CalculatorsHub() {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText('https://bookmethat.com/calculators');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6]" id="calculators-hub">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="inline-flex items-center gap-1.5 text-[9px] text-[#B84200] font-mono font-bold bg-[#B84200]/10 px-2.5 py-1 border border-[#B84200]/30 uppercase tracking-widest">
            Free Travel Tools
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold italic tracking-tight text-[#1A1A1A]">
            Free Travel Calculators
          </h1>
          <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
            Instant answers for the questions that shape a trip: how much a flight disruption may be worth, how much data you need, and whether a car or a transfer costs less. No account, no install, no email required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href="/calculators/eu261-compensation-calculator"
            className="group border-2 border-[#E5E5E1] bg-white p-6 flex flex-col justify-between transition hover:border-[#B84200] hover:shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 bg-brand-orange/5 text-brand-orange border border-brand-orange/20">
                  <Plane className="w-5 h-5" />
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500">Flight rights</span>
              </div>
              <h2 className="text-xl font-serif font-bold italic mb-2">EU261 Compensation Estimator</h2>
              <p className="text-xs text-gray-700 leading-relaxed">
                Check the standard compensation band for a delayed, canceled or denied-boarding flight. The estimate uses route distance, delay, cause and who caused the disruption.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 mt-5 text-[10px] font-bold uppercase tracking-wider text-[#B84200]">
              Open the estimator <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </span>
          </a>

          <a
            href="/calculators/esim-data-calculator"
            className="group border-2 border-[#E5E5E1] bg-white p-6 flex flex-col justify-between transition hover:border-[#B84200] hover:shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 bg-brand-orange/5 text-brand-orange border border-brand-orange/20">
                  <Smartphone className="w-5 h-5" />
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500">Connectivity</span>
              </div>
              <h2 className="text-xl font-serif font-bold italic mb-2">eSIM Data Calculator</h2>
              <p className="text-xs text-gray-700 leading-relaxed">
                Estimate your data need by trip length, daily use, video and hotspot use, then compare the plan size to buy. Built for short trips, city breaks and longer stays.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 mt-5 text-[10px] font-bold uppercase tracking-wider text-[#B84200]">
              Open the calculator <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </span>
          </a>

          <a
            href="/calculators/car-esim-cost-estimator"
            className="group border-2 border-[#E5E5E1] bg-white p-6 flex flex-col justify-between transition hover:border-[#B84200] hover:shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 bg-brand-orange/5 text-brand-orange border border-brand-orange/20">
                  <Car className="w-5 h-5" />
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500">Cost comparison</span>
              </div>
              <h2 className="text-xl font-serif font-bold italic mb-2">Car & eSIM Cost Estimator</h2>
              <p className="text-xs text-gray-700 leading-relaxed">
                Compare self-drive car hire with a private transfer, and compare eSIM data costs across Saily, Airalo and Yesim. Useful when you are deciding what to book.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 mt-5 text-[10px] font-bold uppercase tracking-wider text-[#B84200]">
              Open the comparison <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          <section className="bg-white border border-[#E5E5E1] p-6">
            <h2 className="text-xl font-serif font-bold italic mb-3">Why these are link-worthy</h2>
            <p className="text-xs text-gray-700 leading-relaxed">
              A calculator earns a link when it answers a specific question faster than a generic article. These tools are free, work without an account, and give a clear result the visitor can use or share. They are also easy to point to from a guide: “check your route” or “estimate your data” is a natural next step, not a hard sell.
            </p>
            <ul className="mt-3 space-y-2 text-xs text-gray-700">
              <li className="flex gap-2">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                EU261: uses the standard €250/€400/€600 bands and flags the 50% reduction and extraordinary-circumstances risk.
              </li>
              <li className="flex gap-2">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                eSIM: separates data need from plan size, so the result is a comparison starting point rather than a fake price quote.
              </li>
              <li className="flex gap-2">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                Car/eSIM: compares the costs people actually mix when planning a self-drive trip.
              </li>
            </ul>
          </section>

          <section className="bg-white border border-[#E5E5E1] p-6">
            <h2 className="text-xl font-serif font-bold italic mb-3">Link to these calculators</h2>
            <p className="text-xs text-gray-700 leading-relaxed">
              If you run a travel guide or newsletter, you can link to the hub or a specific tool. A plain link is enough; there is no embed code or account needed.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <code className="text-[10px] bg-[#FAF9F6] border border-[#E5E5E1] px-2 py-2 text-gray-700">
                https://bookmethat.com/calculators
              </code>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 bg-[#1A1A1A] hover:bg-[#B84200] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 mt-2">
              Specific tools: <a className="text-[#B84200] hover:underline" href="/calculators/eu261-compensation-calculator">EU261</a> ·{' '}
              <a className="text-[#B84200] hover:underline" href="/calculators/esim-data-calculator">eSIM data</a> ·{' '}
              <a className="text-[#B84200] hover:underline" href="/calculators/car-esim-cost-estimator">car &amp; eSIM cost</a>.
            </p>
          </section>
        </div>

        <section className="mt-8 bg-white border border-[#E5E5E1] p-6">
          <h2 className="text-xl font-serif font-bold italic mb-3">Where to go next</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <div className="font-bold mb-1">Flight rights</div>
              <a className="text-[#B84200] hover:underline" href="/flights">Flight delay compensation hub</a>
              <div className="text-gray-600 mt-1">EU261, UK261 and US DOT rules, claims and evidence.</div>
            </div>
            <div>
              <div className="font-bold mb-1">eSIM guides</div>
              <a className="text-[#B84200] hover:underline" href="/esim">Travel eSIM guide</a>
              <div className="text-gray-600 mt-1">How to choose, install and keep your home number active.</div>
            </div>
            <div>
              <div className="font-bold mb-1">Japan</div>
              <a className="text-[#B84200] hover:underline" href="/best-esim-japan">Best eSIM for Japan</a>
              <div className="text-gray-600 mt-1">A tested pick for Shinkansen and city use.</div>
            </div>
            <div>
              <div className="font-bold mb-1">Car rental</div>
              <a className="text-[#B84200] hover:underline" href="/car-rental">Car rental without a credit card deposit</a>
              <div className="text-gray-600 mt-1">Deposit holds, low-deposit options and booking checks.</div>
            </div>
          </div>
        </section>

        <section className="mt-6 flex items-start gap-2 text-[10px] text-gray-500">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            The EU261 tool is an estimate, not legal advice. The eSIM and cost tools are planning estimates; prices, coverage and plan rules change. Some links are affiliate links and do not change the price. Check the current terms with the airline, provider or supplier before you act.
          </span>
        </section>
      </div>
    </div>
  );
}