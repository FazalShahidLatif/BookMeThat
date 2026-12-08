import pathlib
import sys

checks = {
    "best-esim-japan": [
        ("new title", "Best eSIM for Japan 2026: Pocket Wi-Fi vs eSIM Tested", 3),
        ("old title", "Best eSIM for Japan 2026: Tested on Bullet Trains", 0),
        ("new desc", "which option beats pocket Wi-Fi", 3),
        ("old desc", "Compare 5G speeds and plans from $13.50.", 0),
    ],
    "best-esim-usa": [
        ("new title", "Best USA eSIM 2026: T-Mobile vs AT&T Coverage, Tested", 3),
        ("old title", "Cheapest USA eSIM 2026: Saily, Airalo & Yesim", 0),
        ("new desc", "unlimited plans for US trips", 3),
        ("old desc", "Compare Saily, Airalo and Yesim.", 0),
    ],
    "localrent-cars-review-no-credit-card-deposits": [
        ("new desc", "rent in Montenegro, Georgia, Greece and UAE", 3),
        ("old desc", "Rent local supplier cars in Montenegro", 0),
    ],
}

ok = True
for page, items in checks.items():
    html = pathlib.Path(f"dist/{page}/index.html").read_text(encoding="utf-8")
    print(f"== {page}")
    for label, needle, want in items:
        n = html.count(needle)
        flag = "OK" if n == want else "FAIL"
        if n != want:
            ok = False
        print(f"   {flag:4} {label:<10} count={n} (want {want})")

    canon = html.count('rel="canonical"')
    h1 = html.count("<h1")
    print(f"   canonical tags: {canon} (want 1)   <h1 tags: {h1} (want 1)")
    if canon != 1 or h1 != 1:
        ok = False

sitemap = pathlib.Path("dist/sitemap.xml").read_text(encoding="utf-8")
for page in checks:
    present = f"<loc>https://bookmethat.com/{page}</loc>" in sitemap
    print(f"   sitemap contains {page}: {present}")
    if not present:
        ok = False

print("\nALL OK" if ok else "\nPROBLEMS")
sys.exit(0 if ok else 1)