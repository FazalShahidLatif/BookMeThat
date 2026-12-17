// CLS with fonts blocked, to test whether a web-font swap causes the 28px hero wobble.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:4173/flights";
const blockFonts = (process.argv[3] || "1") === "1";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);
if (blockFonts) {
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u)) {
      req.abort();
      return;
    }
    req.continue();
  });
}
await page.evaluateOnNewDocument(() => {
  window.__shifts = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue;
        window.__shifts.push({ value: e.value, t: e.startTime, n: (e.sources || []).length });
      }
    }).observe({ type: "layout-shift", buffered: true });
  } catch (e) {}
});
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 9000));
const out = await page.evaluate(() => ({
  shifts: window.__shifts,
  docHeight: document.documentElement.scrollHeight,
}));
console.log("blockFonts", blockFonts, "cls", out.shifts.reduce((a, s) => a + s.value, 0).toFixed(6), "entries", out.shifts.length, "docHeight", out.docHeight);
for (const s of out.shifts) console.log("  ", s.value.toFixed(5), "t", Math.round(s.t), "sources", s.n);
await browser.close();