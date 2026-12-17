import json, os, glob

paths = [
    r"C:\Users\accts\AppData\Local\hermes\google_token.json",
    r"C:\Users\accts\AppData\Local\hermes\profiles\bookmethatops\google_token.json",
    r"C:\Users\accts\AppData\Local\hermes\profiles\bookmethatops\.env",
]
for p in paths:
    print("=" * 70)
    print(p, "exists:", os.path.exists(p))
    if not os.path.exists(p):
        continue
    if p.endswith(".env"):
        txt = open(p, encoding="utf-8", errors="replace").read()
        for line in txt.splitlines():
            low = line.lower()
            if any(k in low for k in ("google", "analytics", "oauth", "client_secret", "refresh_token")):
                print("  ", line.split("=")[0], "=<set>" if "=" in line else "")
        continue
    try:
        d = json.load(open(p, encoding="utf-8"))
    except Exception as e:
        print("  not json:", e)
        continue
    print("  keys:", sorted(d.keys()))
    print("  scopes:", d.get("scopes"))
    print("  has refresh_token:", bool(d.get("refresh_token")))
    print("  token_type:", d.get("token_type"))
    print("  client_id:", str(d.get("client_id"))[:40])

print("=" * 70)
print("scratchpad token-ish files:")
for f in glob.glob(r"C:\Users\accts\scratchpad\*.json"):
    try:
        d = json.load(open(f, encoding="utf-8"))
    except Exception:
        continue
    print(" ", os.path.basename(f), "| keys:", sorted(d.keys())[:12])