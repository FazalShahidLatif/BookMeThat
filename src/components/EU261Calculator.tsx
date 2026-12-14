import React, { useState } from 'react';
import {
  Plane,
  CalendarDays,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import { AffiliateLink } from './AffiliateLink';

type EventKind = 'delay' | 'cancellation' | 'denied';
type Cause = 'technical' | 'crew' | 'weather' | 'atc' | 'security' | 'unknown';
type Who = 'airline' | 'passenger' | 'unknown';

interface Airport {
  code: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
}

// A practical set of major airports. The calculator only needs the route
// distance; the city/country labels make the form easy to use.
const AIRPORTS: Airport[] = [
  { code: 'LHR', city: 'London Heathrow', country: 'United Kingdom', lat: 51.47, lon: -0.4547 },
  { code: 'LGW', city: 'London Gatwick', country: 'United Kingdom', lat: 51.1537, lon: -0.1821 },
  { code: 'CDG', city: 'Paris Charles de Gaulle', country: 'France', lat: 49.01, lon: 2.55 },
  { code: 'AMS', city: 'Amsterdam Schiphol', country: 'Netherlands', lat: 52.31, lon: 4.76 },
  { code: 'FRA', city: 'Frankfurt', country: 'Germany', lat: 50.0379, lon: 8.5622 },
  { code: 'MUC', city: 'Munich', country: 'Germany', lat: 48.3538, lon: 11.7861 },
  { code: 'MAD', city: 'Madrid Barajas', country: 'Spain', lat: 40.4718, lon: -3.5626 },
  { code: 'BCN', city: 'Barcelona El Prat', country: 'Spain', lat: 41.2974, lon: 2.0784 },
  { code: 'FCO', city: 'Rome Fiumicino', country: 'Italy', lat: 41.8003, lon: 12.2389 },
  { code: 'MXP', city: 'Milan Malpensa', country: 'Italy', lat: 45.6301, lon: 8.7235 },
  { code: 'DUB', city: 'Dublin', country: 'Ireland', lat: 53.4213, lon: -6.2701 },
  { code: 'PRG', city: 'Prague', country: 'Czechia', lat: 50.1008, lon: 14.2600 },
  { code: 'VIE', city: 'Vienna', country: 'Austria', lat: 48.1103, lon: 16.5697 },
  { code: 'ZRH', city: 'Zurich', country: 'Switzerland', lat: 47.4647, lon: 8.5492 },
  { code: 'CPH', city: 'Copenhagen', country: 'Denmark', lat: 55.6181, lon: 12.6561 },
  { code: 'HEL', city: 'Helsinki', country: 'Finland', lat: 60.3172, lon: 24.9633 },
  { code: 'ARN', city: 'Stockholm Arlanda', country: 'Sweden', lat: 59.6519, lon: 17.9186 },
  { code: 'OSL', city: 'Oslo', country: 'Norway', lat: 60.1976, lon: 11.1224 },
  { code: 'LIS', city: 'Lisbon', country: 'Portugal', lat: 38.7742, lon: -9.1342 },
  { code: 'ATH', city: 'Athens', country: 'Greece', lat: 37.9364, lon: 23.9445 },
  { code: 'IST', city: 'Istanbul', country: 'Turkey', lat: 41.2753, lon: 28.7519 },
  { code: 'JFK', city: 'New York JFK', country: 'United States', lat: 40.6413, lon: -73.7781 },
  { code: 'EWR', city: 'Newark', country: 'United States', lat: 40.6895, lon: -74.1740 },
  { code: 'LAX', city: 'Los Angeles', country: 'United States', lat: 33.9416, lon: -118.4085 },
  { code: 'SFO', city: 'San Francisco', country: 'United States', lat: 37.6213, lon: -122.3790 },
  { code: 'ORD', city: 'Chicago O\'Hare', country: 'United States', lat: 41.9742, lon: -87.9073 },
  { code: 'ATL', city: 'Atlanta', country: 'United States', lat: 33.6407, lon: -84.4277 },
  { code: 'MIA', city: 'Miami', country: 'United States', lat: 25.7959, lon: -80.2870 },
  { code: 'YYZ', city: 'Toronto Pearson', country: 'Canada', lat: 43.6777, lon: -79.6248 },
  { code: 'GRU', city: 'São Paulo Guarulhos', country: 'Brazil', lat: -23.4356, lon: -46.4731 },
  { code: 'DXB', city: 'Dubai', country: 'United Arab Emirates', lat: 25.2532, lon: 55.3657 },
  { code: 'DOH', city: 'Doha', country: 'Qatar', lat: 25.2731, lon: 51.6081 },
  { code: 'SIN', city: 'Singapore', country: 'Singapore', lat: 1.3500, lon: 103.9940 },
  { code: 'HKG', city: 'Hong Kong', country: 'Hong Kong', lat: 22.3080, lon: 113.9185 },
  { code: 'NRT', city: 'Tokyo Narita', country: 'Japan', lat: 35.7720, lon: 140.3929 },
  { code: 'HND', city: 'Tokyo Haneda', country: 'Japan', lat: 35.5493, lon: 139.7798 },
  { code: 'ICN', city: 'Seoul Incheon', country: 'South Korea', lat: 37.4602, lon: 126.4407 },
  { code: 'DEL', city: 'Delhi', country: 'India', lat: 28.5562, lon: 77.1000 },
  { code: 'BOM', city: 'Mumbai', country: 'India', lat: 19.0896, lon: 72.8656 },
  { code: 'CNX', city: 'Chiang Mai', country: 'Thailand', lat: 18.7740, lon: 98.7340 },
  { code: 'BKK', city: 'Bangkok Suvarnabhumi', country: 'Thailand', lat: 13.6900, lon: 100.7501 },
  { code: 'SYD', city: 'Sydney', country: 'Australia', lat: -33.9399, lon: 151.1753 },
  { code: 'AKL', city: 'Auckland', country: 'New Zealand', lat: -37.0082, lon: 174.7850 },
];

const haversineKm = (a: Airport, b: Airport): number => {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
};

const eur = (value: number) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);

interface Result {
  distance: number;
  band: 'short' | 'medium' | 'long';
  base: number;
  estimated: number;
  reduced: number;
  eligible: boolean;
  reason: string;
  extraordinary: boolean;
  reducedWindow: boolean;
  error?: string;
}

export default function EU261Calculator() {
  const [from, setFrom] = useState('LHR');
  const [to, setTo] = useState('JFK');
  const [event, setEvent] = useState<EventKind>('delay');
  const [delayHours, setDelayHours] = useState(4);
  const [cause, setCause] = useState<Cause>('technical');
  const [who, setWho] = useState<Who>('airline');
  const [notice, setNotice] = useState<'under14' | 'over14' | 'unknown'>('unknown');
  const [scrolled, setScrolled] = useState(false);

  const fromAirport = AIRPORTS.find((a) => a.code === from) ?? AIRPORTS[0];
  const toAirport = AIRPORTS.find((a) => a.code === to) ?? AIRPORTS[1];
  const distance = Math.round(haversineKm(fromAirport, toAirport));
  const band: Result['band'] = distance <= 1500 ? 'short' : distance <= 3500 ? 'medium' : 'long';
  const base = band === 'short' ? 250 : band === 'medium' ? 400 : 600;
  const extraordinary = cause === 'weather' || cause === 'atc' || cause === 'security';
  const reducedWindow =
    (band === 'medium' && delayHours >= 2 && delayHours < 3) ||
    (band === 'long' && delayHours >= 3 && delayHours < 4);
  const estimated = reducedWindow ? base / 2 : base;

  const buildResult = (): Result => {
    if (from === to) {
      return {
        distance,
        band,
        base,
        estimated,
        reduced: base / 2,
        eligible: false,
        extraordinary,
        reducedWindow,
        reason: 'Choose two different airports. The calculator needs a route to work out the distance band.',
      };
    }

    let eligible = false;
    let reason = '';

    if (who === 'passenger') {
      eligible = false;
      reason =
        'You cancelled the trip. EU261 compensation is for airline-caused disruption; a passenger cancellation normally gives a refund or rebooking, not the fixed compensation payment.';
    } else if (event === 'delay') {
      if (delayHours >= 3) {
        eligible = true;
        reason = `Your flight arrived ${delayHours} hours late. EU261 generally uses a 3-hour arrival delay at the final destination as the threshold, subject to the distance band and the airline's defence.`;
      } else {
        eligible = false;
        reason = `A ${delayHours}-hour arrival delay is below the usual 3-hour EU261 threshold. You may still have rights to care, rebooking or a refund depending on the cause and the airline's actions.`;
      }
    } else if (event === 'cancellation') {
      if (who === 'airline') {
        eligible = true;
        reason =
          notice === 'under14'
            ? 'The airline cancelled the flight with less than 14 days\' notice. Short-notice cancellations can strengthen the claim; the exact refund/rebooking rights depend on the rules and the notice.'
            : 'The airline cancelled the flight. A cancellation by the airline can qualify for compensation, separate from your choice of refund or rebooking.';
      } else if (who === 'passenger') {
        eligible = false;
        reason =
          'You cancelled the trip. EU261 compensation is for airline-caused disruption; a passenger cancellation normally gives a refund or rebooking, not the fixed compensation payment.';
      } else {
        eligible = false;
        reason =
          'The cause of the cancellation is unknown. Check the airline notification and booking records before relying on a compensation claim.';
      }
    } else {
      // denied boarding
      if (who === 'airline') {
        eligible = true;
        reason =
          'You were denied boarding by the airline (usually because of overbooking). Involuntary denied boarding can qualify for compensation, separate from rebooking or refund rights.';
      } else if (who === 'passenger') {
        eligible = false;
        reason =
          'You gave up your seat voluntarily. Voluntary denied boarding is handled through rebooking or compensation offers, not the same involuntary denied-boarding claim.';
      } else {
        eligible = false;
        reason =
          'It is unclear whether the denied boarding was voluntary. Check the airline\'s boarding records and the reason you were moved or asked to give up your seat.';
      }
    }

    if (eligible && extraordinary) {
      reason +=
        ' The cause you selected may allow the airline to argue extraordinary circumstances. That can reduce or refuse compensation; this tool cannot decide the legal outcome.';
    }

    return {
      distance,
      band,
      base,
      estimated,
      reduced: base / 2,
      eligible,
      extraordinary,
      reducedWindow,
      reason,
    };
  };

  const result = buildResult();

  const scrollToResult = () => {
    setScrolled(true);
    document.getElementById('eu261-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white rounded-none border border-[#E5E5E1] shadow-none overflow-hidden" id="eu261-calculator">
      <div className="bg-[#F8F7F2] p-6 md:p-8 text-[#1A1A1A] border-b border-[#E5E5E1]">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-1 px-2.5 bg-brand-orange/5 text-brand-orange border border-brand-orange/20 font-mono text-[9px] uppercase font-bold tracking-widest">
            Flight Rights Calculator
          </span>
        </div>
        <h3 className="text-2xl md:text-3xl font-serif font-bold italic mb-2">EU261 Compensation Estimator</h3>
        <p className="text-xs md:text-sm text-gray-600 max-w-3xl">
          Check the standard compensation band for a delayed, canceled or denied-boarding flight. The result is an estimate, not a legal decision.
        </p>
      </div>

      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form className="lg:col-span-7 space-y-5" onSubmit={(e) => { e.preventDefault(); scrollToResult(); }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eu261-from" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                  <Plane className="inline w-3.5 h-3.5 mr-1 text-brand-orange" /> Departure
                </label>
                <select
                  id="eu261-from"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-brand-orange/20 focus:border-brand-orange"
                >
                  {AIRPORTS.map((a) => (
                    <option key={a.code} value={a.code}>
                      {a.code} — {a.city}, {a.country}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="eu261-to" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                  <Plane className="inline w-3.5 h-3.5 mr-1 text-brand-orange" /> Arrival
                </label>
                <select
                  id="eu261-to"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-brand-orange/20 focus:border-brand-orange"
                >
                  {AIRPORTS.map((a) => (
                    <option key={a.code} value={a.code}>
                      {a.code} — {a.city}, {a.country}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E5E5E1] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Route distance</div>
                <div className="text-xl font-serif font-bold">
                  {distance.toLocaleString()} km <span className="text-xs font-sans text-gray-500">({band})</span>
                </div>
              </div>
              <div className="text-[10px] text-gray-500 max-w-xs">
                Great-circle distance used for the EU261 band. Actual flight distance and routing can differ.
              </div>
            </div>

            <fieldset>
              <legend className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">What happened?</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'delay', label: 'Delayed 3+ hours' },
                    { id: 'cancellation', label: 'Cancelled' },
                    { id: 'denied', label: 'Denied boarding' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-center gap-2 border p-3 text-xs cursor-pointer ${
                      event === item.id ? 'border-brand-orange bg-brand-orange/5' : 'border-[#E5E5E1] bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="eu261-event"
                      value={item.id}
                      checked={event === item.id}
                      onChange={() => setEvent(item.id)}
                      className="accent-brand-orange"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>

            {event === 'delay' ? (
              <div>
                <label htmlFor="eu261-delay" className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                  <span>Arrival delay</span>
                  <span className="text-brand-orange">{delayHours} hours</span>
                </label>
                <input
                  id="eu261-delay"
                  type="range"
                  min={1}
                  max={24}
                  value={delayHours}
                  onChange={(e) => setDelayHours(Number(e.target.value))}
                  className="w-full h-1 bg-[#E5E5E1] accent-brand-orange"
                />
                <div className="flex justify-between text-[9px] text-gray-400 mt-1 font-mono">
                  <span>1 hour</span>
                  <span>12 hours</span>
                  <span>24 hours</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="eu261-who" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Who caused it?
                  </label>
                  <select
                    id="eu261-who"
                    value={who}
                    onChange={(e) => setWho(e.target.value as Who)}
                    className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm"
                  >
                    <option value="airline">Airline / overbooking</option>
                    <option value="passenger">I cancelled / gave up my seat</option>
                    <option value="unknown">Unknown</option>
                  </select>
                </div>
                {event === 'cancellation' && (
                  <div>
                    <label htmlFor="eu261-notice" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Cancellation notice
                    </label>
                    <select
                      id="eu261-notice"
                      value={notice}
                      onChange={(e) => setNotice(e.target.value as typeof notice)}
                      className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm"
                    >
                      <option value="unknown">Not sure</option>
                      <option value="under14">Less than 14 days</option>
                      <option value="over14">14 days or more</option>
                    </select>
                  </div>
                )}
              </div>
            )}

            <div>
              <label htmlFor="eu261-cause" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-2">
                <Info className="inline w-3.5 h-3.5 mr-1 text-brand-orange" /> Stated cause (if known)
              </label>
              <select
                id="eu261-cause"
                value={cause}
                onChange={(e) => setCause(e.target.value as Cause)}
                className="w-full min-h-[44px] px-3 py-2.5 border border-[#E5E5E1] bg-white text-sm"
              >
                <option value="unknown">Unknown / not stated</option>
                <option value="technical">Technical fault / maintenance</option>
                <option value="crew">Crew shortage / scheduling</option>
                <option value="weather">Severe weather</option>
                <option value="atc">Air traffic control / strike</option>
                <option value="security">Security issue</option>
              </select>
              <p className="text-[10px] text-gray-500 mt-1">
                This helps flag the airline's likely defence. It is not a legal finding.
              </p>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] bg-[#1A1A1A] hover:bg-[#B84200] text-white text-[10px] uppercase tracking-widest font-bold px-4 py-3 transition"
            >
              Show my estimate <ArrowRight className="inline w-3.5 h-3.5 ml-1" />
            </button>
          </form>

          <div className="lg:col-span-5" id="eu261-result">
            {result.error ? (
              <div className="border-2 border-red-200 bg-red-50 p-5">
                <div className="flex items-center gap-2 text-red-800 font-bold text-sm mb-1">
                  <AlertTriangle className="w-4 h-4" /> Check your route
                </div>
                <p className="text-xs text-red-900 leading-relaxed">{result.error}</p>
              </div>
            ) : (
              <div className={`border-2 p-5 ${result.eligible ? 'border-emerald-300 bg-emerald-50' : 'border-[#E5E5E1] bg-[#FAF9F6]'}`}>
                <div className="flex items-start gap-2 mb-2">
                  {result.eligible ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500">
                      {result.eligible ? 'Standard EU261 band' : 'Likely no fixed compensation'}
                    </div>
                    <div className="text-2xl md:text-3xl font-serif font-bold mt-1">
                      {result.eligible ? eur(result.estimated) : '€0 estimate'}
                    </div>
                    <div className="text-[10px] text-gray-600 mt-1">
                      {result.eligible
                        ? `Before any 50% reduction. Distance band: ${band} (${distance.toLocaleString()} km).`
                        : 'The tool cannot confirm eligibility; check the reason and the airline\'s response.'}
                    </div>
                  </div>
                </div>

                {result.eligible && result.reducedWindow && (
                  <div className="bg-white border border-amber-300 p-3 my-3 text-xs">
                    <strong className="text-amber-900">Possible 50% reduction:</strong>{' '}
                    <span className="font-mono font-bold">{eur(result.reduced)}</span>. The 50% reduction can apply to a
                    delay of 2–3 hours on a 1,500–3,500 km route, or 3–4 hours on other routes. The final amount depends
                    on the facts and the enforcement body.
                  </div>
                )}

                {result.eligible && result.extraordinary && (
                  <div className="bg-white border border-amber-300 p-3 my-3 text-xs">
                    <strong className="text-amber-900">Extraordinary-circumstances risk:</strong>{' '}
                    {result.extraordinary
                      ? 'You selected weather, ATC or security. The airline may argue these were extraordinary circumstances it could not have avoided. That can reduce or refuse the payment. Keep the airline\'s written reason and any weather/ATC notices.'
                      : ''}
                  </div>
                )}

                <p className="text-xs text-gray-700 leading-relaxed">{result.reason}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  <AffiliateLink
                    href="/go/airhelp"
                    className="inline-flex items-center gap-1.5 bg-[#B84200] hover:bg-[#cf4f10] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
                  >
                    Check your flight with AirHelp
                  </AffiliateLink>
                  <AffiliateLink
                    href="/go/compensair"
                    className="inline-flex items-center gap-1.5 bg-white hover:border-[#B84200] border border-[#1A1A1A] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-3 py-2.5"
                  >
                    Compare with Compensair
                  </AffiliateLink>
                  <a
                    href="/airhelp-flight-delay-compensation-eu261-guide"
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B84200] hover:underline px-3 py-2.5"
                  >
                    Read the EU261 guide
                  </a>
                </div>

                <div className="mt-4 border-t border-[#E5E5E1] pt-3 text-[10px] text-gray-500 leading-relaxed">
                  <strong className="text-gray-700">Not legal advice.</strong> EU261 amounts are the standard bands
                  before any reduction or extraordinary-circumstances defence. National enforcement bodies, the
                  operating airline and the specific facts can change the outcome. Keep your booking, boarding pass,
                  itinerary and communications.
                </div>
              </div>
            )}

            <div className="mt-4 rounded-none border border-[#E5E5E1] bg-[#FAF9F6] p-4">
              <div className="text-[9px] font-mono uppercase tracking-wider text-gray-500 mb-2">How the bands work</div>
              <ul className="text-[11px] text-gray-700 space-y-1">
                <li>Up to 1,500 km: €250 standard band.</li>
                <li>1,500–3,500 km: €400 standard band (some intra-EU/short-haul rules differ).</li>
                <li>Over 3,500 km: €600 standard band.</li>
                <li>A 50% reduction can apply in the delay windows above; extraordinary circumstances can reduce or refuse payment.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}