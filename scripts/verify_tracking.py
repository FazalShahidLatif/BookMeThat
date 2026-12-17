"""Biweekly tracking card verification.

1. Live sitemap: count URLs, compare with the built sitemap, check each returns 200/301.
2. Affiliate links: every external link on the built pages pointing at a tracked
   partner domain, plus every /go/:id link, checked for a real destination.

Reports only; writes a JSON + markdown summary into docs/.
"""
import json
import os
import re
import sys
import concurrent.futures as cf
import urllib.request
import urllib.error
from collections import Counter, defaultdict

BASE = "https://bookmethat.com"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_MD = os.path.join(REPO, "docs", "tracking-verification-2026-12-09.md")
OUT_JSON = os.path.join(REPO, "docs", "tracking-verification-2026-12-09.json")


def fetch(url, method="GET", timeout=25):
    req = urllib.request.Request(
        url, method=method,
        headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                 "Accept-Language": "en-US,en;q=0.9"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.geturl(), r.read(200000)
    except urllib.error.HTTPError as e:
        body = b""
        try:
            body = e.read(2000)
        except Exception:
            pass
        return e.code, e.geturl(), body
    except Exception as e:
        return None, str(e), b""


def check(url):
    """GET (affiliate links can 403 on HEAD) and record final status/host."""
    status, final, body = fetch(url, "GET")
    if status is None:
        return {"url": url, "status": None, "final": final, "error": "network"}
    return {"url": url, "status": status, "final": final,
            "final_host": urllib.parse.urlparse(final).hostname if final != url else None}


import urllib.parse  # noqa: E402  (used by check())


def main():
    report = {}

    # ---------- 1. sitemap ----------
    status, final, body = fetch(f"{BASE}/sitemap.xml")
    print(f"sitemap.xml: HTTP {status}, {len(body)} bytes")
    live_xml = body.decode("utf-8", "replace") if body else ""
    live_locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", live_xml)
    print(f"live sitemap <loc> count: {len(locs) if (locs := live_locs) else 0}")

    built = os.path.join(REPO, "dist", "sitemap.xml")
    built_xml = open(built, encoding="utf-8").read() if os.path.exists(built) else ""
    built_locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", built_xml)
    print(f"built sitemap <loc> count: {len(built_locs)}")

    print(f"live==built set: {set(live_locs) == set(built_locs)}")
    only_live = sorted(set(live_locs) - set(built_locs))
    only_built = sorted(set(built_locs) - set(live_locs))
    if only_live:
        print("  in live not built:", only_live[:10])
    if only_built:
        print("  in built not live:", only_built[:10])

    # any noindex pages accidentally in the sitemap?
    noindex_markers = ["/admin", "/checkout", "/api/", "/auth/"]
    suspicious = [u for u in live_locs if any(m in u for m in noindex_markers)]
    print("sitemap URLs under disallowed prefixes:", suspicious or "none")

    # check every live sitemap URL responds (404s here would be broken pages)
    def sm_check(u):
        st, fin, _ = fetch(u, "GET", timeout=20)
        return u, st, fin

    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        sm = list(ex.map(sm_check, live_locs))
    bad = [(u, s, f) for u, s, f in sm if s not in (200, 301, 302, 307, 308)]
    print(f"sitemap URLs checked: {len(sm)}; non-2xx/3xx: {len(bad)}")
    for u, s, f in bad[:10]:
        print("   BAD", u, s, f)

    report["sitemap"] = {
        "live_count": len(live_locs),
        "built_count": len(built_locs),
        "sets_equal": set(live_locs) == set(built_locs),
        "only_live": only_live,
        "only_built": only_built,
        "non_ok": [{"url": u, "status": s, "final": f} for u, s, f in bad],
    }

    # ---------- 2. affiliate links in the built HTML ----------
    html_files = []
    for root, _dirs, files in os.walk(os.path.join(REPO, "dist")):
        for f in files:
            if f.endswith(".html"):
                html_files.append(os.path.join(root, f))
    print(f"\nbuilt HTML files: {len(html_files)}")

    partner_hosts = ["tpk.lu", "tp.media"]
    links = set()
    for path in html_files:
        txt = open(path, encoding="utf-8", errors="replace").read()
        for m in re.finditer(r'href="([^"]+)"', txt):
            href = m.group(1)
            if href.startswith(("http://", "https://")) and any(h in href for h in partner_hosts):
                links.add(href)
            if href.startswith("/go/"):
                links.add("SITE:" + href.split("?")[0])
    print(f"distinct affiliate links in built HTML: {len(links)} "
          f"({sum(1 for l in links if l.startswith('SITE:'))} via /go/)")

    external = sorted(l for l in links if not l.startswith("SITE:"))
    site_links = sorted(l[len("SITE:"):] for l in links if l.startswith("SITE:"))

    def ext_check(u):
        st, fin, _ = fetch(u, "GET", timeout=20)
        return u, st, fin

    results = []
    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        results = list(ex.map(ext_check, external))
    bad_ext = [(u, s, f) for u, s, f in results if s is None or s >= 400]
    print(f"external affiliate links: {len(results)}; failing: {len(bad_ext)}")
    for u, s, f in bad_ext:
        print("   BAD", s, u, "->", f)

    # /go/ targets: resolve through the live server
    go_results = []
    for path in site_links:
        st, fin, _ = fetch(BASE + path, "GET", timeout=20)
        go_results.append((path, st, fin))
    bad_go = [(p, s, f) for p, s, f in go_results if s not in (301, 302, 307, 308)]
    print(f"/go/ links: {len(go_results)}; non-redirect: {len(bad_go)}")
    for p, s, f in bad_go[:15]:
        print("   BAD /go/", p, s, f)

    # who does each /go/ land on?
    go_land = {}
    for p, s, f in go_results:
        if s in (301, 302, 307, 308):
            go_land[p] = urllib.parse.urlparse(f).hostname
        else:
            go_land[p] = f"{s} {f}"
    multi = {h: sorted(p for p, x in go_land.items() if x == h) for h in set(go_land.values())}
    print("\n/go/ destinations:")
    for host, paths in sorted(multi.items()):
        print(f"  {host:<45} {len(paths)} links  e.g. {paths[0]}")

    report["affiliate_links"] = {
        "distinct_external": len(external),
        "failing_external": [{"url": u, "status": s, "final": f} for u, s, f in bad_ext],
        "distinct_site_go": len(site_links),
        "failing_site_go": [{"path": p, "status": s, "final": f} for p, s, f in bad_go],
        "go_destinations": go_land,
    }

    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2)
    print(f"\nwrote {OUT_JSON}")


if __name__ == "__main__":
    main()