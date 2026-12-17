import re, os

os.chdir('/c/Users/accts/bookmethat-repo')

p = 'dist/best-esim-japan/index.html'
s = open(p, encoding='utf-8').read()
print('bytes', len(s))
print('Saily CTA present:', 'Get Saily 15% off' in s)
print('quiz link present:', '/?tab=quiz' in s)
print('saily tpk links:', len(re.findall(r'saily\.tpk\.lu/9KzgxKRI', s)))
print('go/saily link:', 'href="/go/saily"' in s)

for slug in ['best-esim-usa', 'esim']:
    f = f'dist/{slug}/index.html'
    if not os.path.exists(f):
        print(slug, 'missing')
        continue
    t = open(f, encoding='utf-8').read()
    print(slug, '| quiz:', '/?tab=quiz' in t, '| Saily CTA:', 'Get Saily 15% off' in t)

print('sitemap urls:', len(re.findall(r'<loc>', open('dist/sitemap.xml', encoding='utf-8').read())))