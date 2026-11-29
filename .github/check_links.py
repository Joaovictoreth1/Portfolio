from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.anchors = set()
        self.links = []
        self.feed(path.read_text(encoding="utf-8-sig"))

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if not value:
                continue
            if name == "id" or (tag == "a" and name == "name"):
                self.anchors.add(value)
            if name in {"href", "src", "poster", "action"}:
                self.links.append((self.getpos()[0], value))


def main():
    root = Path(__file__).resolve().parents[1]
    pages = {path: Page(path) for path in sorted(root.rglob("*.html"))}
    if not pages:
        raise SystemExit("No HTML files found")

    failures = []
    for source, page in pages.items():
        for line, link in page.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            path = unquote(url.path)
            target = ((root / path.lstrip("/")) if path.startswith("/") else source.parent / path)
            target = target.resolve() if path else source
            if target.is_dir():
                target = (target / "index.html").resolve()
            location = f"{source.relative_to(root)}:{line}"
            if not target.is_relative_to(root) or not target.is_file():
                failures.append(f"{location}: missing local target {link}")
            elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].anchors:
                failures.append(f"{location}: missing local anchor {link}")

    if failures:
        raise SystemExit("\n".join(failures))
    print(f"Local links OK ({len(pages)} HTML files)")


if __name__ == "__main__":
    main()
