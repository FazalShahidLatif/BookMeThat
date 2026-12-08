import subprocess
import sys

PAGES = {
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
for page, items in PAGES.items():
    url = f"https://bookmethat.com/{page}"
    r = subprocess.run(["curl", "-s", "-L", url], capture_output=True, text=True)
    html = r.stdout
    print(f"== {page}  HTTP {r.returncode}  {len(html)} bytes")
    for label, needle, want in items:
        n = html.count(needle)
        flag = "OK" if n == want else "FAIL"
        if n != want:
            ok = False
        print(f"   {flag:4} {label:<10} count={n} (want {want})")
    canon = html.count('rel="canonical"')
    h1 = html.count("<h1")
    print(f"   canonical: {canon}  h1: {h1}")
    if canon != 1 or h1 != 1:
        ok = False

print("\nLIVE ALL OK" if ok else "\nLIVE PROBLEMS")
sys.exit(0 if ok else 1)