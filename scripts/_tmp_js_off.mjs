import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

for (const [label, url, js] of [
  ["LIVE js=OFF", "https://bookmethat.com/flights", false],
  ["LOCAL shell js=OFF", "http://localhost:4173/flights", false],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.setJavaScriptEnabled(js);
  await page.setCacheEnabled(false);
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  const out = await page.evaluate(() => ({
    docHeight: document.documentElement.scrollHeight,
    rootChildren: document.getElementById("root") ? document.getElementById("root").children.length : null,
    hasH1: (document.querySelector("h1") || {}).innerText ? true : false,
  }));
  console.log(label, JSON.stringify(out));
  await page.close();
}
await browser.close();