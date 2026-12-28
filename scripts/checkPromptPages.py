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
        back = self.page.locator("main .site-breadcrumb a")
        expect(back).to_have_count(1)
        expect(back).to_have_attribute("href", "/?view=explore")
        expect(self.page.get_by_role("button", name="Compartir enlace")).to_be_visible()

    def test_article_comments(self):
        url = SITE + "/prompt/1"
        date = "2026-02-10T10:30:00.000Z"
        root = dict(id=2, content="Prueba </script>", createdAt=date,
                    author=dict(name="Ana", email="private@example.test"))
        reply = dict(id=3, content="Respuesta", createdAt=date, author={}, threadOf=dict(id=2))
        cached = []

        def comments(route):
            if route.request.method == "OPTIONS":
                return route.fulfill(headers=CORS)
            if "if-none-match" in route.request.headers:
                cached.append(True)
                return route.fulfill(status=304, headers=CORS)
            page = parse_qs(urlsplit(route.request.url).query)["pagination[page]"][0]
            if page == "2":
                return route.fulfill(status=503, headers=CORS, json=EMPTY)
            rows = [dict(reply, id=4, content=""), reply, root]
            return route.fulfill(headers={**CORS, "ETag": '"comments-v1"'},
                                 json={"data": rows, "meta": {"pagination": {"total": 13}}})

        self.page.route("**/comments/api::page.page:1/flat?*", comments)
        schema = self.page.locator('script[type="application/ld+json"]')
        for _ in range(2):
            self.page.goto(url)
            self.page.wait_for_function("""() => {
                const node = document.querySelector('script[type="application/ld+json"]')
                return node && JSON.parse(node.textContent)['@graph'][0].commentCount === 13
            }""")
            article = json.loads(schema.text_content())["@graph"][0]
            self.assertIn("Article", article["@type"])
            self.assertNotIn("private@example.test", schema.text_content())
            self.assertEqual(len(article["comment"]), 1)
            parent = article["comment"][0]
            self.assertEqual(parent["author"]["name"], "Ana")
            self.assertEqual(parent["datePublished"], date)
            self.assertEqual(len(parent["comment"]), 1)
            child = parent["comment"][0]
            self.assertEqual(child["text"], "Respuesta")
            self.assertEqual(child["parentItem"]["@id"], parent["@id"])
            self.assertEqual(child["author"]["name"], "AI Short")
        self.assertTrue(cached)
        self.page.locator(".ant-pagination-item-2").click()
        expect(self.page.get_by_text("Reintentar", exact=True)).to_be_visible()
        self.assertNotIn("Respuesta", schema.text_content())

    def test_community_deep_link(self):
        self.fail_list = True
        self.page.goto(SITE + "/community-prompts?name=test")
        retry = self.page.get_by_text("Reintentar", exact=True)
        expect(retry).to_be_visible()
        self.assertEqual(self.queries, ["test"])
        expect(self.page.locator(".ant-pagination-item")).to_have_count(0)
        self.fail_list = False
        retry.click()
        expect(self.page.get_by_text("No se encontraron prompts", exact=True)).to_be_visible()
        expect(self.page.get_by_role("button", name="Limpiar filtros (1)", exact=True)).to_have_count(1)
        expect(self.page.locator(".ant-pagination-item")).to_have_count(0)
        self.assertEqual(self.queries, ["test", "test"])

    def test_community_toolbar(self):
        page = self.page
        page.goto(SITE + "/community-prompts", wait_until="networkidle")
        expect(page.locator("main h1")).to_have_text("Prompts de la comunidad")
        expect(page.locator("main .site-breadcrumb")).to_have_count(0)
        expect(page.get_by_role("button", name="Compartir enlace")).to_have_count(0)
        for width in (1366, 768, 320):
            page.set_viewport_size({"width": width, "height": 800})
            search = page.locator("main .ant-input-affix-wrapper").first.bounding_box()
            sort = page.locator("main .ant-segmented").bounding_box()
            if width == 320:
                self.assertGreater(sort["y"], search["y"] + search["height"])
                self.assertAlmostEqual(sort["width"], search["width"], delta=1)
            else:
                self.assertGreater(sort["x"], search["x"] + search["width"])
                self.assertAlmostEqual(sort["y"], search["y"], delta=2)
            self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)

    def test_preview_to_detail(self):
        page = self.page
        page.goto(SITE + "/", wait_until="networkidle")
        card = page.locator('[role=group]:has(h3 a[href="/prompt/2"])')
        card.locator("h3 a").press("Tab")
        expect(card.get_by_role("button", name="Vista previa")).to_be_focused()
        page.keyboard.press("Enter")
        dialog = page.get_by_role("dialog")
        field = "contenido del artículo"
        dialog.get_by_role("textbox", name=field, exact=True).fill("texto de prueba")
        page.keyboard.press("Escape")
        expect(dialog).not_to_be_visible()
        card.get_by_role("button", name="Vista previa").focus()
        page.keyboard.press("Enter")
        expect(dialog.get_by_role("textbox", name=field, exact=True)).to_have_value("texto de prueba")
        expect(dialog.get_by_role("button", name="Limpiar", exact=True)).to_have_count(1)
        dialog.get_by_role("link", name="Ver detalles").click()
        expect(page).to_have_url(SITE + "/prompt/2")
        expect(page.get_by_role("textbox", name=field, exact=True)).to_have_value("texto de prueba")
        page.get_by_role("button", name="Limpiar", exact=True).first.click()
        expect(page.get_by_role("textbox", name=field, exact=True)).to_have_value("")
        page.reload(wait_until="networkidle")
        expect(page.get_by_role("textbox", name=field, exact=True)).to_have_value("")

    def test_search_navigation(self):
        self.page.goto(SITE + "/community-prompts?name=test")
        field = self.page.locator("#searchbar")
        empty = self.page.get_by_text("No se encontraron prompts", exact=True)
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
        expect(self.page.locator(".ant-pagination-simple-pager input")).to_have_value("1")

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

    def test_mobile_login_choices(self):
        self.page.set_viewport_size({"width": 320, "height": 667})
        self.page.goto(SITE + "/", wait_until="networkidle")
        header = self.page.locator("main header").first
        self.assertGreater(header.locator("h1").bounding_box()["width"], 1)
        expect(header.get_by_role("button", name="Compartir enlace")).to_have_count(0)
        self.page.locator(".userstatus-live button").first.click()
        dialog = self.page.get_by_role("dialog")
        for label in ["Contraseña", "Por correo"]:
            choice = dialog.locator(".ant-segmented-item-label").filter(has_text=label)
            expect(choice).to_be_visible()
            self.assertTrue(choice.evaluate("el => el.scrollWidth <= el.clientWidth + 1"))

    def test_signed_in_header(self):
        self.open_collection()
        header = self.page.locator("main header").first
        expect(header.get_by_role("heading", level=1)).to_have_count(1)
        expect(header.get_by_role("button", name="Compartir enlace")).to_have_count(0)
        for width in (1440, 320):
            self.page.set_viewport_size({"width": width, "height": 800})
            self.assertEqual(header.locator("h1").bounding_box()["width"], 1)
            # Ant Design animates the button padding when the viewport changes.
            header.evaluate("""el => Promise.allSettled(el.getAnimations({subtree: true})
                .filter(a => a instanceof CSSTransition).map(a => a.finished))""")
            if width == 320:
                expect(header.get_by_role("button", name="Crear prompt")).to_have_css("width", "40px")
            switcher = header.locator(".ant-segmented").bounding_box()
            create = header.get_by_role("button", name="Crear prompt").bounding_box()
            settings = header.locator('[aria-haspopup="menu"]').bounding_box()
            for button in (create, settings):
                self.assertAlmostEqual(switcher["y"] + switcher["height"] / 2,
                                       button["y"] + button["height"] / 2, delta=1)
            self.assertAlmostEqual(switcher["x"] + settings["x"] + settings["width"], width, delta=2)

    def test_mobile_search_switch(self):
        page = self.page
        page.set_viewport_size({"width": 320, "height": 568})
        page.add_init_script("localStorage.setItem('auth_token','test.e30.test')")
        page.goto(SITE + "/?view=explore")
        self.wait_request(1)
        self.pending[0].fulfill(headers=CORS, json={
            "id": 999, "favoriteId": 222, "customTags": [],
            "items": [{"id": 2, "source": "card", "type": "favorite"}],
        })
        switch = page.locator("main header .ant-segmented-item-label")
        expect(switch).to_have_count(2)
        field = page.locator("#searchbar")
        field.fill("sin enviar")
        original = field.element_handle()
        top = field.bounding_box()["y"]
        for index, ready in [(1, "[class*=dragHandle]"), (0, "#showcase-categories")]:
            switch.nth(index).click()
            expect(page.locator(ready).first).to_be_visible()
            self.assertTrue(original.evaluate("e => e === document.querySelector('#searchbar')"))
            self.assertAlmostEqual(field.bounding_box()["y"], top, delta=1)
            expect(field).to_have_value("")

    def test_mobile_search_filters(self):
        page = self.page
        page.set_viewport_size({"width": 320, "height": 568})
        page.goto(SITE + "/", wait_until="networkidle")
        field = page.locator("#searchbar")
        toggle = page.locator('[aria-controls="showcase-categories"]')
        reset = page.get_by_role("button", name="Limpiar filtros")
        toggle.click()
        field.fill("Traductor")
        field.press("Enter")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(page.locator('main [role="group"][aria-labelledby] h3').first).to_be_visible()
        expect(reset).to_have_count(0)
        toggle.click()
        page.locator("#showcase-categories .ant-tag").first.click()
        expect(reset).to_be_visible()
        page.locator("main .ant-input-suffix .ant-btn-primary").click()
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(reset).to_have_text("Limpiar filtros (2)")
        expect(field).to_have_value("Traductor")
        field.fill("")
        expect(reset).to_have_text("Limpiar filtros (1)")

    def test_search_whitespace(self):
        page = self.page
        for path in ("/?view=explore", "/community-prompts"):
            page.goto(SITE + path, wait_until="networkidle")
            field = page.locator("#searchbar")
            field.fill("　A  B+  ")
            field.press("Enter")
            expect(field).to_have_value("A  B+")
            self.assertEqual(parse_qs(urlsplit(page.url).query)["name"], ["A  B+"])
            field.fill("　   ")
            field.press("Enter")
            expect(field).to_have_value("")
            self.assertNotIn("name=", page.url)

    def test_collection_search_retry(self):
        self.open_collection()
        page = self.page
        page.set_viewport_size({"width": 320, "height": 252})
        field = page.locator("#searchbar")
        self.fail_list = True
        field.fill("zz-no-matches")
        field.press("Enter")
        retry = page.locator("[data-empty-state]").get_by_role("button", name="Reintentar")
        expect(retry).to_be_visible()
        self.fail_list = False
        retry.click()
        expect(page.get_by_text("Sin resultados. Prueba con otras palabras.", exact=True)).to_be_visible()
        self.assertEqual(self.queries[-2:], ["zz-no-matches"] * 2)
        expect(field).to_have_value("zz-no-matches")
        field.fill("　   ")
        field.press("Enter")
        expect(field).to_have_value("")
        expect(page.locator("h3 a")).to_have_count(3)

    def test_collection_retry_after_new_search(self):
        self.open_collection()
        page = self.page
        field = page.locator("#searchbar")
        title = page.locator("h3 a").first.inner_text().strip()
        self.fail_list = True
        field.fill("zz-unavailable")
        field.press("Enter")
        retry = page.get_by_role("button", name="Reintentar")
        expect(retry).to_be_visible()
        pending = []
        page.route("**/api/userprompts?*", lambda route: pending.append(route)
                   if route.request.method == "GET" else route.fallback())
        retry.click()
        for _ in range(100):
            if pending:
                break
            page.wait_for_timeout(50)
        self.assertEqual(len(pending), 1)
        field.fill(f"　{title}   ")
        field.press("Enter")
        expect(field).to_have_value(title)
        expect(page.locator("h3 a").first).to_have_text(title)
        pending[0].fulfill(headers=CORS, status=503, json=EMPTY)
        page.wait_for_load_state("networkidle")
        expect(retry).to_have_count(0)
        expect(page.locator("h3 a").first).to_have_text(title)

    def test_mobile_search_submit(self):
        page = self.page
        page.set_viewport_size({"width": 320, "height": 320})
        page.goto(SITE + "/community-prompts")
        field = page.locator("#searchbar")
        field.fill("borrador")
        field.dispatch_event("keydown", {"key": "Enter", "keyCode": 229, "isComposing": True})
        expect(field).to_be_focused()
        self.assertNotIn("name=", page.url)
        before = page.evaluate("scrollY")
        field.press("Enter")
        expect(field).not_to_be_focused()
        expect(field).to_have_value("borrador")
        expect(page.get_by_text("No se encontraron prompts", exact=True)).to_be_visible()
        self.assertEqual(page.evaluate("scrollY"), before)
        field.focus()
        page.locator("main .ant-input-suffix .ant-btn-primary").click()
        expect(field).not_to_be_focused()
        field.focus()
        field.press("Enter")
        expect(field).not_to_be_focused()
        field.fill("")
        expect(field).to_be_focused()

    def test_create_prompt_visibility(self):
        self.open_collection()
        self.expect_validation()
        self.page.set_viewport_size({"width": 375, "height": 667})
        self.page.get_by_role("button", name="Crear prompt", exact=True).click()
        dialog = self.page.get_by_role("dialog")
        share = dialog.get_by_role("switch", name="Publicar en la comunidad")
        expect(share).to_be_checked()
        expect(share).to_have_accessible_description("Cualquiera puede ver este prompt y guardarlo en favoritos")
        publish = dialog.get_by_role("button", name="Crear y publicar")
        expect(publish).to_be_visible()
        # Check before Playwright's click can scroll a hidden switch into view.
        for control in [share, publish]:
            expect(control).to_be_in_viewport(ratio=1)
            self.page.wait_for_function("""el => {
                const r = el.getBoundingClientRect();
                return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
            }""", arg=control.element_handle())
        share.click()
        expect(share).not_to_be_checked()
        expect(share).to_have_accessible_description("Solo tú puedes ver este prompt")
        expect(dialog.get_by_role("button", name="Crear en privado", exact=True)).to_be_visible()
        dialog.locator("#title").fill("Borrador")
        self.page.keyboard.press("Escape")
        confirm = self.page.locator(".ant-modal-confirm")
        confirm.get_by_text("Seguir editando", exact=True).click()
        expect(confirm).not_to_be_visible()
        expect(dialog.locator("#title")).to_have_value("Borrador")
        expect(share).not_to_be_checked()

    def test_prompt_locked_until_save_response(self):
        page = self.page
        self.open_collection()
        self.expect_validation()
        page.set_viewport_size({"width": 375, "height": 667})
        page.get_by_role("button", name="Crear prompt", exact=True).click()
        dialog = page.get_by_role("dialog")
        dialog.locator("#title").fill("Informe")
        body = dialog.locator("#description")
        body.fill("Resumen semanal")
        share = dialog.get_by_role("switch")
        submit = dialog.locator(".ant-modal-footer .ant-btn-primary")
        writes = []

        def hold_write(route):
            if route.request.method == "POST":
                writes.append(route)
            else:
                route.fallback()

        page.route("**/api/userprompts", hold_write)
        submit.click()
        expect(submit).to_be_disabled()
        for control in [share, body, dialog.locator("#title"), dialog.locator("#remark"),
                        dialog.locator("#notes"), dialog.locator(".ant-modal-close")]:
            expect(control).to_be_disabled()
        page.keyboard.press("Escape")
        expect(dialog).to_be_visible()
        deadline = time.monotonic() + 5
        while not writes and time.monotonic() < deadline:
            page.wait_for_timeout(50)
        self.assertEqual(len(writes), 1)
        self.assertIs(writes[0].request.post_data_json["data"]["share"], True)
        writes[0].fulfill(status=400, headers=CORS, json={"error": {"message": "test"}})
        expect(submit).to_be_enabled()
        expect(body).to_be_editable()
        expect(body).to_have_value("Resumen semanal")
        expect(share).to_be_checked()
        share.click()
        expect(share).not_to_be_checked()

    def test_keyboard_prompt_editor(self):
        page = self.page
        self.open_collection()
        self.expect_validation()
        page.set_viewport_size({"width": 360, "height": 800})
        page.get_by_role("button", name="Crear prompt", exact=True).click()
        dialog = page.get_by_role("dialog")
        content = dialog.locator("#description")
        submit = dialog.locator(".ant-modal-footer .ant-btn-primary")
        content.click()

        # First simulate the visual viewport moving above the keyboard without a layout resize.
        page.evaluate("""() => {
          Object.defineProperties(visualViewport, {
            height: {configurable: true, value: 300},
            offsetTop: {configurable: true, value: 42}
          });
          visualViewport.dispatchEvent(new Event('resize'));
        }""")
        def visible(field):
            # A click here would scroll a hidden field back into view and mask the regression.
            expect(field).to_be_focused()
            for control in (field, submit):
                page.wait_for_function("""el => {
                  const r = el.getBoundingClientRect();
                  const {offsetTop, height} = visualViewport;
                  return r.top >= offsetTop && r.bottom <= offsetTop + height &&
                    [r.top + 4, r.y + r.height / 2, r.bottom - 4].every(y =>
                      el.contains(document.elementFromPoint(r.x + r.width / 2, y)));
                }""", arg=control.element_handle())

        visible(content)
        page.keyboard.insert_text("Una línea de texto\n" * 16 + "[tema]")
        page.wait_for_function("el => el.scrollTop > 0 && el.scrollHeight - el.scrollTop <= el.clientHeight + 1",
                               arg=content.element_handle())
        visible(content)
        page.set_viewport_size({"width": 320, "height": 252})
        page.evaluate("""() => {
          delete visualViewport.height;
          delete visualViewport.offsetTop;
          visualViewport.dispatchEvent(new Event('resize'));
        }""")
        page.wait_for_function("document.documentElement.style.getPropertyValue('--keyboard-height') === '252px'")
        visible(content)
        page.set_viewport_size({"width": 360, "height": 800})
        expect(page.locator("html[data-keyboard]")).to_have_count(0)
        notes = dialog.locator("#notes")
        notes.click()
        page.set_viewport_size({"width": 360, "height": 330})
        visible(notes)
        page.keyboard.insert_text("Nota de prueba")
        page.set_viewport_size({"width": 360, "height": 800})
        expect(page.locator("html[data-keyboard]")).to_have_count(0)
        visible(notes)
        expect(notes).to_have_value("Nota de prueba")
        page.set_viewport_size({"width": 360, "height": 330})
        visible(notes)
        expect(dialog.locator(".prompt-placeholder-chip")).not_to_be_visible()
        summary = dialog.locator("summary")
        summary.click()
        visible(summary)
        expect(page.locator("html")).to_have_attribute("data-keyboard", "modal")
        expect(dialog.locator(".prompt-placeholder-chip")).to_have_text("[tema]")
        page.set_viewport_size({"width": 360, "height": 800})
        expect(page.locator("html[data-keyboard]")).to_have_count(0)
        visible(summary)

    def test_landscape_login(self):
        page = self.page
        page.goto(SITE + "/", wait_until="networkidle")
        page.locator(".userstatus-live button").first.click()
        dialog = page.get_by_role("dialog")
        password = dialog.locator("input[type=password]")
        password.click()
        page.set_viewport_size({"width": 667, "height": 375})
        expect(password).to_be_focused()
        expect(dialog.locator(".login-alternatives")).to_be_visible()
        expect(dialog.locator("button[type=submit]")).to_be_in_viewport(ratio=1)

    def test_comment_draft_on_page_exit(self):
        page = self.page
        page.route("**/comments/**", lambda route: route.fulfill(headers=CORS, json=EMPTY))
        page.goto(SITE + "/feedback")
        field = page.locator(".comment-editor-input textarea").first
        field.fill("Primera versión")
        # Dispatch in the same task as the last edit so a slow browser cannot hide a missed flush.
        for event, text in [("visibilitychange", "Última versión"), ("pagehide", "Antes de salir")]:
            saved = field.evaluate("""(el, [event, text]) => {
                Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set.call(el, text);
                el.dispatchEvent(new Event("input", {bubbles:true}));
                if (event === "visibilitychange") {
                    Object.defineProperty(document, "visibilityState", {configurable:true, value:"hidden"});
                    document.dispatchEvent(new Event(event));
                    delete document.visibilityState;
                } else {
                    window.dispatchEvent(new PageTransitionEvent(event));
                }
                return localStorage.getItem("draft_comment_1000");
            }""", [event, text])
            self.assertEqual(saved, text)
        field.fill("Última edición")
        page.reload()
        expect(field).to_have_value("Última edición")
        field.fill("")
        page.reload()
        expect(field).to_have_value("")

    def test_mobile_comment_picker(self):
        page = self.page
        page.route("**/comments/**", lambda route: route.fulfill(headers=CORS, json=EMPTY))
        page.goto(SITE + "/feedback", wait_until="networkidle")
        field = page.locator("textarea").first
        field.fill("Hola")
        page.set_viewport_size({"width": 375, "height": 330})
        page.locator("main button:has(.anticon-smile)").first.click()
        dialog = page.get_by_role("dialog")
        picker = dialog.locator("em-emoji-picker")
        expect(picker).to_be_in_viewport(ratio=1)
        page.set_viewport_size({"width": 375, "height": 667})
        expect(picker).to_be_in_viewport(ratio=1)
        picker.locator('button[aria-label="👍"]').first.click()
        expect(dialog).not_to_be_visible()
        expect(field).to_have_value("Hola👍")
        page.locator("main button:has(.anticon-gif)").first.click()
        expect(dialog.locator("input").first).to_be_visible()
        page.keyboard.press("Escape")
        expect(dialog).not_to_be_visible()
        expect(field).to_have_value("Hola👍")

    def test_mobile_share(self):
        self.page.goto(SITE + "/prompt/2", wait_until="networkidle")
        dialog = self.page.get_by_role("dialog")
        copy = dialog.get_by_role("button", name="Copiar", exact=True)
        for width, height in [(320, 568), (667, 375)]:
            self.page.set_viewport_size({"width": width, "height": height})
            self.page.get_by_role("button", name="Compartir enlace").click()
            expect(copy).to_be_in_viewport(ratio=1)
            copy.click(trial=True)
            self.assertTrue(dialog.locator(".ant-modal-body").evaluate("el => el.scrollWidth <= el.clientWidth"))
            self.page.keyboard.press("Escape")
            expect(dialog).not_to_be_visible()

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
        export = page.get_by_role("button", name="Exportar", exact=True)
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
        card = page.locator('[role=group]:has(h3 a[href="/prompt/2"])')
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
