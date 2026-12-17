// Sample hero column heights/positions at 100ms to catch the 28px change.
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
    const grid = document.querySelector("section.relative.overflow-hidden .max-w-7xl .grid");
    if (!grid) return null;
    const gr = grid.getBoundingClientRect();
    return Array.from(grid.children).map((c) => {
      const r = c.getBoundingClientRect();
      return Math.round(r.y + window.scrollY) + "/" + Math.round(r.height);
    });
  });

let last = "";
const t0 = Date.now();
while (Date.now() - t0 < 11000) {
  await new Promise((r) => setTimeout(r, 100));
  const v = await snap();
  const line = JSON.stringify(v);
  if (line !== last) {
    console.log("t=" + (Date.now() - t0) + "ms", line);
    last = line;
  }
}
await browser.close();