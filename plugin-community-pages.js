/**
 * 社区提示词同源 CDN 数据分片生成器 —— 仅 speedup/data-retrieval 分支有此文件。
 *
 * 构建期在 `postBuild` 阶段读取 `src/data/community/<id>.json`（全量语料），按 `id % 256`
 * 打包为 256 个纯 JSON 文件，输出到默认 locale 根目录下的 `community-data/<bucket>.json`。
 *
 * ── 为什么不再生成 `/community-prompt/<id>` 静态 HTML 路由 ──
 *  - 18 种语言共用同一份 UGC 语料；仅给默认 locale 出 1,400 个静态页会让全站 `main.js`
 *    额外背负 ~234 KB（~22 KB gzip）的路由表与 chunk 登记（首页、文档页全都要付），
 *    同时使这 1,400 页自动产出 23,800 条指向 404 的非默认语言 `hreflang`。
 *  - 统一使用 `/<locale>/community-prompt?id=<N>` 后：
 *    1) 18 种语言共享同一份 `community-data/*.json`（只在默认 locale 构建时写一次，不占 17 倍文件数）；
 *    2) 0 字节进入 `main.js`；
 *    3) 冷加载由 `<head>` 引导脚本从同源 EdgeOne CDN 拉取分片，SPA 跳转复用同一分片，
 *       彻底规避 `api.newzone.top` 跨境超时对移动端 LCP 的拖累。
 */
const fs = require("fs");
const path = require("path");

const DATA_DIR = "src/data/community";

module.exports = function communityPagesPlugin(context, options = {}) {
  const { siteDir, i18n } = context;
  // enabled: 总开关，见 docusaurus.config.js 顶部的 COMMUNITY_DATA_SHARDS。
  // 只在默认 locale 构建时写一次根产物，避免重复写入 18 次。
  const enabled = options.enabled !== false && i18n.currentLocale === i18n.defaultLocale;

  return {
    name: "community-prompt-pages",

    async postBuild({ outDir }) {
      if (!enabled) return;
      const corpusDir = path.join(siteDir, DATA_DIR);
      if (!fs.existsSync(corpusDir)) return;

      const { COMMUNITY_SHARD_MOD, COMMUNITY_SHARD_DIR } = await import("./src/utils/communityDataShards.mjs");
      const buckets = Array.from({ length: COMMUNITY_SHARD_MOD }, () => ({}));
      let totalItems = 0;

      for (const file of fs.readdirSync(corpusDir)) {
        if (!/^\d+\.json$/.test(file)) continue;
        const item = JSON.parse(fs.readFileSync(path.join(corpusDir, file), "utf8"));
        if (!item || !Number.isInteger(item.id)) continue;
        buckets[item.id % COMMUNITY_SHARD_MOD][item.id] = item;
        totalItems++;
      }

      const shardOutDir = path.join(outDir, COMMUNITY_SHARD_DIR);
      fs.mkdirSync(shardOutDir, { recursive: true });
      await Promise.all(
        buckets.map((bucket, idx) =>
          fs.promises.writeFile(path.join(shardOutDir, `${idx}.json`), JSON.stringify(bucket), "utf8"),
        ),
      );
      console.log(`[community-pages] wrote ${buckets.length} data shards (${totalItems} prompts) to ${COMMUNITY_SHARD_DIR}/`);
    },
  };
};
