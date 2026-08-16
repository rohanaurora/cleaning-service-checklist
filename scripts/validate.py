#!/usr/bin/env python3
"""Dependency-free validation for the static checklist repository."""
from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "index.html",
    "styles.css",
    "data.js",
    "script.js",
    "README.md",
    "LICENSE",
    "CONTRIBUTING.md",
    "robots.txt",
    "sitemap.xml",
]

class AuditParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.links: list[str] = []
        self.scripts: list[str] = []
        self.styles: list[str] = []
        self.h1 = 0
        self.range_labels = 0
        self.has_viewport = False
        self.has_skip_link = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = dict(attrs)
        if data.get("id"):
            self.ids.add(data["id"])
        if tag == "h1":
            self.h1 += 1
        if tag == "a" and data.get("href"):
            self.links.append(data["href"])
            if "skip-link" in (data.get("class") or ""):
                self.has_skip_link = True
        if tag == "script" and data.get("src"):
            self.scripts.append(data["src"])
        if tag == "link" and data.get("rel") == "stylesheet" and data.get("href"):
            self.styles.append(data["href"])
        if tag == "meta" and data.get("name") == "viewport":
            self.has_viewport = True
        if tag == "input" and data.get("type") == "range" and data.get("aria-label"):
            self.range_labels += 1


def fail(message: str, errors: list[str]) -> None:
    errors.append(message)


def main() -> int:
    errors: list[str] = []
    for name in REQUIRED:
        if not (ROOT / name).is_file():
            fail(f"Missing required file: {name}", errors)

    if errors:
        print(json.dumps({"ok": False, "errors": errors}, indent=2))
        return 1

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    data_js = (ROOT / "data.js").read_text(encoding="utf-8")
    script_js = (ROOT / "script.js").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")

    parser = AuditParser()
    parser.feed(html)

    if parser.h1 != 1:
        fail(f"Expected one H1, found {parser.h1}", errors)
    if not parser.has_viewport:
        fail("Missing viewport meta tag", errors)
    if not parser.has_skip_link:
        fail("Missing skip link", errors)
    if parser.range_labels != 1:
        fail("Condition slider must have an accessible label", errors)
    if "@media print" not in css:
        fail("Missing print stylesheet", errors)
    if "@media (max-width: 640px)" not in css:
        fail("Missing mobile breakpoint", errors)

    local_assets = parser.scripts + parser.styles
    for asset in local_assets:
        if asset.startswith(("http://", "https://", "//")):
            fail(f"External runtime dependency found: {asset}", errors)
        elif not (ROOT / asset).is_file():
            fail(f"Missing referenced asset: {asset}", errors)

    for href in parser.links:
        if href.startswith("#") and href[1:] not in parser.ids:
            fail(f"Broken fragment link: {href}", errors)

    required_data_signals = ["routine", "deep", "move", "groups", "beforeArrival", "addOns", "exclusions", "rules"]
    for signal in required_data_signals:
        if signal not in data_js:
            fail(f"Missing data signal: {signal}", errors)

    if data_js.count('area: "') < 4:
        fail("Expected at least four room groups", errors)
    if data_js.count('task: "') < 25:
        fail("Expected at least 25 room tasks", errors)
    if "addEventListener(\"input\", updateScore)" not in script_js:
        fail("Condition slider interaction is not wired", errors)
    if "window.print()" not in script_js:
        fail("Print control is not wired", errors)

    source_url = "https://altitudecleaningcrew.com/checklist"
    implementation_urls = [
        "https://tidyandbrightcleaningco.com/",
        "https://altitudecleaningcrew.com/",
        "https://shinygoclean.com/",
        "https://refinedservicesgroup.com/",
    ]
    for url in implementation_urls:
        link_pattern = re.compile(
            rf'<a\b(?=[^>]*href=["\']{re.escape(url)}["\'])(?=[^>]*target=["\']_blank["\'])(?=[^>]*rel=["\'][^"\']*noopener[^"\']*["\'])[^>]*>',
            re.IGNORECASE,
        )
        match = link_pattern.search(html)
        if not match:
            fail(f"Missing accessible external implementation link: {url}", errors)
        elif "nofollow" in match.group(0).lower():
            fail(f"Implementation link must not use nofollow: {url}", errors)

    if source_url not in html or source_url not in readme:
        fail("Original live checklist attribution must appear in page and README", errors)

    # Live-link verification is intentionally limited to the original source.
    live_status = None
    try:
        req = Request(source_url, headers={"User-Agent": "cleaning-service-checklist-validator/1.0"})
        with urlopen(req, timeout=15) as response:
            live_status = response.status
        if live_status != 200:
            fail(f"Original checklist returned HTTP {live_status}", errors)
    except URLError as exc:
        fail(f"Could not verify original checklist: {type(exc).__name__}", errors)

    result = {
        "ok": not errors,
        "errors": errors,
        "checks": {
            "required_files": len(REQUIRED),
            "h1_count": parser.h1,
            "internal_assets": local_assets,
            "room_groups": data_js.count('area: "'),
            "tasks": data_js.count('task: "'),
            "original_checklist_status": live_status,
            "external_runtime_dependencies": 0,
        },
    }
    print(json.dumps(result, indent=2))
    return 0 if not errors else 1

if __name__ == "__main__":
    sys.exit(main())
