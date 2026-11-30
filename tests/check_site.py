"""Dependency-free static QA. Run from repository root."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json
import struct
import zlib
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://jack-cloud.vercel.app/"
class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.h1 = 0
        self.canonical = []
        self.meta = {}
        self.labels = []
        self.jsonld = []
        self.in_json = False
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag == "h1": self.h1 += 1
        if tag == "link" and a.get("rel") == "canonical": self.canonical.append(a.get("href"))
        if tag == "meta": self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "label" and "for" in a: self.labels.append(a["for"])
        if tag == "script" and a.get("type") == "application/ld+json": self.in_json = True
        if tag in ("a", "link", "img", "script"):
            u = a.get("href") or a.get("src")
            if u: self.links.append(u)
    def handle_endtag(self, tag):
        if tag == "script": self.in_json = False
    def handle_data(self, data):
        if self.in_json: self.jsonld.append(json.loads(data))

pages = {p.name: Page(p.read_text(encoding="utf-8")) for p in ROOT.glob("*.html") if p.name != "404.html"}
ns = {"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
locations = {e.text for e in ET.parse(ROOT/"sitemap.xml").findall(".//s:loc", ns)}
assert locations == {ORIGIN + ("" if name == "index.html" else name) for name in pages}
for name, p in pages.items():
    assert p.h1 == 1, name
    assert len(p.ids) == len(set(p.ids)), name
    assert p.canonical == [ORIGIN + ("" if name == "index.html" else name)], name
    assert p.meta.get("description") and p.meta.get("og:image") == ORIGIN+"cloudyy-social.png", name
    assert p.jsonld and all(isinstance(x,dict) for x in p.jsonld), name
    assert all(x in p.ids for x in p.labels), name
    for link in p.links:
        u = urlsplit(link)
        if u.scheme or u.netloc: continue
        target = unquote(u.path).removeprefix("./").lstrip("/") or ("index.html" if u.path else name)
        assert (ROOT/target).is_file(), (name, link)
        if u.fragment and target in pages:
            assert unquote(u.fragment) in pages[target].ids, (name, link)
png=(ROOT/"cloudyy-social.png").read_bytes()
assert png[:8] == b"\x89PNG\r\n\x1a\n"
assert struct.unpack(">II", png[16:24]) == (1200,630)
i=8; data=[]
while i < len(png):
    n=struct.unpack(">I",png[i:i+4])[0]; kind=png[i+4:i+8]; payload=png[i+8:i+8+n]
    assert zlib.crc32(kind+payload)&0xffffffff == struct.unpack(">I",png[i+8+n:i+12+n])[0]
    if kind == b"IDAT": data.append(payload)
    i += n+12
assert len(zlib.decompress(b"".join(data))) == 630*(600+1)
assert ORIGIN+"sitemap.xml" in (ROOT/"robots.txt").read_text()
print(f"PASS: {len(pages)} pages, internal links, metadata, sitemap and PNG")
