import React, { useState } from 'react';
import {
  Smartphone,
  Battery,
  Signal,
  Check,
  CalendarDays,
  Info,
} from 'lucide-react';
import { AffiliateLink } from './AffiliateLink';

type Usage = 'light' | 'moderate' | 'heavy';

const USAGE: Record<
  Usage,
  { label: string; perDay: number; note: string }
> = {
  light: {
    label: 'Light — maps, messaging, email',
    perDay: 0.3,
    note: 'Maps, messaging, email and a few checks. Wi-Fi at home/hotel.',
  },
  moderate: {
    label: 'Moderate — social, photos, some video',
    perDay: 1.0,
    note: 'Social media, photo uploads, maps and some video. More hotspot use.',
  },
  heavy: {
    label: 'Heavy — streaming, hotspot, work',
    perDay: 3.0,
    note: 'Streaming, tethering, video calls or regular work online.',
  },
};

const gb = (value: number) => `${value.toFixed(1)} GB`;

export default function ESIMDataCalculator() {
  const [days, setDays] = useState(7);
  const [usage, setUsage] = useState<Usage>('moderate');
  const [videoHours, setVideoHours] = useState(1);
  const [hotspot, setHotspot] = useState(false);

  const base = USAGE[usage].perDay;
  const videoGb = videoHours * 0.7;
  const hotspotGb = hotspot ? 0.5 : 0;
  const overheadGb = 0.1;
  const perDay = base + videoGb + hotspotGb + overheadGb;
  const rawTotal = perDay * days * 1.2; // 20% buffer for background/maps/uncertainty
  const total = Math.ceil(rawTotal * 10) / 10;
  const plan =
    total <= 3
      ? '1–3 GB'
      : total <= 7
        ? '5 GB'
        : total <= 15
          ? '10 GB'
          : total <= 30
            ? '20 GB'
            : '30 GB+ / unlimited with a fair-use check';

  return (
    <div className="bg-white rounded-none border border-[#E5E5E1] shadow-none overflow-hidden" id="esim-data-calculator">
      <div className="bg-[#F8F7F2] p-6 md:p-8 text-[#1A1A1A] border-b border-[#E5E5E1]">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-1 px-2.5 bg-brand-orange/5 text-brand-orange border border-brand-orange/20 font-mono text-[9px] uppercase font-bold tracking-widest">
            Travel Tech Calculator
          </span>
        </div>
        <h3 className="text-2xl md:text-3xl font-serif font-bold italic mb-2">eSIM Data Calculator</h3>
        <p className="text-xs md:text-sm text-gray-600 max-w-3xl">
          Estimate your data need for a trip and the plan size to compare. This is a planning estimate, not a guarantee of what any provider will sell you.
        </p>
      </div>

      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="esim-days" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                  <CalendarDays className="inline w-3.5 h-3.5 mr-1 text-brand-orange" /> Trip length
                </label>
                <select
                  id="esim-days"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm"
                >
                  {[3, 5, 7, 10, 14, 21, 30].map((d) => (
                    <option key={d} value={d}>
                      {d} days
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="esim-usage" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                  <Signal className="inline w-3.5 h-3.5 mr-1 text-brand-orange" /> Typical day
                </label>
                <select
                  id="esim-usage"
                  value={usage}
                  onChange={(e) => setUsage(e.target.value as Usage)}
                  className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm"
                >
                  {(Object.keys(USAGE) as Usage[]).map((key) => (
                    <option key={key} value={key}>
                      {USAGE[key].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="esim-video" className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                <span>Video streaming</span>
                <span className="text-brand-orange">{videoHours} hrs/day</span>
              </label>
              <input
                id="esim-video"
                type="range"
                min={0}
                max={6}
                value={videoHours}
                onChange={(e) => setVideoHours(Number(e.target.value))}
                className="w-full h-1 bg-[#E5E5E1] accent-brand-orange"
              />
              <div className="flex justify-between text-[9px] text-gray-400 mt-1 font-mono">
                <span>0</span>
                <span>3</span>
                <span>6</span>
              </div>
            </div>

            <label className="flex items-start gap-3 border border-[#E5E5E1] bg-[#FAF9F6] p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={hotspot}
                onChange={(e) => setHotspot(e.target.checked)}
                className="mt-1 accent-brand-orange"
              />
              <span>
                <span className="flex items-center gap-1.5 text-xs font-bold">
                  <Battery className="w-4 h-4 text-brand-orange" /> Use hotspot / tethering
                </span>
                <span className="block text-[10px] text-gray-600 mt-1">
                  Tethering your laptop or tablet usually adds data and can be restricted by some plans. Check the provider's hotspot policy.
                </span>
              </span>
            </label>

            <div className="bg-[#FAF9F6] border border-[#E5E5E1] p-4">
              <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-2">What is included in the estimate</div>
              <ul className="text-[11px] text-gray-700 space-y-1">
                <li>Base use for your selected day: {USAGE[usage].perDay.toFixed(1)} GB/day.</li>
                <li>Video at about 0.7 GB per hour.</li>
                <li>Hotspot/tethering at about 0.5 GB/day when switched on.</li>
                <li>0.1 GB/day for background/operating use, plus a 20% buffer.</li>
              </ul>
              <p className="text-[10px] text-gray-500 mt-2">{USAGE[usage].note}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-2 border-brand-orange/30 bg-[#FAF9F6] p-5">
              <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Estimated data need</div>
              <div className="text-3xl md:text-4xl font-serif font-bold mt-1">{gb(total)}</div>
              <div className="text-[10px] text-gray-600 mt-1">
                for {days} days at about {perDay.toFixed(1)} GB/day before the buffer.
              </div>

              <div className="mt-4 border-t border-[#E5E5E1] pt-4">
                <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Plan size to compare</div>
                <div className="text-xl font-serif font-bold mt-1">{plan}</div>
                <p className="text-[10px] text-gray-600 mt-1">
                  Choose a plan at or slightly above this size if you want a safety margin. If you will be offline or need hotspot, lean toward the next size up.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <AffiliateLink
                  href="/go/saily"
                  className="inline-flex items-center gap-1.5 bg-[#1A1A1A] hover:bg-[#B84200] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
                >
                  Compare Saily plans
                </AffiliateLink>
                <AffiliateLink
                  href="/go/airalo"
                  className="inline-flex items-center gap-1.5 bg-white hover:border-[#B84200] border border-[#1A1A1A] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
                >
                  Compare Airalo
                </AffiliateLink>
                <AffiliateLink
                  href="/go/yesim"
                  className="inline-flex items-center gap-1.5 bg-white hover:border-[#B84200] border border-[#1A1A1A] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
                >
                  Compare Yesim
                </AffiliateLink>
              </div>

              <div className="mt-4 border-t border-[#E5E5E1] pt-3 text-[10px] text-gray-500 leading-relaxed">
                <strong className="text-gray-700">Prices and plans change.</strong> This calculator estimates data need; it does not quote a live price. Check coverage, validity, hotspot rules and fair-use terms before you buy. Some data-only eSIMs do not include a phone number for bank texts.
              </div>
            </div>

            <div className="mt-4 rounded-none border border-[#E5E5E1] bg-white p-4">
              <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-2">Quick planning notes</div>
              <ul className="text-[11px] text-gray-700 space-y-1.5">
                <li className="flex gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  Light use with Wi-Fi: a 1–3 GB plan can be enough for a short trip.
                </li>
                <li className="flex gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  Social media and photo uploads: a 5 GB plan is a common starting point for about a week.
                </li>
                <li className="flex gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  Streaming/tethering/work: compare 10 GB or more, and check the hotspot policy.
                </li>
              </ul>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px]">
                <a href="/best-esim-japan" className="text-[#B84200] hover:underline font-bold">Japan eSIM guide →</a>
                <a href="/best-esim-europe" className="text-[#B84200] hover:underline font-bold">Europe →</a>
                <a href="/best-esim-usa" className="text-[#B84200] hover:underline font-bold">USA →</a>
                <a href="/best-esim-italy" className="text-[#B84200] hover:underline font-bold">Italy →</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-[11px] text-gray-700">
          <div className="border border-[#E5E5E1] p-3">
            <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-1">Maps / navigation</div>
            About 50–150 MB/day for normal map use; offline maps can reduce mobile data.
          </div>
          <div className="border border-[#E5E5E1] p-3">
            <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-1">Messaging / email</div>
            About 10–50 MB/day for text, chat and mail; photos and attachments add more.
          </div>
          <div className="border border-[#E5E5E1] p-3">
            <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-1">Social / video</div>
            Social feeds and uploads can be 200–600 MB/day; video is about 0.7 GB per hour.
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 text-[10px] text-gray-500">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            These are planning ranges, not measured usage. Your actual use depends on apps, settings, video quality and whether you download content offline. If you are unsure, choose a plan with a top-up option rather than a much larger plan you will not use.
          </span>
        </div>
      </div>
    </div>
  );
}