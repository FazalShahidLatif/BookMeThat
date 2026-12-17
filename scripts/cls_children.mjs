// Compare every direct child of the /flights hero left column at load vs 3s later.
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

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
await new Promise((r) => setTimeout(r, 400));

const snap = () =>
  page.evaluate(() => {
    const left = document.querySelector("#hero .max-w-7xl > .grid > :first-child");
    if (!left) return null;
    const kids = Array.from(left.children).map((el, i) => {
      const r = el.getBoundingClientRect();
      return {
        i,
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 90),
        y: Math.round(r.y + window.scrollY),
        h: Math.round(r.height),
        text: String(el.textContent || "").slice(0, 50),
      };
    });
    const col = left.getBoundingClientRect();
    return {
      leftH: Math.round(col.height),
      leftY: Math.round(col.y + window.scrollY),
      kids,
    };
  });

const a = await snap();
await new Promise((r) => setTimeout(r, 3000));
const b = await snap();
console.log("BEFORE", JSON.stringify(a, null, 1));
console.log("AFTER", JSON.stringify(b, null, 1));
if (a && b) {
  console.log("LEFT HEIGHT CHANGE", a.leftH, "->", b.leftH);
  for (let i = 0; i < Math.max(a.kids.length, b.kids.length); i++) {
    const x = a.kids[i];
    const y = b.kids[i];
    if (!x || !y) {
      console.log("kid", i, "added/removed", x || y);
      continue;
    }
    if (x.h !== y.h || x.y !== y.y) {
      console.log(
        "kid", i, x.tag, JSON.stringify(x.cls.slice(0, 60)),
        "y", x.y, "->", y.y, "h", x.h, "->", y.h
      );
    }
  }
}
await browser.close();