/**
 * 分语言分批构建：一次性 build 全部 18 个 locale 会 OOM，切块后每块一个进程，退出即释放内存。
 *
 * 能累积而不互相覆盖，靠 docusaurus 只写本次构建的 locale、且默认 locale 落在 build/ 根、
 * 其余落在 build/<locale>/。所以默认 locale 必须在第一块。
 *
 * ⚠ 坑：一块里若只有一个「非默认」locale，docusaurus 会把它当站点根写进 build/、覆盖默认
 * 语言。planChunks() 保证这种块不出现，别绕过它。
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import { defaultLocale, locales } from "./i18nLocales.mjs";
import { CHINESE_LOCALES, COMMUNITY_SHARD_DIR, COMMUNITY_SHARD_MOD } from "../src/utils/communityDataShards.mjs";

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

function buildLocales(args) {
  // Docusaurus 的 eval 会枚举全局属性，触发 Node 26 的 localStorage 警告。
  // 仅在静态渲染进程禁用 Web Storage，兼容尚无此选项的 Node 20。
  const flag = "--no-experimental-webstorage";
  const flags = process.allowedNodeEnvironmentFlags.has(flag) ? [flag] : [];
  execFileSync(process.execPath, [...flags, docusaurusBin, "build", ...args], { stdio: "inherit" });
}

/** 逐块调 docusaurus build。stdio: inherit 让进度与错误直接透传；任一块失败即抛错中断。 */
function buildChunks(chunks) {
  chunks.forEach((chunk, i) => {
    console.log(`\n[build] chunk ${i + 1}/${chunks.length}: ${chunk.join(", ")}`);
    const start = performance.now();
    buildLocales(chunk.flatMap((locale) => ["--locale", locale]));
    console.log(`[build] chunk ${i + 1} finished in ${((performance.now() - start) / 1000).toFixed(2)}s`);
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
 * 社区提示词每个 ID 只归一个语言，合并时与各语言的其他页面一并计算规模。到 80% 会警告、越界直接失败，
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
      `[build] 产物 ${n} 个文件，超过托管层上限 ${HOST_MAX_FILES} —— EdgeOne Pages 会拒绝整个部署\n` +
        `    （报错只有一句 "File count exceeds project limit"，线上会静默停在上一版）。`,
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
 * 校验同源 CDN 社区数据分片及 <head> 引导脚本是否完整写入 build 根目录。
 */
export function assertCommunityDataShards(outDir) {
  const dataDir = path.resolve("src/data/community");
  if (!fs.existsSync(dataDir)) return; // main / offline 分支没有语料，跳过

  const sourceShards = fs.readdirSync(dataDir).filter((f) => /^shard-\d+\.json$/.test(f));
  if (sourceShards.length !== COMMUNITY_SHARD_MOD) {
    throw new Error(`[build] src/data/community/ 应有 ${COMMUNITY_SHARD_MOD} 个分片文件，实际 ${sourceShards.length} 个`);
  }

  const shardDir = path.join(outDir, COMMUNITY_SHARD_DIR);
  if (!fs.existsSync(shardDir)) {
    throw new Error(`[build] 缺少同源社区数据分片目录 ${COMMUNITY_SHARD_DIR}/，?id= 页将退回纯 API 拉取`);
  }

  const shardFiles = fs.readdirSync(shardDir).filter((f) => /^\d+\.json$/.test(f));
  if (shardFiles.length !== COMMUNITY_SHARD_MOD) {
    throw new Error(`[build] ${COMMUNITY_SHARD_DIR}/ 应有 ${COMMUNITY_SHARD_MOD} 个分片文件，实际 ${shardFiles.length} 个`);
  }
  for (let idx = 0; idx < COMMUNITY_SHARD_MOD; idx += 1) {
    for (const locale of CHINESE_LOCALES) {
      const file = `${locale}-${idx}.json`;
      if (!fs.existsSync(path.join(shardDir, file))) {
        throw new Error(`[build] ${COMMUNITY_SHARD_DIR}/ 缺少简繁显示分片 ${file}`);
      }
    }
  }

  const SAMPLE = 20;
  const step = Math.max(1, Math.floor(COMMUNITY_SHARD_MOD / SAMPLE));
  let checked = 0;
  for (let idx = 0; idx < COMMUNITY_SHARD_MOD && checked < SAMPLE; idx += step) {
    const srcShard = JSON.parse(fs.readFileSync(path.join(dataDir, `shard-${idx}.json`), "utf8"));
    const entries = Object.entries(srcShard);
    if (entries.length === 0) continue;

    const [id, item] = entries[0];
    const outPath = path.join(shardDir, `${idx}.json`);
    if (!fs.existsSync(outPath)) {
      throw new Error(`[build] 缺少社区数据分片 ${path.relative(outDir, outPath)}（${id}）`);
    }
    const rawOut = fs.readFileSync(outPath, "utf8");
    const shardData = JSON.parse(rawOut);
    if (shardData?.[id]?.title !== item?.title) {
      throw new Error(`[build] 社区数据分片 ${path.relative(outDir, outPath)} 缺少或标题不匹配条目 ${id}`);
    }
    for (const locale of CHINESE_LOCALES) {
      const chineseShard = JSON.parse(fs.readFileSync(path.join(shardDir, `${locale}-${idx}.json`), "utf8"));
      const localizedItem = chineseShard[id];
      if (!localizedItem?.title || !localizedItem?.description) {
        throw new Error(`[build] 简繁显示分片 ${locale}-${idx}.json 缺少标题或正文（${id}）`);
      }
      if (localizedItem?.chinese?.["zh-Hans"] !== undefined || localizedItem?.chinese?.["zh-Hant"] !== undefined) {
        throw new Error(`[build] 简繁显示分片 ${locale}-${idx}.json 不应内嵌重复的双语字段（${id}）`);
      }
    }
    checked++;
  }

  if (checked === 0) {
    throw new Error("[build] 抽查分片均为空，src/data/community/ 可能损坏");
  }

  const shellHtmlPath = path.join(outDir, "community-prompt", "index.html");
  if (!fs.existsSync(shellHtmlPath)) {
    throw new Error("[build] 缺少 build/community-prompt/index.html");
  }
  const shellHtml = fs.readFileSync(shellHtmlPath, "utf8");
  if (!shellHtml.includes(`/${COMMUNITY_SHARD_DIR}/`)) {
    throw new Error(`[build] build/community-prompt/index.html 的引导脚本缺少 /${COMMUNITY_SHARD_DIR}/ 引用`);
  }

  console.log(`[build] 同源社区数据分片抽查通过（${shardFiles.length} 个分片，抽查 ${checked} 个桶）`);
}

function main() {
  // 带参（`yarn build --locale pt`）→ 转交单次 build，不分批也不合并 sitemap。
  // 供 Vercel/Cloudflare 只部署部分语言用，见 docs/deploy/standard.md。
  const passthrough = process.argv.slice(2);
  if (passthrough.length > 0) {
    console.log(`[build] passthrough → docusaurus build ${passthrough.join(" ")}`);
    buildLocales(passthrough);
    return;
  }

  // 每块下限 2：单个非默认 locale 独占一块会覆盖默认语言（见文件头）。内存吃紧用 BUILD_CHUNK=2。
  const chunkSize = Math.max(2, Number(process.env.BUILD_CHUNK) || 3);
  const chunks = planChunks(chunkSize);

  console.log(`[build] ${locales.length} locales → ${chunks.length} chunk(s) of ≤${chunkSize}`);
  const start = performance.now();
  buildChunks(chunks);
  const mergeStart = performance.now();
  mergeSitemaps();
  console.log(`[build] sitemap merge ${Math.round(performance.now() - mergeStart)}ms`);
  assertCommunityDataShards("build");
  assertFileBudget("build");
  console.log(`\n[build] ✓ all ${locales.length} locales built into build/ in ${((performance.now() - start) / 1000).toFixed(2)}s`);
}

// 只有作为脚本直接执行才真的构建；被 import 时只暴露函数，便于单独验证 mergeSitemaps()
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
