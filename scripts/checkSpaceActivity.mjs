import assert from "node:assert/strict";
import test from "node:test";
import { load } from "./loadTestModule.mjs";

function setup(t, refresh = async () => {}) {
  const activity = load("src/utils/spaceActivity.ts");
  let now = 0;
  const calls = [];
  const timers = new Map();
  const win = new EventTarget();
  const doc = new EventTarget();
  doc.visibilityState = "visible";
  const network = { onLine: true };
  win.setTimeout = (fn, delay) => {
    const id = timers.size + 1;
    timers.set(id, { at: now + delay, fn });
    return id;
  };
  win.clearTimeout = (id) => timers.delete(id);
  for (const [key, value] of Object.entries({ window: win, document: doc, navigator: network })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  t.mock.method(Date, "now", () => now);
  const stop = activity.watchSpaceResume((idle, unchanged) => {
    calls.push(now);
    return refresh(idle, unchanged);
  });
  return {
    calls, stop, edit: activity.beginSpaceEdit, capture: activity.captureDeferredResume,
    emit(type, props) {
      win.dispatchEvent(Object.assign(new Event(type), props));
    },
    visible(value) {
      doc.visibilityState = value ? "visible" : "hidden";
      doc.dispatchEvent(new Event("visibilitychange"));
    },
    online(value) {
      network.onLine = value;
      win.dispatchEvent(new Event(value ? "online" : "offline"));
    },
    advance(ms) {
      const end = now + ms;
      for (const [id, { at, fn }] of timers) {
        if (at > end) continue;
        timers.delete(id);
        now = at;
        fn();
      }
      now = end;
    },
  };
}

test("恢复事件合并，持续空闲不轮询", (t) => {
  const { emit, visible, advance, calls } = setup(t);
  emit("pageshow", { persisted: false });
  assert.deepEqual(calls, []);
  for (let i = 0; i < 10; i++) {
    emit("focus");
    visible(true);
  }
  advance(60_000);
  assert.deepEqual(calls, [0]);
});

test("冷却期间再次离开并返回只补一次校验", (t) => {
  const { emit, visible, advance, calls } = setup(t);
  emit("focus");
  advance(1000);
  emit("blur");
  emit("focus");
  visible(false);
  emit("focus");
  visible(true);
  emit("focus");
  advance(13_999);
  assert.deepEqual(calls, [0]);
  advance(60_000);
  assert.deepEqual(calls, [0, 15_000]);
});

test("后台、断网不发请求，网络恢复和 BFCache 返回时校验", (t) => {
  const { emit, visible, online, advance, calls } = setup(t);
  emit("focus");
  online(false);
  emit("focus");
  advance(1000);
  online(true);
  advance(14_000);
  assert.deepEqual(calls, [0, 15_000]);
  emit("pagehide");
  emit("pageshow", { persisted: true });
  visible(false);
  advance(60_000);
  assert.equal(calls.length, 2);
  visible(true);
  advance(60_000);
  emit("pageshow", { persisted: true });
  assert.deepEqual(calls, [0, 15_000, 75_000, 135_000]);
});

test("校验期间开始编辑则丢弃旧响应，全部提交后补一次", async (t) => {
  let stillIdle;
  const { emit, edit, advance, calls } = setup(t, async (idle) => { stillIdle = idle; });
  emit("focus");
  const finishFirst = edit();
  const finishLast = edit();
  assert.equal(stillIdle(), false);
  await Promise.resolve();
  finishFirst();
  advance(20_000);
  assert.equal(calls.length, 1);
  finishLast();
  assert.deepEqual(calls, [0, 20_000]);
});

test("登出后撤销未完成的校验、计时和监听", async (t) => {
  let stillIdle;
  const { emit, edit, stop, advance, calls } = setup(t, async (idle) => { stillIdle = idle; });
  emit("focus");
  emit("blur");
  emit("focus");
  stop();
  assert.equal(stillIdle(), false);
  edit()();
  await Promise.resolve();
  advance(60_000);
  emit("focus");
  assert.deepEqual(calls, [0]);
});

test("保存校验消费旧唤醒，不吞掉校验期间的新唤醒", (t) => {
  const { emit, edit, capture, calls } = setup(t);
  const done = edit();
  emit("focus");
  capture()();
  done();
  assert.deepEqual(calls, []);
  const finish = edit();
  emit("focus");
  const validated = capture();
  emit("blur");
  emit("focus");
  validated();
  finish();
  assert.deepEqual(calls, [0]);
});

test("连续 304 延长间隔，重连、失败和数据变化恢复短间隔", (t) => {
  const responses = [304, 304, 304, 304, 503, 304, 200, 304];
  const { emit, online, advance, calls } = setup(t, async (_, unchanged) => {
    if (responses.shift() === 304) unchanged();
  });
  const resume = () => { emit("blur"); emit("focus"); };
  resume();
  for (let i = 0; i < 3; i++) {
    resume();
    advance(15_000);
  }
  assert.deepEqual(calls, [0, 15_000, 45_000]);
  online(false);
  online(true);
  advance(15_000);
  for (let i = 0; i < 4; i++) {
    resume();
    advance(15_000);
  }
  assert.deepEqual(calls, [0, 15_000, 45_000, 60_000, 75_000, 90_000, 105_000, 120_000]);
});

test("没有 Web Locks 时收藏与标签串行，失败不阻塞后续写入和导出", async () => {
  const { withSpaceWriteLock, waitForSpaceWrites } = load("src/utils/spaceActivity.ts");
  const calls = [];
  const first = withSpaceWriteLock(async () => {
    await new Promise((resolve) => setImmediate(resolve));
    calls.push("favorite");
    throw new Error("503");
  });
  const next = withSpaceWriteLock(async () => calls.push("tags"));
  const exported = waitForSpaceWrites().then(() => calls.push("export"));
  await Promise.all([assert.rejects(first, /503/), next, exported]);
  assert.deepEqual(calls, ["favorite", "tags", "export"]);
});
