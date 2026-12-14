// Scroll-timeline check: does the page auto-scroll, and where does it land?
// Usage: node scripts/scroll_timeline.mjs <url> [width] [height]

import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2];
const VIEW_W = Number(process.argv[3] || 390);
const VIEW_H = Number(process.argv[4] || 844);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: VIEW_W, height: VIEW_H, deviceScaleFactor: 1 });
await page.setUserAgent(
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36"
);
await page.setCacheEnabled(false);
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });

const snap = () =>
  page.evaluate(() => {
    const at = (y) => {
      const els = Array.from(document.querySelectorAll("body *")).filter((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return (
          r.width > 0 &&
          r.height > 0 &&
          cs.visibility !== "hidden" &&
          cs.display !== "none" &&
          r.top <= y + 2 &&
          r.bottom > y + 2
        );
      });
      const el = els[0];
      if (!el) return null;
      return {
        tag: el.tagName.toLowerCase(),
        cls: String(el.className || "").slice(0, 70),
        text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80),
      };
    };
    return {
      scrollY: Math.round(window.scrollY),
      top: at(0),
      middle: at(Math.round(window.innerHeight / 2)),
      h1: (() => {
        const h = document.querySelector("h1");
        if (!h) return null;
        const r = h.getBoundingClientRect();
        return { y: Math.round(r.top), text: (h.innerText || "").slice(0, 80) };
      })(),
    };
  });

const marks = [1000, 2500, 4000, 6000, 9000];
for (const wait of marks) {
  await new Promise((r) => setTimeout(r, wait === 1000 ? 1000 : wait - (marks[marks.indexOf(wait) - 1] || 0)));
  const s = await snap();
  console.log(`t+${String(wait).padStart(4)}ms scrollY=${s.scrollY} h1Top=${s.h1 ? s.h1.y : "null"}`);
  console.log("   top:", JSON.stringify(s.top));
  console.log("   mid:", JSON.stringify(s.middle));
}

await browser.close();