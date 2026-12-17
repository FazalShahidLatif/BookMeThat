// Verify the live fixes: short-answer block on /viator, article-first landing on guides.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

for (const [url, width, height] of [
  ["https://bookmethat.com/viator-vs-getyourguide-vs-klook", 390, 844],
  ["https://bookmethat.com/luggage-storage-radical-storage-guide", 390, 844],
  ["https://bookmethat.com/flights", 390, 844],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setCacheEnabled(false);
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));
  const out = await page.evaluate(() => {
    const has = (needle) =>
      Array.from(document.querySelectorAll("*")).some(
        (el) => el.children.length === 0 && (el.textContent || "").includes(needle)
      );
    const sa = document.querySelector("#silo-guides-hub");
    const h1 = document.querySelector("h1");
    return {
      scrollY: Math.round(window.scrollY),
      h1: h1 ? h1.textContent.slice(0, 70) : null,
      h1Top: h1 ? Math.round(h1.getBoundingClientRect().top) : null,
      shortAnswer: has("Short answer"),
      shortAnswerLead: has("pick by where you are"),
      cta: has("Compare tours on Klook"),
      toolboxCabinet: has("Affiliate Toolbox Cabinet"),
      heroVault: has("Direct Travel Deals & Promo Code Vault"),
      siloHub: Boolean(sa),
      bodyTextChars: (document.body.innerText || "").length,
    };
  });
  console.log(url.split("/").pop(), JSON.stringify(out));
  await page.close();
}
await browser.close();