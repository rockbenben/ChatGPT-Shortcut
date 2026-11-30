import { CHINESE_LOCALES } from "../src/utils/communityDataShards.mjs";

const TEXT_FIELDS = ["title", "description", "remark", "notes"];

// 偶数段是自然语言。保留代码、链接、JSON 键及占位符。
const PROTECTED_TEXT = /(`{3,}[\s\S]*?(?:`{3,}|$)|~{3,}[\s\S]*?(?:~{3,}|$)|`+[^`\n]*`+|<\/?[\p{L}_][^<>\n]*>|https?:\/\/[^\s<>"'`\[\]{}]+|\]\([^\n)]*\)|"(?:[^"\\]|\\.)*"\s*:|\$\{[^{}\n]+\}|\{\{[^{}\n]+\}\}|\[[^\[\]\n]{1,60}\](?!\())/gu;

let simplified;
let traditional;

function mayLocalizeCommunityChinese(prompt) {
  const text = `${prompt.title || ""}\n${prompt.description || ""}`.slice(0, 12000);
  const sample = text.split(PROTECTED_TEXT).filter((_, index) => index % 2 === 0).join(" ");
  const han = sample.match(/\p{Script=Han}/gu)?.length ?? 0;
  const letters = sample.match(/\p{Letter}/gu)?.length ?? 0;
  return han >= 2 && han * 5 >= letters && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(sample);
}

async function convertCommunityChinese(prompt, locale) {
  const convert = await (locale === "zh-Hans"
    ? (simplified ??= import("opencc-js/t2cn").then(({ Converter }) => Converter({ from: "t", to: "cn" })))
    : (traditional ??= import("opencc-js/cn2t").then(({ Converter }) => Converter({ from: "cn", to: "tw" }))));

  const result = {};
  for (const field of TEXT_FIELDS) {
    const original = prompt[field];
    if (!original) continue;
    const localized = original.split(PROTECTED_TEXT).map((part, index) => index % 2 === 0 ? convert(part) : part).join("");
    if (localized !== original) result[field] = localized;
  }
  return result;
}

export async function buildCommunityChinese(prompt) {
  if (!mayLocalizeCommunityChinese(prompt)) return null;
  const [hans, hant] = await Promise.all(CHINESE_LOCALES.map((locale) => convertCommunityChinese(prompt, locale)));
  return {
    "zh-Hans": hans,
    "zh-Hant": hant,
    alternate: (hans.description ?? prompt.description) !== (hant.description ?? prompt.description),
  };
}
