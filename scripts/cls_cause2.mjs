// Track CLS + hero box sizes over a long window on /flights to catch the late shift.
// Run: node scripts/cls_cause2.mjs <url> <width> <height> <seconds>
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "https://bookmethat.com/flights";
const width = parseInt(process.argv[3] || "390", 10);
const height = parseInt(process.argv[4] || "844", 10);
const seconds = parseInt(process.argv[5] || "15", 10);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);

await page.evaluateOnNewDocument(() => {
  window.__cls = 0;
  window.__shifts = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue;
        window.__cls += e.value;
        window.__shifts.push({
          value: Number(e.value.toFixed(5)),
          sources: (e.sources || []).slice(0, 3).map((s) => {
            const r = s.currentRect || {};
            const p = s.previousRect || {};
            return {
              node: s.node ? String(s.node).slice(0, 120) : null,
              prevY: Math.round(p.y || 0),
              prevH: Math.round(p.height || 0),
              y: Math.round(r.y || 0),
              h: Math.round(r.height || 0),
            };
          }),
        });
      }
    }).observe({ type: "layout-shift", buffered: true });
  } catch (err) {
    window.__err = String(err);
  }
});

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

const selectors = [
  ["#hero", "#hero"],
  ["hero-left", "#hero .max-w-7xl > .grid > :first-child"],
  ["hero-right", "#hero .max-w-7xl > .grid > :last-child"],
  ["challenge-card", "#hero .border-l-4"],
  ["meta-row", "#hero .flex.flex-wrap.gap-x-4"],
];

const snap = () =>
  page.evaluate((sels) => {
    const out = {};
    for (const [name, sel] of sels) {
      const el = document.querySelector(sel);
      if (!el) {
        out[name] = null;
        continue;
      }
      const r = el.getBoundingClientRect();
      out[name] = [Math.round(r.y + window.scrollY), Math.round(r.height)];
    }
    return out;
  }, selectors);

console.log("start", JSON.stringify(await snap()));
const t0 = Date.now();
let i = 0;
while (Date.now() - t0 < seconds * 1000) {
  await new Promise((r) => setTimeout(r, 500));
  i++;
  const s = await snap();
  const cls = await page.evaluate(() => window.__cls);
  console.log(
    "t=" + ((Date.now() - t0) / 1000).toFixed(1) + "s cls=" + cls.toFixed(4),
    JSON.stringify(s)
  );
}
console.log("ALL SHIFTS", JSON.stringify(await page.evaluate(() => window.__shifts), null, 1));
await browser.close();