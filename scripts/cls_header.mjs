// Identify what sits above #hero and whether a toast/banner is in flow on /flights.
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

const snap = () =>
  page.evaluate(() => {
    const hero = document.querySelector("#hero");
    const heroTop = hero ? hero.getBoundingClientRect().top + window.scrollY : -1;
    const all = Array.from(document.querySelectorAll("body > *")).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 80),
        top: Math.round(r.top + window.scrollY),
        h: Math.round(r.height),
        text: String(el.textContent || "").slice(0, 60),
      };
    });
    // any element whose text mentions the toast
    const toastText = Array.from(document.querySelectorAll("*"))
      .filter((el) => el.children.length === 0 && /301 REDIRECT|Moved Permanently/i.test(el.textContent || ""))
      .map((el) => ({
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 100),
        top: Math.round(el.getBoundingClientRect().top + window.scrollY),
        h: Math.round(el.getBoundingClientRect().height),
      }));
    return {
      scrollY: Math.round(window.scrollY),
      heroTop: Math.round(heroTop),
      bodyChildren: all.slice(0, 8),
      toastText,
    };
  });

for (const wait of [200, 1000, 3000]) {
  await new Promise((r) => setTimeout(r, wait));
  console.log("after +" + wait + "ms", JSON.stringify(await snap()));
}
await browser.close();