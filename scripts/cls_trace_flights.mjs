// Focused CLS trace for /flights: layout shifts with source rects, CSS/geometry
// changes, DOM mutations, and long timers. Free local Chrome via puppeteer-core.
// Usage: node scripts/cls_trace_flights.mjs <outdir>

import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2] || "docs/ux-probe-2026-12-15/cls-flights-trace";
const URL = "https://bookmethat.com/flights";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

const SELECTORS = {
  header: "header",
  hero: "#hero, .hero-section",
  grid: ".hero-grid",
  left: '[class*="lg:col-span-7"]',
  right: '[class*="lg:col-span-5"]',
  challenge: '[class*="B84200"][class*="border-l-4"]',
  meta: '[class*="flex-wrap gap-x-4"]',
  heroP: '[class*="text-gray-700"][class*="leading-relaxed"]',
};

function snapshot() {
  const out = {};
  for (const [name, selector] of Object.entries(SELECTORS)) {
    const el = document.querySelector(selector);
    if (!el) {
      out[name] = null;
      continue;
    }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[name] = {
      x: +r.x.toFixed(2),
      y: +r.y.toFixed(2),
      w: +r.width.toFixed(2),
      h: +r.height.toFixed(2),
      position: cs.position,
      top: cs.top,
      height: cs.height,
      padding: cs.padding,
      margin: cs.margin,
      transform: cs.transform,
      opacity: cs.opacity,
      display: cs.display,
      visibility: cs.visibility,
      animation: cs.animationName,
      animationDuration: cs.animationDuration,
      transition: cs.transitionProperty,
    };
  }
  return out;
}

const results = {};

for (const [width, height, tag] of [
  [390, 844, "mobile"],
  [1440, 900, "desktop"],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setCacheEnabled(false);

  await page.evaluateOnNewDocument(() => {
    window.__shifts = [];
    window.__mutations = [];
    window.__timers = [];
    window.__styleChanges = [];
    window.__snapLog = [];
    window.__t0 = performance.now();

    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.hadRecentInput) continue;
          window.__shifts.push({
            value: Number(entry.value.toFixed(6)),
            startTime: Number(entry.startTime.toFixed(2)),
            t: Number((entry.startTime - window.__t0).toFixed(2)),
            sources: (entry.sources || []).slice(0, 5).map((s) => ({
              node: s.node
                ? {
                    tag: s.node.tagName,
                    class: String(s.node.className || "").slice(0, 500),
                    text: (s.node.innerText || s.node.textContent || "").replace(/\s+/g, " ").slice(0, 600),
                  }
                : null,
              previousRect: s.previousRect
                ? { x: s.previousRect.x, y: s.previousRect.y, w: s.previousRect.width, h: s.previousRect.height }
                : null,
              currentRect: s.currentRect
                ? { x: s.currentRect.x, y: s.currentRect.y, w: s.currentRect.width, h: s.currentRect.height }
                : null,
            })),
          });
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch (e) {
      window.__shiftObserverError = String(e);
    }

    try {
      new MutationObserver((mutations) => {
        if (window.__mutations.length > 300) return;
        for (const m of mutations.slice(0, 20)) {
          window.__mutations.push({
            t: Number((performance.now() - window.__t0).toFixed(2)),
            type: m.type,
            target: m.target && m.target.tagName ? m.target.tagName + "." + String(m.target.className || "").slice(0, 120) : null,
            attributeName: m.attributeName || null,
            added: m.addedNodes ? m.addedNodes.length : 0,
            removed: m.removedNodes ? m.removedNodes.length : 0,
          });
        }
      }).observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeOldValue: true,
      });
    } catch (e) {
      window.__mutationObserverError = String(e);
    }

    const origST = window.setTimeout;
    window.setTimeout = function (fn, ms, ...args) {
      if (Number(ms) >= 500) {
        window.__timers.push({ type: "timeout", ms: Number(ms), t: Number((performance.now() - window.__t0).toFixed(2)), stack: new Error().stack });
      }
      return origST.call(window, fn, ms, ...args);
    };
    const origSI = window.setInterval;
    window.setInterval = function (fn, ms, ...args) {
      if (Number(ms) >= 500) {
        window.__timers.push({ type: "interval", ms: Number(ms), t: Number((performance.now() - window.__t0).toFixed(2)), stack: new Error().stack });
      }
      return origSI.call(window, fn, ms, ...args);
    };

    // Sample key geometry/computed styles every 100ms and log changes.
    let last = null;
    const sample = () => {
      const snap = snapshot();
      if (last) {
        const changes = [];
        for (const key of Object.keys(snap)) {
          const a = last[key];
          const b = snap[key];
          if (!a && !b) continue;
          if (!a || !b) {
            changes.push({ key, from: a, to: b });
            continue;
          }
          for (const field of Object.keys(b)) {
            if (a[field] !== b[field]) changes.push({ key, field, from: a[field], to: b[field] });
          }
        }
        if (changes.length) {
          window.__styleChanges.push({ t: Number((performance.now() - window.__t0).toFixed(2)), changes: changes.slice(0, 30) });
        }
      }
      last = snap;
      if (performance.now() - window.__t0 < 14000) {
        setTimeout(sample, 100);
      }
    };
    setTimeout(sample, 200);
  });

  const t0 = Date.now();
  let status = null;
  try {
    const resp = await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
    status = resp ? resp.status() : null;
  } catch (e) {
    status = "ERR:" + String(e).slice(0, 200);
  }
  await new Promise((r) => setTimeout(r, 13000));

  const data = await page.evaluate(() => ({
    t0: window.__t0,
    shifts: window.__shifts,
    mutations: window.__mutations,
    timers: window.__timers,
    styleChanges: window.__styleChanges,
    shiftObserverError: window.__shiftObserverError || null,
    mutationObserverError: window.__mutationObserverError || null,
  }));
  await page.close();

  results[tag] = {
    url: URL,
    viewport: { width, height },
    http_status: status,
    load_ms: Date.now() - t0,
    ...data,
  };

  console.log(`\n===== ${tag} ${width}x${height} status=${status} load_ms=${results[tag].load_ms} =====`);
  console.log("shifts:", JSON.stringify(data.shifts, null, 2).slice(0, 12000));
  console.log("style changes:", JSON.stringify(data.styleChanges, null, 2).slice(0, 12000));
  console.log("timers:", JSON.stringify(data.timers, null, 2).slice(0, 4000));
  console.log("mutations:", data.mutations.length, JSON.stringify(data.mutations.slice(0, 20), null, 2).slice(0, 4000));
}

await browser.close();
fs.writeFileSync(path.join(OUT, "cls-trace.json"), JSON.stringify(results, null, 2));
console.log("\nWROTE", path.join(OUT, "cls-trace.json"));
