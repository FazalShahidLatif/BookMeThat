#!/usr/bin/env python3
"""Aggregate the per-URL PageSpeed JSON files into one summary.json.

Reads:  docs/psi-ux-2026-12-15/<slug>-<strategy>.json
Writes: docs/psi-ux-2026-12-15/summary.json
"""
import json
import os

FOLDER = "docs/psi-ux-2026-12-15"


def summarise(payload):
    lh = payload.get("lighthouseResult") or {}
    cats = lh.get("categories", {})
    perf = cats.get("performance", {}).get("score")
    audits = lh.get("audits", {})
    return {
        "final_url": lh.get("finalDisplayedUrl"),
        "performance_score": None if perf is None else round(perf * 100),
        "fcp": (audits.get("first-contentful-paint") or {}).get("displayValue"),
        "lcp": (audits.get("largest-contentful-paint") or {}).get("displayValue"),
        "tbt": (audits.get("total-blocking-time") or {}).get("displayValue"),
        "cls": (audits.get("cumulative-layout-shift") or {}).get("displayValue"),
        "inp": (audits.get("interaction-to-next-paint") or {}).get("displayValue"),
        "speed_index": (audits.get("speed-index") or {}).get("displayValue"),
        "server_response": (audits.get("server-response-time") or {}).get("displayValue"),
        "total_byte_weight": (audits.get("total-byte-weight") or {}).get("displayValue"),
        "total_requests": (audits.get("total-requests") or {}).get("displayValue"),
        "render_blocked_resources": (audits.get("render-blocking-resources") or {}).get("displayValue"),
        "unused_javascript": (audits.get("unused-javascript") or {}).get("displayValue"),
        "error": payload.get("error"),
        "error_body": payload.get("body"),
    }


def main():
    rows = []
    for name in sorted(os.listdir(FOLDER)):
        if not name.endswith(".json") or name == "summary.json":
            continue
        path = os.path.join(FOLDER, name)
        try:
            with open(path, encoding="utf-8") as fh:
                data = json.load(fh)
        except Exception:  # noqa: BLE001
            continue
        if not data.get("lighthouseResult"):
            continue
        strategy = "mobile" if name.endswith("-mobile.json") else "desktop"
        rows.append({"strategy": strategy, **summarise(data)})

    out = os.path.join(FOLDER, "summary.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(rows, fh, indent=2)
    print("WROTE", out, len(rows), "rows")


if __name__ == "__main__":
    main()