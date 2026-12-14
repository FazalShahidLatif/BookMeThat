"""Inspect prerendered dist pages: title, H1, meta description, word count."""
import html
import os
import re
import sys

ROOT = "dist"


def clean(s):
    return html.unescape(re.sub(r"<[^>]+>", " ", s or "")).strip()


def main(paths):
    for p in paths:
        f = os.path.join(ROOT, p, "index.html")
        if not os.path.exists(f):
            print(f"\n=== {p} === MISSING {f}")
            continue
        s = open(f, encoding="utf-8", errors="replace").read()
        title = re.search(r"<title>(.*?)</title>", s, re.S | re.I)
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S | re.I)
        desc = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', s, re.I)
        text = clean(re.sub(r"<script.*?</script>", " ", s, flags=re.S | re.I))
        text = clean(re.sub(r"<style.*?</style>", " ", text, flags=re.S | re.I))
        words = len(text.split())
        print(f"\n=== /{p} ===")
        print("  file chars:", len(s))
        print("  title:", clean(title.group(1))[:200] if title else None)
        print("  h1:", clean(h1.group(1))[:400] if h1 else None)
        print("  desc:", clean(desc.group(1))[:300] if desc else None)
        print("  visible words:", words)


if __name__ == "__main__":
    main(sys.argv[1:] or [
        "",
        "viator-vs-getyourguide-vs-klook",
        "discovercars-vs-localrent-vs-economybookings",
        "localrent-car-hire-secrets-balkans-georgia",
        "best-esim-usa",
        "luggage-storage-radical-storage-guide",
    ])