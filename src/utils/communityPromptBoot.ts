import { API_URL } from "@site/src/api/config";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";

export type EarlyPromptResult =
  | { status: "ok"; data: CommunityPrompt; source: "cache" | "api" }
  | { status: "notFound" }
  | { status: "error" };

export interface EarlyCommunityPromptHandle {
  id: number;
  consumed?: boolean;
  result: EarlyPromptResult | null;
  promise: Promise<EarlyPromptResult>;
  dismiss: (immediate?: boolean) => void;
}

declare global {
  interface Window {
    __AISHORT_EARLY_BOOTED__?: boolean;
    __AISHORT_EARLY_PROMPT__?: EarlyCommunityPromptHandle;
  }
}

/**
 * Remove or tuck behind the pre-hydration early prompt preview overlay and its style tag.
 * Always cleans up by DOM ID as a fallback when immediate is true or the handle is absent.
 */
export function dismissEarlyCommunityPrompt(immediate = false): void {
  if (typeof window === "undefined") return;
  let hadHandle = false;
  try {
    const handle = window.__AISHORT_EARLY_PROMPT__;
    if (handle?.dismiss) {
      hadHandle = true;
      handle.dismiss(immediate);
    }
    if (immediate) {
      window.__AISHORT_EARLY_PROMPT__ = undefined;
    }
  } catch {
    // ignore
  }
  if ((immediate || !hadHandle) && typeof document !== "undefined") {
    document.getElementById("aishort-early-cp")?.remove();
    document.getElementById("aishort-early-cp-style")?.remove();
  }
}

const BULK_ENDPOINT = JSON.stringify(`${API_URL}/userprompts/bulk`);

/**
 * Self-contained ES5-safe <head> boot script for /community-prompt?id=<N>.
 * Starts the API fetch (or reads lscache) immediately in <head> and renders a
 * non-interactive sibling preview overlay outside #__docusaurus so mobile LCP
 * lands before main.js + route chunks finish downloading and hydrating.
 */
export const COMMUNITY_PROMPT_BOOT_SCRIPT = `(function(){
  try {
    var root = document.documentElement;
    if (window.__AISHORT_EARLY_BOOTED__ || root.getAttribute("data-has-hydrated") === "true") return;
    window.__AISHORT_EARLY_BOOTED__ = true;
    var m = /[?&]id=([1-9]\\d*)(?:&|$)/.exec(location.search);
    if (!m) return;
    var id = parseInt(m[1], 10);
    if (!(id > 0)) return;

    var claimed = false;
    var bodyObserver = null;
    var removeTimer = null;
    function removeEarlyNodes() {
      if (removeTimer) {
        clearTimeout(removeTimer);
        removeTimer = null;
      }
      var el = document.getElementById("aishort-early-cp");
      if (el && el.parentNode) el.parentNode.removeChild(el);
      var st = document.getElementById("aishort-early-cp-style");
      if (st && st.parentNode) st.parentNode.removeChild(st);
      if (window.__AISHORT_EARLY_PROMPT__ === handle) {
        window.__AISHORT_EARLY_PROMPT__ = undefined;
      }
    }
    function dismiss(immediate) {
      claimed = true;
      if (bodyObserver) {
        bodyObserver.disconnect();
        bodyObserver = null;
      }
      if (immediate || !document.getElementById("aishort-early-cp")) {
        removeEarlyNodes();
        return;
      }
      var st = document.getElementById("aishort-early-cp-style");
      if (!st) {
        st = document.createElement("style");
        st.id = "aishort-early-cp-style";
        (document.head || root).appendChild(st);
      }
      st.textContent = "#aishort-early-cp{position:absolute;top:var(--ifm-navbar-height,60px);left:0;right:0;max-height:calc(100vh - var(--ifm-navbar-height,60px));overflow:hidden;z-index:-1;pointer-events:none}#__docusaurus{position:relative;z-index:0;background:var(--ifm-background-color)}";
      if (!removeTimer) {
        removeTimer = setTimeout(removeEarlyNodes, 800);
      }
    }

    function isValidPrompt(item) {
      return !!(item && item.id === id && !item._unavailable && item.title && item.description);
    }

    function readCached() {
      try {
        var prefix = "lscache-pm_" + id;
        var raw = localStorage.getItem(prefix);
        if (!raw) return null;
        var exp = localStorage.getItem(prefix + "-cacheexpiration");
        if (exp) {
          var expMin = parseInt(exp, 10);
          if (!isNaN(expMin) && expMin <= Math.floor(Date.now() / 60000)) return null;
        }
        var obj = JSON.parse(raw);
        if (isValidPrompt(obj)) return obj;
      } catch (e) {}
      return null;
    }

    function fetchFromApi() {
      return fetch(${BULK_ENDPOINT}, {
        method: "POST",
        priority: "high",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [id] })
      })
        .then(function(r) {
          if (!r.ok) return { status: "error" };
          return r.json().then(function(arr) {
            var item = Array.isArray(arr) ? arr[0] : null;
            if (isValidPrompt(item)) return { status: "ok", data: item, source: "api" };
            return { status: "notFound" };
          });
        })
        .catch(function() {
          return { status: "error" };
        });
    }

    var cached = readCached();
    var initialResult = cached ? { status: "ok", data: cached, source: "cache" } : null;
    var promise = initialResult ? Promise.resolve(initialResult) : fetchFromApi();

    var handle = {
      id: id,
      result: initialResult,
      promise: promise,
      dismiss: dismiss
    };
    window.__AISHORT_EARLY_PROMPT__ = handle;

    function buildCodeBody(container, text) {
      var parts = text.split(/(\\[[^\\[\\]\\n]{1,60}\\](?!\\())/g);
      var exactRe = /^\\[[^\\[\\]\\n]{1,60}\\]$/;
      var numRe = /^\\[\\d+\\]$/;
      for (var i = 0; i < parts.length; i++) {
        var part = parts[i];
        if (!part) continue;
        if (exactRe.test(part) && !numRe.test(part)) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "prompt-placeholder-chip";
          chip.textContent = part;
          container.appendChild(chip);
        } else {
          container.appendChild(document.createTextNode(part));
        }
      }
    }

    function mount(item) {
      if (claimed || root.getAttribute("data-has-hydrated") === "true" || !document.body) return;
      if (document.getElementById("aishort-early-cp")) return;

      var style = document.createElement("style");
      style.id = "aishort-early-cp-style";
      style.textContent = "#aishort-early-cp{position:absolute;top:var(--ifm-navbar-height,60px);left:0;right:0;min-height:calc(100vh - var(--ifm-navbar-height,60px));z-index:99;background:var(--ifm-background-color)}";
      (document.head || root).appendChild(style);

      var wrap = document.createElement("div");
      wrap.id = "aishort-early-cp";
      wrap.className = "aishort";
      wrap.setAttribute("aria-hidden", "true");
      wrap.setAttribute("inert", "");

      var row = document.createElement("div");
      row.className = "ant-row ant-row-center";
      row.style.cssText = "margin-top:16px;margin-bottom:24px;padding-inline:12px";

      var col = document.createElement("div");
      col.className = "ant-col ant-col-xs-24 ant-col-sm-22 ant-col-md-20 ant-col-lg-18 ant-col-xl-16 full-width-col";

      var bcSpacer = document.createElement("div");
      bcSpacer.style.cssText = "height:22px;margin-bottom:12px";
      col.appendChild(bcSpacer);

      var card = document.createElement("div");
      card.className = "comp-sheet-card";

      var outerFlex = document.createElement("div");
      outerFlex.style.cssText = "display:flex;flex-direction:column;gap:24px";

      var hero = document.createElement("div");
      hero.style.cssText = "display:flex;flex-direction:column;gap:10px";

      var h1 = document.createElement("h1");
      h1.className = "comp-sheet-title";
      h1.textContent = item.title;
      hero.appendChild(h1);

      var meta = document.createElement("div");
      meta.style.cssText = "font-size:11.5px;color:var(--site-color-text-tertiary);font-family:var(--site-font-mono);min-height:18px";
      meta.textContent = item.owner || "";
      hero.appendChild(meta);
      outerFlex.appendChild(hero);

      if (item.remark) {
        var bq = document.createElement("blockquote");
        bq.className = "comp-sheet-remark";
        bq.textContent = item.remark;
        outerFlex.appendChild(bq);
      }

      var bodySec = document.createElement("div");
      bodySec.style.cssText = "display:flex;flex-direction:column;gap:14px";

      var actionSpacer = document.createElement("div");
      actionSpacer.style.cssText = "height:40px";
      bodySec.appendChild(actionSpacer);

      var codeBox = document.createElement("div");
      codeBox.className = "comp-sheet-code";
      codeBox.style.lineHeight = "1.8";
      buildCodeBody(codeBox, item.description);
      bodySec.appendChild(codeBox);

      outerFlex.appendChild(bodySec);
      card.appendChild(outerFlex);
      col.appendChild(card);
      row.appendChild(col);
      wrap.appendChild(row);
      document.body.appendChild(wrap);

      document.title = item.title + " | AiShort";
    }

    function whenBodyReady(cb) {
      if (document.body) {
        cb();
        return;
      }
      var fired = false;
      function finish() {
        if (fired || !document.body) return;
        fired = true;
        if (bodyObserver) {
          bodyObserver.disconnect();
          bodyObserver = null;
        }
        document.removeEventListener("DOMContentLoaded", finish);
        cb();
      }
      if (typeof MutationObserver !== "undefined") {
        bodyObserver = new MutationObserver(finish);
        bodyObserver.observe(root, { childList: true });
      }
      document.addEventListener("DOMContentLoaded", finish, { once: true });
    }

    promise.then(function(res) {
      handle.result = res;
      if (!res || res.status !== "ok" || claimed || root.getAttribute("data-has-hydrated") === "true") return;
      whenBodyReady(function() {
        mount(res.data);
      });
    });
  } catch (e) {}
})();`;
