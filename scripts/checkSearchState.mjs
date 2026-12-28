import assert from "node:assert/strict";
import test from "node:test";
import { load } from "./loadTestModule.mjs";

const api = load("src/components/SearchBar/searchState.ts");
const { parseFilters, changeName, communityQuery, searchResult, matchesSearch } = api;

test("URL 筛选保留重复标签，忽略未知值和空搜索词", () => {
  assert.deepEqual(parseFilters("?tags=a&tags=b&tags=a&name=&operator=x", ["a"]), {
    selectedTags: ["a", "a"], searchName: null, operator: "OR",
  });
  assert.equal(parseFilters("?operator=AND", []).operator, "AND");
});

test("输入框同词不重复入历史，清空及 Unicode 搜索保留其他参数", () => {
  const search = "?name=a&tags=b&tags=c";
  assert.equal(changeName(search, "a"), null);
  assert.equal(changeName(search, ""), "tags=b&tags=c");
  const next = changeName(search, "😀 +");
  assert.equal(api.readSearchName(next), "😀 +");
  assert.deepEqual(new URLSearchParams(next).getAll("tags"), ["b", "c"]);
});

test("搜索入口统一忽略首尾空白，保留词间空格和加号", () => {
  assert.equal(api.readSearchName("?name=+++"), null);
  assert.equal(parseFilters("?name=+A++B%2B+", []).searchName, "A  B+");
  assert.equal(changeName("?name=a&tags=b", "　a "), null);
  assert.equal(changeName("?name=a&tags=b", " \t　"), "tags=b");
  assert.equal(changeName("", "　A  B+ "), "name=A++B%2B");
});

test("社区换词、返回和排序回到第一页，分页保留查询", () => {
  const initial = { currentPage: 3, searchTerm: "abc", sortField: "id" };
  const changed = communityQuery(initial, { searchTerm: "xyz" });
  assert.deepEqual(changed, { ...initial, currentPage: 1, searchTerm: "xyz" });
  const sorted = communityQuery(initial, { sortField: "upvoteDifference" });
  assert.equal(sorted.currentPage, 1);
  assert.deepEqual(communityQuery(sorted, { currentPage: 4 }), { ...sorted, currentPage: 4 });
  assert.equal(communityQuery(initial, { searchTerm: "" }).currentPage, 1);
});

test("空、失败和有结果分开，局部失败不覆盖有效命中", () => {
  assert.equal(searchResult([], []).status, "empty");
  assert.equal(searchResult([], [], true).status, "failed");
  assert.equal(searchResult([], [{ id: 1 }], true).status, "success");
  assert.equal(searchResult([{ id: 1 }], [], true).status, "success");
  assert.equal(matchesSearch({ id: 1, _unavailable: true }, "x"), false);
  assert.equal(matchesSearch({ id: 1, title: "", description: "", _unavailable: true }, ""), false);
  assert.equal(matchesSearch({ id: 2, notes: "X" }, "x"), true);
});
