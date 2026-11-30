import { useEffect, useState } from "react";

const INTERACTION_EVENTS: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "touchstart", "scroll"];
const PASSIVE_DELAY_MS = 1500;
const IDLE_TIMEOUT_MS = 2000;

let armed = false;
let scheduled = false;
const listeners = new Set<() => void>();

function ensureScheduled(): void {
  if (armed || scheduled || typeof window === "undefined") return;
  scheduled = true;

  let timerId: ReturnType<typeof setTimeout> | undefined;
  let idleId: number | undefined;

  const cleanup = () => {
    INTERACTION_EVENTS.forEach((ev) => window.removeEventListener(ev, arm));
    window.removeEventListener("load", onLoad);
    if (timerId !== undefined) {
      clearTimeout(timerId);
      timerId = undefined;
    }
    if (idleId !== undefined && "cancelIdleCallback" in window) {
      (window as any).cancelIdleCallback(idleId);
      idleId = undefined;
    }
  };

  function arm() {
    if (armed) return;
    armed = true;
    cleanup();
    const pending = Array.from(listeners);
    listeners.clear();
    pending.forEach((cb) => cb());
  }

  function scheduleIdle() {
    if (armed) return;
    if ("requestIdleCallback" in window) {
      idleId = (window as any).requestIdleCallback(arm, { timeout: IDLE_TIMEOUT_MS });
    } else {
      arm();
    }
  }

  function onLoad() {
    if (armed) return;
    timerId = setTimeout(scheduleIdle, PASSIVE_DELAY_MS);
  }

  INTERACTION_EVENTS.forEach((ev) => window.addEventListener(ev, arm, { passive: true, once: true }));

  if (document.readyState === "complete") {
    onLoad();
  } else {
    window.addEventListener("load", onLoad, { once: true });
  }
}

/** Whether deferred ads are armed for loading in this SPA session. */
export function isAdsArmed(): boolean {
  return armed;
}

/** Subscribe to ad arming; fires immediately if already armed. Returns an unsubscribe callback. */
export function onAdsArmed(listener: () => void): () => void {
  if (armed) {
    listener();
    return () => {};
  }
  if (typeof window === "undefined") {
    return () => {};
  }
  listeners.add(listener);
  ensureScheduled();
  return () => {
    listeners.delete(listener);
  };
}

/** React hook returning true once user interaction or post-load idle delay has armed ad loading. */
export function useAdsArmed(): boolean {
  const [ready, setReady] = useState<boolean>(() => isAdsArmed());

  useEffect(() => {
    if (ready) return;
    return onAdsArmed(() => setReady(true));
  }, [ready]);

  return ready;
}
