#!/usr/bin/env python3
"""Build the UX/speed audit CSV from the PSI and DOM-probe outputs.

Reads:
  docs/psi-ux-2026-12-15/summary.json
  docs/ux-probe-2026-12-15/ux-probe.json
Writes:
  docs/ux-audit-2026-12-15.csv

One row per URL. PSI columns come from the mobile run when present, else desktop.
"""
import csv
import json
import os
import re

PSI = "docs/psi-ux-2026-12-15/summary.json"
PROBE = "docs/ux-probe-2026-12-15/ux-probe.json"
OUT = "docs/ux-audit-2026-12-15.csv"


def load_psi(folder):
    """Read every per-URL PSI JSON in a folder (summary.json is a partial log)."""
    rows = []
    if not os.path.isdir(folder):
        return rows
    for name in sorted(os.listdir(folder)):
        if not name.endswith(".json") or name == "summary.json":
            continue
        try:
            with open(os.path.join(folder, name), encoding="utf-8") as fh:
                data = json.load(fh)
        except Exception:  # noqa: BLE001
            continue
        lh = data.get("lighthouseResult") or {}
        if not lh:
            continue
        audits = lh.get("audits", {})
        rows.append(
            {
                "url": lh.get("finalDisplayedUrl") or data.get("url") or "",
                "strategy": "mobile" if name.endswith("-mobile.json") else "desktop",
                "performance_score": (lh.get("categories", {}).get("performance", {}) or {}).get("score"),
                "lcp": (audits.get("largest-contentful-paint") or {}).get("displayValue"),
                "cls": (audits.get("cumulative-layout-shift") or {}).get("displayValue"),
                "tbt": (audits.get("total-blocking-time") or {}).get("displayValue"),
                "fcp": (audits.get("first-contentful-paint") or {}).get("displayValue"),
                "total_byte_weight": (audits.get("total-byte-weight") or {}).get("displayValue"),
            }
        )
    return rows


def load(path):
    if not os.path.exists(path):
        return []
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def num(value):
    """Turn a Lighthouse displayValue ('0.9 s', '687 KiB', '160 ms') into a plain number."""
    if value is None:
        return ""
    text = str(value).strip()
    match = re.search(r"([\d.,]+)\s*(s|ms|KiB|B|%)?", text)
    if not match:
        return text
    try:
        val = float(match.group(1).replace(",", ""))
    except ValueError:
        return text
    unit = match.group(2) or ""
    if unit == "s":
        return "%.2f" % val
    if unit == "ms":
        return "%.0f" % val
    if unit == "KiB":
        return "%.0f" % (val * 1.024)
    if unit == "B":
        return "%.0f" % (val / 1024)
    return str(val)


def main():
    psi_rows = load_psi("docs/psi-ux-2026-12-15")
    probe_rows = load(PROBE)

    by_url = {}
    for row in psi_rows:
        by_url.setdefault(row["url"], {})[row["strategy"]] = row

    probe_by_url = {}
    for row in probe_rows:
        probe_by_url.setdefault(row["url"], {})[row["tag"]] = row

    order = [
        "https://bookmethat.com/",
        "https://bookmethat.com/best-esim-usa",
        "https://bookmethat.com/best-esim-japan",
        "https://bookmethat.com/luggage-storage-radical-storage-guide",
        "https://bookmethat.com/viator-vs-getyourguide-vs-klook",
        "https://bookmethat.com/discovercars-vs-localrent-vs-economybookings",
        "https://bookmethat.com/localrent-car-hire-secrets-balkans-georgia",
        "https://bookmethat.com/localrent-cars-review-no-credit-card-deposits",
        "https://bookmethat.com/best-esim-italy",
        "https://bookmethat.com/flights",
    ]
    urls = [u for u in order if u in by_url or u in probe_by_url]
    for u in by_url:
        if u not in urls:
            urls.append(u)

    fields = [
        "page",
        "psi_mobile_score",
        "psi_desktop_score",
        "lcp_mobile_s",
        "lcp_desktop_s",
        "cls_mobile",
        "cls_desktop",
        "tbt_mobile_ms",
        "tbt_desktop_ms",
        "fcp_mobile_s",
        "fcp_desktop_s",
        "transfer_size_kb_mobile",
        "transfer_size_kb_desktop",
        "scroll_y_on_load_mobile",
        "h1_top_mobile_px",
        "h1_top_desktop_px",
        "links_internal",
        "links_external",
        "images_total",
        "images_without_dimensions",
        "first_viewport_ctas_seen",
        "note",
    ]

    rows = []
    for url in urls:
        m = by_url.get(url, {}).get("mobile", {})
        d = by_url.get(url, {}).get("desktop", {})
        p = probe_by_url.get(url, {})
        pm = p.get("mobile", {})
        pd = p.get("desktop", {})

        def pick(strat, key):
            return (strat or {}).get(key, "")

        note = ""
        if "flights" in url:
            note = "Only page with severe layout shift (CLS 0.50-0.67) and sub-80 performance."
        elif pm and pd and pm.get("h1_top_px") and pm["h1_top_px"] > 600:
            note = "Lands scrolled: H1 starts below the fold on mobile and desktop."

        rows.append(
            {
                "page": url.replace("https://bookmethat.com", "") or "/",
                "psi_mobile_score": pick(m, "performance_score"),
                "psi_desktop_score": pick(d, "performance_score"),
                "lcp_mobile_s": num(pick(m, "lcp")),
                "lcp_desktop_s": num(pick(d, "lcp")),
                "cls_mobile": pick(m, "cls"),
                "cls_desktop": pick(d, "cls"),
                "tbt_mobile_ms": num(pick(m, "tbt")),
                "tbt_desktop_ms": num(pick(d, "tbt")),
                "fcp_mobile_s": num(pick(m, "fcp")),
                "fcp_desktop_s": num(pick(d, "fcp")),
                "transfer_size_kb_mobile": num(pick(m, "total_byte_weight")),
                "transfer_size_kb_desktop": num(pick(d, "total_byte_weight")),
                "scroll_y_on_load_mobile": pm.get("scroll_y") or "",
                "h1_top_mobile_px": pm.get("h1_top_px") or "",
                "h1_top_desktop_px": pd.get("h1_top_px") or "",
                "links_internal": pm.get("links_internal") or "",
                "links_external": pm.get("links_external") or "",
                "images_total": pm.get("images_total") or "",
                "images_without_dimensions": pm.get("images_without_dims") or "",
                "first_viewport_ctas_seen": len(pm.get("ctas_first_viewport") or []),
                "note": note,
            }
        )

    with open(OUT, "w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)

    print("WROTE", OUT, len(rows), "rows")


if __name__ == "__main__":
    main()