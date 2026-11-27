"""Check rendered HTTP responses: python3 scripts/verify-seo.py http://localhost:3100."""
import json
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from struct import unpack
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree

preview = sys.argv[1].rstrip("/")
origin = "https://www.justshivamm.in"
namespace = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


def fetch(path):
    try:
        with urlopen(preview + path, timeout=20) as response:
            assert response.url == preview + path, response.url
            return response.status, response.headers, response.read()
    except HTTPError as error:
        return error.code, error.headers, error.read()


class Document(HTMLParser):
    def __init__(self, data):
        super().__init__()
        self.tags = {}
        self.content = {}
        self.capture = None
        self.feed(data.decode())

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        self.tags.setdefault(tag, []).append(attributes)
        if tag in {"title", "h1"} or (tag == "script" and attributes.get("type") == "application/ld+json"):
            self.capture = tag
            self.content.setdefault(tag, []).append("")

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def handle_data(self, data):
        if self.capture:
            self.content[self.capture][-1] += data

    def meta(self, key):
        return [tag.get("content") for tag in self.tags.get("meta", [])
                if key in (tag.get("name"), tag.get("property"))]


status, headers, body = fetch("/robots.txt")
assert status == 200 and headers.get_content_type() == "text/plain"
assert set(body.decode().splitlines()) - {""} == {
    "User-Agent: *", "Allow: /", f"Sitemap: {origin}/sitemap.xml"
}

status, headers, body = fetch("/sitemap.xml")
assert status == 200 and headers.get_content_type() in {"application/xml", "text/xml"}
root = ElementTree.fromstring(body)
assert root.tag == namespace + "urlset"
urls = [loc.text for loc in root.findall(f"{namespace}url/{namespace}loc")]
assert len(urls) == len(set(urls)) and origin + "/" in urls

titles, descriptions, images, project_paths = set(), set(), set(), set()
for url in urls:
    parts = urlsplit(url)
    assert url == origin + parts.path and re.fullmatch(r"/(?:projects/[a-z0-9-]+)?", parts.path), url
    status, headers, body = fetch(parts.path)
    assert status == 200 and "noindex" not in headers.get("X-Robots-Tag", "").lower(), url
    doc = Document(body)
    assert len(doc.content["h1"]) == 1
    canonical, = (tag["href"] for tag in doc.tags["link"] if tag.get("rel") == "canonical")
    assert (canonical + "/" if canonical == origin else canonical) == url
    assert all("noindex" not in value.lower() for value in doc.meta("robots") + doc.meta("googlebot"))
    title, = doc.content["title"]
    description, = doc.meta("description")
    assert title and description and title not in titles and description not in descriptions
    titles.add(title)
    descriptions.add(description)
    og_url, = doc.meta("og:url")
    assert (og_url + "/" if og_url == origin else og_url) == url
    assert doc.meta("og:title") == doc.meta("twitter:title") == [title]
    assert doc.meta("og:description") == doc.meta("twitter:description") == [description]
    assert doc.meta("twitter:card") == ["summary_large_image"]
    og_image, = doc.meta("og:image")
    assert og_image.startswith(origin + "/social/") and doc.meta("twitter:image") == [og_image]
    assert og_image not in images
    images.add(og_image)
    status, headers, data = fetch(urlsplit(og_image).path)
    assert status == 200 and headers.get_content_type() == "image/png"
    assert data.startswith(b"\x89PNG\r\n\x1a\n") and unpack(">II", data[16:24]) == (1200, 630)
    if parts.path == "/":
        schema, = map(json.loads, doc.content["script"])
        person = schema["mainEntity"]
        assert schema["@type"] == "ProfilePage" and schema["url"] == person["url"] == url
        assert person["@type"] == "Person" and person["name"].upper() in doc.content["h1"][0]
        assert person["jobTitle"].encode() in body
        hrefs = {a.get("href") for a in doc.tags["a"]}
        assert set(person["sameAs"]).issubset(hrefs)
        assert b"programming languages" in body
        project_paths = {path for path in hrefs if path and path.startswith("/projects/")}
        preloads = Counter(tag.get("as") for tag in doc.tags["link"] if tag.get("rel") == "preload")
        assert preloads["image"] == 0 and preloads["font"] <= 1
        print("Homepage preloads:", dict(preloads))
    else:
        assert b"Problem and audience" in body and b"Scope and limitations" in body
        assert any(a.get("href", "").startswith("https://github.com/") for a in doc.tags["a"])
    print(f"200 {parts.path} — canonical, unique metadata and PNG verified")

assert project_paths == {urlsplit(url).path for url in urls if url != origin + "/"}
assert project_paths
for missing in ("/missing-seo-check", "/projects/missing-seo-check", "/social/missing-seo-check"):
    assert fetch(missing)[0] == 404, missing
print("Robots, sitemap, profile JSON-LD, internal links and 404 checks passed.")
