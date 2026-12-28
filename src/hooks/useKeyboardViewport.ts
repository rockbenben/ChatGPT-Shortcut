import { useEffect } from "react";

function editable(element: Element | null) {
  return (element instanceof HTMLTextAreaElement && !element.readOnly) ||
    (element instanceof HTMLInputElement && !element.readOnly && /^(text|password|email|search|number|url|tel)$/.test(element.type));
}

// 只滚动当前区域。原生 scrollIntoView 还会带动遮罩和背景页面。
function revealControl(field: HTMLElement, top: number, height: number, modal: Element | null, typing: boolean) {
  const scroller = field.closest<HTMLElement>(".keyboard-scroll, .auth-editor-modal .ant-modal-body");
  if (modal && !scroller) return;
  const bounds = scroller?.getBoundingClientRect();
  const sticky = scroller?.querySelector<HTMLElement>(".keyboard-submit, .ant-modal-confirm-btns, [data-visibility]");
  // 下滑隐藏的导航栏会在回滚到输入框时重新出现。
  const navHeight = modal ? 0 : document.querySelector(".navbar--fixed-top")?.getBoundingClientRect().height ?? 0;
  const start = Math.max(top, navHeight, bounds?.top ?? top) + 8;
  const end = Math.min(top + height, bounds?.bottom ?? Infinity,
    sticky && !sticky.contains(field) && getComputedStyle(sticky).position === "sticky"
      ? sticky.getBoundingClientRect().top : Infinity) - 8;
  if (end <= start) return;
  if (field instanceof HTMLTextAreaElement && scroller) {
    scroller.style.setProperty("--editor-height", Math.max(48, scroller.clientHeight - 16) + "px");
  }
  const box = field.closest(".comment-editor-input, .ant-input-affix-wrapper, .prompt-editor-stats, .ant-checkbox-wrapper") ?? field;
  const rect = box.getBoundingClientRect();
  const submit = !modal && field.closest("form")?.querySelector("button[type=submit]");
  const submitBottom = submit ? submit.getBoundingClientRect().bottom : Infinity;
  const bottom = submitBottom - rect.top <= end - start ? Math.max(rect.bottom, submitBottom) : rect.bottom;
  let delta = bottom > end ? bottom - end : Math.min(0, rect.top - start);
  if (bottom - rect.top > end - start) {
    delta = field instanceof HTMLTextAreaElement && field.selectionStart === field.value.length ? bottom - end : rect.top - start;
  }
  if (Math.abs(delta) > 1) (scroller ?? window).scrollBy({ top: delta, behavior: "instant" });
  if (typing && field instanceof HTMLTextAreaElement && field.selectionStart === field.value.length) {
    field.scrollTop = field.scrollHeight;
  }
}

export function useKeyboardViewport() {
  useEffect(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    let restingHeight = window.innerHeight;
    let restingWidth = window.innerWidth;
    let anchor: HTMLElement | null = null;
    let owner: Element | null = null;
    let frame = 0;
    let settleTimer = 0;
    let typing = false;
    let manual = false;

    function reset() {
      delete root.dataset.keyboard;
      root.style.removeProperty("--keyboard-height");
      root.style.removeProperty("--keyboard-top");
      root.style.removeProperty("--keyboard-inset");
      root.style.removeProperty("--keyboard-start");
      anchor = null;
      owner = null;
    }

    function update(settled = false) {
      const height = viewport?.height ?? window.innerHeight;
      const top = viewport?.offsetTop ?? 0;
      const active = document.activeElement;
      const field = active instanceof HTMLElement ? active : null;
      const modal = field?.closest(".ant-modal-wrap") ?? null;
      // emoji-mart 的搜索框位于 shadow root 内，布局定位使用宿主元素。
      const editing = editable(field?.shadowRoot?.activeElement ?? field);
      // 分屏或缩窗可能与搜索框聚焦发生在同一帧。宽度变化时不能沿用旧窗口高度。
      // 仅布局高度变化的浏览器，等页面输入框失焦且视口稳定后再更新基准。
      const pageBlurred = settled && !owner && !modal && !editing && Math.abs(window.innerHeight - height) < 2;
      const widthChanged = Math.abs(window.innerWidth - restingWidth) > (owner || modal ? 120 : 1);
      if ((!anchor && !editing) || widthChanged || pageBlurred) {
        restingHeight = window.innerHeight;
        restingWidth = window.innerWidth;
      }
      const reduced = Math.max(restingHeight, window.innerHeight) - height >= 100;
      const mobile = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
      if (!mobile || (viewport && viewport.scale > 1.05)) {
        reset();
        return;
      }

      // 按钮、统计、密码可见性控件也会临时获得焦点。键盘状态以视口为准。
      if (field && editing && reduced) {
        anchor = field;
        owner = modal;
      } else if (reduced && modal && modal !== owner && field) {
        // 新弹窗先取得焦点，系统键盘可能仍在收起。按实际视口约束确认框和选择器。
        anchor = field;
        owner = modal;
      } else if (owner && modal === owner && field?.closest(".keyboard-scroll, .ant-modal-body")) {
        if (field.matches("button, summary, input, [tabindex], a")) anchor = field;
      } else if (field !== document.body && modal !== owner) {
        reset();
      }
      if (!reduced) {
        const last = anchor ?? (editing ? field : null);
        const container = owner ?? modal;
        restingHeight = window.innerHeight;
        restingWidth = window.innerWidth;
        reset();
        // 恢复正文高度后，原来在下方的备注或展开的统计区仍应在可见范围内。
        if (container && last?.isConnected && !manual) revealControl(last, top, height, container, false);
        return;
      }
      if (!anchor?.isConnected) {
        reset();
        return;
      }
      root.dataset.keyboard = owner ? "modal" : "page";
      root.style.setProperty("--keyboard-height", height + "px");
      root.style.setProperty("--keyboard-top", top + "px");
      root.style.setProperty("--keyboard-inset", Math.max(0, window.innerHeight - height - top) + "px");
      if (manual || (!owner && !editing)) return;
      if (!owner) {
        // 页首不能再向上滚动时，给被浏览器平移遮住的搜索框留出空间。
        const previous = parseFloat(root.style.getPropertyValue("--keyboard-start")) || 0;
        const origin = anchor.getBoundingClientRect().top + window.scrollY - previous;
        root.style.setProperty("--keyboard-start", Math.max(0, top + 8 - origin) + "px");
      }
      revealControl(anchor, top, height, owner, typing);
    }

    function schedule(event: Event) {
      // 页面手动滚动后，工具栏伸缩也会触发 resize。等重新聚焦或输入再调整位置。
      if (event.type === "focusin" || event.type === "input" || (event.type === "resize" && owner)) manual = false;
      typing ||= event.type === "input";
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        update();
        typing = false;
      });
      if (event.type === "resize" || event.type === "focusin" || event.type === "focusout") {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => update(true), 120);
      }
    }
    function manualScroll() {
      manual = true;
      // 保留失焦后的状态清理。update 会跳过手动滚动后的定位。
    }
    document.addEventListener("focusin", schedule);
    document.addEventListener("focusout", schedule);
    document.addEventListener("input", schedule);
    document.addEventListener("toggle", schedule, true);
    document.addEventListener("touchmove", manualScroll, { passive: true });
    document.addEventListener("wheel", manualScroll, { passive: true });
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    return () => {
      document.removeEventListener("focusin", schedule);
      document.removeEventListener("focusout", schedule);
      document.removeEventListener("input", schedule);
      document.removeEventListener("toggle", schedule, true);
      document.removeEventListener("touchmove", manualScroll);
      document.removeEventListener("wheel", manualScroll);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      reset();
    };
  }, []);
}
