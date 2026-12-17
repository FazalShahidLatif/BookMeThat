"""Browser-check a list of URLs given as a JSON array file, appending results."""
import json
import os
import sys
import time

DST = r"C:\Users\accts\bookmethat-repo\docs\affiliate-link-browser-test.json"
LIST = r"C:\Users\accts\bookmethat-repo\docs\_urls_to_test.json"

urls = json.load(open(LIST, encoding="utf-8"))
results = json.load(open(DST, encoding="utf-8")).get("results", []) if os.path.exists(DST) else []
done = {r["url"] for r in results}
todo = [u for u in urls if u not in done]
print("todo:", len(todo))

DEAD_MARKERS = ("not found a link", "promo not found", "not subscribed to campaign")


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
            text = js("document.body ? document.body.innerText.slice(0, 300) : ''") or ""
            rec.update({"final": out, "text": " ".join(text.split())[:300],
                       "verdict": classify(out, text), "attempt": attempt + 1})
            break
        except Exception as e:
            rec["error"] = f"{type(e).__name__}: {str(e)[:120]}"
            time.sleep(3)
    results.append(rec)
    print(f"{rec.get('verdict', 'ERROR'):<11} {u[:100]}")
    if "error" in rec:
        print("             ", rec["error"][:140])
    json.dump({"results": results}, open(DST, "w", encoding="utf-8"), indent=2)

counts = {}
for r in results:
    counts[r.get("verdict", "ERROR")] = counts.get(r.get("verdict", "ERROR"), 0) + 1
print("\nsummary:", counts)