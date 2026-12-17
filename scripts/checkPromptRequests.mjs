import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

function load(path, imports = {}) {
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (name) => imports[name]);
  return exports;
}

function fixture() {
  const posts = [];
  const queries = [];
  const cache = new Map();
  const setCache = (key, value) => cache.set(key, value);
  const apiClient = {
    async post(url, { ids }) {
      posts.push(ids);
      return { data: ids.filter((id) => id !== 404).reverse().map((id) => ({ id })) };
    },
    async get(url) {
      queries.push(new URL(url, "https://example.org").searchParams);
      return { status: 200, headers: {}, data: { data: [], meta: { pagination: { total: 0 } } } };
    },
  };
  const api = load("src/api/prompts.ts", {
    "./client": { apiClient },
    "@site/src/utils/dedupe": load("src/utils/dedupe.ts"),
    "@site/src/utils/cache": {
      getCache: (key) => cache.get(key), setCache, setCacheWithETag: setCache,
      getPromptCacheKey: (type, id) => type + id, getListCacheKey: (...args) => JSON.stringify(args),
      getPromptTTL: () => 60, extendCacheIfNeeded() {}, getETag() {}, CACHE_PREFIX: {}, CACHE_TTL: {},
    },
  });
  return { ...api, posts, queries };
}

for (const type of ["commus", "userprompts"]) {
  test(type + " 并发共享请求，每个调用者保留自己的顺序", async () => {
    const { getPrompts, posts } = fixture();
    for (const [ids, missing] of [[[11, 22], [11, 22]], [[11, 33], [33]], [[22, 33], []]]) {
      posts.length = 0;
      const reversed = [...ids].reverse();
      const result = await Promise.all([getPrompts(type, ids), getPrompts(type, reversed)]);
      assert.deepEqual(posts, missing.length ? [missing] : []);
      assert.deepEqual(result.map((items) => items.map(({ id }) => id)), [ids, reversed]);
    }
    assert.deepEqual(await getPrompts(type, [404, 11, 11]), [{ id: 11 }]);
  });
}

test("强制刷新详情跳过缓存，缺失返回 null", async () => {
  const { getSingleCommPrompt, posts } = fixture();
  await getSingleCommPrompt(11);
  assert.deepEqual(await getSingleCommPrompt(11, { force: true }), { id: 11 });
  assert.equal(await getSingleCommPrompt(404, { force: true }), null);
  assert.deepEqual(posts, [[11], [11], [404]]);
});

test("社区搜索按码点截断，缓存与请求使用同一搜索词", async () => {
  const { getCommPrompts, queries } = fixture();
  const search = (term) => getCommPrompts(1, 16, "id", "desc", term);
  const boundary = "a".repeat(99) + "😀";
  for (const term of [boundary, "中文 日本語 e\u0301 C# C++ &"]) {
    await search(term);
    for (const [index, field] of ["description", "title", "remark"].entries()) {
      assert.equal(queries.at(-1).get(`filters[$or][${index}][${field}][$containsi]`), term);
    }
  }
  await search(boundary + "extra");
  assert.equal(queries.length, 2);
});
