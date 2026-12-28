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

    def device(self, name, **options):
        fixture = cp.PromptPages()
        fixture.fail_cards = False
        options.setdefault("viewport", {"width": 1440, "height": 920})
        context = self.browser.new_context(service_workers="block", **options)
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
            ops = req.post_data_json["loves"]
            self.ids = ops["add"] + [i for i in self.ids if i not in ops["remove"] + ops["add"]]
            self.writes.append("add" if ops["add"] else "remove")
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

    def test_same_order(self):
        with self.a.page.expect_response("**/favorites/myspace-order"):
            self.drag(self.a.page, 0)
        self.drag(self.b.page, 0)
        expect(self.b.page.get_by_text("Orden guardado", exact=True)).to_be_visible()
        self.b.assert_collection([209, 2, 197])
        self.assertEqual(self.writes, ["myspace-order"])

    def test_same_tag(self):
        self.tag(self.a.page, 1)
        page = self.b.page
        page.get_by_role("button", name="Asignar etiquetas", exact=True).nth(1).click()
        page.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
        page.evaluate("window.dispatchEvent(new Event('focus'))")
        with page.expect_response("**/api/myspace"):
            page.mouse.click(10, 480)
        page.wait_for_load_state("networkidle")
        page.wait_for_function("JSON.parse(localStorage.getItem('lscache-user_auth')).data.items[1].tags?.includes('tag1')")
        self.assertEqual(self.b.cache("user_auth")["data"]["items"][1]["tags"], ["tag1"])
        self.assertEqual(self.writes, ["custom-tags"])
        self.assertEqual(len(self.reads), 4)

        with page.expect_response("**/api/myspace") as response:
            page.evaluate("window.dispatchEvent(new Event('focus'))")
        self.assertEqual(self.reads[-1], '"v1"')
        self.assertEqual(response.value.status, 304)

    def test_tag_draft(self):
        page = self.a.page
        peer = page.context.new_page()
        peer.goto(SITE + "/", wait_until="networkidle")
        manage = page.get_by_role("button", name="Administrar etiquetas", exact=True)
        manage.click()
        modal = page.locator(".ant-modal:visible")
        fields = modal.locator("input")
        fields.nth(1).fill("Unsaved rename")
        fields.first.fill("Unsaved new")
        peer.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        peer.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.a.assert_collection([209, 197])
        expect(fields.first).to_have_value("Unsaved new")
        expect(fields.nth(1)).to_have_value("Unsaved rename")
        self.tags[0]["name"] = "Remote"
        self.writes.append("remote-rename")
        modal.locator(".ant-modal-footer .ant-btn-primary").click()
        expect(page.locator(".ant-message-error")).to_be_visible()
        expect(fields.first).to_have_value("Unsaved new")
        expect(fields.nth(1)).to_have_value("Unsaved rename")
        self.assertEqual(self.writes, ["remove", "remote-rename"])
        modal.locator(".ant-modal-close").click()
        page.get_by_role("button", name="Seguir editando", exact=True).click()
        expect(fields.first).to_have_value("Unsaved new")
        expect(fields.nth(1)).to_have_value("Unsaved rename")
        modal.locator(".ant-modal-close").click()
        page.get_by_role("button", name="Descartar cambios", exact=True).click()
        expect(modal).to_have_count(0)
        manage.click()
        expect(fields.nth(1)).to_have_value("Remote")
        expect(fields.first).to_have_value("")
        fields.first.fill("New")
        fields.nth(1).fill("Renamed")
        with page.expect_response("**/favorites/custom-tags"):
            modal.locator(".ant-modal-footer .ant-btn-primary").click()
        expect(modal).to_have_count(0)
        self.assertEqual([tag["name"] for tag in self.tags], ["Renamed", "New"])
        self.assertEqual(self.reads[-1], '"v2"')
        self.assertEqual(self.writes, ["remove", "remote-rename", "custom-tags"])
        page.reload(wait_until="networkidle")
        manage.click()
        expect(fields.nth(1)).to_have_value("Renamed")
        expect(fields.nth(2)).to_have_value("New")
        fields.first.fill("Private")
        peer.evaluate("localStorage.setItem('auth_token', 'other.e30.test')")
        expect(modal).to_have_count(0)

    def test_return_budget(self):
        page = self.a.page
        with page.expect_response("**/api/myspace") as first:
            page.evaluate("window.dispatchEvent(new Event('focus'))")
        self.assertEqual(first.value.status, 304)
        for _ in range(11):
            page.clock.fast_forward(5000)
            page.evaluate("window.dispatchEvent(new Event('blur'));window.dispatchEvent(new Event('focus'))")
        self.assertEqual(self.reads[2:], ['"v0"'])
        self.ids.remove(2)
        self.writes.append("remote-remove")
        with page.expect_response("**/api/myspace") as trailing:
            page.clock.fast_forward(5000)
        self.assertEqual(trailing.value.status, 200)
        self.a.assert_collection([209, 197])
        page.clock.fast_forward(120000)
        self.assertEqual(self.reads[2:], ['"v0"', '"v0"'])

    def test_cooldown_does_not_skip_save_validation(self):
        page = self.a.page
        self.ids.remove(2)
        self.writes.append("remote-remove")
        with page.expect_response("**/api/myspace") as first:
            page.evaluate("window.dispatchEvent(new Event('focus'))")
        self.assertEqual(first.value.status, 200)
        self.a.assert_collection([209, 197])
        self.assignments["favorite_card_197"] = ["tag1"]
        self.writes.append("remote-tag")
        page.clock.fast_forward(30000)
        page.evaluate("window.dispatchEvent(new Event('focus'))")
        self.tag(page, 0)
        self.assertEqual(self.reads[2:], ['"v0"', '"v1"'])
        self.assertEqual(self.assignments, {"favorite_card_197": ["tag1"], "favorite_card_209": ["tag1"]})
        self.assertEqual(self.writes, ["remote-remove", "remote-tag", "custom-tags"])

    @staticmethod
    def queue_favorite_pair(page):
        page.get_by_text("Explorar", exact=True).first.click()
        cards = page.locator('[role=group]:has(h3 a[href^="/prompt/"])')
        with page.expect_request("**/favorites/me") as add:
            cards.get_by_role("button", name="Favoritos", exact=True).first.click()
        key = add.value.post_data_json["loves"]["add"][0]
        item = page.locator(f'[role=group]:has(h3 a[href="/prompt/{key}"])')
        remove = item.get_by_role("button", name="Quitar de favoritos", exact=True).first
        remove.click()
        page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        expect(remove).to_have_count(0)
        return key, remove

    def test_reload_during_queued_cancel(self):
        page = self.a.page
        held = []
        dialogs = []

        def delay_add(route):
            self.ids[:0] = route.request.post_data_json["loves"]["add"]
            self.writes.append("add")
            held.append(route)

        def stay(dialog):
            dialogs.append(dialog.type)
            dialog.dismiss()

        page.route("**/favorites/me", delay_add, times=1)
        key, _ = self.queue_favorite_pair(page)
        self.assertEqual(self.ids[0], key)
        self.assertEqual(self.writes, ["add"])
        page.on("dialog", stay)
        # Native reload while the server has committed the add but not replied.
        with page.expect_event("dialog", timeout=3000):
            page.evaluate("location.reload()")
        self.assertEqual(dialogs, ["beforeunload"])
        self.assertEqual(self.reads, [None, None])
        with page.expect_response(lambda r: r.url.endswith("/favorites/me") and
                                  r.request.post_data_json["loves"]["remove"] == [key]):
            held[0].fulfill(headers=CORS, json={"favoriteId": 222, "loves": self.ids,
                                               "commLoves": [], "added": []})
        expect(page.locator(".ant-modal:visible")).to_have_count(0)
        page.get_by_text("Mi colección", exact=True).first.click()
        self.a.assert_collection([2, 209, 197])
        self.assertEqual(self.writes, ["add", "remove"])
        self.assertEqual(self.ids, [2, 209, 197])
        self.assertEqual(self.reads, [None, None])
        page.reload(wait_until="networkidle")
        self.assertEqual(dialogs, ["beforeunload"])
        self.a.assert_collection(self.ids)

    def test_favorite_pair(self):

        for first, second in [(503, 503), (503, 200), (200, 200), (200, 503)]:
            with self.subTest(add=first, remove=second):
                page = self.a.page
                held = []

                def intercept(route):
                    if not held:
                        held.append(route)
                    elif second == 200:
                        self.serve(self.a, route)
                    else:
                        route.fulfill(status=503, headers=CORS, json={})

                page.route("**/favorites/me", intercept, times=2)
                key, remove = self.queue_favorite_pair(page)
                self.assertEqual(len(held), 1)
                self.assertEqual(self.a.cache("user_auth")["data"]["favorites"]["loves"], self.ids)
                reads = len(self.reads)

                with page.expect_response("**/favorites/me") as first_response:
                    with page.expect_request("**/favorites/me") as cancel:
                        if first == 200:
                            self.serve(self.a, held[0])
                        else:
                            held[0].fulfill(status=503, headers=CORS, json={})
                self.assertEqual(first_response.value.status, first)
                self.assertEqual(cancel.value.post_data_json["loves"]["remove"], [key])
                self.assertEqual(cancel.value.response().status, second)
                page.wait_for_load_state("networkidle")
                expect(remove).to_have_count(int(first == 200 and second == 503))
                self.assertEqual(len(self.reads), reads)
                self.assertEqual(self.a.cache("user_auth")["data"]["favorites"]["loves"], self.ids)
                self.assertEqual([i["id"] for i in self.a.cache("myspace")["items"]], self.ids)
                page.get_by_text("Mi colección", exact=True).first.click()
                self.a.assert_collection(self.ids)
                self.assertTrue(page.evaluate("window.dispatchEvent(new Event('beforeunload', {cancelable:true}))"))
                page.reload(wait_until="networkidle")
                self.a.assert_collection(self.ids)

    def test_batched_tags(self):
        page = self.a.page
        requests = []
        page.route("**/api/myspace", lambda route: requests.append(route), times=1)
        for index in [1, 2]:
            page.get_by_role("button", name="Asignar etiquetas", exact=True).nth(index).click()
            page.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
            page.mouse.click(10, 480)
            expect(page.locator(".ant-dropdown:visible")).to_have_count(0)
        self.assertEqual(len(requests), 1)
        with page.expect_response("**/favorites/custom-tags"):
            self.serve(self.a, requests[0])
        page.wait_for_load_state("networkidle")
        page.wait_for_function("""() => {
            const tags = JSON.parse(localStorage.getItem('lscache-user_auth')).data.favorites.customTags.itemTags;
            return tags.favorite_card_209 && tags.favorite_card_197;
        }""")
        self.assertEqual(self.assignments, {"favorite_card_209": ["tag1"], "favorite_card_197": ["tag1"]})
        self.assertEqual(self.writes, ["custom-tags"])
        self.assertEqual(self.reads[2:], ['"v0"'])

    def test_favorite_blocks_tag_write_in_peer(self):
        page = self.a.page
        peer = page.context.new_page()
        peer.goto(SITE + "/", wait_until="networkidle")
        held = []
        page.route("**/favorites/me", lambda r: held.append(r))
        page.get_by_role("button", name="Quitar de favoritos", exact=True).first.click()
        page.get_by_role("button", name="Eliminar favorito", exact=True).click()
        self.a.assert_collection([209, 197], confirmed=self.ids)
        expect(peer.locator("[class*=dragHandle]")).to_have_count(3)
        peer.get_by_role("button", name="Asignar etiquetas", exact=True).nth(1).click()
        peer.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
        peer.mouse.click(10, 480)
        expect(peer.locator(".ant-dropdown:visible")).to_have_count(0)
        peer.wait_for_function("async () => (await navigator.locks.query()).pending.some(l => l.name === 'aishort-space-write')")
        self.assertEqual(len(self.reads), 3)
        with peer.expect_response("**/favorites/custom-tags"):
            self.serve(self.a, held[0])
        for tab in (page, peer):
            expect(tab.locator("[class*=dragHandle]")).to_have_count(2)
            expect(tab.locator('[aria-label="Asignar etiquetas"] .anticon[style*=tag-selected]')).to_have_count(1)
        self.assertEqual(self.ids, [209, 197])
        self.assertEqual(self.assignments, {"favorite_card_209": ["tag1"]})
        self.assertEqual(self.writes, ["remove", "custom-tags"])
        self.assertEqual(len(self.reads), 4)

    def test_same_profile_writes(self):
        page = self.a.page
        peer = page.context.new_page()
        peer.set_default_timeout(6000)
        peer.goto(SITE + "/", wait_until="networkidle")
        expect(peer.locator("[class*=dragHandle]")).to_have_count(3)
        held = []
        page.route("**/favorites/custom-tags", lambda route: held.append(route))
        for i, tab in enumerate([page, peer], 1):
            tab.get_by_role("button", name="Asignar etiquetas", exact=True).nth(i).click()
            tab.locator(".ant-dropdown:visible").get_by_text("Trabajo", exact=True).click()
            tab.mouse.click(10, 480)
            expect(tab.locator(".ant-dropdown:visible")).to_have_count(0)
        self.assertEqual(len(held), 1)
        self.assertEqual(len(self.reads), 4)  # Three initial loads, only the first validation.
        self.assertEqual(self.writes, [])
        with peer.expect_response("**/favorites/custom-tags"):
            self.serve(self.a, held[0])
        for tab in (page, peer):
            expect(tab.locator('[aria-label="Asignar etiquetas"] .anticon[style*=tag-selected]')).to_have_count(2)
        self.assertEqual(self.assignments, {"favorite_card_209": ["tag1"], "favorite_card_197": ["tag1"]})
        self.assertEqual(self.writes, ["custom-tags", "custom-tags"])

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
        self.a.assert_collection([209, 197], confirmed=self.ids)
        page.evaluate("window.dispatchEvent(new Event('focus'))")
        page.clock.fast_forward(20000)
        self.assertEqual(len(self.reads), 2)
        with page.expect_response("**/api/myspace"):
            delayed[0].fulfill(status=503, headers=CORS, json={})
        self.a.assert_collection([2, 209, 197])
        self.assertEqual(len(self.reads), 3)

    def test_mobile_reconnect(self):
        mobile = self.device("phone", is_mobile=True, has_touch=True, viewport={"width": 390, "height": 844})
        page = mobile.page
        with page.expect_response("**/api/myspace"):
            page.evaluate("window.dispatchEvent(new Event('focus'))")
        page.context.set_offline(True)
        page.wait_for_function("!navigator.onLine")
        self.ids.remove(2)
        self.writes.append("remote-remove")
        page.context.set_offline(False)
        page.wait_for_function("navigator.onLine")
        self.assertEqual(len(self.reads), 4)
        page.clock.fast_forward(30000)
        self.assertEqual(len(self.reads), 4)
        page.clock.fast_forward(30000)
        expect(page.locator("[class*=dragHandle]")).to_have_count(2, timeout=3000)
        mobile.assert_collection([209, 197])
        page.clock.fast_forward(60000)
        self.assertEqual(self.reads[3:], ['"v0"', '"v0"'])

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
