"""List every distinct partner URL in the built HTML with occurrence counts."""
import os
import re
from collections import Counter, defaultdict

REPO = r"C:\Users\accts\bookmethat-repo"
hosts = ("tpk.lu", "tp.media", "expedia.com", "nordvpn.com", "worldnomads.com",
         "wise.com", "travelpayouts.com", "klook.com")
counts = Counter()
pages = defaultdict(set)
for root, _dirs, files in os.walk(os.path.join(REPO, "dist")):
    for f in files:
        if not f.endswith(".html"):
            continue
        p = os.path.join(root, f)
        txt = open(p, encoding="utf-8", errors="replace").read()
        for m in re.finditer(r'href="(https://[^"]*(?:tpk\.lu|tp\.media|expedia\.com|nordvpn\.com|worldnomads\.com|wise\.com|travelpayouts\.com|klook\.com)[^"]*)"', txt):
            u = m.group(1).replace("&amp;", "&")
            counts[u] += 1
            pages[u].add(os.path.relpath(p, os.path.join(REPO, "dist")))

for u, n in counts.most_common():
    print(f"{n:>4}  {u}")
print("\ntotal distinct:", len(counts), "total occurrences:", sum(counts.values()))