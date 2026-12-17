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

    def open_collection(self, tagged=False):
        self.page.set_viewport_size({"width": 1440, "height": 920})
        self.open_session()
        self.items = [{"id": i, "source": "card", "type": "favorite"} for i in (2, 209, 197)]
        if tagged:
            self.items[0].update(tags=["tag1"], updatedAt="2026-09-10T00:00:00Z")
        self.tags = [{"id": "tag1", "name": "Trabajo", "color": "#ef1234", "order": 0}]
        self.pending[0].fulfill(headers={**CORS, "ETag": '"222"'}, json={
            "id": 999, "favoriteId": 222, "items": self.items, "customTags": self.tags,
        })
        self.assert_collection([2, 209, 197])

    def assert_collection(self, ids, *, confirmed=None):
        expect(self.page.locator("[class*=dragHandle]")).to_have_count(len(ids))
        links = self.page.locator("h3 a")
        expect(links).to_have_count(len(ids))
        for index, value in enumerate(ids):
            expect(links.nth(index)).to_have_attribute("href", f"/prompt/{value}")
        if confirmed is None:
            self.page.wait_for_function("ids => JSON.stringify(JSON.parse(localStorage.getItem('lscache-user_auth')).data.favorites.loves) === JSON.stringify(ids)", arg=ids)
        else:
            ids = confirmed
        auth = self.cache("user_auth")["data"]
        self.assertEqual(auth["favorites"]["loves"], ids)
        self.assertEqual([item["id"] for item in auth["items"]], ids)
        self.assertEqual(self.cache("myspace")["items"], auth["items"])

    def expect_validation(self):
        def validate(route):
            self.assertEqual(route.request.headers.get("if-none-match"), '"222"')
            route.fulfill(status=304, headers=CORS)
        self.page.route("**/api/myspace", validate, times=1)

    def test_drag_reload(self):
        page = self.page
        self.open_collection()
        self.expect_validation()
        handles = page.locator("[class*=dragHandle]")
        a, b = [handles.nth(i).bounding_box() for i in range(2)]
        with page.expect_request("**/favorites/myspace-order") as saved:
            page.route("**/favorites/myspace-order", lambda r: r.fulfill(headers=CORS, json={}))
            page.mouse.move(a["x"] + 6, a["y"] + 7)
            page.mouse.down()
            page.mouse.move(b["x"] + 6, b["y"] + 7, steps=15)
            page.mouse.up()
        self.assertEqual(saved.value.post_data_json["order"], [self.items[1], self.items[0], self.items[2]])
        page.wait_for_function("JSON.parse(localStorage.getItem('lscache-myspace')).items[0].id === 209")
        self.assert_collection([209, 2, 197])
        page.reload()
        self.wait_request(2)
        self.assert_collection([209, 2, 197])
        self.pending[1].fulfill(status=503, headers=CORS, json={})
        page.wait_for_load_state("networkidle")
        self.assert_collection([209, 2, 197])

    def test_tag_export(self):
        self.check_tag_export(delayed=True)

    def test_saved_tag_export(self):
        self.check_tag_export(delayed=False)

    def check_tag_export(self, delayed):
        page = self.page
        self.open_collection()
        self.expect_validation()
        saves = []
        page.route("**/favorites/custom-tags", lambda r: saves.append(r))
        page.route("**/users/me?*", lambda r: r.fulfill(headers=CORS, json={
            "username": "abc", "email": "test@example.com", "provider": "local",
        }))
        page.get_by_role("button", name="Asignar etiquetas", exact=True).first.click()
        page.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
        # Navigation closes the editor. Compare an already saved tag with an in-flight save.
        with page.expect_request("**/favorites/custom-tags"):
            page.locator('a[href="/user"]').first.click()
        export = page.get_by_role("button", name="Exportar datos")
        expect(export).to_be_visible()
        self.assertEqual(len(saves), 1)
        assignment = {"favorite_card_2": ["tag1"]}
        self.assertEqual(saves[0].request.post_data_json["customTags"],
                         {"definitions": self.tags, "itemTags": assignment})
        if not delayed:
            saves[0].fulfill(headers=CORS, json={})
            page.wait_for_function("JSON.parse(localStorage.getItem('lscache-user_auth')).data.items[0].tags?.includes('tag1')")
        with page.expect_download() as download:
            export.click()
            if delayed:
                saves[0].fulfill(headers=CORS, json={})
        exported = json.loads(download.value.path().read_bytes())
        self.assertEqual(exported["myspaceOrder"], [dict(self.items[0], tags=["tag1"]), *self.items[1:]])
        self.assertEqual(exported["customTags"], self.tags)
        self.assertEqual(self.cache("user_auth")["data"]["favorites"]["customTags"]["itemTags"], assignment)
        self.assertEqual(self.cache("myspace")["items"], exported["myspaceOrder"])
        self.assertEqual(len(self.pending), 1)

    def test_favorite_roundtrip(self):
        page = self.page
        self.open_collection()
        calls = []

        def patch(route):
            ops = route.request.post_data_json["loves"]
            calls.append(ops)
            adding = bool(ops["add"])
            route.fulfill(headers=CORS, json={"favoriteId": 222, "loves": [2, 209, 197] if adding else [209, 197],
                                             "commLoves": [], "added": self.items[:1] if adding else []})

        page.route("**/favorites/me", patch)
        page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.assert_collection([209, 197])
        page.get_by_text("Explorar", exact=True).first.click()
        favorite = page.locator('#favorites-section a[href="/prompt/2"]')
        card = page.locator('[role=button]:has(h3 a[href="/prompt/2"])')
        expect(card).to_be_visible()
        expect(favorite).to_have_count(0)
        card.get_by_role("button", name="Favoritos", exact=True).click()
        expect(favorite).to_be_visible()
        page.get_by_text("Mi colección", exact=True).first.click()
        self.assert_collection([2, 209, 197])
        self.assertEqual(calls, [{"add": [], "remove": [2]}, {"add": [2], "remove": []}])
        self.assertEqual(len(self.pending), 1)

    def test_favorite_rollback(self):
        page = self.page
        self.open_collection(tagged=True)
        saves = []
        page.route("**/favorites/me", lambda r: saves.append(r))
        page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.assert_collection([209, 197], confirmed=[2, 209, 197])
        self.assertEqual(len(saves), 1)
        saves[0].fulfill(status=503, headers=CORS, json={})
        self.assert_collection([2, 209, 197])
        self.assertEqual(self.cache("myspace")["items"], self.items)
        self.assertEqual(len(self.pending), 1)

    def test_two_tabs_do_not_refetch_or_restore_old_favorites(self):
        self.open_collection()
        peer = self.page.context.new_page()
        peer.goto(SITE + "/", wait_until="domcontentloaded")
        self.wait_request(2)
        handles = peer.locator("[class*=dragHandle]")
        expect(handles).to_have_count(3)
        self.page.route("**/favorites/me", lambda r: r.fulfill(headers=CORS, json={
            "favoriteId": 222, "loves": [209, 197], "commLoves": [], "added": [],
        }))
        self.page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        self.page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.assert_collection([209, 197])
        expect(handles).to_have_count(2)
        # An older background response on the second tab must not undo the storage event.
        self.pending[1].fulfill(headers=CORS, json={
            "id": 999, "favoriteId": 222, "items": self.items, "customTags": self.tags,
        })
        peer.wait_for_load_state("networkidle")
        expect(handles).to_have_count(2)
        self.assert_collection([209, 197])
        self.assertEqual(len(self.pending), 2)

    def test_switch_during_patch(self):
        self.open_collection()
        saves = []
        self.page.route("**/favorites/me", lambda r: saves.append(r))
        self.page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        self.page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.assert_collection([209, 197], confirmed=[2, 209, 197])
        peer = self.page.context.new_page()
        peer.goto(SITE + "/prompt/1", wait_until="domcontentloaded")
        self.wait_request(2)
        # Another tab signs in and publishes its snapshot before the old PATCH settles.
        other = {"id": 888, "favoriteId": 333, "items": self.items[1:2], "customTags": []}
        peer.evaluate("""data => {
            localStorage.setItem('auth_token', 'other.e30.test');
            localStorage.setItem('lscache-myspace', JSON.stringify(data));
            localStorage.setItem('lscache-user_auth', JSON.stringify({data}));
        }""", other)
        expect(self.page.locator("[class*=dragHandle]")).to_have_count(1)
        self.assertTrue(self.page.evaluate("window.dispatchEvent(new Event('beforeunload', {cancelable:true}))"))
        self.pending[1].fulfill(headers=CORS, json={"id": 999, "favoriteId": 222, "items": self.items})
        saves[0].fulfill(headers=CORS, json={"favoriteId": 222, "loves": [209, 197], "commLoves": [], "added": []})
        self.page.wait_for_load_state("networkidle")
        self.assertEqual(self.cache("myspace"), other)
        self.assertEqual(self.cache("user_auth")["data"], other)
        self.assertEqual(len(self.pending), 2)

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
