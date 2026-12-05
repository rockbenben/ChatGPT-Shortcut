import { useCallback, useEffect, useState, type DependencyList, type RefObject } from "react";

export interface ScrollStripState {
  hasOverflow: boolean;
  fadeStart: boolean;
  fadeEnd: boolean;
}

const EMPTY_SCROLL_STATE: ScrollStripState = { hasOverflow: false, fadeStart: false, fadeEnd: false };

/**
 * Horizontally reveal a child element inside a scrollable strip without
 * triggering vertical page scroll (unlike `Element.scrollIntoView`).
 */
export function scrollChildIntoHorizontalView(container: HTMLElement, target: HTMLElement, margin = 8): void {
  const cRect = container.getBoundingClientRect();
  const tRect = target.getBoundingClientRect();
  if (cRect.width === 0) return;

  if (tRect.left < cRect.left + margin) {
    container.scrollLeft -= cRect.left + margin - tRect.left;
  } else if (tRect.right > cRect.right - margin) {
    container.scrollLeft += tRect.right - (cRect.right - margin);
  }
}

/**
 * Measure horizontal overflow + directional edge fades and convert vertical mouse-wheel
 * scrolling into horizontal scroll when collapsed (needed in desktop extension side panels).
 */
export function useHorizontalScrollStrip(
  ref: RefObject<HTMLElement | null>,
  disabled: boolean,
  deps: DependencyList = [],
): { scrollState: ScrollStripState; updateScrollState: () => void } {
  const [scrollState, setScrollState] = useState<ScrollStripState>(EMPTY_SCROLL_STATE);

  const updateScrollState = useCallback(() => {
    const el = ref.current;
    const next: ScrollStripState =
      !el || disabled || el.clientWidth === 0
        ? EMPTY_SCROLL_STATE
        : (() => {
            const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
            const hasOverflow = maxScroll > 2;
            const offset = Math.abs(el.scrollLeft);
            return {
              hasOverflow,
              fadeStart: hasOverflow && offset > 2,
              fadeEnd: hasOverflow && maxScroll - offset > 2,
            };
          })();

    setScrollState((prev) =>
      prev.hasOverflow === next.hasOverflow && prev.fadeStart === next.fadeStart && prev.fadeEnd === next.fadeEnd ? prev : next,
    );
  }, [ref, disabled]);

  useEffect(() => {
    updateScrollState();
    const el = ref.current;
    const observer = typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(updateScrollState) : null;
    if (el && observer) {
      observer.observe(el);
    }
    window.addEventListener("resize", updateScrollState);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) updateScrollState();
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, disabled, updateScrollState, ...deps]);

  useEffect(() => {
    const el = ref.current;
    if (!el || disabled) return;

    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.deltaY === 0) return;

      const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1;
      const prev = el.scrollLeft;
      el.scrollLeft += e.deltaY * dir;
      if (el.scrollLeft !== prev) {
        e.preventDefault();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, disabled, ...deps]);

  return { scrollState, updateScrollState };
}
