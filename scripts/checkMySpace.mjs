import assert from "node:assert/strict";
import test from "node:test";
import isEqual from "lodash/isEqual.js";
import { load } from "./loadTestModule.mjs";

const model = load("src/utils/myspaceUtils.ts");
const card = { type: "favorite", source: "card", id: 2, tags: ["work"] };
const community = { type: "favorite", source: "community", id: 2 };
const prompt = { type: "prompt", source: "userprompt", id: 2, share: true };
const definitions = [{ id: "work", name: "Work", color: "red", order: 0 }];
const items = [community, prompt, card];
const data = model.enrichMySpaceData({ id: 11, favoriteId: 7, items, customTags: definitions });

test("同一 ID 的三类条目分开派生，保留原始排序", () => {
  assert.deepEqual(data.items, items);
  assert.deepEqual(data.favorites.loves, [2]);
  assert.deepEqual(data.favorites.commLoves, [2]);
  assert.deepEqual(data.userprompts, [{ id: 2, share: true, updatedAt: undefined }]);
});

test("两种标签格式归一，旧缓存保留标签分配", () => {
  const legacy = model.enrichMySpaceData({
    id: 11, favoriteId: 7, items: [community, prompt, { ...card, tags: undefined }],
    customTags: { definitions, itemTags: { favorite_card_2: ["work"] } },
  });
  assert.deepEqual(legacy.items, data.items);
  assert.deepEqual(data.favorites.customTags, legacy.favorites.customTags);
});

test("拖拽保留并发新增和同 ID 的不同来源，派生顺序一致", () => {
  const other = { ...card, id: 8 };
  const reordered = model.reorderItems([other, ...items], [card, prompt, community]);
  assert.deepEqual(reordered, [card, prompt, community, other]);
  assert.deepEqual(model.enrichMySpaceData({ ...data, items: reordered }).favorites.loves, [2, 8]);
  assert.deepEqual(model.tagAssignments(model.pruneTags(items, []), []), { definitions: [], itemTags: {} });
  assert.deepEqual(card.tags, ["work"]);
});

test("撤销待提交操作不改变已确认的位置和标签", () => {
  const remove = { id: 2, source: "community", action: "remove" };
  const add = { id: 8, source: "card", action: "add", updatedAt: "now" };
  const pending = new Set([remove, add]);
  const added = { id: 8, source: "card", type: "favorite", updatedAt: "now" };
  assert.deepEqual(model.projectFavorites(pending)(items), [added, prompt, card]);
  pending.delete(remove);
  assert.deepEqual(model.projectFavorites(pending)(items), [added, ...items]);
  pending.delete(add);
  assert.equal(model.projectFavorites(pending), undefined);
  assert.deepEqual(items, [community, prompt, card]);
});

test("服务端增量包含其他设备的增删，保留自建提示词、标签和时间戳", () => {
  const delta = { favoriteId: 7, loves: [8, 2], commLoves: [], added: [{ id: 2, type: "favorite", source: "card", updatedAt: "now" }] };
  const next = model.reconcileFavorites(items, delta);
  assert.deepEqual(next, [{ id: 8, type: "favorite", source: "card" }, prompt, { ...card, updatedAt: "now" }]);
  assert.deepEqual(model.reconcileFavorites(next, delta), next);
});

test("已有响应不覆盖另一笔在途的添加或删除", () => {
  const delta = { favoriteId: 7, loves: [9], commLoves: [], added: [] };
  const pending = new Set([{ id: 2, source: "card", action: "add" }, { id: 9, source: "card", action: "remove" }]);
  const confirmed = model.reconcileFavorites(items, delta);
  assert.deepEqual(model.projectFavorites(pending)(confirmed), [{ id: 2, type: "favorite", source: "card", updatedAt: undefined }, prompt]);
  assert.equal(confirmed[0].id, 9);
});

const assignment = { kind: "assignment", key: model.itemKey(card), before: [], after: ["work"] };

test("同条目并发修改只重放本次增删，保留远端新增标签和其他条目", () => {
  const other = { ...card, tags: ["remote", "old"] };
  const state = { ...data, items: [other, prompt] };
  const next = model.applySpaceEdit(state, { ...assignment, before: ["old"] });
  assert.deepEqual(next.items[0].tags, ["remote", "work"]);
  assert.equal(next.items[1], prompt);
  assert.deepEqual(other.tags, ["remote", "old"]);
  assert.equal(model.applySpaceEdit(state, { ...assignment, key: "missing" }), null);
  assert.equal(model.applySpaceEdit(state, { ...assignment, after: ["deleted"] }), null);
});

test("标签定义或排序基线落后时拒绝覆盖，基线一致时允许删除和排序", () => {
  const definitionsEdit = { kind: "definitions", before: definitions, after: [] };
  assert.deepEqual(model.applySpaceEdit(data, definitionsEdit).items[2].tags, []);
  assert.equal(model.applySpaceEdit(data, { ...definitionsEdit, before: [] }), null);
  const order = { kind: "order", before: items.map(model.itemKey), after: [...items].reverse() };
  assert.deepEqual(model.applySpaceEdit(data, order).items, order.after);
  assert.equal(model.applySpaceEdit(data, { ...order, before: [...order.before].reverse() }), null);
  assert.equal(model.applySpaceEdit(data, { ...order, before: order.before.slice(1) }), null);
});

function saves(getAuthToken, api) {
  return load("src/components/user/myspace/spaceSaves.ts", {
    "lodash/isEqual": isEqual,
    "@site/src/api/token": { getAuthToken },
    "@site/src/api/myspace": api,
    "@site/src/utils/myspaceUtils": model,
    "@site/src/utils/spaceActivity": load("src/utils/spaceActivity.ts"),
  });
}

test("标签提交串行跨卸载，过期会话不再提交", async () => {
  let token = "A";
  const calls = [];
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const { saveSpaceEdit, waitForSpaceSaves } = saves(() => token, {
    getMySpace: async () => ({ data: { ...data, items: [community, prompt, { ...card, tags: [] }] } }),
    updateCustomTags: async () => { calls.push("start"); await gate; },
  });
  const session = { getUserAuth: () => ({ data }), syncMySpaceState: () => calls.push("commit") };
  const first = saveSpaceEdit(assignment, session);
  await new Promise((resolve) => setImmediate(resolve));
  const second = saveSpaceEdit(assignment, session);
  const exported = waitForSpaceSaves().then(() => calls.push("export"));
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, ["start"]);
  token = "B";
  release();
  await Promise.all([assert.rejects(first, /Session changed/), assert.rejects(second, /Session changed/), exported]);
  assert.deepEqual(calls, ["start", "export"]);
});

test("缺失用户 ID 时拒绝错误收藏空间、无效响应及校验中切换账号", async () => {
  const owner = { ...data, id: undefined };
  let token = "A";
  let writes = 0;
  let snapshot;
  const { saveSpaceEdit } = saves(() => token, {
    getMySpace: async () => ({ data: snapshot() }),
    updateCustomTags: async () => { writes++; },
  });
  const session = { getUserAuth: () => ({ data: owner }), syncMySpaceState: () => { writes++; } };
  for (snapshot of [() => null, () => ({ ...owner, favoriteId: 99 }), () => { token = "B"; return owner; }]) {
    await assert.rejects(saveSpaceEdit(assignment, session), /superseded/);
  }
  assert.equal(writes, 0);
});

test("拒绝已过期或无效的会话，保留无 exp 的旧 token", () => {
  const api = load("src/api/token.ts", { "@docusaurus/ExecutionEnvironment": { default: { canUseDOM: false } } });
  for (const token of ["bad", "test.eyJleHAiOjF9.sig"]) {
    api.persistAuthToken(token);
    assert.equal(api.readValidToken(), null);
    assert.equal(api.getAuthToken(), null);
  }
  api.persistAuthToken("test.e30.test");
  assert.equal(api.readValidToken(), "test.e30.test");
});

test("校验期间合并不同条目的增删，保留服务端其他分配，只写一次", async () => {
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  let reads = 0;
  const writes = [];
  const api = saves(() => "A", {
    getMySpace: async () => { reads++; await gate; return { data }; },
    updateCustomTags: async (tags) => writes.push(tags),
  });
  const session = { getUserAuth: () => ({ data }), syncMySpaceState() {} };
  const a = api.saveSpaceEdit({ ...assignment, key: model.itemKey(prompt) }, session);
  await new Promise((resolve) => setImmediate(resolve));
  const b = api.saveSpaceEdit({ ...assignment, key: model.itemKey(community) }, session);
  release();
  await Promise.all([a, b, api.waitForSpaceSaves()]);
  assert.equal(reads, 1);
  assert.deepEqual(writes, [{ definitions, itemTags: {
    favorite_card_2: ["work"], favorite_community_2: ["work"], prompt_userprompt_2: ["work"],
  } }]);
});

test("合并撤销保留远端同名标签，已完成的标签和拖拽不重写", async () => {
  const api = saves(() => "A", { getMySpace: async () => ({ data }) });
  let synced;
  const session = { getUserAuth: () => ({ data }), syncMySpaceState(next) { synced = next; } };
  await Promise.all([
    api.saveSpaceEdit(assignment, session),
    api.saveSpaceEdit({ ...assignment, before: ["work"], after: [] }, session),
  ]);
  assert.deepEqual(synced.items, items);
  await api.saveSpaceEdit(assignment, session);
  await api.saveSpaceEdit({ kind: "order", before: [...items].reverse().map(model.itemKey), after: items }, session);
  assert.deepEqual(synced.items, items);
});

test("跨页通知晚于校验开始，仅在快照一致时继续提交", async () => {
  let current = data;
  let writes = 0;
  let incoming;
  const api = saves(() => "A", {
    getMySpace: async () => {
      current = incoming;
      return { data };
    },
    updateCustomTags: async () => { writes++; },
  });
  const session = { getUserAuth: () => ({ data: current }), syncMySpaceState() {} };
  const edit = { ...assignment, key: model.itemKey(prompt) };
  incoming = structuredClone(data);
  await api.saveSpaceEdit(edit, session);
  incoming = { ...data, items: data.items.slice(1) };
  await assert.rejects(api.saveSpaceEdit(edit, session), /Superseded/);
  assert.equal(writes, 1);
});
