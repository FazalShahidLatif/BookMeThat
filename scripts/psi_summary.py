#!/usr/bin/env python3
"""Print a compact table from the per-URL PSI JSONs in a directory."""
import glob
import json
import os
import sys


def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else "docs/psi-ux-2026-12-15"
    rows = []
    for path in sorted(glob.glob(os.path.join(folder, "*.json"))):
        if path.endswith("summary.json"):
            continue
        try:
            with open(path, encoding="utf-8") as fh:
                data = json.load(fh)
        except Exception as exc:  # noqa: BLE001
            print("READ FAIL", path, exc)
            continue
        lh = data.get("lighthouseResult") or {}
        if not lh:
            print("NO LH  ", os.path.basename(path), data.get("error"), str(data.get("body"))[:120])
            continue
        audits = lh.get("audits", {})
        rows.append(
            {
                "file": os.path.basename(path),
                "perf": (lh.get("categories", {}).get("performance", {}) or {}).get("score"),
                "lcp": (audits.get("largest-contentful-paint") or {}).get("displayValue"),
                "cls": (audits.get("cumulative-layout-shift") or {}).get("displayValue"),
                "tbt": (audits.get("total-blocking-time") or {}).get("displayValue"),
                "fcp": (audits.get("first-contentful-paint") or {}).get("displayValue"),
                "bytes": (audits.get("total-byte-weight") or {}).get("displayValue"),
                "reqs": (audits.get("total-requests") or {}).get("displayValue"),
                "url": lh.get("finalDisplayedUrl"),
            }
        )
    print("%-58s %-4s %-8s %-8s %-6s %-8s %-8s %-9s %s" % (
        "url", "perf", "lcp", "cls", "tbt", "fcp", "bytes", "reqs", "file"))
    for r in rows:
        perf = "-" if r["perf"] is None else round(r["perf"] * 100)
        print("%-58s %-4s %-8s %-8s %-6s %-8s %-8s %-9s %s" % (
            str(r["url"])[-56:], perf, r["lcp"], r["cls"], r["tbt"], r["fcp"],
            r["bytes"], r["reqs"], r["file"]))


if __name__ == "__main__":
    main()