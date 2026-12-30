"""Build tr.html from the canonical English index.html, preserving JS logic and markup.
Translation keys are normalized visible text / accessible names; commands, proper names,
asset references, state keys and code samples intentionally remain unchanged.
"""
import re, html, json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
D=json.loads((ROOT/'localization/tr.json').read_text())
SRC=ROOT/'dist/index.html'
s=SRC.read_text()
lex=re.compile(r"""//[^\n]*|/\*[\s\S]*?\*/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`[\s\S]*?`""")
tag=re.compile(r'(<(?:[^>"\']|"[^"]*"|\'[^\']*\')*>)')
def norm(s):return re.sub(r'\s+',' ',html.unescape(s)).strip()
def translated(s,markup=False,attr=False):
    k=norm(s)
    if k not in D or D[k]==k:return s
    # Preserve spaces at concatenation boundaries, e.g. 'MISSION ' + index.
    before=re.match(r'\s*',s)[0];after=re.search(r'\s*$',s)[0]
    v=D[k]
    if markup:v=html.escape(v,quote=attr)
    return before+v+after
def fragment(s):
    parts=tag.split(s)
    for i,p in enumerate(parts):
        if i%2==0:parts[i]=translated(p,markup=True)
        else:
            parts[i]=re.sub(r'(\b(?:aria-label|alt|title|placeholder)=")([^"]*)(")',lambda m:m[1]+translated(m[2],markup=True,attr=True)+m[3],p)
    return ''.join(parts)
def replace_html(s):
    # Preserve style blocks verbatim. Map only original text nodes and accessible names.
    chunks=re.split(r'(<style>.*?</style>)',s,flags=re.S)
    return ''.join(p if i%2 else fragment(p) for i,p in enumerate(chunks))
def js_string(m):
    x=m[0]
    if x.startswith(('//','/*','`')):return x
    val=x[1:-1].replace(r'\n','\n').replace(r"\'","'").replace(r'\"','"')
    if val.startswith('<') and '>' in val:
        result=fragment(val)
    else:result=translated(val)
    if result==val:return x
    # Direct JS text only; safe against literal apostrophes and line breaks.
    return json.dumps(result,ensure_ascii=False)
head,rest=s.split('<script>',1)
js,tail=rest.split('</script>',1)
head=replace_html(head).replace('<html lang=en>','<html lang=tr>').replace('lang="en"','lang="tr"')
js=lex.sub(js_string,js)
# On the intro and hub, switch links point back to the same origin's English entry.
head=head.replace('href="tr.html" hreflang="tr" lang="tr"','href="index.html" hreflang="en" lang="en"').replace('href="tr.html?menu=1" hreflang="tr" lang="tr"','href="index.html?menu=1" hreflang="en" lang="en"')
head=head.replace('>TR / TÜRKÇE</a>','>EN / ENGLISH</a>').replace('title="Türkçe"','title="English"').replace('aria-label="Türkçe diline geç"','aria-label="İngilizce diline geç"')
head=head.replace("<h2>YER ALTI<br>RADYO</h2>","<h2>YER ALTI<br>RADYOSU</h2>")
# When locale uses Turkish glyphs, the final heading waits on local font subsets.
# Explicit text sample translation in tr.json includes every Turkish-specific glyph.
(ROOT/'dist/tr.html').write_text(head+'<script>'+js+'</script>'+tail)
print('Generated dist/tr.html:',(ROOT/'dist/tr.html').stat().st_size,'bytes')
