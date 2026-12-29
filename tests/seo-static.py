"""Read-only regression checks for static SEO. Run from any directory."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, urljoin
from xml.etree import ElementTree as ET
import json, re
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://pericsistemi.rs/'
def normal(text): return ' '.join(text.split())
def nodes(x):
    if isinstance(x, dict):
        yield x
        for v in x.values(): yield from nodes(v)
    elif isinstance(x, list):
        for v in x: yield from nodes(v)
class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.meta, self.canonical, self.docs = {}, [], []
        self.title, self.visible = [], []
        self.in_head, self.in_title, self.in_body, self.skip, self.ld = False, False, False, False, None
        self.h1 = 0
        self.feed(source)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'head': self.in_head = True
        if tag == 'body': self.in_body = True
        if tag == 'title': self.in_title = True
        if tag == 'h1': self.h1 += 1
        if self.in_head and tag == 'meta':
            key = a.get('name') or a.get('property')
            if key: self.meta.setdefault(key.lower(), []).append(a.get('content',''))
        if self.in_head and tag == 'link' and a.get('rel') == 'canonical': self.canonical.append(a.get('href'))
        if tag in ('script','style'): self.skip = True
        if tag == 'script' and a.get('type') == 'application/ld+json': self.ld = []
        if tag == 'img': assert 'alt' in a, 'Missing image alt'
    def handle_endtag(self, tag):
        if tag == 'head': self.in_head = False
        if tag == 'body': self.in_body = False
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.ld is not None:
            self.docs.append(json.loads(''.join(self.ld)))
            self.ld = None
        if tag in ('script','style'): self.skip = False
    def handle_data(self, data):
        if self.ld is not None: self.ld.append(data)
        elif self.in_title: self.title.append(data)
        elif self.in_body and not self.skip: self.visible.append(data)
def local(u):
    assert u.startswith(SITE), u
    return ROOT / (urlparse(u).path.lstrip('/') or 'index.html')
urls = [e.text for e in ET.parse(ROOT / 'sitemap.xml').findall('./{*}url/{*}loc')]
assert len(urls) == len(set(urls)) and urls
meta_keys = ['description','robots','og:type','og:title','og:description','og:url','og:image','og:image:alt','og:locale','og:site_name','twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']
titles, descriptions, count = [], [], Counter()
for u in urls:
    p = local(u)
    try:
        page = Page(p.read_text(encoding='utf-8'))
        titles.append(normal(''.join(page.title)))
        assert titles[-1] and page.h1 == 1
        assert page.canonical == [u], page.canonical
        for k in meta_keys: assert len(page.meta.get(k, [])) == 1 and page.meta[k][0].strip(), k
        descriptions.append(page.meta['description'][0])
        assert 'noindex' not in page.meta['robots'][0].lower()
        assert page.meta['og:url'] == [u]
        for k in ['og:image','twitter:image']:
            assert local(page.meta[k][0]).is_file(), (k, page.meta[k])
        all_nodes = list(nodes(page.docs))
        types = [n.get('@type') for n in all_nodes if isinstance(n.get('@type'),str)]
        assert types
        if u != SITE:
            breadcrumbs = [n for n in all_nodes if n.get('@type') == 'BreadcrumbList']
            assert breadcrumbs
            for b in breadcrumbs:
                items = b['itemListElement']
                assert len(items) >= 2
                assert [x['position'] for x in items] == list(range(1,len(items)+1))
                for i, item in enumerate(items):
                    assert item['name'] and (('item' not in item and i == len(items)-1) or local(item['item']).is_file())
        visible = normal(' '.join(page.visible))
        for n in all_nodes:
            if n.get('@type') == 'FAQPage':
                assert n['mainEntity']
                for q in n['mainEntity']:
                    assert normal(q['name']) in visible
                    assert normal(q['acceptedAnswer']['text']) in visible
                    count['FAQ questions'] += 1
            # Google eligibility: never introduce incomplete rich result-markup.
            if n.get('@type') == 'Article': assert 'breadcrumb' not in n
            if n.get('@type') == 'Product':
                assert n.get('name') and any(n.get(k) for k in ('offers','review','aggregateRating'))
            if n.get('@type') == 'VideoObject':
                assert all(n.get(k) for k in ('name','thumbnailUrl','uploadDate'))
        for t in set(types): count[t] += 1
    except (AssertionError, ValueError, KeyError) as exc:
        raise AssertionError(f'{p.name}: {exc}') from exc
assert len(set(titles)) == len(urls)
assert len(set(descriptions)) == len(urls)
assert min(map(len, descriptions)) >= 100
for fn in ('llms.txt','llms-full.txt'):
    s = (ROOT/fn).read_text(encoding='utf-8')
    assert all(u in s for u in urls), f'{fn} missing canonical URLs'
robots = (ROOT/'robots.txt').read_text()
assert not re.search(r'^\s*Disallow:\s*/\s*$', robots, re.M|re.I)
assert f'Sitemap: {SITE}sitemap.xml' in robots
assert robots.count('Sitemap:') == 1
def image_pairs(filename):
    return {(url.findtext('{*}loc'), image.text)
            for url in ET.parse(ROOT / filename).getroot()
            for image in url.findall('./{*}image/{*}loc')}
# Keep the original image feed reachable for previously submitted URLs.
assert image_pairs('images-sitemap.xml') <= image_pairs('sitemap.xml')
assert all(local(img).is_file() for _,img in image_pairs('sitemap.xml') if img.startswith(SITE))
for loc in ET.parse(ROOT/'images-sitemap.xml').findall('.//{*}loc'):
    if loc.text.startswith(SITE): assert local(loc.text).is_file(),loc.text
print(f'PASS: {len(urls)} canonical URLs; {count["BreadcrumbList"]} breadcrumb pages; {count["FAQ questions"]} visible FAQ entries; unique meta; JSON-LD; image sitemap; AI indexes')

# Confirmed commercial facts are visible and the catalogue stays enquiry-only.
for f in ('index.html','ugradnja-motora-za-kapije.html','motori-za-klizne-kapije.html','koliko-kosta-motor-za-kapiju.html','brza-procena.html'):
    txt = normal(' '.join(Page((ROOT/f).read_text()).visible))
    assert '550 €' in txt and '4 m zupčaste letve' in txt and '24 meseca' in txt, f
    assert 'fotoćelije' in txt.lower() and '2 daljinska upravljača' in txt, f
for f in ('index.html','kontakt.html','o-nama.html','brza-procena.html'):
    txt = normal(' '.join(Page((ROOT/f).read_text()).visible))
    assert '08–17 h' in txt and '1 sata' in txt, f
for u in urls:
    s=local(u).read_text()
    if 'Kupovina opreme ili ponuda sa ugradnjom. Garancija na opremu: 2 godine prema garantnim uslovima.' in s:
        assert 'Garancija na montažu koju izvrši Perić Sistemi: 24 meseca.' in s, u
print('PASS: confirmed package, installation warranty, response hours and catalogue consistency')

# Exact confirmed installation package prices, never the equipment-only price.
for f,pairs in {
    'index.html': [(550,640),(650,740),(850,940)],
    'brza-procena.html': [(550,640),(650,740),(850,940)],
    'koliko-kosta-motor-za-kapiju.html': [(550,640),(650,740),(850,940)],
    'oprema.html': [(550,640),(650,740),(850,940)],
    'nice-road-400.html': [(550,640)],
    'nice-robo-600.html': [(650,740)],
    'proizvod-nice-too3024.html': [(850,940)],
}.items():
    txt=normal(' '.join(Page((ROOT/f).read_text()).visible))
    for base,total in pairs:
        assert str(base)+' €' in txt and str(total)+' €' in txt and '90 €' in txt, f
        assert total == base+90
print('PASS: Nice package prices and BiDi Wi-Fi totals')

# Published G-BAT price belongs only to the confirmed 230 V variant, GSM is a starting surcharge.
for f in ('index.html','motori-za-dvokrilne-kapije.html','proizvod-genius-g-bat-300-324-faac.html','brza-procena.html','koliko-kosta-motor-za-kapiju.html','oprema.html','faac-automatika.html'):
    txt=normal(' '.join(Page((ROOT/f).read_text()).visible))
    for phrase in ('G-BAT 300','230 V','900 €','80 €','od 980 €','100 km od Kostolca'):
        assert phrase in txt,f'{f}: missing {phrase}'
for u in urls:
    page=Page(local(u).read_text())
    txt=normal(' '.join(page.visible))
    if re.search(r'\b(?:550|650|850|900)\s*€',txt):
        assert '100 km od Kostolca' in txt, u
for fn in ('llms.txt','llms-full.txt'):
    txt=(ROOT/fn).read_text()
    assert '100 km od Kostolca' in txt and 'od 980 €' in txt and 'Za veće udaljenosti cena je po dogovoru' in txt,fn
assert 'paket sa ugradnjom 900 €' not in (ROOT/'proizvod-genius-g-bat-400-424-faac.html').read_text()
print('PASS: G-BAT 300 (230 V), starting GSM surcharge and distance scope')
