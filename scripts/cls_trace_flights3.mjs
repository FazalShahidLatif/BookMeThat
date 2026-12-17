// Third /flights CLS trace: a 10ms interval sampler (independent of rAF) for the
// hero/header/ancestors, CSS animations, and layout-shift sources.
// Usage: node scripts/cls_trace_flights3.mjs <outdir>

import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2] || "docs/ux-probe-2026-12-15/cls-flights-trace3";
const URL = "https://bookmethat.com/flights";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

const results = {};

for (const [width, height, tag] of [
  [390, 844, "mobile"],
  [1440, 900, "desktop"],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setCacheEnabled(false);

  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.evaluate(() => {
    window.__t0 = performance.now();
    window.__shifts = [];
    window.__changes = [];
    window.__errors = [];
    window.__lastAnims = "";
    window.__last = null;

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
      window.__errors.push("observer:" + e);
    }

    const pathOf = (el) => {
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
    };

    const snap = () => {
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
    };

    const diff = (a, b) => {
      const changes = [];
      for (const key of Object.keys(b)) {
        const av = a ? a[key] : undefined;
        const bv = b[key];
        if (JSON.stringify(av) !== JSON.stringify(bv)) changes.push({ key, from: av, to: bv });
      }
      return changes;
    };

    const tick = () => {
      try {
        const s = snap();
        if (window.__last) {
          const changes = diff(window.__last, s);
          if (changes.length) {
            window.__changes.push({ t: Number((performance.now() - window.__t0).toFixed(2)), kind: "style", changes: changes.slice(0, 40) });
          }
        }
        window.__last = s;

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
        const aj = JSON.stringify(anims);
        if (aj !== window.__lastAnims) {
          window.__lastAnims = aj;
          window.__changes.push({ t: Number((performance.now() - window.__t0).toFixed(2)), kind: "animations", value: anims.slice(0, 30) });
        }
      } catch (e) {
        window.__errors.push(String(e));
      }
    };

    window.__timer = setInterval(tick, 10);
    tick();
  });

  await new Promise((r) => setTimeout(r, 10000));
  const data = await page.evaluate(() => {
    clearInterval(window.__timer);
    return {
      t0: window.__t0,
      shifts: window.__shifts,
      changes: window.__changes,
      errors: window.__errors,
    };
  });
  await page.close();

  results[tag] = { url: URL, viewport: { width, height }, ...data };
  console.log(`\n===== ${tag} ${width}x${height} =====`);
  console.log("shifts:", JSON.stringify(data.shifts, null, 2).slice(0, 8000));
  console.log("changes count:", data.changes.length);
  console.log("changes:", JSON.stringify(data.changes.slice(0, 50), null, 2).slice(0, 16000));
  console.log("errors:", data.errors.slice(0, 20));
}

await browser.close();
fs.writeFileSync(path.join(OUT, "cls-trace3.json"), JSON.stringify(results, null, 2));
console.log("\nWROTE", path.join(OUT, "cls-trace3.json"));
