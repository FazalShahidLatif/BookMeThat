// Snapshot the hero structure over time on /flights to find the 28px wobble.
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
    const hero = document.querySelector("section.relative.overflow-hidden");
    if (!hero) return null;
    const hr = hero.getBoundingClientRect();
    const kids = Array.from(hero.children).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 60),
        y: Math.round(r.y + window.scrollY),
        h: Math.round(r.height),
      };
    });
    return {
      hero: [Math.round(hr.y + window.scrollY), Math.round(hr.height)],
      kids,
      header: (() => {
        const h = document.querySelector("header");
        if (!h) return null;
        const r = h.getBoundingClientRect();
        return [Math.round(r.y + window.scrollY), Math.round(r.height)];
      })(),
    };
  });

for (const wait of [500, 2000, 4000, 6000, 7000, 7500, 8000, 9000, 12000]) {
  await new Promise((r) => setTimeout(r, wait - (globalThis._last || 0)));
  globalThis._last = wait;
  console.log("t=" + wait + "ms", JSON.stringify(await snap()));
}
await browser.close();