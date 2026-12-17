/**
 * 社区提示词同源 CDN 数据分片生成器 —— 仅 speedup/data-retrieval 分支有此文件。
 *
 * 构建期在 `postBuild` 阶段直接读取 `src/data/community/shard-0..255.json`（与分片数 1:1 对齐），
 * 写入 `community-data/<bucket>.json` 原文分片，以及按语言拆分的 `community-data/zh-Hans-<bucket>.json` 和 `zh-Hant-<bucket>.json`。
 *
 * ── 为什么不再生成 `/community-prompt/<id>` 静态 HTML 路由 ──
 *  - 18 种语言共用同一份 UGC 语料；仅给默认 locale 出 1,400 个静态页会让全站 `main.js`
 *    额外背负 ~234 KB（~22 KB gzip）的路由表与 chunk 登记（首页、文档页全都要付），
 *    同时使这 1,400 页自动产出 23,800 条指向 404 的非默认语言 `hreflang`。
 *  - 统一使用 `/<locale>/community-prompt?id=<N>` 后：
 *    1) 18 种语言共享同一份 `community-data/*.json`（只在站点根写一次）；
 *    2) 0 字节进入 `main.js`；
 *    3) 冷加载由 `<head>` 引导脚本从同源 EdgeOne CDN 拉取分片，SPA 跳转复用同一分片，
 *       彻底规避 `api.newzone.top` 跨境超时对移动端 LCP 的拖累。
 */
const fs = require("fs");
const path = require("path");

const DATA_DIR = "src/data/community";

module.exports = function communityShardsPlugin(context, options = {}) {
  const { siteDir, i18n } = context;
  // enabled: 总开关，见 docusaurus.config.js 顶部的 COMMUNITY_DATA_SHARDS。
  // 单独构建 --locale zh-Hant 等非默认语言时，该语言也部署在站点根。
  const enabled = options.enabled !== false && context.baseUrl === i18n.localeConfigs[i18n.defaultLocale].baseUrl;

  return {
    name: "community-data-shards",

    async postBuild({ outDir }) {
      if (!enabled) return;
      const corpusDir = path.join(siteDir, DATA_DIR);
      if (!fs.existsSync(corpusDir)) return;
      const start = performance.now();

      const { CHINESE_LOCALES, COMMUNITY_SHARD_MOD, COMMUNITY_SHARD_DIR } = await import("./src/utils/communityDataShards.mjs");
      const { buildCommunityChinese } = await import("./scripts/communityChinese.mjs");
      const shardOutDir = path.join(outDir, COMMUNITY_SHARD_DIR);
      fs.mkdirSync(shardOutDir, { recursive: true });

      let totalItems = 0;
      await Promise.all(
        Array.from({ length: COMMUNITY_SHARD_MOD }, async (_, idx) => {
          const srcPath = path.join(corpusDir, `shard-${idx}.json`);
          if (!fs.existsSync(srcPath)) {
            throw new Error(`[community-shards] missing source shard shard-${idx}.json; run node scripts/genCommunityData.mjs --repack`);
          }
          const bucket = JSON.parse(await fs.promises.readFile(srcPath, "utf8"));
          const entries = Object.entries(bucket);
          totalItems += entries.length;
          await fs.promises.writeFile(path.join(shardOutDir, `${idx}.json`), JSON.stringify(bucket), "utf8");

          const localizedBuckets = Object.fromEntries(CHINESE_LOCALES.map((locale) => [locale, {}]));
          await Promise.all(entries.map(async ([id, prompt]) => {
            const zh = await buildCommunityChinese(prompt);
            for (const locale of CHINESE_LOCALES) {
              localizedBuckets[locale][id] = {
                ...prompt,
                ...(zh?.[locale] || {}),
                ...(zh?.alternate ? { chinese: { alternate: true } } : {}),
              };
            }
          }));

          await Promise.all(
            CHINESE_LOCALES.map((locale) =>
              fs.promises.writeFile(path.join(shardOutDir, `${locale}-${idx}.json`), JSON.stringify(localizedBuckets[locale]), "utf8"),
            ),
          );
        }),
      );
      console.log(`[community-shards] wrote ${COMMUNITY_SHARD_MOD} original and ${CHINESE_LOCALES.length}×${COMMUNITY_SHARD_MOD} Chinese display shards (${totalItems} prompts) to ${COMMUNITY_SHARD_DIR}/ in ${Math.round(performance.now() - start)}ms`);
    },
  };
};
