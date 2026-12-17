// CLS with third-party/ads blocked, to test whether an ad script causes the wobble.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:4173/flights";
const mode = process.argv[3] || "ads";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);
const host = new URL(url).host;
if (mode !== "all") {
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    let hit = false;
    if (mode === "ads") {
      hit = !u.startsWith("http://localhost:4173") && !u.startsWith("data:") && !u.startsWith("blob:");
    } else if (mode === "thirdparty") {
      hit = !u.startsWith("http://localhost:4173") && !u.startsWith("data:") && !u.startsWith("blob:");
    }
    if (hit) {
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
console.log("mode", mode, "cls", out.shifts.reduce((a, s) => a + s.value, 0).toFixed(6), "entries", out.shifts.length, "docHeight", out.docHeight);
for (const s of out.shifts) console.log("  ", s.value.toFixed(5), "t", Math.round(s.t), "sources", s.n);
await browser.close();