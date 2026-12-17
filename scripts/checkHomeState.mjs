import assert from "node:assert/strict";
import test from "node:test";
import { load } from "./loadTestModule.mjs";

const api = load("src/utils/homeCardOrder.ts");
const { createCardOrder, splitCards } = api;

const order = createCardOrder([{ id: 2 }, { id: 3 }], [1, 2, 3, 4, 5]);
const cards = new Map([2, 3, 5, 1, 4, 99].map((id) => [id, { id }]));

test("首屏优先，续载按官方顺序，未知 ID 排最后", () => {
  const { favoritePrompts, otherPrompts } = splitCards(cards, [], order);
  assert.deepEqual(favoritePrompts, []);
  assert.deepEqual(otherPrompts.map((row) => row.id), [2, 3, 1, 4, 5, 99]);
});

test("收藏按用户顺序跳过未加载项，取消后回到原位并保留卡片引用", () => {
  const first = splitCards(cards, [5, 888, 2], order);
  assert.deepEqual(first.favoritePrompts.map((row) => row.id), [5, 2]);
  assert.deepEqual(first.otherPrompts.map((row) => row.id), [3, 1, 4, 99]);
  const next = splitCards(cards, [5], order);
  assert.equal(next.otherPrompts[0], first.favoritePrompts[1]);
  assert.equal(next.favoritePrompts[0], cards.get(5));
  assert.deepEqual([...cards.keys()], [2, 3, 5, 1, 4, 99]);
});
