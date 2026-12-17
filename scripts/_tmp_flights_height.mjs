// Compare the prerendered /flights HTML height with the live app height,
// and report the tallest elements on the prerendered file.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const prerendered = "file:///C:/Users/accts/bookmethat-repo/dist/flights/index.html";
const live = "https://bookmethat.com/flights";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

async function report(label, url, javascriptEnabled, waitMs) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.setJavaScriptEnabled(javascriptEnabled);
  await page.setCacheEnabled(false);
  await page.goto(url, { waitUntil: javascriptEnabled ? "domcontentloaded" : "load", timeout: 60000 });
  if (waitMs) await new Promise((r) => setTimeout(r, waitMs));
  const out = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll("body *"));
    const tall = all
      .map((el) => ({ tag: el.tagName, cls: String(el.className || "").slice(0, 60), h: Math.round(el.getBoundingClientRect().height), y: Math.round(el.getBoundingClientRect().y) }))
      .filter((x) => x.h > 800)
      .sort((a, b) => b.h - a.h)
      .slice(0, 8);
    return {
      docHeight: document.documentElement.scrollHeight,
      bodyHeight: document.body ? document.body.scrollHeight : null,
      rootChildren: document.getElementById("root") ? document.getElementById("root").children.length : null,
      tall,
      h1: document.querySelector("h1") ? document.querySelector("h1").innerText.slice(0, 120) : null,
    };
  });
  console.log(label, JSON.stringify(out, null, 1));
  await page.close();
}

await report("PRERENDERED js=OFF", prerendered, false, 0);
await report("LIVE js=OFF", live, false, 0);
await report("LIVE js=ON +5s", live, true, 5000);
await browser.close();