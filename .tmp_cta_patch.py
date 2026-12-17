import io, sys, os

REPO = '.'

def load(name):
    p = REPO + '/' + name
    raw = open(p, 'rb').read()
    txt = raw.decode('utf-8')
    return p, txt.replace('\r\n', '\n'), ('\r\n' in txt)

def save(p, text, crlf):
    if crlf:
        text = text.replace('\r\n', '\n').replace('\n', '\r\n')
    with open(p, 'wb') as f:
        f.write(text.encode('utf-8'))

def rep(text, old, new, count=1):
    n = text.count(old)
    assert n == count, f'expected {count} occurrences, found {n} for: {old[:120]!r}'
    return text.replace(old, new)

# 1) types.ts: fix indentation of the newly added field
p, t, crlf = load('src/types.ts')
t = rep(t, """  atAGlance?: AtAGlance;
    /** Optional primary action for the At a Glance card. When present it replaces the
     * generic "Find your match in 60s" quiz link so the top of the page offers the page's own recommendation. */
    primaryCta?: { label: string; href: string; note?: string };
  }""", """  atAGlance?: AtAGlance;
  /** Optional primary action for the At a Glance card. When present it replaces the
   * generic "Find your match in 60s" quiz link so the top of the page offers the page's own recommendation. */
  primaryCta?: { label: string; href: string; note?: string };
}""")
save(p, t, crlf)
print('types.ts ok')

# 2) articles.ts: add primaryCta to the Japan eSIM page
p, t, crlf = load('src/data/articles.ts')
old = """    atAGlance: { topPick: "Saily eSIM", bestFor: "Best overall & speed — NTT Docomo/SoftBank, lowest latency (5GB ~$13.50)", runnerUp: "Airalo Moshi Moshi", note: "Best for light trips (3GB ~$8.50). Yesim for heavy video/tethering." },"""
assert t.count(old) == 1, 'atAGlance line not found'
new = old + """
    primaryCta: { label: "Get Saily 15% off — $13.50 for 5GB", href: "https://saily.tpk.lu/9KzgxKRI", note: "Top pick on this page. Code TECH. Compare Airalo for the cheapest 3GB trip." },"""
t = rep(t, old, new)
save(p, t, crlf)
print('articles.ts ok')

# 3) generate-static-pages.ts: use the article's own CTA when present
p, t, crlf = load('scripts/generate-static-pages.ts')
old = """      + '<div style="margin-top:.6rem;"><a href="/?tab=quiz" style="color:#E55B13;font-weight:600;">Find your match in 60s &rarr;</a></div>'
      + '</div>';"""
assert t.count(old) == 1, 'static quiz block not found'
new = """      + atAGlanceCtaHtml(art)
      + '</div>';"""
t = rep(t, old, new)

# add the helper before atAGlanceHtml
anchor = "function atAGlanceHtml(art: any) {"
assert t.count(anchor) == 1, 'atAGlanceHtml anchor not found'
helper = """function atAGlanceCtaHtml(art: any): string {
  if (art && art.primaryCta) {
    var c = art.primaryCta;
    return '<div style="margin-top:.6rem;">'
      + '<a href="' + c.href + '" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display:inline-block;background:#B84200;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:4px;">' + c.label + ' &rarr;</a>'
      + (c.note ? '<div style="margin-top:.4rem;font-size:11px;color:#4b5563;">' + c.note + '</div>' : '')
      + '</div>';
  }
  return '<div style="margin-top:.6rem;"><a href="/?tab=quiz" style="color:#E55B13;font-weight:600;">Find your match in 60s &rarr;</a></div>';
}

"""
t = rep(t, anchor, helper + anchor)
save(p, t, crlf)
print('generate-static-pages.ts ok')

# 4) SiloGuides.tsx: SPA card uses the article CTA when present
p, t, crlf = load('src/components/SiloGuides.tsx')
old = """            <div className="flex flex-wrap gap-2 mt-3">
              <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("bookmethatNav", { detail: { tab: "quiz" } }))} className="inline-flex items-center gap-1.5 bg-[#E55B13] hover:bg-[#cf4f10] text-white text-xs font-bold px-3 py-2 rounded-none">
                Find your match in 60s →
              </button>"""
assert t.count(old) == 1, 'SiloGuides quiz button not found'
new = """            <div className="flex flex-wrap gap-2 mt-3">
              {viewedArticle.primaryCta ? (
                <a href={cleanAffiliateContentLinks(viewedArticle.primaryCta.href)} target="_blank" rel="noopener noreferrer nofollow sponsored" className="inline-flex items-center gap-1.5 bg-[#E55B13] hover:bg-[#cf4f10] text-white text-xs font-bold px-3 py-2 rounded-none">
                  {viewedArticle.primaryCta.label} →
                </a>
              ) : (
                <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("bookmethatNav", { detail: { tab: "quiz" } }))} className="inline-flex items-center gap-1.5 bg-[#E55B13] hover:bg-[#cf4f10] text-white text-xs font-bold px-3 py-2 rounded-none">
                  Find your match in 60s →
                </button>
              )}"""
t = rep(t, old, new)
save(p, t, crlf)
print('SiloGuides.tsx ok')