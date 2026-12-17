// Second /flights CLS trace: rAF + interval sampling of the hero/header/ancestors,
// CSS animations/transitions, window events, and long tasks. Free local Chrome.
// Usage: node scripts/cls_trace_flights2.mjs <outdir>

import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2] || "docs/ux-probe-2026-12-15/cls-flights-trace2";
const URL = "https://bookmethat.com/flights";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

function pathOf(el) {
  if (!el) return null;
  const parts = [];
  let n = el;
  while (n && n.nodeType === 1 && parts.length < 8) {
    let part = n.tagName.toLowerCase();
    if (n.id) part += "#" + n.id;
    else if (n.className && typeof n.className === "string") {
      const cls = n.className.split(" ").filter(Boolean).slice(0, 3).join(".");
      if (cls) part += "." + cls.replace(/[^a-zA-Z0-9_-]/g, "");
    }
    parts.unshift(part);
    n = n.parentElement;
  }
  return parts.join(" > ");
}

function snap() {
  const roots = [
    "header",
    "#hero",
    ".hero-grid",
    '[class*="lg:col-span-7"]',
    '[class*="lg:col-span-5"]',
    '[class*="B84200"][class*="border-l-4"]',
    '[class*="flex-wrap gap-x-4"]',
    '[class*="text-gray-700"][class*="leading-relaxed"]',
  ];
  const out = {};
  const add = (name, el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[name] = {
      tag: el.tagName,
      path: pathOf(el),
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
  };
  for (const sel of roots) {
    const el = document.querySelector(sel);
    if (el) add(sel, el);
  }
  // Ancestors of the challenge card, up to body.
  const challenge = document.querySelector('[class*="B84200"][class*="border-l-4"]');
  if (challenge) {
    let n = challenge.parentElement;
    let i = 0;
    while (n && i < 10) {
      add("ancestor-" + i, n);
      n = n.parentElement;
      i++;
    }
  }
  // html/body/viewport.
  for (const [name, el] of [["html", document.documentElement], ["body", document.body]]) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[name] = {
      tag: el.tagName,
      path: pathOf(el),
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
    };
  }
  out.viewport = {
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    scrollX: window.scrollX,
    scrollY: window.scrollY,
    screenW: window.screen.width,
    screenH: window.screen.height,
  };
  return out;
}

function diff(a, b) {
  const changes = [];
  for (const key of Object.keys(b)) {
    const av = a ? a[key] : undefined;
    const bv = b[key];
    if (JSON.stringify(av) !== JSON.stringify(bv)) changes.push({ key, from: av, to: bv });
  }
  return changes;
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
    window.__changes = [];
    window.__animations = [];
    window.__events = [];
    window.__longTasks = [];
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
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__longTasks.push({ t: Number((entry.startTime - window.__t0).toFixed(2)), duration: Number(entry.duration.toFixed(2)) });
        }
      }).observe({ type: "longtask", buffered: true });
    } catch (e) {
      window.__longTaskObserverError = String(e);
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
      if (Number(ms) >= 500) window.__timers.push({ type: "timeout", ms: Number(ms), t: Number((performance.now() - window.__t0).toFixed(2)), stack: new Error().stack });
      return origST.call(window, fn, ms, ...args);
    };
    const origSI = window.setInterval;
    window.setInterval = function (fn, ms, ...args) {
      if (Number(ms) >= 500) window.__timers.push({ type: "interval", ms: Number(ms), t: Number((performance.now() - window.__t0).toFixed(2)), stack: new Error().stack });
      return origSI.call(window, fn, ms, ...args);
    };

    const record = (label, value) => {
      if (window.__changes.length > 500) return;
      window.__changes.push({ t: Number((performance.now() - window.__t0).toFixed(2)), label, value });
    };

    const events = ["resize", "scroll", "load", "pageshow", "orientationchange", "visibilitychange", "blur", "focus"];
    for (const ev of events) {
      window.addEventListener(ev, () => {
        if (window.__events.length > 200) return;
        window.__events.push({ t: Number((performance.now() - window.__t0).toFixed(2)), type: ev, y: window.scrollY, innerWidth: window.innerWidth, innerHeight: window.innerHeight });
      }, true);
    }

    let last = null;
    let lastAnimations = "";
    const sample = () => {
      const now = performance.now() - window.__t0;
      const snap = (() => {
        const out = {};
        const roots = [
          "header",
          "#hero",
          ".hero-grid",
          '[class*="lg:col-span-7"]',
          '[class*="lg:col-span-5"]',
          '[class*="B84200"][class*="border-l-4"]',
          '[class*="flex-wrap gap-x-4"]',
          '[class*="text-gray-700"][class*="leading-relaxed"]',
        ];
        const add = (name, el) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          out[name] = {
            tag: el.tagName,
            path: (() => {
              const parts = [];
              let n = el;
              while (n && n.nodeType === 1 && parts.length < 8) {
                let part = n.tagName.toLowerCase();
                if (n.id) part += "#" + n.id;
                else if (n.className && typeof n.className === "string") {
                  const cls = n.className.split(" ").filter(Boolean).slice(0, 3).join(".");
                  if (cls) part += "." + cls.replace(/[^a-zA-Z0-9_-]/g, "");
                }
                parts.unshift(part);
                n = n.parentElement;
              }
              return parts.join(" > ");
            })(),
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
        };
        for (const sel of roots) {
          const el = document.querySelector(sel);
          if (el) add(sel, el);
        }
        const challenge = document.querySelector('[class*="B84200"][class*="border-l-4"]');
        if (challenge) {
          let n = challenge.parentElement;
          let i = 0;
          while (n && i < 10) {
            add("ancestor-" + i, n);
            n = n.parentElement;
            i++;
          }
        }
        for (const [name, el] of [["html", document.documentElement], ["body", document.body]]) {
          if (!el) continue;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          out[name] = {
            tag: el.tagName,
            path: (() => {
              const parts = [];
              let n = el;
              while (n && n.nodeType === 1 && parts.length < 8) {
                let part = n.tagName.toLowerCase();
                if (n.id) part += "#" + n.id;
                else if (n.className && typeof n.className === "string") {
                  const cls = n.className.split(" ").filter(Boolean).slice(0, 3).join(".");
                  if (cls) part += "." + cls.replace(/[^a-zA-Z0-9_-]/g, "");
                }
                parts.unshift(part);
                n = n.parentElement;
              }
              return parts.join(" > ");
            })(),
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
          };
        }
        out.viewport = {
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          scrollX: window.scrollX,
          scrollY: window.scrollY,
          screenW: window.screen.width,
          screenH: window.screen.height,
        };
        return out;
      })();

      if (last) {
        const changes = diff(last, snap);
        if (changes.length) record("style", changes.slice(0, 40));
      }
      last = snap;

      // CSS animations/transitions.
      let anims = [];
      try {
        anims = Array.from(document.getAnimations()).map((a) => {
          const target = a.effect && a.effect.target;
          return {
            type: a.constructor.name,
            target: target
              ? {
                  tag: target.tagName,
                  class: String(target.className || "").slice(0, 300),
                  text: (target.innerText || target.textContent || "").replace(/\s+/g, " ").slice(0, 300),
                }
              : null,
            animationName: a.animationName || null,
            transitionProperty: a.transitionProperty || null,
            playState: a.playState,
            currentTime: a.currentTime,
            startTime: a.startTime,
          };
        });
      } catch (e) {
        /* ignore */
      }
      const animsJson = JSON.stringify(anims);
      if (animsJson !== lastAnimations) {
        lastAnimations = animsJson;
        record("animations", anims.slice(0, 30));
      }

      if (now < 14000) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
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
    changes: window.__changes,
    events: window.__events,
    longTasks: window.__longTasks,
    shiftObserverError: window.__shiftObserverError || null,
    mutationObserverError: window.__mutationObserverError || null,
    longTaskObserverError: window.__longTaskObserverError || null,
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
  console.log("shifts:", JSON.stringify(data.shifts, null, 2).slice(0, 8000));
  console.log("style changes count:", data.changes.length);
  console.log("style changes:", JSON.stringify(data.changes.slice(0, 30), null, 2).slice(0, 12000));
  console.log("events:", JSON.stringify(data.events, null, 2).slice(0, 4000));
  console.log("long tasks:", JSON.stringify(data.longTasks, null, 2).slice(0, 4000));
  console.log("timers:", JSON.stringify(data.timers, null, 2).slice(0, 4000));
  console.log("mutations:", data.mutations.length, JSON.stringify(data.mutations.slice(0, 20), null, 2).slice(0, 4000));
}

await browser.close();
fs.writeFileSync(path.join(OUT, "cls-trace2.json"), JSON.stringify(results, null, 2));
console.log("\nWROTE", path.join(OUT, "cls-trace2.json"));
