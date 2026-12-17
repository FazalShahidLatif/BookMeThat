"""Browser-test every distinct affiliate link on the built site.

Each URL is opened in a real Chrome; the final URL and page text decide
live vs dead. TravelPayouts' redirector returns JSON errors for dead promos.
"""
import json
import os
import time

REPO = r"C:\Users\accts\bookmethat-repo"
SRC = os.path.join(REPO, "docs", "tracking-verification-2026-12-09.json")
DST = os.path.join(REPO, "docs", "affiliate-link-browser-test.json")

data = json.load(open(SRC, encoding="utf-8"))
urls = [r["url"] for r in data["affiliate_links"]["failing_external"]]
# add the known-good controls and every other distinct link seen in the build
extra = [
    "https://localrent.tpk.lu/YI6tdTTl",
    "https://airhelp.tpk.lu/DhUcIRcD",
    "https://qeeq.tpk.lu/nAGGDc6e",
    "https://compensair.tpk.lu/NgywpzQL",
]
seen = list(dict.fromkeys(urls + extra))
print("to test:", len(seen))

results = []
if os.path.exists(DST):
    results = json.load(open(DST, encoding="utf-8")).get("results", [])
done = {r["url"] for r in results}
todo = [u for u in seen if u not in done]
print("already done:", len(done), "todo:", len(todo))

DEAD_MARKERS = (
    "not found a link",
    "promo not found",
    "not subscribed to campaign",
    "invalid",
)


def classify(out_url, text):
    t = " ".join((text or "").split()).lower()
    if any(m in t for m in DEAD_MARKERS):
        return "dead"
    if "travelpayouts infrastructure" in t:
        return "infra-only"
    if out_url and "tpk.lu" in out_url:
        return "unconfirmed"
    return "live"


for u in todo:
    rec = {"url": u}
    for attempt in range(2):
        try:
            goto_url(u)
            wait_for_load()
            time.sleep(4)
            out = js("location.href") or ""
            title = js("document.title") or ""
            text = js("document.body ? document.body.innerText.slice(0, 300) : ''") or ""
            rec.update({"final": out, "title": title, "text": " ".join(text.split())[:300],
                       "verdict": classify(out, text), "attempt": attempt + 1})
            break
        except Exception as e:
            rec["error"] = f"{type(e).__name__}: {str(e)[:120]}"
            time.sleep(3)
    results.append(rec)
    print(f"{rec.get('verdict', 'ERROR'):<11} {u[:95]}")
    if "error" in rec:
        print("             ", rec["error"][:160])
    json.dump({"results": results}, open(DST, "w", encoding="utf-8"), indent=2)

print("\n===== summary =====")
counts = {}
for r in results:
    counts[r.get("verdict", "ERROR")] = counts.get(r.get("verdict", "ERROR"), 0) + 1
print(counts)
for r in results:
    if r.get("verdict") not in ("live",):
        print(" ", r.get("verdict"), r["url"][:110])