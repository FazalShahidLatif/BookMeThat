// High-frequency body snapshot to catch a transient banner that moves the hero.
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
    const kids = Array.from(document.body.children).slice(0, 8).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 50),
        y: Math.round(r.y + window.scrollY),
        h: Math.round(r.height),
        pos: getComputedStyle(el).position,
      };
    });
    const main = document.getElementById("main-content");
    const hero = document.querySelector("main > section.relative.overflow-hidden");
    return {
      kids,
      mainY: main ? Math.round(main.getBoundingClientRect().y + window.scrollY) : null,
      heroY: hero ? Math.round(hero.getBoundingClientRect().y + window.scrollY) : null,
      heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
      scrollY: Math.round(window.scrollY),
    };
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