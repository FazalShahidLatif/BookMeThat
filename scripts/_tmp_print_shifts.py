import json, sys

path = sys.argv[1] if len(sys.argv) > 1 else "docs/ux-probe-2026-12-15/flights-now/ux-probe.json"
d = json.load(open(path, encoding="utf-8"))
for r in d:
    print("---", r.get("viewport"), r.get("url"), "cls", r.get("cls"))
    print("h1top", r.get("h1_top_px"), "bodychars", r.get("body_text_chars"))
    for s in r.get("shift_sources", [])[:10]:
        print(" shift", s.get("value"), s.get("node"), "prev", s.get("previousRect"), "cur", s.get("currentRect"))