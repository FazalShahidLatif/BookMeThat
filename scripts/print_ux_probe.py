#!/usr/bin/env python3
"""Print the key fields from docs/ux-probe-2026-12-15/ux-probe.json."""
import json
import os
import sys

path = sys.argv[1] if len(sys.argv) > 1 else "docs/ux-probe-2026-12-15/ux-probe.json"
data = json.load(open(path, encoding="utf-8"))

for r in data:
    print("=" * 100)
    print(r["url"], r["tag"], r["viewport"], "status", r["http_status"], "load_ms", r["load_ms"])
    print("  h1:", (r.get("h1") or "")[:160])
    print("  h1_top:", r.get("h1_top_px"), "| first_h2:", (r.get("first_h2") or "")[:120])
    print("  words_before_heading:", r.get("words_before_first_heading"))
    print(
        "  links: total=%s internal=%s external=%s | imgs=%s no_dims=%s | body_chars=%s"
        % (
            r.get("links_total"),
            r.get("links_internal"),
            r.get("links_external"),
            r.get("images_total"),
            r.get("images_without_dims"),
            r.get("body_text_chars"),
        )
    )
    print("  cls:", round(r.get("cls") or 0, 4))
    src = r.get("shift_sources") or []
    if src:
        print("  shift sources:", json.dumps(src[:3])[:800])
    print("  ctas:", json.dumps(r.get("ctas_first_viewport") or [])[:1200])
    print("  shot:", r.get("screenshot"))