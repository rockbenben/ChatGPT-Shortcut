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

// 保存前的强校验已经覆盖此前因编辑而推迟的前台读取。
// 校验开始之后发生的新唤醒保留，失败时也不吞掉原来的同步。
export function captureDeferredResume() {
  const previous = deferred;
  return () => {
    if (deferred === previous) deferred = undefined;
  };
}

// 所有收藏相关写入共享同一队列。没有 Web Locks 的浏览器仍保证本页按提交顺序执行。
let writes = Promise.resolve();

export function withSpaceWriteLock<T>(run: () => Promise<T>): Promise<T> {
  const result = writes.then(() =>
    globalThis.navigator?.locks ? navigator.locks.request("aishort-space-write", run) : run()
  );
  writes = result.then(() => {}, () => {});
  return result;
}

export async function waitForSpaceWrites() {
  let last: Promise<void>;
  do {
    last = writes;
    await last;
  } while (last !== writes);
}

const COOLDOWN = 15_000;

export function watchSpaceResume(refresh: (stillIdle: () => boolean, onUnchanged: () => void) => Promise<void>) {
  const listeners = new AbortController();
  const { signal } = listeners;
  let nextCheck = 0;
  let unchanged = false;
  let timer: number | undefined;
  let away = false;

  const leave = () => {
    away = true;
    window.clearTimeout(timer);
    timer = undefined;
    deferred = undefined;
  };

  const check = () => {
    timer = undefined;
    deferred = undefined;
    if (signal.aborted || away || document.visibilityState !== "visible" || !navigator.onLine) return;
    if (active) {
      deferred = () => check();
      return;
    }
    const now = Date.now();
    if (now < nextCheck) {
      timer = window.setTimeout(check, nextCheck - now);
      return;
    }
    nextCheck = now + COOLDOWN;
    const start = revision;
    // 读取期间打开编辑器会使这次响应失效，编辑完成后补一次，网络失败不自动重试。
    const previous = unchanged;
    unchanged = false;
    const stillIdle = () => !signal.aborted && start === revision;
    void refresh(stillIdle, () => {
      if (!stillIdle()) return;
      // 连续两次 304 后才延长间隔。200、失败和重连均恢复短间隔。
      unchanged = true;
      if (previous) nextCheck = now + 2 * COOLDOWN;
    }).then(() => {
      if (!signal.aborted && start !== revision && timer === undefined) check();
    });
  };

  const resume = () => {
    if (document.visibilityState !== "visible" || !navigator.onLine) return;
    // 同一次恢复常连发 visibilitychange 和 focus。冷却期内只给真正离开过的页面补一次。
    const returned = away;
    away = false;
    if (timer === undefined && (returned || Date.now() >= nextCheck)) check();
  };

  window.addEventListener("blur", leave, { signal });
  window.addEventListener("offline", () => {
    unchanged = false;
    nextCheck = Math.min(nextCheck, Date.now() + COOLDOWN);
    leave();
  }, { signal });
  window.addEventListener("pagehide", leave, { signal });
  window.addEventListener("focus", resume, { signal });
  window.addEventListener("online", resume, { signal });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) resume();
  }, { signal });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resume();
    else leave();
  }, { signal });
  return () => {
    listeners.abort();
    leave();
  };
}
