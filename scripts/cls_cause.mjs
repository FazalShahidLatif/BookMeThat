// Find what grows in the /flights hero after load (CLS root cause).
// Run: node scripts/cls_cause.mjs https://bookmethat.com/flights 390 844
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "https://bookmethat.com/flights";
const width = parseInt(process.argv[3] || "390", 10);
const height = parseInt(process.argv[4] || "844", 10);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);

const shifts = [];
await page.evaluateOnNewDocument(() => {
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue;
        window.__shifts = (window.__shifts || []).concat({
          value: Number(e.value.toFixed(5)),
          sources: (e.sources || []).slice(0, 4).map((s) => {
            const r = s.currentRect || {};
            return {
              node: s.node ? String(s.node).slice(0, 90) : null,
              x: Math.round(r.x || 0),
              y: Math.round(r.y || 0),
              w: Math.round(r.width || 0),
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
  ["cdn-card", "#hero .bg-white.border"],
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
      out[name] = {
        y: Math.round(r.y + window.scrollY),
        h: Math.round(r.height),
        w: Math.round(r.width),
      };
    }
    return out;
  }, selectors);

console.log("url:", url, width + "x" + height);
console.log("t=0", JSON.stringify(await snap()));
for (let i = 1; i <= 20; i++) {
  await new Promise((r) => setTimeout(r, 250));
  const s = await snap();
  console.log("t=" + (i * 250) + "ms", JSON.stringify(s));
}
console.log("SHIFTS", JSON.stringify(await page.evaluate(() => window.__shifts || []), null, 1));
await browser.close();