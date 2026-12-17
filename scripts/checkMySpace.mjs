import assert from "node:assert/strict";
import test from "node:test";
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

test("取消失败只还原自己的位置和标签，保留并发新增", () => {
  const change = model.changeFavorite(items, 2, "community", "remove");
  const added = model.changeFavorite(change.items, 8, "card", "add");
  assert.deepEqual(change.rollback(added.items), [added.items[0], ...items]);
  assert.deepEqual(added.rollback(added.items), [prompt, card]);
  assert.equal(model.changeFavorite(items, 2, "card", "add"), null);
  assert.equal(model.changeFavorite(items, 42, "card", "remove"), null);
});

test("服务端增量包含其他设备的增删，保留自建提示词、标签和时间戳", () => {
  const delta = { favoriteId: 7, loves: [8, 2], commLoves: [], added: [{ id: 2, type: "favorite", source: "card", updatedAt: "now" }] };
  const next = model.reconcileFavorites(items, delta);
  assert.deepEqual(next, [{ id: 8, type: "favorite", source: "card" }, prompt, { ...card, updatedAt: "now" }]);
  assert.deepEqual(model.reconcileFavorites(next, delta), next);
});

test("已有响应不覆盖另一笔在途的添加或删除", () => {
  const delta = { favoriteId: 7, loves: [9], commLoves: [], added: [] };
  const pending = new Map([["card_2", 1], ["card_9", 2]]);
  assert.deepEqual(model.reconcileFavorites(items, delta, pending), [prompt, card]);
});

test("标签提交串行跨卸载，过期会话不再提交", async () => {
  let token = "A";
  const { saveTags, waitForTagSaves } = load("src/components/user/myspace/tagSaves.ts", {
    "@site/src/api/token": { getAuthToken: () => token },
  });
  const calls = [];
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const first = saveTags(async (current) => {
    calls.push("start");
    await gate;
    if (current()) calls.push("commit");
  });
  const second = saveTags(async () => calls.push("second"));
  const exported = waitForTagSaves().then(() => calls.push("export"));
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, ["start"]);
  token = "B";
  release();
  await Promise.all([first, second, exported]);
  assert.deepEqual(calls, ["start", "export"]);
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
