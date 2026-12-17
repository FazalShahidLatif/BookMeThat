import re, sys, json, urllib.parse

path = sys.argv[1] if len(sys.argv) > 1 else 'dist/best-esim-japan/index.html'
s = open(path, encoding='utf-8').read()

internal = re.findall(r'href="(/[^"]*)"', s)
external = re.findall(r'href="(https?://[^"]*)"', s)

def unq(x):
    return urllib.parse.unquote(x)

internal = [unq(i) for i in internal]
external = [unq(i) for i in external]

print('INTERNAL LINKS', len(internal))
from collections import Counter
for k, v in Counter(internal).most_common():
    print(v, k)

print('\nEXTERNAL tpk.lu:')
for k, v in Counter(external).most_common():
    if 'tpk.lu' in k:
        print(v, k)

print('\nEXTERNAL OTHER:')
for k, v in Counter(external).most_common():
    if 'tpk.lu' not in k:
        print(v, k[:200])

print('\nBUTTON/CTA CLASSES')
print(Counter(re.findall(r'class="([^"]*btn[^"]*)"', s, re.I)).most_common(10))
print('\nQuiz/planner link:')
for m in set(re.findall(r'href="([^"]*)"[^>]*>\s*([^<]{0,80})', s)):
    if '60s' in m[1] or 'planner' in m[0].lower() or 'quiz' in m[0].lower():
        print(m)