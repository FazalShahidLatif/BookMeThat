// Inspect the hero left column over time to find what moves by 28px.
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
    const grid = document.querySelector("section.relative.overflow-hidden > .max-w-7xl > .grid");
    if (!grid) return null;
    const cols = Array.from(grid.children).map((col) => {
      const r = col.getBoundingClientRect();
      const kids = Array.from(col.children).map((el) => {
        const b = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          cls: String(el.className || "").slice(0, 50),
          y: Math.round(b.y + window.scrollY),
          h: Math.round(b.height),
          txt: (el.innerText || "").replace(/\s+/g, " ").slice(0, 60),
        };
      });
      return { colY: Math.round(r.y + window.scrollY), colH: Math.round(r.height), kids };
    });
    return { gridH: Math.round(grid.getBoundingClientRect().height), cols };
  });

const marks = [3000, 6000, 7000, 7300, 7500, 7700, 7900, 8100, 8500, 10000];
let last = 0;
for (const m of marks) {
  await new Promise((r) => setTimeout(r, m - last));
  last = m;
  const s = await snap();
  console.log("\n=== t=" + m + "ms gridH=" + (s && s.gridH));
  if (s) for (const c of s.cols) console.log(" col y=" + c.colY + " h=" + c.colH, JSON.stringify(c.kids));
}
await browser.close();