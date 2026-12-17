"""Run python scripts/checkSpaceSync.py after a single-locale Spanish build.

Two Chrome storage partitions share a replacement-style mock API. The page and
all assets come from BUILD_DIR (default build). No live traffic or credentials.
"""
import re
import time
import unittest
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

import checkPromptPages as cp
from checkPromptPages import CORS, SITE


class SpaceSync(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(channel="chrome")
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.ids = [2, 209, 197]
        self.assignments = {}
        self.tags = [{"id": "tag1", "name": "Trabajo", "color": "#ef1234", "order": 0}]
        self.reads = []
        self.writes = []
        self.fail_reads = False
        self.a = self.device("A")
        self.b = self.device("B")
        self.assertEqual(self.reads, [None, None])

    def tearDown(self):
        print(f"{self._testMethodName}: GET validators={self.reads}, PATCH={self.writes}, "
              f"ids={self.ids}, tags={self.assignments}", flush=True)

    def device(self, name):
        fixture = cp.PromptPages()
        fixture.fail_cards = False
        context = self.browser.new_context(viewport={"width": 1440, "height": 920}, service_workers="block")
        self.addCleanup(context.close)
        page = context.new_page()
        page.context.route("**/*", lambda route: self.serve(fixture, route))
        page.set_default_timeout(6000)
        page.add_init_script(f"localStorage.setItem('auth_token','{name}.e30.test')")
        page.clock.install()
        page.goto(SITE + "/", wait_until="networkidle")
        fixture.page = page
        fixture.assert_collection(self.ids)
        return fixture

    def serve(self, fixture, route):
        req = route.request
        url = urlsplit(req.url)
        if url.netloc != "api.newzone.top" or req.method == "OPTIONS":
            return fixture.serve(route)
        if url.path == "/api/myspace":
            validator = req.headers.get("if-none-match")
            self.reads.append(validator)
            if self.fail_reads:
                return route.fulfill(status=503, headers=CORS, json={})
            etag = f'"v{len(self.writes)}"'
            headers = {**CORS, "ETag": etag}
            if validator == etag:
                return route.fulfill(status=304, headers=headers)
            items = [{"id": i, "source": "card", "type": "favorite",
                      "tags": self.assignments.get(f"favorite_card_{i}", [])} for i in self.ids]
            # Real /myspace responses can omit the top-level user id.
            return route.fulfill(headers=headers, json={"favoriteId": 222, "items": items, "customTags": self.tags})
        if url.path == "/api/favorites/custom-tags":
            tags = req.post_data_json["customTags"]
            self.assignments = tags["itemTags"]
            self.tags = tags["definitions"]
        elif url.path == "/api/favorites/myspace-order":
            self.ids = [item["id"] for item in req.post_data_json["order"]]
        elif url.path == "/api/favorites/me":
            self.ids = [i for i in self.ids if i not in req.post_data_json["loves"]["remove"]]
            self.writes.append("remove")
            return route.fulfill(headers=CORS, json={"favoriteId": 222, "loves": self.ids, "commLoves": [], "added": []})
        else:
            return route.abort()
        self.writes.append(url.path.split("/")[-1])
        route.fulfill(headers=CORS, json={})

    @staticmethod
    def tag(page, index):
        page.get_by_role("button", name="Asignar etiquetas", exact=True).nth(index).click()
        page.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
        with page.expect_response("**/favorites/custom-tags"):
            page.mouse.click(10, 480)
        page.wait_for_load_state("networkidle")

    def test_stale_tag(self):
        self.tag(self.a.page, 1)
        self.tag(self.b.page, 2)
        expected = {"favorite_card_209": ["tag1"], "favorite_card_197": ["tag1"]}
        self.assertEqual(self.assignments, expected)
        self.assertEqual(self.writes, ["custom-tags"] * 2)
        self.assertEqual(self.reads[2:], ['"v0"'] * 2)
        self.b.assert_collection(self.ids)
        self.assertEqual(self.b.cache("user_auth")["data"]["favorites"]["customTags"]["itemTags"], expected)
        expect(self.b.page.locator('[aria-label="Asignar etiquetas"] .anticon[style*=tag-selected]')).to_have_count(2)
        self.a.page.reload(wait_until="networkidle")
        self.assertEqual(self.a.cache("user_auth")["data"]["favorites"]["customTags"]["itemTags"], expected)

    @staticmethod
    def drag(page, index):
        handles = page.locator("[class*=dragHandle]")
        start, end = [handles.nth(i).bounding_box() for i in (index, index + 1)]
        page.mouse.move(start["x"] + 6, start["y"] + 7)
        page.mouse.down()
        page.mouse.move(end["x"] + 6, end["y"] + 7, steps=15)
        with page.expect_response(re.compile(r"/api/(myspace|favorites/myspace-order)$")):
            page.mouse.up()
        page.wait_for_load_state("networkidle")

    def test_stale_order(self):
        with self.a.page.expect_response("**/favorites/myspace-order"):
            self.drag(self.a.page, 0)
        self.assertEqual(self.ids, [209, 2, 197])
        self.drag(self.b.page, 1)
        expect(self.b.page.get_by_text("Se cargaron los cambios de otro dispositivo. Vuelve a intentarlo.")).to_be_visible()
        self.assertEqual(self.writes, ["myspace-order"])
        self.assertEqual(self.reads[2:], ['"v0"'] * 2)
        self.b.assert_collection([209, 2, 197])

    def test_no_blind_overwrite(self):
        self.fail_reads = True
        self.drag(self.b.page, 0)
        self.assertEqual(self.writes, [])
        self.assertEqual(self.reads[2:], ['"v0"'])
        self.b.assert_collection([2, 209, 197])

    def test_deferred_resume(self):
        peer = self.b.page
        peer.get_by_role("button", name="Asignar etiquetas", exact=True).first.click()
        expect(peer.locator(".ant-dropdown:visible")).to_be_visible()
        peer.evaluate("window.dispatchEvent(new Event('focus'))")
        peer.clock.fast_forward(20000)
        self.assertEqual(len(self.reads), 2)
        with peer.expect_response("**/api/myspace") as response:
            peer.mouse.click(10, 480)
        self.assertEqual(response.value.status, 304)
        self.assertEqual(self.writes, [])
        self.assertEqual(len(self.reads), 3)

    def test_pending_favorite_defers_focus(self):
        page = self.a.page
        delayed = []
        page.route("**/favorites/me", lambda route: delayed.append(route))
        page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        with page.expect_request("**/favorites/me"):
            page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.a.assert_collection([209, 197])
        page.evaluate("window.dispatchEvent(new Event('focus'))")
        page.clock.fast_forward(20000)
        self.assertEqual(len(self.reads), 2)
        with page.expect_response("**/api/myspace"):
            delayed[0].fulfill(status=503, headers=CORS, json={})
        self.a.assert_collection([2, 209, 197])
        self.assertEqual(len(self.reads), 3)

    def test_native_focus(self):
        peer = self.b.page
        # Playwright normally forces all tabs to remain focused, even after bring_to_front().
        cdp = peer.context.new_cdp_session(peer)
        cdp.send("Emulation.setFocusEmulationEnabled", {"enabled": False})
        peer.evaluate("window.addEventListener('focus', e => window.nativeFocus = e.isTrusted)")
        peer.context.new_page()
        self.assertFalse(peer.evaluate("document.hasFocus()"))
        self.ids.remove(2)
        self.writes.append("remote-remove")
        with peer.expect_response("**/api/myspace") as response:
            peer.bring_to_front()
        self.assertTrue(peer.evaluate("window.nativeFocus"))
        self.assertEqual(response.value.status, 200)
        expect(peer.locator("[class*=dragHandle]")).to_have_count(2, timeout=3000)
        self.b.assert_collection([209, 197])
        self.assertEqual(self.reads[2:], ['"v0"'])

    def test_resume(self):
        page = self.a.page
        page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.a.assert_collection([209, 197])
        peer = self.b.page
        self.b.assert_collection([2, 209, 197])
        self.assertEqual(len(self.reads), 2)
        for version in (0, 1):
            # A burst of paired browser events should trigger one conditional GET.
            start = time.monotonic()
            peer.evaluate("""() => {
                for (let i = 0; i < 10; i++) {
                    document.dispatchEvent(new Event('visibilitychange'));
                    window.dispatchEvent(new Event('focus'));
                }
            }""")
            expect(peer.locator("[class*=dragHandle]")).to_have_count(2, timeout=3000)
            if version == 0:
                print(f"Resume to visible removal: {(time.monotonic() - start) * 1000:.0f} ms")
            self.b.assert_collection([209, 197])
            peer.wait_for_load_state("networkidle")
            peer.evaluate("window.dispatchEvent(new Event('focus'))")
            peer.clock.fast_forward(60000)
            peer.wait_for_load_state("networkidle")
            self.assertEqual(self.reads, [None, None, '"v0"', '"v1"'][:3 + version])


if __name__ == "__main__":
    unittest.main(verbosity=2)
