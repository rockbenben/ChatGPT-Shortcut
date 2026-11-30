export const COMMUNITY_SHARD_MOD = 256;
export const COMMUNITY_SHARD_DIR = "community-data";
export const CHINESE_LOCALES = ["zh-Hans", "zh-Hant"];

/** Resolve the shard filename for a prompt ID and locale (pre-localized for Chinese locales). */
export function getCommunityShardFilename(id, locale) {
  const prefix = CHINESE_LOCALES.includes(locale) ? `${locale}-` : "";
  return `${prefix}${id % COMMUNITY_SHARD_MOD}.json`;
}
