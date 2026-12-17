// Track the 5 shifted hero elements at 100ms to catch the transient move.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:4173/flights";
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });

const snap = () =>
  page.evaluate(() => {
    const out = [];
    const sel = [
      "section.relative.overflow-hidden .max-w-7xl .grid > :first-child > P",
      "section.relative.overflow-hidden .max-w-7xl .grid > :first-child > DIV.flex.flex-wrap",
      "section.relative.overflow-hidden .max-w-7xl .grid > :first-child > DIV.bg-white",
      "section.relative.overflow-hidden .max-w-7xl .grid > :first-child > DIV.h-\\[1px\\]",
      "section.relative.overflow-hidden .max-w-7xl .grid > :first-child > DIV.flex.flex-wrap.gap-x-6",
    ];
    for (const s of sel) {
      const el = document.querySelector(s);
      if (!el) {
        out.push([s.slice(0, 30), null]);
        continue;
      }
      const r = el.getBoundingClientRect();
      out.push([s.slice(0, 30), Math.round(r.y + window.scrollY) + "/" + Math.round(r.height)]);
    }
    const hero = document.querySelector("main > section.relative.overflow-hidden");
    return { hero: hero ? Math.round(hero.getBoundingClientRect().y + window.scrollY) + "/" + Math.round(hero.getBoundingClientRect().height) : null, els: out };
  });

let last = "";
const t0 = Date.now();
while (Date.now() - t0 < 11000) {
  await new Promise((r) => setTimeout(r, 100));
  const s = await snap();
  const line = JSON.stringify(s);
  if (line !== last) {
    console.log("t=" + (Date.now() - t0) + "ms", line);
    last = line;
  }
}
await browser.close();