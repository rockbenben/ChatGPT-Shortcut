/**
 * sitemap 里的社区提示词条目。每个 locale 单独构建、单独调用一次。
 *
 * 所有 18 个 locale 统一从 communitySnapshot.json 精选（最新 + 最热，去重后 ≤32 条）
 * 注入 `/community-prompt?id=<id>`。UGC 正文虽不随 locale 翻译，但 UI 框架是翻译的，
 * 各语言分别注入可以让各语言用户落地到本地化界面。
 *
 * 合并后的 sitemap 上限见 scripts/buildPhased.mjs（50000 URL）。
 */
import fs from "node:fs";

const LIST_PATH = "/community-prompts";

function loadSnapshotEntries() {
  try {
    const snap = JSON.parse(fs.readFileSync("./src/data/communitySnapshot.json", "utf8"));
    const ids = [...new Set([...(snap.byNewest?.ids || []), ...(snap.byUpvoted?.ids || [])])];
    return ids.map((id) => ({
      id,
      // lastmod 用条目真实 updatedAt（YYYY-MM-DD），缺失时由调用方回退
      lastmod: snap.byId?.[id]?.updatedAt?.split("T")[0] || null,
    }));
  } catch {
    return [];
  }
}

/**
 * @param {{url: string, lastmod?: string}[]} items 默认实现产出的 sitemap items（已补过 lastmod 回退）
 * @param {string} fallbackLastmod YYYY-MM-DD
 * @returns {{url: string, lastmod?: string}[]} 最终的完整 items
 */
export function communitySitemapItems(items, fallbackLastmod) {
  const listUrl = items.find((it) => it.url.endsWith(LIST_PATH))?.url;
  if (!listUrl) return items;

  // 前缀 = origin + baseUrl + 可选的 /<locale>。不解析 pathname，baseUrl 不是 "/" 时也成立。
  const prefix = listUrl.slice(0, -LIST_PATH.length);

  return [
    ...items,
    ...loadSnapshotEntries().map(({ id, lastmod }) => ({
      url: `${prefix}/community-prompt?id=${id}`,
      lastmod: lastmod || fallbackLastmod,
    })),
  ];
}
