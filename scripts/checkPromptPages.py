"""Run after a Spanish single-locale build with a real community snapshot.

    yarn build --locale es
    python scripts/checkPromptPages.py

Requires Python Playwright and Chrome. No server, real credentials or live API.
"""
import json
import os
import time
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

BUILD = Path(os.getenv("BUILD_DIR", "build")).resolve()
SITE = "https://www.aishort.top"
CORS = {"Access-Control-Allow-Origin": SITE, "Access-Control-Allow-Headers": "Authorization, If-None-Match, Content-Type",
        "Access-Control-Expose-Headers": "ETag", "Access-Control-Allow-Methods": "GET, PATCH"}
EMPTY = {"data": [], "meta": {"pagination": {"total": 0}}}


class PromptPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(channel="chrome")
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        context = self.browser.new_context(viewport={"width": 360, "height": 800}, service_workers="block")
        self.addCleanup(context.close)
        self.page = context.new_page()
        self.page.set_default_timeout(10000)
        self.pending = []
        self.queries = []
        self.fail_list = False
        self.fail_cards = False
        self.blocked = 0
        context.route("**/*", self.serve)

    def serve(self, route):
        url = urlsplit(route.request.url)
        if url.netloc == "api.newzone.top":
            if route.request.method == "OPTIONS":
                return route.fulfill(headers=CORS)
            if url.path == "/api/myspace":
                self.pending.append(route)
                return
            if url.path == "/api/favorites/me":
                ids = route.request.post_data_json["loves"]["add"]
                added = [{"id": i, "source": "card", "type": "favorite"} for i in ids]
                return route.fulfill(headers=CORS, json={"favoriteId": 222, "loves": ids, "commLoves": [], "added": added})
            if url.path == "/api/userprompts":
                self.queries.append(parse_qs(url.query).get("filters[$or][0][description][$containsi]", [None])[0])
                return route.fulfill(headers=CORS, status=503 if self.fail_list else 200, json=EMPTY)
        if url.netloc == "www.aishort.top":
            file = (BUILD / url.path.lstrip("/")).resolve()
            if file.is_dir():
                file /= "index.html"
            if BUILD in file.parents and file.is_file():
                if self.fail_cards and file.suffix == ".js" and b'[{"es":{"title":' in file.read_bytes()[:512]:
                    self.blocked += 1
                    return route.abort()
                return route.fulfill(path=file)
        route.abort()

    def test_prompt_metadata(self):
        urls = {e.text for e in ElementTree.parse(BUILD / "sitemap.xml").iterfind(".//{*}loc")}
        url = SITE + "/prompt/1"
        self.assertIn(url, urls)
        self.page.goto(url)
        self.assertEqual(self.page.locator("html").get_attribute("lang"), "es")
        self.page.wait_for_load_state("networkidle")
        expect(self.page.locator("link[hreflang]")).to_have_count(2)
        for selector, attr in [('link[rel=canonical]', 'href'), ('meta[property="og:url"]', 'content'),
                               ('link[hreflang=es]', 'href'), ('link[hreflang=x-default]', 'href')]:
            self.assertEqual(self.page.locator(selector).get_attribute(attr), url)
        graph = json.loads(self.page.locator('script[type="application/ld+json"]').text_content())["@graph"]
        self.assertEqual(graph[0]["url"], url)
        self.assertEqual(graph[0]["mainEntityOfPage"]["@id"], url)
        self.assertEqual(graph[-1]["itemListElement"][-1]["item"], url)

    def test_community_deep_link(self):
        self.fail_list = True
        self.page.goto(SITE + "/community-prompts?name=test")
        retry = self.page.get_by_text("Reintentar", exact=True)
        expect(retry).to_be_visible()
        self.assertEqual(self.queries, ["test"])
        expect(self.page.locator(".ant-pagination-item")).to_have_count(0)
        self.fail_list = False
        retry.click()
        expect(self.page.get_by_text("No se encontraron prompts coincidentes")).to_be_visible()
        self.assertEqual(self.queries, ["test", "test"])

    def test_search_navigation(self):
        self.page.goto(SITE + "/community-prompts?name=test")
        field = self.page.locator("#searchbar")
        empty = self.page.get_by_text("No se encontraron prompts coincidentes")
        expect(empty).to_be_visible()
        boundary = "a" * 99 + "😀"
        field.fill(boundary + "extra")
        with self.page.expect_request("**/api/userprompts?*"):
            field.press("Enter")
        expect(empty).to_be_visible()
        self.page.wait_for_load_state("networkidle")
        self.assertEqual(self.queries, ["test", boundary])
        self.page.go_back()
        expect(field).to_have_value("test")
        self.page.go_forward()
        expect(field).to_have_value(boundary + "extra")
        self.fail_list = True
        field.fill("")
        expect(self.page.locator(".ant-pagination-item").first).to_be_visible()

    def test_scroll_uses_chinese_fallback(self):
        self.fail_cards = True
        self.page.goto(SITE + "/", wait_until="networkidle")
        links = self.page.locator("h3 a")
        expect(links).to_have_count(8)
        self.page.mouse.wheel(0, 30000)
        expect(links).to_have_count(20)
        self.assertGreater(self.blocked, 0)
        cards = json.loads(Path("src/data/prompt_zh-Hans.json").read_bytes())
        titles = {f"/prompt/{c['id']}": c["zh-Hans"]["title"] for c in cards}
        for link in links.all()[8:]:
            self.assertEqual(link.text_content().strip(), titles[link.get_attribute("href")].strip())

    def test_localized_search_retry(self):
        self.fail_cards = True
        self.page.goto(SITE + "/?name=Traductor")
        retry = self.page.get_by_text("Reintentar", exact=True)
        expect(retry).to_be_visible()
        self.assertGreater(self.blocked, 0)
        self.assertEqual(self.queries, [])
        self.fail_cards = False
        retry.click()
        expect(self.page.get_by_text("Traducción o modificación al inglés", exact=True).first).to_be_visible()
        self.assertEqual(self.queries, [])

    def open_session(self):
        self.page.add_init_script("localStorage.setItem('auth_token','test.e30.test')")
        self.page.goto(SITE + "/")
        self.wait_request(1)

    def wait_request(self, count):
        deadline = time.monotonic() + 20
        while len(self.pending) < count and time.monotonic() < deadline:
            self.page.wait_for_timeout(50)
        self.assertEqual(len(self.pending), count)

    def respond(self, index, favorite):
        self.pending[index].fulfill(headers={**CORS, "ETag": f'"{favorite}"'},
                                    json={"favoriteId": favorite, "items": [], "customTags": []})

    def cache(self, key):
        return self.page.evaluate("k => JSON.parse(localStorage.getItem('lscache-' + k))", key)

    def test_myspace_timeout(self):
        self.open_session()
        self.wait_request(2)
        self.respond(1, 222)
        self.page.wait_for_function("JSON.parse(localStorage.getItem('lscache-user_auth'))?.data.favoriteId === 222")
        self.respond(0, 111)
        self.page.wait_for_load_state("networkidle")
        self.assertEqual(self.cache("myspace")["favoriteId"], 222)
        self.assertEqual(self.cache("myspace_etag"), '"222"')

    def test_cached_session(self):
        self.open_session()
        self.respond(0, 222)
        self.page.wait_for_function("localStorage.getItem('lscache-user_auth')")
        for i, status in enumerate([304, 503], 1):
            self.page.reload()
            self.wait_request(i + 1)
            self.assertEqual(self.pending[i].request.headers.get("if-none-match"), '"222"')
            self.pending[i].fulfill(status=status, headers=CORS)
            self.page.wait_for_load_state("networkidle")
            self.assertEqual(self.cache("user_auth")["data"]["favoriteId"], 222)
            self.assertEqual(self.cache("myspace")["favoriteId"], 222)

        self.page.reload()
        self.wait_request(4)
        self.page.get_by_role("button", name="Favoritos", exact=True).first.click()
        self.page.wait_for_function("JSON.parse(localStorage.getItem('lscache-myspace')).items.length === 1")
        self.respond(3, 111)
        self.page.wait_for_load_state("networkidle")
        self.assertEqual(self.cache("myspace")["favoriteId"], 222)
        self.assertEqual(len(self.cache("myspace")["items"]), 1)
        self.assertEqual(self.cache("myspace")["items"], self.cache("user_auth")["data"]["items"])

    def test_session_change(self):
        self.open_session()
        self.page.evaluate("localStorage.setItem('auth_token','other.e30.test')")
        self.pending[0].fulfill(status=401, headers=CORS)
        self.page.wait_for_load_state("networkidle")
        self.assertEqual(self.page.evaluate("localStorage.getItem('auth_token')"), "other.e30.test")
        self.assertIsNone(self.cache("myspace"))

    def test_logout(self):
        self.open_session()
        self.page.evaluate("localStorage.removeItem('auth_token')")
        self.respond(0, 111)
        self.page.wait_for_load_state("networkidle")
        self.assertIsNone(self.cache("myspace"))
        self.assertIsNone(self.cache("user_auth"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
