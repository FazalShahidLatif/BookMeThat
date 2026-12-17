// Dump every layout-shift entry with all sources and rects on /flights (shell build).
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:4173/flights";
const width = parseInt(process.argv[3] || "390", 10);
const height = parseInt(process.argv[4] || "844", 10);
const seconds = parseInt(process.argv[5] || "10", 10);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);
await page.evaluateOnNewDocument(() => {
  window.__shifts = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue;
        window.__shifts.push({
          value: e.value,
          startTime: e.startTime,
          sources: (e.sources || []).map((s) => {
            const p = s.previousRect || {};
            const c = s.currentRect || {};
            return {
              node: s.node ? String(s.node.tagName + "." + String(s.node.className || "").slice(0, 80)) : null,
              prev: [Math.round(p.x || 0), Math.round(p.y || 0), Math.round(p.width || 0), Math.round(p.height || 0)],
              cur: [Math.round(c.x || 0), Math.round(c.y || 0), Math.round(c.width || 0), Math.round(c.height || 0)],
            };
          }),
        });
      }
    }).observe({ type: "layout-shift", buffered: true });
  } catch (err) {
    window.__err = String(err);
  }
});

await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, seconds * 1000));
const out = await page.evaluate(() => ({
  shifts: window.__shifts,
  docHeight: document.documentElement.scrollHeight,
  err: window.__err || null,
}));
console.log("docHeight", out.docHeight, "err", out.err);
for (const s of out.shifts) {
  console.log("\nSHIFT", s.value.toFixed(5), "t=", Math.round(s.startTime), "sources=", s.sources.length);
  const ranked = s.sources
    .map((x) => ({ ...x, area: Math.abs((x.cur[1] - x.prev[1]) * (x.cur[3] || 0)) }))
    .sort((a, b) => b.area - a.area)
    .slice(0, 6);
  for (const r of ranked) console.log("  ", r.value !== undefined ? "" : "", r.node, "prev", r.prev, "cur", r.cur);
}
await browser.close();