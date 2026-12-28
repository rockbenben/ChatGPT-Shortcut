// 首屏快照和 CDN 分片共用 CommunityPromptSnapshot 字段。缺少正文的响应留待下次刷新。
const PROMPT_DATA_FIELDS = ["id", "title", "description", "remark", "notes", "owner", "upvotes", "downvotes", "upvoteDifference", "createdAt", "updatedAt"];

// 清除会干扰 HTML 解析的控制字符，保留提示词里的制表符和换行。
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;

export function projectPromptData(item) {
  if (!Number.isSafeInteger(item?.id) || item.id <= 0 || item._unavailable) return null;

  const out = {};
  for (const field of PROMPT_DATA_FIELDS) {
    const value = item[field];
    if (value === null || value === undefined) continue;
    out[field] = typeof value === "string" ? value.replace(CONTROL_CHARS, "") : value;
  }
  return out;
}

export function hasPromptContent(prompt) {
  return typeof prompt?.title === "string" && prompt.title.trim().length > 0 &&
    typeof prompt.description === "string" && prompt.description.trim().length > 0;
}
