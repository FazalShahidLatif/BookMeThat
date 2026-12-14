#!/usr/bin/env python3
"""Free PageSpeed Insights pull for the BookMeThat UX/speed audit.

Usage:
  python3 psi_audit.py <keyfile> <outdir> url1 url2 ...

Writes one JSON per URL/strategy into <outdir> and prints a compact table.
No secrets are printed; the key file is read only.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request


def read_key(path):
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line.startswith("AIzaSy"):
                return line
    raise SystemExit("No AIzaSy key in %s" % path)


def fetch(url, key, strategy, timeout=180):
    qs = urllib.parse.urlencode(
        {"url": url, "key": key, "strategy": strategy, "category": "performance"}
    )
    req = urllib.request.Request(
        "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?" + qs,
        headers={"User-Agent": "bmt-ux-audit/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", "ignore")[:400]
        return {"error": exc.code, "body": body}
    except Exception as exc:  # noqa: BLE001 - report, do not invent numbers
        return {"error": str(exc)}


def pick(lh, audit_id):
    audit = (lh or {}).get("audits", {}).get(audit_id, {})
    return audit.get("displayValue")


def summarise(payload):
    lh = payload.get("lighthouseResult") or {}
    cats = lh.get("categories", {})
    perf = cats.get("performance", {}).get("score")
    return {
        "final_url": lh.get("finalDisplayedUrl"),
        "load_time_ms": (lh.get("audits", {}).get("load", {}) or {}).get("displayValue"),
        "performance_score": None if perf is None else round(perf * 100),
        "fcp": pick(lh, "first-contentful-paint"),
        "lcp": pick(lh, "largest-contentful-paint"),
        "tbt": pick(lh, "total-blocking-time"),
        "cls": pick(lh, "cumulative-layout-shift"),
        "inp": pick(lh, "interaction-to-next-paint"),
        "speed_index": pick(lh, "speed-index"),
        "server_response": pick(lh, "server-response-time"),
        "total_byte_weight": pick(lh, "total-byte-weight"),
        "total_requests": pick(lh, "total-requests"),
        "render_blocked_resources": pick(lh, "render-blocking-resources"),
        "unused_javascript": pick(lh, "unused-javascript"),
        "errors": payload.get("error"),
        "error_body": payload.get("body"),
    }


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    key_file, out_dir = sys.argv[1], sys.argv[2]
    urls = sys.argv[3:]
    key = read_key(key_file)
    os.makedirs(out_dir, exist_ok=True)

    rows = []
    for url in urls:
        for strategy in ("mobile", "desktop"):
            slug = (
                url.replace("https://", "")
                .replace("http://", "")
                .replace("/", "_")
                .strip("_")
            )
            out = os.path.join(out_dir, "%s-%s.json" % (slug, strategy))
            payload = fetch(url, key, strategy)
            row = {"url": url, "strategy": strategy, **summarise(payload)}
            if "error" not in payload:
                with open(out, "w", encoding="utf-8") as fh:
                    json.dump(payload, fh, indent=2)
            rows.append(row)
            print(
                "%-58s %-8s %s" % (url, strategy, row["performance_score"]),
                flush=True,
            )
            time.sleep(2)

    print("\nURL | perf | lcp | cls | tbt | fcp | bytes | reqs")
    for row in rows:
        print(
            "%s | %s | %s | %s | %s | %s | %s | %s | %s"
            % (
                row["url"][-45:],
                row["strategy"],
                row["performance_score"],
                row["lcp"],
                row["cls"],
                row["tbt"],
                row["fcp"],
                row["total_byte_weight"],
                row["total_requests"],
            )
        )
    with open(os.path.join(out_dir, "summary.json"), "w", encoding="utf-8") as fh:
        json.dump(rows, fh, indent=2)


if __name__ == "__main__":
    main()