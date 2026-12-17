import re

x = open("dist/sitemap.xml", encoding="utf-8").read()
locs = re.findall(r"<loc>([^<]+)</loc>", x)
print("count:", len(locs))
for u in locs[:12]:
    print(u)
print("...")
print("localrent review present:", any("localrent-cars-review-no-credit-card-deposits" in u for u in locs))
print("esim japan present:", any("best-esim-japan" in u for u in locs))
print("flights present:", any(u.rstrip("/").endswith("/flights") for u in locs))
print("distinct host:", set(u.split("/")[2] for u in locs))