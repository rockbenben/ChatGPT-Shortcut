// 只在回到前台时校验。编辑或写入期间不让后台响应覆盖草稿和乐观更新。
let active = 0;
let revision = 0;
let deferred: (() => void) | undefined;

export function beginSpaceEdit() {
  active++;
  revision++;
  return () => {
    active--;
    if (!active) deferred?.();
  };
}

export function watchSpaceResume(refresh: (stillIdle: () => boolean) => Promise<void>) {
  let nextCheck = 0;
  const resume = () => {
    deferred = undefined;
    if (document.visibilityState !== "visible" || !navigator.onLine || Date.now() < nextCheck) return;
    if (active) {
      deferred = resume;
      return;
    }
    nextCheck = Date.now() + 15_000;
    const start = revision;
    void refresh(() => start === revision);
  };
  window.addEventListener("focus", resume);
  window.addEventListener("online", resume);
  document.addEventListener("visibilitychange", resume);
  return () => {
    window.removeEventListener("focus", resume);
    window.removeEventListener("online", resume);
    document.removeEventListener("visibilitychange", resume);
    deferred = undefined;
  };
}
