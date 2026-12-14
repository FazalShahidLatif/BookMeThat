// Above-the-fold + layout-shift probe for the BookMeThat UX/speed audit.
// Free local Chrome (puppeteer-core), no paid tooling.
//
// Usage:
//   node scripts/ux_probe.mjs <outdir> <url1> <url2> ...
//
// Writes one JSON per URL with:
//   - H1 text and its distance from the top of the viewport
//   - first heading and the number of words before it (the "answer above the fold" measure)
//   - links/buttons visible in the first mobile viewport, with their text
//   - internal vs external link counts
//   - images without width/height (layout-shift risk)
//   - total layout shift and the elements that shifted most
//   - a mobile screenshot (390x844) and a desktop screenshot (1440x900)

import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36";
const OUT = process.argv[2];
const urls = process.argv.slice(3);
import fs from "fs";
import path from "path";

fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

function slug(url) {
  return url.replace("https://", "").replace(/\./g, "_").replace(/\//g, "_").replace(/^_/, "");
}

async function probe(url, width, height, tag) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setUserAgent(UA);
  await page.setCacheEnabled(false);

  const cls = { value: 0, sources: [] };
  await page.evaluateOnNewDocument(() => {
    window.__cls = 0;
    window.__shifts = [];
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.hadRecentInput) continue;
          window.__cls += entry.value;
          window.__shifts.push({
            value: Number(entry.value.toFixed(5)),
            sources: (entry.sources || []).slice(0, 3).map((s) => ({
              node: s.node ? (s.node.tagName + (s.node.className ? "." + String(s.node.className).slice(0, 60) : "")) : null,
              previousRect: s.previousRect,
              currentRect: s.currentRect,
            })),
          });
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch (e) {
      /* ignore */
    }
  });

  const t0 = Date.now();
  let status = null;
  try {
    const resp = await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    status = resp ? resp.status() : null;
  } catch (e) {
    status = "ERR:" + String(e).slice(0, 120);
  }
  await new Promise((r) => setTimeout(r, 2500));

  const data = await page.evaluate(() => {
    const txt = (el) => (el ? (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim() : "");
    const h1 = document.querySelector("h1");
    const firstH2 = document.querySelector("h2");
    const firstHeading = h1 || firstH2;
    const firstHeadingTop = firstHeading ? firstHeading.getBoundingClientRect().top + window.scrollY : null;

    const linkEls = Array.from(document.querySelectorAll("a[href]"));
    const internal = linkEls.filter((a) => a.hostname === location.hostname);
    const external = linkEls.filter((a) => a.hostname !== location.hostname);

    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
    };

    const inViewport = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth && r.right > 0;
    };

    const ctas = Array.from(document.querySelectorAll("a, button"))
      .filter(visible)
      .filter(inViewport)
      .slice(0, 12)
      .map((el) => ({
        text: txt(el).slice(0, 140),
        href: (el.getAttribute("href") || "").slice(0, 160),
        tag: el.tagName.toLowerCase(),
      }));

    const imgs = Array.from(document.images).map((img) => ({
      src: (img.currentSrc || img.src || "").slice(0, 120),
      w: img.getAttribute("width"),
      h: img.getAttribute("height"),
      cw: img.clientWidth,
      ch: img.clientHeight,
    }));

    const bodyText = (document.body ? document.body.innerText : "").replace(/\s+/g, " ");
    const headingIdx = bodyText.indexOf(txt(firstHeading));

    return {
      h1: txt(h1).slice(0, 300),
      h1_top_px: h1 ? Math.round(h1.getBoundingClientRect().top) : null,
      first_h2: txt(firstH2).slice(0, 300),
      first_heading_top_px: firstHeadingTop === null ? null : Math.round(firstHeadingTop),
      words_before_first_heading: headingIdx >= 0 ? headingIdx : null,
      links_total: linkEls.length,
      links_internal: internal.length,
      links_external: external.length,
      ctas_first_viewport: ctas,
      images_without_dims: imgs.filter((i) => !i.w || !i.h).length,
      images_total: imgs.length,
      body_text_chars: bodyText.length,
    };
  });

  const clsInfo = await page.evaluate(() => ({
    value: window.__cls,
    shifts: window.__shifts.slice(0, 8),
  }));

  const shot = path.join(OUT, `${tag}-${slug(url)}.png`);
  try {
    await page.screenshot({ path: shot, fullPage: false });
  } catch (e) {
    /* ignore */
  }

  await page.close();
  return {
    url,
    tag,
    viewport: { width, height },
    http_status: status,
    load_ms: Date.now() - t0,
    ...data,
    cls: clsInfo.value,
    shift_sources: clsInfo.shifts,
    screenshot: shot,
  };
}

const results = [];
for (const url of urls) {
  for (const [width, height, tag] of [
    [390, 844, "mobile"],
    [1440, 900, "desktop"],
  ]) {
    try {
      const r = await probe(url, width, height, tag);
      results.push(r);
      console.log(
        `${tag} ${url} status=${r.http_status} h1top=${r.h1_top_px} cls=${r.cls} ctas=${r.ctas_first_viewport.length}`
      );
    } catch (e) {
      console.log("FAIL", url, e.message);
    }
  }
}

await browser.close();
fs.writeFileSync(
  path.join(OUT, "ux-probe.json"),
  JSON.stringify(results, null, 2)
);
console.log("WROTE", path.join(OUT, "ux-probe.json"));