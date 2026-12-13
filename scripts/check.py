"""Check published files without requesting remote links."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree as ET
import json
import unicodedata

site = Path(__file__).resolve().parents[1] / "_site"
links = set()
anchors = {}
problems = []
origin = "https://idoji.github.io"


def local_file(url):
    name = unicodedata.normalize("NFC", unquote(urlsplit(url).path)).lstrip("/")
    path = site / name
    return path / "index.html" if path.is_dir() else path


class InspectPage(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page
        self.url = origin + "/" + page.relative_to(site).as_posix()
        self.h1 = 0
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "h1":
            self.h1 += 1
        if "id" in attrs:
            if attrs["id"] in self.ids:
                problems.append(f"{self.page.name}: duplicate id {attrs['id']}")
            self.ids.add(attrs["id"])
        if tag == "img" and "alt" not in attrs:
            problems.append(f"{self.page}: missing alt")
        for attr in ("href", "src"):
            if attr not in attrs:
                continue
            url = urljoin(self.url, attrs[attr])
            parts = urlsplit(url)
            if parts.netloc == "idoji.github.io":
                links.add(url)
            elif attr == "src" or (tag == "link" and attrs.get("rel") in ("stylesheet", "preload")):
                problems.append(f"{self.page.name}: external asset {url}")


for page in site.rglob("*.html"):
    parser = InspectPage(page)
    parser.feed(page.read_text())
    parser.close()
    anchors[page] = parser.ids
    if parser.h1 != 1:
        problems.append(f"{page.name}: {parser.h1} h1 elements")

for page in site.rglob("*"):
    if page.is_file() and page.suffix in (".html", ".css", ".js", ".json", ".xml"):
        content = page.read_text().lower()
        for key in ("giscus", "goatcounter", "gc.zgo.at", "googletagmanager", "google-analytics", "byanko77", "example@gmail.com"):
            if key in content:
                problems.append(f"{page}: {key}")

for section in ("about", "biostatistics", "research", "programming", "ai-agents", "personal", "favorite-characters", "archive"):
    links.add(f"{origin}/{section}/")
index = json.loads((site / "search.json").read_text())
for item in index:
    links.add(urljoin(origin, item["url"]))
for item in ET.parse(site / "sitemap.xml").iterfind(".//{*}loc"):
    links.add(item.text)
feed = ET.parse(site / "feed.xml")
for item in feed.iterfind(".//{*}entry/{*}link"):
    links.add(item.attrib["href"])
for link in sorted(links):
    target = local_file(link)
    fragment = unquote(urlsplit(link).fragment)
    if not target.is_file() or (fragment and fragment not in anchors.get(target, set())):
        problems.append(f"Broken link: {link}")
if problems:
    raise SystemExit("\n".join(problems))
print(f"OK: {len(anchors)} HTML pages, {len(index)} search entries, {len(links)} internal URLs, feed and sitemap")
