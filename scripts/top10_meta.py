#!/usr/bin/env python3
"""Extract page metadata from src/data/articles.ts (keyed by SLUG) and join with GSC page data."""
import json
import re
import sys
from collections import defaultdict
from urllib.parse import urlparse

ART = r"C:\Users\accts\bookmethat-repo\src\data\articles.ts"
RAW = open(ART, encoding="utf-8").read()

# Split on the object start: a line that is exactly "  {" followed by an id field.
starts = [m.start() for m in re.finditer(r"\n  \{\n    id: '", RAW)]
print("objects found:", len(starts), file=sys.stderr)

def grab(text, label):
    m = re.search(label + r":\s*(['\"])(.*?)\1", text, re.S)
    return m.group(2) if m else None

def grab_multiline(text, label):
    """For content: `...`."""
    m = re.search(label + r":\s*`([\s\S]*?)`\n", text)
    return m.group(1) if m else ""

pages = {}
for i, s in enumerate(starts):
    e = starts[i + 1] if i + 1 < len(starts) else len(RAW)
    block = RAW[s:e]
    slug = grab(block, "slug") or grab(block, "id")
    if not slug:
        continue
    content = grab_multiline(block, "content")
    text = re.sub(r"<[^>]+>", " ", content)
    words = len(text.split())
    pages[slug] = {
        "slug": slug,
        "id": grab(block, "id"),
        "title": grab(block, "title"),
        "metaTitle": grab(block, "metaTitle"),
        "metaDescription": grab(block, "metaDescription"),
        "summary": grab(block, "summary"),
        "words": words,
    }

print("pages parsed:", len(pages), file=sys.stderr)

g = json.load(open(r"C:\Users\accts\scratchpad\bmt_pages_latest.json", encoding="utf-8"))
by_path = defaultdict(lambda: {"clicks": 0, "impressions": 0, "pos_w": 0.0, "hosts": set()})
for r in g["rows"]:
    path = urlparse(r["page"]).path
    by_path[path]["clicks"] += r["clicks"]
    by_path[path]["impressions"] += r["impressions"]
    by_path[path]["pos_w"] += r["position"] * r["impressions"]
    by_path[path]["hosts"].add(r["page"])

rows = []
for path, v in by_path.items():
    rows.append({
        "path": path,
        "slug": path.strip("/").split("/")[0] or "home",
        "clicks": v["clicks"],
        "impressions": v["impressions"],
        "pos": round(v["pos_w"] / v["impressions"], 1) if v["impressions"] else 0,
        "hosts": len(v["hosts"]),
    })
rows.sort(key=lambda x: -x["impressions"])

print(f"\n{'#':>2} {'impr':>6} {'clk':>4} {'pos':>5} {'h':>1} {'slug':<48} {'words':>5} {'mt':>3} {'md':>3}")
for i, r in enumerate(rows[:15], 1):
    p = pages.get(r["slug"], {})
    print(f"{i:>2} {r['impressions']:>6} {r['clicks']:>4} {r['pos']:>5} {r['hosts']:>1} "
          f"{r['slug'][:48]:<48} {p.get('words', 0):>5} {len(p.get('metaTitle') or ''):>3} {len(p.get('metaDescription') or ''):>3}")

print("\nMISSING FROM articles.ts:", [r["slug"] for r in rows[:15] if r["slug"] not in pages])

json.dump({"window": g["window"], "pages": rows, "meta": pages},
          open(r"C:\Users\accts\scratchpad\bmt_top10_meta.json", "w"), indent=1)
print("saved")