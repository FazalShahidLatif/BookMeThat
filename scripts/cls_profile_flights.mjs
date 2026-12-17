// CPU profile around the /flights hero shift, to identify the callback/task
// responsible at ~7.3s. Free local Chrome via puppeteer-core.
// Usage: node scripts/cls_profile_flights.mjs <outdir>

import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2] || "docs/ux-probe-2026-12-15/cls-flights-profile";
const URL = "https://bookmethat.com/flights";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.setCacheEnabled(false);

const client = await page.createCDPSession();
await client.send("Profiler.enable");
await client.send("Profiler.setSamplingInterval", { interval: 1000 });
await client.send("Profiler.start");

const t0 = Date.now();
let status = null;
try {
  const resp = await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  status = resp ? resp.status() : null;
} catch (e) {
  status = "ERR:" + String(e).slice(0, 200);
}
await new Promise((r) => setTimeout(r, 9000));
const { profile } = await client.send("Profiler.stop");
await browser.close();

const outPath = path.join(OUT, "cpu-profile.json");
fs.writeFileSync(outPath, JSON.stringify(profile, null, 2));

// Reconstruct the stack at 7.3s and print the top frames.
const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
const children = new Map();
const parent = new Map();
for (const n of profile.nodes) {
  for (const c of n.children || []) {
    children.set(n.id, c);
    parent.set(c, n.id);
  }
}
const roots = profile.nodes.filter((n) => !parent.has(n.id));
const samples = profile.samples || [];
const deltas = profile.timeDeltas || [];
let t = profile.startTime || 0;
const byTime = [];
for (let i = 0; i < samples.length; i++) {
  t += deltas[i] || 0;
  byTime.push({ t, nodeId: samples[i] });
}
const at = (us) => {
  let best = byTime[0];
  for (const p of byTime) {
    if (p.t <= us) best = p;
    else break;
  }
  return best;
};
const stackFor = (nodeId) => {
  const out = [];
  let id = nodeId;
  const guard = new Set();
  while (id && !guard.has(id) && out.length < 30) {
    guard.add(id);
    const n = nodes.get(id);
    if (!n) break;
    const cf = n.callFrame || {};
    out.push({
      fn: cf.functionName || "(anonymous)",
      url: (cf.url || "").replace("https://bookmethat.com/", ""),
      line: cf.lineNumber,
    });
    id = parent.get(id);
  }
  return out;
};

console.log("status", status, "profile startTime", profile.startTime, "endTime", profile.endTime, "samples", samples.length);
for (const target of [7000, 7300, 7329, 7358, 7700, 8000]) {
  const p = at(profile.startTime + target * 1000);
  console.log(`\n--- around ${target}ms (profile rel t=${p ? ((p.t - profile.startTime) / 1000).toFixed(0) : "?"}ms) ---`);
  console.log(JSON.stringify(stackFor(p ? p.nodeId : 0), null, 2));
}
console.log("\nWROTE", outPath);
