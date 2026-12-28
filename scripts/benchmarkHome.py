"""Compare two default-locale production builds with the same community snapshot.

python scripts/benchmarkHome.py path/to/before path/to/after > home.json
Requires Python Playwright and Chrome. All pages are served on loopback.
"""
import argparse
import gzip
import json
import mimetypes
import threading
from contextlib import contextmanager
from functools import lru_cache
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from statistics import median
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


@lru_cache(maxsize=256)
def compressed(file):
    return gzip.compress(file.read_bytes(), compresslevel=6, mtime=0)


class StaticSite(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass

    def do_GET(self):
        file = (self.server.root / urlsplit(self.path).path.lstrip("/")).resolve()
        if file.is_dir():
            file /= "index.html"
        if self.server.root not in file.parents or not file.is_file():
            return self.send_error(404)
        body = compressed(file)
        mime = "application/javascript" if file.suffix == ".js" else mimetypes.guess_type(file)[0]
        self.send_response(200)
        self.send_header("Content-Type", (mime or "application/octet-stream") + ";charset=utf-8")
        self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "public,max-age=3600")
        self.end_headers()
        self.wfile.write(body)


@contextmanager
def serve(folder):
    with ThreadingHTTPServer(("127.0.0.1", 0), StaticSite) as server:
        server.root = folder.resolve()
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()


# React 19 production fibers retain PerformedWork on reused subtrees. Count only
# newly committed fibers, never the identity reused from the previous commit.
RENDERS = """
window.counts = {columns: 0, cards: 0};
let previous = new Set();
window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
  supportsFiber: true, inject: () => 1, onCommitFiberUnmount() {},
  onCommitFiberRoot(id, root) {
    const current = new Set();
    function visit(node) {
      for (; node; node = node.sibling) {
        current.add(node);
        if (!previous.has(node) && (node.flags & 1) && typeof node.type !== 'string') {
          const p = node.memoizedProps || {};
          if (p.xs === 24 && p.lg === 6) counts.columns++;
          if (p.data?.id && p.onOpenModal && !p.type && 'copyCount' in p) counts.cards++;
        }
        visit(node.child);
      }
    }
    visit(root.current);
    previous = current;
  }
};
"""

READY = """
new MutationObserver((records, observer) => {
  if (document.documentElement?.hasAttribute('data-auth-ready')) {
    window.authReady = performance.now();
    observer.disconnect();
  }
}).observe(document, {subtree:true, attributes:true, attributeFilter:['data-auth-ready']});
"""


def assets(page):
    return page.evaluate("""performance.getEntriesByType('resource')
      .filter(e => e.name.includes('/assets/js/'))
      .map(e => ({file: e.name.split('/').pop(), kind: e.initiatorType,
                  bytes: e.encodedBodySize, network: e.transferSize > 0}))""")


def measure(browser, origin, mode, card_count):
    with browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                             is_mobile=True, color_scheme="dark", service_workers="block") as context:
        page = context.new_page()
        page.set_default_timeout(12000)
        session = context.new_cdp_session(page)
        session.send("Network.enable")
        session.send("Network.setBlockedURLs", {"urls": ["https://*"]})
        session.send("Network.emulateNetworkConditions", {
            "offline": False, "latency": 40, "downloadThroughput": 1250000, "uploadThroughput": 500000,
        })
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(r.url) if r.url.startswith(origin) and r.status >= 400 else None)
        page.on("requestfailed", lambda r: errors.append(r.url) if r.url.startswith(origin) else None)
        page.add_init_script(READY)
        if mode == "profile":
            page.add_init_script(RENDERS)
        if mode == "saveData":
            page.add_init_script("Object.defineProperty(navigator.connection,'saveData',{value:true})")
        page.goto(origin, wait_until="networkidle")
        page.wait_for_function("window.authReady > 0")
        assert page.locator("h3 a").count() == 8
        cold = assets(page)
        transferred = [e for e in cold if e["network"]]
        result = {"mode": mode, "cold": cold, "readyMs": page.evaluate("authReady")}
        result["scriptBytes"] = sum(e["bytes"] for e in transferred if e["kind"] == "script")
        result["prefetchBytes"] = sum(e["bytes"] for e in transferred if e["kind"] == "link")
        result["requests"] = len(transferred)
        if mode == "profile":
            page.evaluate("performance.setResourceTimingBufferSize(2000)")
            initial = page.evaluate("counts")
            assert initial["cards"] == 8 and initial["columns"] >= 8, initial
            page.mouse.wheel(0, 30000)
            page.wait_for_function("document.querySelectorAll('h3 a').length === 20")
            totals = page.evaluate("counts")
            result["mount"] = initial
            result["scroll"] = {k: totals[k] - initial[k] for k in initial}
            assert result["scroll"]["cards"] == 12
            for count in range(20, card_count, 12):
                page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
                page.wait_for_function("n => document.querySelectorAll('h3 a').length > n", arg=count)
            links = page.locator("h3 a").evaluate_all("els => els.map(e => e.pathname)")
            assert len(links) == len(set(links)) == card_count
            result["order"] = links
            result["full"] = page.evaluate("counts")
            # Scrolling to the last row also starts speculative requests for its links.
            page.wait_for_function("""() => [...document.querySelectorAll('link[rel=prefetch]')]
              .every(link => performance.getEntriesByName(link.href).length)""")
        elif mode == "saveData":
            assert not any(e["kind"] == "link" and e["network"] for e in cold)
            page.locator('[role=group]:has(h3 a) button[aria-haspopup=dialog]').first.focus()
            page.keyboard.press("Enter")
            page.locator('[role=dialog]').first.wait_for()
        else:
            page.evaluate("""() => {
              performance.clearResourceTimings();
              const link = document.querySelector('a.site-action-link[href$="community-prompts"]');
              link.addEventListener("click", () => {
                const start = performance.now();
                const observer = new MutationObserver(() => {
                  if (document.querySelectorAll('h3 a[href*="community-prompt?id="]').length === 16) {
                    window.navigationMs = performance.now() - start;
                    observer.disconnect();
                  }
                });
                observer.observe(document.body, {subtree:true, childList:true});
              });
            }""")
            page.locator('a.site-action-link[href$="community-prompts"]').first.tap()
            page.wait_for_function("window.navigationMs > 0")
            result["navigationMs"] = page.evaluate("navigationMs")
            page.wait_for_timeout(900)
            result["navigation"] = assets(page)
            prefetched = {e["file"] for e in cold if e["kind"] == "link" and e["network"]}
            reused = [e for e in result["navigation"] if e["file"] in prefetched and not e["network"]]
            assert reused, "community route prefetch not reused"
            result["reusedBytes"] = sum(e["bytes"] for e in reused)
            page.goto(origin, wait_until="networkidle")
            page.wait_for_function("window.authReady > 0")
            result["warmReadyMs"] = page.evaluate("authReady")
            result["warmBytes"] = sum(e["bytes"] for e in assets(page) if e["network"])
        assert not errors, errors
        return result


def summarize(rows):
    summary = {}
    for mode in ("normal", "saveData", "profile"):
        samples = [r for r in rows if r["mode"] == mode]
        stats = {}
        for key in ("readyMs", "navigationMs", "warmReadyMs", "warmBytes", "requests",
                    "scriptBytes", "prefetchBytes", "reusedBytes", "mount", "scroll", "full"):
            if key not in samples[0]:
                continue
            if isinstance(samples[0][key], dict):
                assert all(r[key] == samples[0][key] for r in samples), (mode, key, samples)
                stats[key] = samples[0][key]
            else:
                values = [r[key] for r in samples]
                stats[key] = [round(x, 1) for x in (median(values), min(values), max(values))]
        summary[mode] = stats
    return summary


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    parser.add_argument("--runs", type=int, default=5)
    args = parser.parse_args()
    card_count = len(list((args.before / "prompt").glob("*/index.html")))
    assert card_count >= 20
    with sync_playwright() as pw, serve(args.before) as a, serve(args.after) as b:
        browser = pw.chromium.launch(channel="chrome")
        results = {"chrome": browser.version, "before": [], "after": []}
        for mode in ("profile", "saveData", "normal"):
            for _ in range(args.runs):
                for key, origin in [("before", a), ("after", b)]:
                    results[key].append(measure(browser, origin, mode, card_count))
                if mode == "profile":
                    assert results["before"][-1]["order"] == results["after"][-1]["order"]
        browser.close()
        results["summary_median_min_max"] = {k: summarize(results[k]) for k in ("before", "after")}
        print(json.dumps(results, indent=2))
