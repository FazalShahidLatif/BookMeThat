import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.goto("https://bookmethat.com/flights", { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 3000));
const out = await page.evaluate(() => {
  const walk = (el, depth, acc) => {
    if (depth > 6) return;
    for (const child of Array.from(el.children)) {
      const r = child.getBoundingClientRect();
      const txt = (child.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80);
      acc.push({ depth, tag: child.tagName, cls: String(child.className || "").slice(0, 70), h: Math.round(r.height), y: Math.round(r.y + window.scrollY), txt });
      walk(child, depth + 1, acc);
    }
  };
  const acc = [];
  walk(document.body, 0, acc);
  return acc.filter((x) => x.h > 400).slice(0, 40);
});
console.log(JSON.stringify(out, null, 1));
await browser.close();