"""Run after a full phased build. Requires Python Playwright and Chrome.

python scripts/checkLocaleBuild.py build [--before path/to/previous/build]
"""
import argparse
import hashlib
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

from benchmarkHome import serve

DEFAULT, LOCALES = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {defaultLocale, locales} from './scripts/i18nLocales.mjs'; console.log(JSON.stringify([defaultLocale, locales]))"
]))


def prefix(locale):
    return "" if locale == DEFAULT else locale


def inventory(root, check):
    sizes = Counter()
    seen = {}
    chunks = {}
    for file in root.rglob("*"):
        if not file.is_file():
            continue
        data = file.read_bytes()
        sizes["files"] += 1
        sizes["bytes"] += len(data)
        digest = hashlib.sha256(data).digest()
        first = file.relative_to(root).parts[0]
        locale = first if first in LOCALES else DEFAULT
        owners = seen.setdefault(digest, set())
        if owners and locale not in owners:
            sizes["crossLocaleCopies"] += 1
            sizes["crossLocaleBytes"] += len(data)
        owners.add(locale)
        if file.suffix == ".js":
            sizes["jsBytes"] += len(data)
            # Rspack emits the localized array in a JSON.parse call.
            match = re.search(rb'\[{"([a-zA-Z-]+)":{"title":', data[:512])
            if match:
                lang = match[1].decode()
                chunks.setdefault(file.parent, []).append(lang)
                sizes["promptChunks"] += 1
                sizes["promptBytes"] += len(data)
    if check:
        assert sizes["files"] <= 20000, sizes
        for locale in LOCALES:
            langs = chunks.get(root / prefix(locale) / "assets/js", [])
            assert sorted(langs) == sorted({locale, "zh-Hans"}), (locale, langs)
    return dict(sizes)


def sitemap(root):
    urls = [e.text for e in ElementTree.parse(root / "sitemap.xml").iterfind(".//{*}loc")]
    assert len(set(urls)) == len(urls)
    return set(urls)


def check_shards(root, urls):
    ids = set()
    sources = list(Path("src/data/community").glob("shard-*.json"))
    assert len(list((root / "community-data").glob("*.json"))) == 3 * len(sources)
    for source in sources:
        bucket = source.stem.removeprefix("shard-")
        original = json.loads(source.read_bytes())
        assert original == json.loads((root / "community-data" / f"{bucket}.json").read_bytes())
        ids.update(original)
        for locale in ("zh-Hans", "zh-Hant"):
            localized = json.loads((root / "community-data" / f"{locale}-{bucket}.json").read_bytes())
            assert localized.keys() == original.keys()
    assert ids and ids == {u.split("?id=")[1] for u in urls if "/community-prompt?id=" in u}
    return len(ids)


def check_home(browser, origin, locale, urls):
    path = f"/{locale}" if locale != DEFAULT else ""
    cards = json.loads(Path(f"src/data/prompt_{locale}.json").read_bytes())
    titles = {f"{path}/prompt/{row['id']}": row[locale]["title"] for row in cards}
    assert titles.keys() <= urls
    with browser.new_context(viewport={"width": 360, "height": 800}, service_workers="block") as context:
        page = context.new_page()
        page.set_default_timeout(10000)
        session = context.new_cdp_session(page)
        session.send("Network.enable")
        session.send("Network.setBlockedURLs", {"urls": ["https://*"]})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(r.url) if r.url.startswith(origin) and r.status >= 400 else None)
        home = origin + path + "/"
        page.goto(home)
        page.wait_for_selector("html[data-auth-ready]", state="attached")
        links = page.locator("h3 a")
        expect(links).to_have_count(8)
        page.mouse.wheel(0, 30000)
        expect(links).to_have_count(20)
        rows = links.evaluate_all("els => els.map(e => [e.pathname, e.textContent.trim()])")
        visible = {route for route, _ in rows}
        assert len(visible) == 20
        for route, title in rows:
            assert title == titles[route].strip(), (locale, route, title, titles[route])
        # A first-page card could match the SSR HTML even if search never ran.
        route, title = next((url, text) for url, text in titles.items() if url not in visible)
        page.goto(home + "?" + urlencode({"name": title}))
        expect(page.locator("#searchbar")).to_have_value(title)
        expect(page.locator(f'h3 a[href="{route}"]')).to_have_text(title)
        assert not errors, errors
        print(locale, "OK")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("build", type=Path)
    parser.add_argument("--before", type=Path)
    args = parser.parse_args()
    root = args.build
    if args.before:
        print("before", inventory(args.before, False))
        assert sitemap(root) == sitemap(args.before)
        for file in (args.before / "community-data").glob("*.json"):
            assert file.read_bytes() == (root / "community-data" / file.name).read_bytes(), file
    print("after", inventory(root, True))
    urls = sitemap(root)
    print(len(urls), "URLs,", check_shards(root, urls), "community IDs")
    paths = {urlsplit(u).path for u in urls}
    with sync_playwright() as pw, serve(root) as origin:
        browser = pw.chromium.launch(channel="chrome")
        for locale in LOCALES:
            check_home(browser, origin, locale, paths)
        browser.close()
