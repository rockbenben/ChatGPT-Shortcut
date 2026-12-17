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
