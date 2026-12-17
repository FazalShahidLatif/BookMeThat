import re, html, sys

path = sys.argv[1] if len(sys.argv) > 1 else 'dist/best-esim-japan/index.html'
s = open(path, encoding='utf-8').read()
print('bytes', len(s))
body = re.sub(r'(?s)<script.*?</script>', '', s)
body = re.sub(r'(?s)<style.*?</style>', '', body)
txt = re.sub(r'(?s)<[^>]+>', ' ', body)
txt = html.unescape(txt)
txt = re.sub(r'\s+', ' ', txt).strip()
print('TEXT LEN', len(txt))
print('---FIRST 2200 CHARS---')
print(txt[:2200])
print('---LAST 1200 CHARS---')
print(txt[-1200:])