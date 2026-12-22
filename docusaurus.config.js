// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import fs from "node:fs";
import { execSync } from "node:child_process";
import { withPromptLastmod } from "./scripts/sitemapPromptLastmod.mjs";
// 语言列表单一数据源（与 scripts/buildPhased.mjs 共用，避免 config 与分段构建脱钩）
import { defaultLocale, locales } from "./scripts/i18nLocales.mjs";

// ── 社区提示词同源 CDN 数据分片的总开关（本分支唯一的一处）──
// true  = 构建期把 src/data/community/ 打包成 256 个 /community-data/*.json 同源分片
//         （18 个语言共用，冷加载与 SPA 跳转直接从 EdgeOne CDN 读取，避免跨域 API 拖慢 LCP）
// false = 社区详情全部走 ?id=N 直接请求 Strapi API，构建期不联网抓 UGC
//
// **同步到 main 时把这里改成 false 即可**：插件不产出分片、客户端直接走 API。
// 另外 main 不带 src/data/community/，genCommunityData 见目录不在会直接跳过。
const COMMUNITY_DATA_SHARDS = true;

// 真正生效还要看语料目录在不在。src/data/community/ 入库但**不该**同步到 main，
// 于是「只合了代码、忘了翻开关」这种半吊子状态也不会出事：没有数据 → 插件不产出分片，
// 若此时 customFields 仍说 true，客户端会白打一次 404 分片请求再回退 API。
const communityDataShardsActive = COMMUNITY_DATA_SHARDS && fs.existsSync("./src/data/community");

// 构建日期取 HEAD commit 时间而非 new Date()：
// Docusaurus 对每个 locale 构建都会重新求值本 config，new Date() 会让 18 个 locale 的
// schema.org datePublished/dateModified 各不相同（同一篇文档 18 个语言版本宣称 18 个发布时间），
// 且每次重新构建都漂移。commit 时间跨 locale/跨重建稳定，仅在内容真正变更时才变化。
// 非 git 环境（裸源码包构建）回退当前时间。
function resolveBuildDate() {
  try {
    return execSync("git log -1 --format=%cI", { encoding: "utf8" }).trim() || new Date().toISOString();
  } catch {
    return new Date().toISOString();
  }
}
const buildDate = resolveBuildDate();

/** @type {import('@docusaurus/types').Config} */
const config = {
  // 仅保留品牌名（7 字符）；具体描述在各页面 Layout title 自定义。
  // 旧值 113 字符英文长 title 会让每个页面 <title> 被拼成 ~170 字符，Google SERP 截断 60。
  title: "AiShort",
  // tagline: '方便中文使用 ChatGPT 快捷指令',
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true,
  },

  // Set the production url of your site here
  url: "https://www.aishort.top",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // app boot 时跑的 client modules（SPA 路由切换不重触发）。
  // aiReferralTracker 把 AI 引擎来源 referrer 推到 GTM dataLayer，让 GA4 能单独分组；
  // chunkReload 兜底首屏 chunk 加载失败（Docusaurus 只管路由切换的失败，首屏 preload 没有
  // .catch，挂了 React 永不挂载、页面成死壳），细节与实测结论见该文件头注
  clientModules: [require.resolve("./src/clientModules/aiReferralTracker.ts"), require.resolve("./src/clientModules/chunkReload.js")],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "rockbenben", // Usually your GitHub org/user name.
  projectName: "ChatGPT-Shortcut", // Usually your repo name.

  onBrokenLinks: "throw",

  // Build-time injected fields (via the bundler's DefinePlugin under the hood — Rspack here, via @docusaurus/faster)
  // buildDate 用于 schema.org Article 的 datePublished / dateModified（HEAD commit 时间，见顶部 resolveBuildDate）
  customFields: {
    buildDate,
    // 运行时读它决定是否优先从同源 CDN 分片 /community-data/*.json 读取社区提示词
    communityDataShards: communityDataShardsActive,
  },

  // defaultLocale / locales 来自 scripts/i18nLocales.mjs（单一数据源，与分段构建共用）。
  // 增删语言只改那一处；不要在这里硬编码数组，否则会与 buildPhased 脱钩。
  i18n: {
    defaultLocale,
    locales,
    localeConfigs: {
      ar: {
        direction: "rtl",
      },
      // 历史 URL 用 /ind/，但 ind 不是合法的 BCP 47 语言代码（标准印尼语是 id）
      // 用 htmlLang 把 <html lang> 和 hreflang 输出为 id，URL 路径保持 /ind/ 不动
      ind: {
        htmlLang: "id",
      },
    },
  },

  presets: [
    [
      require.resolve("./scripts/presetClassic.cjs"),
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: "docs",
          sidebarPath: "sidebars.js",
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: ["./src/css/antd.dark.css", "./src/css/custom.css"],
        },
        // 裸 /community-prompt（无 ?id=）和各 locale 同名路径只渲染 Invalid prompt ID，
        // 没有索引价值；从 sitemap 排除，避免搜索引擎抓取无效页
        // 私有页（feedback/reset-password/user/）已在 robots.txt Disallow，
        // 同步在 sitemap 排除，避免给爬虫互相矛盾的信号
        sitemap: {
          // 2023+ Google 完全忽略 priority/changefreq，但仍读 lastmod；
          // 默认实现要求 route 有 sourceFilePath（从 git 取时间），动态生成的 pages 没有
          // → 用 createSitemapItems 回退：default 给不出 lastmod 的，用 buildDate 顶上
          // Docker 构建（SKIP_GIT_INFO=true）无 .git：lastmod 设 null 跳过 git 取时间，
          // 全部走下面 createSitemapItems 的 fallback（今天），避免 "outside Git worktree" 中断
          lastmod: process.env.SKIP_GIT_INFO === "true" ? null : "date",
          ignorePatterns: ["/community-prompt", "/*/community-prompt", "/feedback", "/*/feedback", "/reset-password", "/*/reset-password", "/user/**", "/*/user/**"],
          createSitemapItems: async ({ defaultCreateSitemapItems, ...rest }) => {
            const items = await defaultCreateSitemapItems(rest);
            const fallback = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
            // prompt 详情页的薄壳不入库（现生成），git 时间已无意义 —— 改读 card JSON 的
            // dateModified，见 scripts/sitemapPromptLastmod.mjs
            const withPrompt = withPromptLastmod(items, fallback);
            return withPrompt.map((it) => ({ ...it, lastmod: it.lastmod || fallback }));
          },
        },
      }),
    ],
  ],
  plugins: [
    require.resolve("./plugin-gen-geo"),
    // 社区提示词同源 CDN 数据分片（构建站点根时输出一份到 build/community-data/）。
    [require.resolve("./plugin-community-shards"), { enabled: communityDataShardsActive }],
    // theme-classic 无条件把 lib/prism-include-languages.js 注册成 client module（见其
    // getClientModules），client module 走 eager 入口，于是那句 `import { Prism } from
    // 'prism-react-renderer'` 把 132 KB 单文件包拽进 main.js，全站每页都下载。
    // 实测 prism-react-renderer 82.6 KB + prismjs 26.6 KB，而它只负责注册
    // themeConfig.prism.additionalLanguages —— 本站一个都没配，纯空转。
    // 别名成 false（= 忽略该模块，产出空实现）。本站经 @docusaurus/faster 用的是 Rspack，
    // 其 ResolveAlias 类型显式含 false（config/types.d.ts），语义与 webpack 对齐——
    // 万一哪天关掉 faster 退回 webpack，这行也照常工作。代码高亮不受影响：真正渲染的 @theme/CodeBlock
    // 自己 import prism，只出现在 docs 的路由 chunk 里按需加载。
    // 两处失效都是硬报错而非静默胖回去，所以不需要额外的自检脚本：
    //   - theme-classic 改名/移除该文件 → require.resolve 抛
    //   - 有人配了 additionalLanguages（那些语言将不会被注册）→ 下面直接抛
    function dropPrismIncludeLanguagesClientModule(context) {
      // themeConfig 在 @ts-check 下是 unknown，这里只读一个字段，就地断言即可
      const prismConfig = /** @type {{ additionalLanguages?: string[] } | undefined} */ (context.siteConfig.themeConfig?.prism);
      const extra = prismConfig?.additionalLanguages ?? [];
      if (extra.length > 0) {
        throw new Error(
          `themeConfig.prism.additionalLanguages 配了 [${extra}]，但注册它们的 client module 被本插件去掉了，` + `代码块会静默退化成纯文本。要么清空该配置，要么删掉本插件（每页多背 ~109 KB）。`,
        );
      }
      return {
        name: "drop-prism-include-languages-client-module",
        configureWebpack(_config, isServer) {
          if (isServer) return {};
          return {
            resolve: {
              alias: { [require.resolve("@docusaurus/theme-classic/lib/prism-include-languages")]: false },
            },
          };
        },
      };
    },
    // 切换语言会加载另一份站点。首页动态导入只需本站语言和按 ID 查询失败时的简中回退。
    function localePromptData({ i18n }) {
      const files = new RegExp(`^\\./prompt_(${i18n.currentLocale}|zh-Hans)\\.json$`);
      return {
        name: "locale-prompt-data",
        configureWebpack(_config, _isServer, { currentBundler }) {
          return {
            plugins: [new currentBundler.instance.ContextReplacementPlugin(/^@site\/src\/data\/?$/, false, files)],
          };
        },
      };
    },
    // 默认 common 只抽取至少一半页面使用的模块。首页与社区列表还共用卡片、搜索等代码。
    function sharedPageModules() {
      return {
        name: "shared-page-modules",
        configureWebpack(_config, isServer) {
          if (isServer) return {};
          return {
            optimization: {
              splitChunks: {
                cacheGroups: {
                  sharedApp: { test: /[\\/]src[\\/]/, minChunks: 2, minSize: 30000, priority: 10, reuseExistingChunk: true },
                },
              },
            },
          };
        },
      };
    },
    // Docusaurus 对 **server 编译**关死了 splitChunks（node_modules/@docusaurus/core/lib/
    // webpack/base.js: `splitChunks: isServer ? false : {...}`），于是每个异步路由 chunk
    // 都要把 antd / @ant-design/icons / react 这些共享依赖各复制一份。
    // 这不是社区提示词静态化带来的——现有的 279 个 prompt 详情页早就在这么干：
    // 实测 __server 每次构建写出 1.3 GB，构建耗时被磁盘 I/O 拖到 2m14s。
    // 只给 server 侧开 splitChunks，让共享依赖落一份：同一份产物 2m14s → 32s。
    // __server/ 只是 SSG 的中间产物，构建结束即删，不进 build 输出、不影响线上任何资源。
    function serverSplitChunksPlugin() {
      return {
        name: "server-split-chunks",
        configureWebpack(_config, isServer) {
          if (!isServer) return {};
          return {
            optimization: {
              splitChunks: {
                chunks: "all",
                // 默认 20KB 起分；这里要的是「被两个以上路由用到就抽出去」，
                // 门槛设 0 才能把 antd 里成百上千个小模块也收进共享 chunk。
                minSize: 0,
                cacheGroups: {
                  default: false,
                  defaultVendors: false,
                  serverShared: { name: "server-shared", minChunks: 2, priority: 10, reuseExistingChunk: true },
                },
              },
            },
          };
        },
      };
    },
    // auth-boot：在主 JS 包下载/水合之前，于 <head> 同步读 localStorage 的 token，
    // 给 <html> 打 data-auth-boot=in。配合 custom.css，让已登录用户在水合前看到的是骨架占位
    // 而非静态 HTML 里烤死的「免费登录」CTA——发版后冷缓存（主包重新下载的那几秒）尤其明显。
    // 仅检测 token 存在性即可驱动占位 UI；真伪/过期由水合后的 AuthProvider 兜底。未登录用户不打标记、零影响。
    function authBootFlagPlugin() {
      return {
        name: "auth-boot-flag",
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: "script",
                innerHTML: "(function(){try{if(localStorage.getItem('auth_token'))document.documentElement.setAttribute('data-auth-boot','in')}catch(e){}})();",
              },
            ],
          };
        },
      };
    },
    // 延迟加载 GTM：先在 <head> 同步建好 dataLayer 队列保留 aiReferralTracker 等早期打点，
    // 真实脚本放到首次交互或 window load 空闲后再注入，避免在移动端水合窗口争抢带宽和主线程（~365ms 阻塞）。
    function deferredGtmPlugin() {
      const containerId = "GTM-MX524GTT";
      return {
        name: "deferred-gtm",
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: "script",
                innerHTML: `(function(w,d,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});var loaded=false;function load(){if(loaded)return;loaded=true;var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(s);}['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){w.addEventListener(ev,load,{passive:true,once:true});});function onLoad(){if('requestIdleCallback' in w){w.requestIdleCallback(load,{timeout:4000});}else{setTimeout(load,3000);}}if(d.readyState==='complete'){onLoad();}else{w.addEventListener('load',onLoad,{once:true});}})(window,document,'dataLayer','${containerId}');`,
              },
            ],
            preBodyTags: [
              {
                tagName: "noscript",
                innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${containerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
              },
            ],
          };
        },
      };
    },
    // 延迟加载 Umami 统计脚本：放到首次交互或 window load 空闲后再注入，避免在首屏带宽/主线程水合窗口争抢资源。
    function deferredUmamiPlugin() {
      return {
        name: "deferred-umami",
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: "script",
                innerHTML: `(function(w,d){var loaded=false;function load(){if(loaded)return;loaded=true;var s=d.createElement('script');s.defer=true;s.src='https://s.newzone.top/tracker.js';s.setAttribute('data-website-id','680f4413-ce21-4754-a7d5-45e180e8cf69');d.head.appendChild(s);}['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){w.addEventListener(ev,load,{passive:true,once:true});});function onLoad(){if('requestIdleCallback' in w){w.requestIdleCallback(load,{timeout:2000});}else{setTimeout(load,1500);}}if(d.readyState==='complete'){onLoad();}else{w.addEventListener('load',onLoad,{once:true});}})(window,document);`,
              },
            ],
          };
        },
      };
    },
    /*
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          // /docs/oldDoc -> /docs/newDoc
          {
            to: "/",
            from: "/cn",
          },
        ],
      },
    ], */
  ],

  headTags: [
    // dns-prefetch 第三方资源域，加速外部脚本解析并消除渲染阻塞
    {
      tagName: "link",
      attributes: { rel: "dns-prefetch", href: "https://s.newzone.top" },
    },
    {
      tagName: "link",
      attributes: { rel: "dns-prefetch", href: "https://pagead2.googlesyndication.com" },
    },
    {
      tagName: "link",
      attributes: { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
    },
    // dns-prefetch API 域：首页与社区详情首屏已走静态数据与同源 CDN 分片，
    // 仅评论、登录和未命中分片的回退才请求 api.newzone.top，降级为 dns-prefetch 避免首屏占用 TCP+TLS 连接。
    {
      tagName: "link",
      attributes: { rel: "dns-prefetch", href: "https://api.newzone.top" },
    },
    // PWA manifest — 移动安装 + 部分 AI 答案引擎/搜索抓 manifest 识别站点身份
    {
      tagName: "link",
      attributes: { rel: "manifest", href: "/manifest.webmanifest" },
    },
    // iOS 主屏图标（Safari 收藏到主屏时显示）
    {
      tagName: "link",
      attributes: { rel: "apple-touch-icon", href: "/img/logo.png" },
    },
    // theme-color — 移动 Chrome 地址栏染色。用页面炭黑底色（同 antd colorBgLayout），
    // 地址栏与页面无缝衔接
    {
      tagName: "meta",
      attributes: { name: "theme-color", content: "#14171a" },
    },
    // Apple / 标准 Mobile Web App 全屏模式（PWA 安装到主屏后用全屏 webview 启动）
    // 现代 iOS 16+ 会读 manifest 的 display: standalone，保留两个 tag 兼容不同浏览器并消除废弃警告
    {
      tagName: "meta",
      attributes: { name: "mobile-web-app-capable", content: "yes" },
    },
    {
      tagName: "meta",
      attributes: { name: "apple-mobile-web-app-capable", content: "yes" },
    },
  ],
  scripts: [],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "/img/social-card.png",
      // Docusaurus 默认不发 og:site_name 与 og:image dims
      metadata: [
        { property: "og:site_name", content: "AiShort" },
        { property: "og:image:width", content: "1280" },
        { property: "og:image:height", content: "640" },
        { property: "og:image:type", content: "image/png" },
      ],
      // autocorrect: false,
      colorMode: {
        defaultMode: "dark",
        disableSwitch: false,
        // 跟随系统。SSR 只能按 defaultMode 渲染，data-theme 由 <head> 的预绘制脚本
        // 按 prefers-color-scheme 纠正，所以系统浅色的新访客首帧拿到的是「浅色页面 +
        // 构建期定死的 .aishort 暗色组件」。这一情形由 genAntdCss.mjs 生成的
        // `html[data-theme="light"] .aishort…` 选择器兜住；没有那条就别开这个。
        respectPrefersColorScheme: true,
      },
      navbar: {
        hideOnScroll: true,
        title: "AI Short",
        logo: {
          alt: "ChatGPT Shortcuts",
          src: "/img/logo.svg",
          width: 32,
          height: 32,
        },
        items: [
          {
            to: "/community-prompts",
            label: "社区提示词",
            position: "left",
          },
          {
            to: "/docs",
            label: "使用说明",
            position: "left",
          },
          {
            type: "dropdown",
            label: "应用工具",
            position: "left",
            items: [
              {
                label: "AI 工具箱",
                href: "https://tools.newzone.top/",
              },
              {
                label: "AI 绘图提示词",
                href: "https://prompt.newzone.top/",
              },
              {
                label: "AI 思想家圆桌",
                href: "https://talk.newzone.top/",
              },
              {
                // 中/英双语站：zh-Hans / zh-Hant 落中文首页，其余 locale 落 /en/
                type: "custom-locale-href",
                label: "LLM 情报与免费 API",
                zhHref: "https://free-llm-intel.aishort.top/",
                enHref: "https://free-llm-intel.aishort.top/en/",
              },
              {
                // 365 站只有中/英两语，显式传 ?lang= 覆盖浏览器语言检测（规则与 tools 站一致）
                type: "custom-locale-href",
                label: "365 开源项目",
                zhHref: "https://365.aishort.top/?lang=zh",
                enHref: "https://365.aishort.top/?lang=en",
              },
              {
                label: "浏览器插件",
                to: "/docs/extension",
              },
            ],
          },
          {
            to: "/feedback",
            label: "反馈建议",
            position: "left",
          },
          // remove the language dropdown from the navbar (if you only have one language)
          { type: "localeDropdown", position: "right" },
          {
            type: "dropdown",
            label: "支持",
            position: "right",
            items: [
              {
                label: "Telegram",
                href: "https://t.me/aishort_top",
                className: "header-tg-link",
              },
              {
                label: "Discord",
                href: "https://discord.gg/PZTQfJ4GjX",
                className: "header-discord-link",
              },
              {
                label: "QQ 群",
                href: "https://qm.qq.com/q/xBIoofc52w",
                className: "header-qq-link",
              },
            ],
          },
          {
            title: "GitHub",
            href: "https://github.com/rockbenben/ChatGPT-Shortcut",
            position: "right",
            className: "header-github-link",
          },
        ],
      },
      footer: {
        links: [
          {
            label: "隐私政策",
            to: "/docs/privacy-policy",
          },
          {
            label: "服务条款",
            to: "/docs/terms-of-service",
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} AI Short (ChatGPT Shortcut) · 用户内容仅代表作者本人`,
      },
      prism: {
        theme: {
          ...prismThemes.github,
          plain: { ...prismThemes.github.plain, backgroundColor: "var(--ifm-background-surface-color)" },
        },
        darkTheme: {
          ...prismThemes.dracula,
          plain: { ...prismThemes.dracula.plain, backgroundColor: "var(--ifm-background-surface-color)" },
        },
      },
    }),
};

export default config;
