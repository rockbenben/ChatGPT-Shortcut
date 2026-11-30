const classic = require("@docusaurus/preset-classic").default;

module.exports = function presetClassic(context, options) {
  const { sitemap } = options;

  // 单语言构建时 Docusaurus 会移除 baseUrl 的语言前缀，从构建上下文取实际 locale。
  return classic(context, {
    ...options,
    sitemap: {
      ...sitemap,
      async createSitemapItems(params) {
        // 用 Node 原生 import 加载只导出 ESM 的语言识别器。
        const { communitySitemapItems } = await import("./sitemapCommunityItems.mjs");
        const items = await sitemap.createSitemapItems(params);
        return communitySitemapItems(items, new Date().toISOString().split("T")[0], {
          locale: context.i18n.currentLocale,
          useShards: context.siteConfig.customFields.communityDataShards === true,
        });
      },
    },
  });
};
