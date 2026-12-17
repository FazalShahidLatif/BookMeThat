// Log DOM mutations above #hero that could cause CLS on /flights.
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

await page.evaluateOnNewDocument(() => {
  window.__mut = [];
  try {
    new MutationObserver((mutations) => {
      const hero = document.querySelector("#hero");
      const heroTop = hero ? hero.getBoundingClientRect().top + window.scrollY : 0;
      for (const m of mutations) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          const el = n;
          const r = el.getBoundingClientRect();
          if (r.height === 0) continue;
          const top = r.top + window.scrollY;
          if (top < heroTop + 400) {
            window.__mut.push({
              t: Math.round(performance.now()),
              tag: el.tagName,
              cls: String(el.className || "").slice(0, 120),
              top: Math.round(top),
              h: Math.round(r.height),
              text: String(el.textContent || "").slice(0, 80),
            });
          }
        }
        for (const n of m.removedNodes) {
          if (n.nodeType !== 1) continue;
          window.__mut.push({
            t: Math.round(performance.now()),
            tag: n.tagName,
            cls: String(n.className || "").slice(0, 120),
            removed: true,
          });
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {
    window.__err = String(e);
  }
});

await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
console.log(JSON.stringify(await page.evaluate(() => window.__mut || []), null, 1));
await browser.close();