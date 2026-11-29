/**
 * 分语言分批构建：一次性 build 全部 18 个 locale 会 OOM，切块后每块一个进程，退出即释放内存。
 *
 * 能累积而不互相覆盖，靠 docusaurus 只写本次构建的 locale、且默认 locale 落在 build/ 根、
 * 其余落在 build/<locale>/。所以默认 locale 必须在第一块。
 *
 * ⚠ 坑：一块里若只有一个「非默认」locale，docusaurus 会把它当站点根写进 build/、覆盖默认
 * 语言。planChunks() 保证这种块不出现，别绕过它。
 */
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import { defaultLocale, locales } from "./i18nLocales.mjs";
import { COMMUNITY_SHARD_DIR, COMMUNITY_SHARD_MOD } from "../src/utils/communityDataShards.mjs";

// 直接用 node 跑 bin，不经包管理器：npm/yarn/pnpm 都能构建，也没有 npx→npm 的告警噪音
const docusaurusBin = createRequire(import.meta.url).resolve("@docusaurus/core/bin/docusaurus.mjs");

// sitemap 协议对单文件的硬上限。超了 Google 直接拒收整份文件。
const SITEMAP_MAX_URLS = 50000;
const SITEMAP_MAX_BYTES = 50 * 1024 * 1024;

// EdgeOne Pages 单项目的文件数上限。超了它只回一句 "File count exceeds project limit"
// 就整个部署失败，**线上静默停在上一版**——CI 全绿、gh-pages 也正常落库，
// 从外部完全看不出来。2026-09-02 真实踩过一次：社区提示词全量静态化把产物推到
// 23044 个文件，线上在旧版本上停了几小时才被发现。
// 所以这里在构建结束时直接数一遍，超了就让构建失败在自己手里。
const HOST_MAX_FILES = 20000;
const HOST_WARN_FILES = HOST_MAX_FILES * 0.9;

/** 切块。默认 locale 排首位；末块若只剩一个非默认 locale 就并回前一块（见文件头的坑）。 */
function planChunks(chunkSize) {
  const ordered = [defaultLocale, ...locales.filter((l) => l !== defaultLocale)];

  const chunks = [];
  for (let i = 0; i < ordered.length; i += chunkSize) {
    chunks.push(ordered.slice(i, i + chunkSize));
  }

  const last = chunks[chunks.length - 1];
  if (chunks.length >= 2 && last.length === 1 && last[0] !== defaultLocale) {
    chunks[chunks.length - 2].push(last[0]);
    chunks.pop();
  }

  return chunks;
}

/** 逐块调 docusaurus build。stdio: inherit 让进度与错误直接透传；任一块失败即抛错中断。 */
function buildChunks(chunks) {
  chunks.forEach((chunk, i) => {
    const localeArgs = chunk.map((l) => `--locale ${l}`).join(" ");
    console.log(`\n[build] chunk ${i + 1}/${chunks.length}: ${chunk.join(", ")}`);
    execSync(`node "${docusaurusBin}" build ${localeArgs}`, { stdio: "inherit" });
  });
}

/** 从一份 sitemap XML 里取出所有 <url> 块，连同各自的 <loc>。 */
function readUrlBlocks(xml) {
  return (xml.match(/<url>[\s\S]*?<\/url>/g) || []).map((block) => ({
    block,
    loc: (block.match(/<loc>([^<]*)<\/loc>/) || [])[1],
  }));
}

/**
 * 把各 locale 的 sitemap 合并进根 sitemap.xml。
 *
 * robots.txt 只声明 /sitemap.xml 这一个入口，漏掉一门语言不再有东西兜底，且这种缺失是
 * 静默的（站点照常访问，只是搜索引擎看不到那门语言）——所以缺文件/空文件一律抛错。
 *
 * 规模：18 语言 × 327 条 = 5886 条 / 809KB，约占上限 1/9。到 80% 会警告、越界直接失败，
 * 届时改用 <sitemapindex> 指向那 18 份分语言 sitemap（文件本来就已生成）。
 *
 * hreflang 不写进 sitemap：HTML <head> 里 Docusaurus 已输出，Google 对两种方式三选一。
 */
export function mergeSitemaps() {
  const buildDir = path.resolve("build");
  const rootSitemap = path.join(buildDir, "sitemap.xml");

  if (!fs.existsSync(rootSitemap)) {
    throw new Error("[build] 缺 build/sitemap.xml —— 默认 locale 没构建出来，中止");
  }

  // 根（默认语言）+ 每个非默认 locale 的子目录，一个都不能少
  const files = [rootSitemap];
  const missing = [];
  for (const loc of locales) {
    if (loc === defaultLocale) continue;
    const file = path.join(buildDir, loc, "sitemap.xml");
    if (fs.existsSync(file)) files.push(file);
    else missing.push(loc);
  }
  if (missing.length > 0) {
    // 只构建部分语言走 passthrough，不会到这里；真撞上就是「声称全量却少了几门」
    throw new Error(
      `[build] 缺 ${missing.length} 个 locale 的 sitemap（${missing.join(", ")}），合并会漏语言，中止。\n` +
        `        只想构建部分语言请用 \`yarn build --locale <xx>\`（该路径不合并 sitemap）；\n` +
        `        若要永久只发布这几门语言，请改 scripts/i18nLocales.mjs 的 locales 列表。`,
    );
  }

  // 复用根 sitemap 原有的 <urlset> 头，命名空间声明跟着一起继承
  const rootXml = fs.readFileSync(rootSitemap, "utf8");
  const headerEnd = rootXml.indexOf("<url>");
  const header = headerEnd >= 0 ? rootXml.slice(0, headerEnd) : '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

  const seen = new Set();
  const blocks = [];
  for (const file of files) {
    const entries = readUrlBlocks(fs.readFileSync(file, "utf8"));

    // 判空看文件本身有没有 <url>，不能看「贡献了几条新的」：build/ 不清空，重复跑时根
    // sitemap 已是上轮结果，各分语言文件贡献 0 条属正常，按异常处理会让第二次构建失败。
    if (entries.length === 0) {
      throw new Error(`[build] ${path.relative(buildDir, file)} 没有任何 <url>，产物异常，中止`);
    }

    for (const { block, loc } of entries) {
      if (!loc || seen.has(loc)) continue; // 按 <loc> 去重，重复合并保持幂等
      seen.add(loc);
      blocks.push(block);
    }
  }

  const xml = `${header}${blocks.join("")}</urlset>`;
  const bytes = Buffer.byteLength(xml);
  fs.writeFileSync(rootSitemap, xml);

  const sizeMB = (bytes / 1048576).toFixed(1);
  if (blocks.length > SITEMAP_MAX_URLS || bytes > SITEMAP_MAX_BYTES) {
    throw new Error(`[build] sitemap 越过协议上限（${blocks.length} URLs / ${sizeMB}MB），必须改用 sitemapindex`);
  }
  if (blocks.length > SITEMAP_MAX_URLS * 0.8 || bytes > SITEMAP_MAX_BYTES * 0.8) {
    console.warn(`[build] ⚠ sitemap 已用到上限的 80%（${blocks.length} URLs / ${sizeMB}MB），该换 sitemapindex 了`);
  }

  console.log(`[build] sitemap 合并完成：${blocks.length} URLs / ${(bytes / 1024).toFixed(0)}KB，来自 ${files.length} 个 locale`);
  return { urls: blocks.length, bytes, files: files.length };
}

/** 递归数 build/ 下的文件数（不含目录）。产物 2 万级，一次同步遍历约 0.2s。 */
function countFiles(dir) {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    n += e.isDirectory() ? countFiles(path.join(dir, e.name)) : 1;
  }
  return n;
}

/** 托管层文件数护栏。见 HOST_MAX_FILES 的注释：这是唯一能在本地/CI 就发现超限的地方。 */
function assertFileBudget(outDir) {
  if (!fs.existsSync(outDir)) return 0;
  const n = countFiles(outDir);
  if (n > HOST_MAX_FILES) {
    throw new Error(
      `[build] 产物 ${n} 个文件，超过托管层上限 ${HOST_MAX_FILES} —— EdgeOne Pages 会拒绝整个部署
` +
        `    （报错只有一句 "File count exceeds project limit"，线上会静默停在上一版）
` +
        `    社区提示词静态页每条占 2 个文件，调 scripts/genCommunitySelection.mjs 的 MAX_PAGES 可减。`,
    );
  }
  if (n > HOST_WARN_FILES) {
    console.warn(`[build] ⚠ 产物 ${n} 个文件，已用到托管层上限 ${HOST_MAX_FILES} 的 ${((n / HOST_MAX_FILES) * 100).toFixed(0)}%`);
  } else {
    console.log(`[build] 产物 ${n} 个文件（托管层上限 ${HOST_MAX_FILES}，余量 ${HOST_MAX_FILES - n}）`);
  }
  return n;
}

/**
 * 社区静态页的正文有没有真的直出到 HTML。
 *
 * 守的是一条「坏了完全没有信号」的不变量：正文由 plugin-community-pages.js 打包成分片
 * 交给路由，CommunityPromptDetail 再按 URL 里的 id 从分片里挑自己那条（见两处文件头）。
 * 这个挑选一旦失手（分片键变了、URL 形态变了、组件 prop 改名），页面**照常可用** ——
 * 只是退回骨架屏 + 客户端拉取，构建 exit 0、typecheck 通过、肉眼打开也正常，
 * 唯一的损失是搜索引擎和 AI 爬虫拿到的 HTML 里没有正文，而那正是静态化的全部目的。
 *
 * 抽样而非全量：真出问题时是全线失手，抽几条足够；分散取样也能抓到「某一片没打进去」。
 */
export function assertCommunityBodiesInHtml(outDir) {
  const idsFile = path.resolve("src/data/communityStaticIds.json");
  if (!fs.existsSync(idsFile)) return; // main / offline 分支没有静态页，跳过
  const ids = JSON.parse(fs.readFileSync(idsFile, "utf8")).filter((id) => Number.isInteger(id));
  if (ids.length === 0) return;

  const SAMPLE = 20;
  const step = Math.max(1, Math.floor(ids.length / SAMPLE));
  const sample = [];
  for (let i = 0; i < ids.length && sample.length < SAMPLE; i += step) sample.push(ids[i]);

  const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const failures = [];
  let checked = 0;

  for (const id of sample) {
    const htmlPath = path.join(outDir, "community-prompt", String(id), "index.html");
    const dataPath = path.resolve("src/data/community", `${id}.json`);
    // 选品表比语料/产物新一步时该页本就不存在，不是回归
    if (!fs.existsSync(htmlPath) || !fs.existsSync(dataPath)) continue;
    checked++;

    const html = fs.readFileSync(htmlPath, "utf8");
    const { title } = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    // 标题是 SSR 时唯一整段连续渲染的正文字段（prompt 正文会被占位符渲染切成多个节点）。
    // React 19 / HTML5 文本节点不转义 >，允许原样或转义形式匹配
    if (!title || (!html.includes(escapeHtml(title)) && !html.includes(title))) failures.push(id);

    const shardPath = path.join(outDir, COMMUNITY_SHARD_DIR, `${id % COMMUNITY_SHARD_MOD}.json`);
    if (!fs.existsSync(shardPath)) {
      throw new Error(`[build] 缺少社区数据分片 ${path.relative(outDir, shardPath)}（${id}），?id= 页将退回纯 API 拉取`);
    }
    const shardData = JSON.parse(fs.readFileSync(shardPath, "utf8"));
    if (shardData?.[String(id)]?.title !== title) {
      throw new Error(`[build] 社区数据分片 ${path.relative(outDir, shardPath)} 缺少或标题不匹配条目 ${id}`);
    }
  }

  if (checked === 0) {
    throw new Error(`[build] 社区静态页一个都没产出（抽查 ${sample.length} 条），plugin-community-pages 可能没注册路由`);
  }
  if (failures.length > 0) {
    throw new Error(
      `[build] 社区静态页的正文没进 HTML：${failures.join(", ")}（抽查 ${checked} 条中 ${failures.length} 条）\n` +
        `    页面还能用，但退回了骨架屏 + 客户端拉取，搜索引擎拿不到正文 —— 静态化白做。\n` +
        `    多半是分片里挑正文那步失手了，见 src/components/CommunityPromptDetail.tsx 的 STATIC_PATH_ID。`,
    );
  }
  console.log(`[build] 社区静态页正文直出抽查通过（${checked} 条）`);
}

function main() {
  // 带参（`yarn build --locale pt`）→ 转交单次 build，不分批也不合并 sitemap。
  // 供 Vercel/Cloudflare 只部署部分语言用，见 docs/deploy/standard.md。
  const passthrough = process.argv.slice(2);
  if (passthrough.length > 0) {
    console.log(`[build] passthrough → docusaurus build ${passthrough.join(" ")}`);
    execSync(`node "${docusaurusBin}" build ${passthrough.join(" ")}`, { stdio: "inherit" });
    return;
  }

  // 每块下限 2：单个非默认 locale 独占一块会覆盖默认语言（见文件头）。内存吃紧用 BUILD_CHUNK=2。
  const chunkSize = Math.max(2, Number(process.env.BUILD_CHUNK) || 3);
  const chunks = planChunks(chunkSize);

  console.log(`[build] ${locales.length} locales → ${chunks.length} chunk(s) of ≤${chunkSize}`);
  buildChunks(chunks);
  mergeSitemaps();
  assertCommunityBodiesInHtml("build");
  assertFileBudget("build");
  console.log(`\n[build] ✓ all ${locales.length} locales built into build/`);
}

// 只有作为脚本直接执行才真的构建；被 import 时只暴露函数，便于单独验证 mergeSitemaps()
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
