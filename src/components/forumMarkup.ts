import { createContext } from "react";

// 评论区也用于官方文章和反馈页，仅在有效的社区主帖下关联回复。
export const ForumContext = createContext(false);

export function publicationDate(value?: string): string | undefined {
  if (!value) return undefined;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : undefined;
}
