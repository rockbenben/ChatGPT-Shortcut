/**
 * sitemap 里的社区提示词条目。每个 locale 单独构建、单独调用一次。
 *
 * speed 从已发布的分片语料为每个 ID 选一个 locale，使详情页界面尽量匹配正文。
 * 未启用分片时，沿用最新 + 最热的快照。合并后的 sitemap 上限见 scripts/buildPhased.mjs。
 */
import fs from "node:fs";
import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { COMMUNITY_SHARD_MOD } from "../src/utils/communityDataShards.mjs";
import { buildCommunityChinese } from "./communityChinese.mjs";
import { defaultLocale, locales } from "./i18nLocales.mjs";

const LIST_PATH = "/community-prompts";
const SHARD_DIR = new URL("../src/data/community/", import.meta.url);
const LOCALE_SEED = new URL("_locales.json", SHARD_DIR);
const LOCALE_PROGRESS = new URL("_locale-progress.json", SHARD_DIR);
let corpusEntriesByLocale;
let corpusChineseAlternates;

async function chineseAlternates(entries) {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const alternates = [];
  for (let bucket = 0; bucket < COMMUNITY_SHARD_MOD; bucket += 1) {
    const prompts = JSON.parse(await readFile(new URL(`shard-${bucket}.json`, SHARD_DIR), "utf8"));
    for (const [id, prompt] of Object.entries(prompts)) {
      if (byId.has(id) && (await buildCommunityChinese(prompt))?.alternate) alternates.push(byId.get(id));
    }
  }
  return alternates;
}

function languageSample(text) {
  return (text || "")
    .slice(0, 12000)
    .replace(/https?:\/\/[^\s<>"]+|"[a-zA-Z_][\w-]*"\s*:/g, " ")
    .trim();
}

async function readLocaleAssignments(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return null;
  }
}

async function saveLocaleProgress(added) {
  // 先写临时文件再替换，避免构建中断留下半份 JSON。
  const progress = await readLocaleAssignments(LOCALE_PROGRESS);
  const temporary = new URL(`_locale-progress.${randomUUID()}.tmp`, SHARD_DIR);
  try {
    await writeFile(temporary, JSON.stringify({ ...progress, ...added }, null, 2) + "\n");
    await rename(temporary, LOCALE_PROGRESS);
  } finally {
    await rm(temporary, { force: true });
  }
}

function detectLocale(detector, text) {
  const detected = detector.detect(languageSample(text));
  if (!detected.isReliable()) return;

  // 中文统一走默认路径，印尼语保留站点的历史路径 /ind/。
  if (detected.language === "zh") return defaultLocale;
  return detected.language === "id" ? "ind" : detected.language;
}

async function loadCorpusEntriesByLocale() {
  const start = performance.now();
  const [seed, progress] = await Promise.all([readLocaleAssignments(LOCALE_SEED), readLocaleAssignments(LOCALE_PROGRESS)]);
  const entries = new Map(locales.map((locale) => [locale, []]));
  const added = {};
  let detector;
  let reused = 0;

  for (let bucket = 0; bucket < COMMUNITY_SHARD_MOD; bucket += 1) {
    const file = new URL(`shard-${bucket}.json`, SHARD_DIR);
    const prompts = JSON.parse(await readFile(file, "utf8"));
    for (const [id, prompt] of Object.entries(prompts)) {
      if (!/^[1-9]\d*$/.test(id) || Number(id) % COMMUNITY_SHARD_MOD !== bucket || String(prompt.id) !== id) {
        throw new Error(`[community-sitemap] Invalid prompt ID ${id} in shard-${bucket}.json`);
      }

      let locale = seed?.[id] ?? progress?.[id];
      if (locale === undefined) {
        detector ??= (await import("eld/medium")).eld;
        const detected = detectLocale(detector, prompt.description)
          ?? detectLocale(detector, [prompt.title, prompt.remark].filter(Boolean).join(" "));
        locale = entries.has(detected) ? detected : defaultLocale;
        added[id] = locale;
      } else {
        reused += 1;
      }
      const target = entries.get(locale) ?? entries.get(defaultLocale);
      target.push({ id, lastmod: prompt.updatedAt?.split("T")[0] || undefined });
    }
  }

  const newCount = Object.keys(added).length;
  if (newCount || progress === null) await saveLocaleProgress(added);
  console.log(`[community-sitemap] ${reused} reused, ${newCount} detected in ${Math.round(performance.now() - start)}ms`);
  return entries;
}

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
 * @param {{locale: string, useShards: boolean}} options
 * @returns {Promise<{url: string, lastmod?: string}[]>} 最终的完整 items
 */
export async function communitySitemapItems(items, fallbackLastmod, { locale, useShards }) {
  const listUrl = items.find((it) => it.url.endsWith(LIST_PATH))?.url;
  if (!listUrl) return items;

  // 前缀 = origin + baseUrl + 可选的 /<locale>。不解析 pathname，baseUrl 不是 "/" 时也成立。
  const prefix = listUrl.slice(0, -LIST_PATH.length);
  if (useShards) corpusEntriesByLocale ??= loadCorpusEntriesByLocale();
  const corpus = useShards ? await corpusEntriesByLocale : null;
  let entries = corpus ? corpus.get(locale) : loadSnapshotEntries();
  // 线上 Search Console 验证简繁正文后，再在部署配置中加入繁中 URL。
  if (corpus && locale === "zh-Hant" && process.env.COMMUNITY_ZH_ALTERNATES === "1") {
    corpusChineseAlternates ??= chineseAlternates(corpus.get(defaultLocale));
    entries = entries.concat(await corpusChineseAlternates);
  }

  return [
    ...items,
    ...entries.map(({ id, lastmod }) => ({
      url: `${prefix}/community-prompt?id=${id}`,
      lastmod: useShards ? lastmod : lastmod || fallbackLastmod,
    })),
  ];
}
