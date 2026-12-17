// Watch DOM mutations on /flights between 6.5s and 9s to find what moves by 28px.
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
await page.evaluateOnNewDocument(() => {
  window.__muts = [];
  const t0 = performance.now();
  new MutationObserver((muts) => {
    for (const m of muts) {
      const target = m.target;
      const info = {
        t: Math.round(performance.now() - t0),
        type: m.type,
        count: m.addedNodes.length + m.removedNodes.length,
        added: Array.from(m.addedNodes)
          .slice(0, 3)
          .map((n) => (n.nodeType === 1 ? String(n.tagName + "." + String(n.className || "").slice(0, 60)) : n.nodeName))
          .join(" | "),
        removed: Array.from(m.removedNodes)
          .slice(0, 3)
          .map((n) => (n.nodeType === 1 ? String(n.tagName + "." + String(n.className || "").slice(0, 60)) : n.nodeName))
          .join(" | "),
        target: target && target.tagName ? String(target.tagName + "." + String(target.className || "").slice(0, 60)) : null,
      };
      if (info.t > 6000 && info.t < 9500) window.__muts.push(info);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });
});
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 10000));
const out = await page.evaluate(() => window.__muts);
console.log("mutations 6-9.5s:", out.length);
for (const m of out.slice(0, 60)) console.log(JSON.stringify(m));
await browser.close();