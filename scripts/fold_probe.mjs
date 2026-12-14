// Fold map: what occupies the first mobile/desktop viewport, and where the
// article's first paragraph sits. Used to confirm the above-the-fold finding.
//
// Usage: node scripts/fold_probe.mjs <url> [width] [height]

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
await new Promise((r) => setTimeout(r, 2500));

// Reset to the top so the fold measurement is from the actual first screen.
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 900));

const out = await page.evaluate(
  (vw, vh) => {
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
    };
    const info = (el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        cls: String(el.className || "").slice(0, 90),
        y: Math.round(r.top + window.scrollY),
        h: Math.round(r.height),
        text: (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 90),
      };
    };

    const all = Array.from(document.querySelectorAll("body *")).filter(visible);
    const topRegion = all
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.bottom > 0 && r.top < vh && r.height > 120)
      .map(({ el, r }) => ({ ...info(el), bottom: Math.round(r.bottom + window.scrollY) }))
      .sort((a, b) => a.y - b.y)
      .slice(0, 14);

    const h1 = document.querySelector("h1");
    const firstP = Array.from(document.querySelectorAll("p")).find(
      (p) => (p.innerText || "").trim().length > 200
    );

    return {
      viewport: { width: vw, height: vh },
      scrollY: window.scrollY,
      h1: h1
        ? { ...info(h1), text: (h1.innerText || "").replace(/\s+/g, " ").trim().slice(0, 200) }
        : null,
      first_paragraph: firstP
        ? { ...info(firstP), text: (firstP.innerText || "").replace(/\s+/g, " ").trim().slice(0, 400) }
        : null,
      header: (() => {
        const h = document.querySelector("header");
        return h ? info(h) : null;
      })(),
      top_region: topRegion,
      doc_height: document.documentElement.scrollHeight,
    };
  },
  VIEW_W,
  VIEW_H
);

console.log(JSON.stringify(out, null, 2));
await browser.close();