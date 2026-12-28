import type { CardData } from "@site/src/api/homepage";
import type { TagType } from "@site/src/data/tags";
import type { Operator } from "@site/src/components/ShowcaseFilterToggle";
import type { CommunityPrompt, CommunitySortField } from "@site/src/utils/snapshotPrime";

export const SearchNameQueryKey = "name";

export function readSearchName(search: string | URLSearchParams) {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  return params.get(SearchNameQueryKey)?.trim() || null;
}

// 只比对 name，避免参数顺序变化导致相同查询重复进历史。空串表示清空，null 表示不导航。
export function changeName(search: string, value: string | null) {
  const params = new URLSearchParams(search);
  const name = value?.trim() || null;
  if (params.get(SearchNameQueryKey) === name) return null;
  params.delete(SearchNameQueryKey);
  if (name) params.set(SearchNameQueryKey, name);
  return params.toString();
}

export function parseFilters(search: string, knownTags: readonly TagType[]) {
  const params = new URLSearchParams(search);
  const selectedTags = params.getAll("tags").filter((tag): tag is TagType => knownTags.some((known) => known === tag));
  const operator: Operator = params.get("operator") === "AND" ? "AND" : "OR";
  return { selectedTags, searchName: readSearchName(params), operator };
}

type CommunityQuery = { currentPage: number; sortField: CommunitySortField; searchTerm: string };
export const initialCommunityQuery: CommunityQuery = { currentPage: 1, searchTerm: "", sortField: "id" };
type QueryChange = { currentPage: number } | { sortField: CommunitySortField } | { searchTerm: string };

export function communityQuery(previous: CommunityQuery, change: QueryChange): CommunityQuery {
  return { ...previous, currentPage: 1, ...change };
}

// 作者取消分享时，收藏可能只剩 ID 和不可用标记。
export function matchesSearch(prompt: Partial<CommunityPrompt>, lower: string) {
  return [prompt.title, prompt.description, prompt.remark, prompt.notes].some((text) => text && text.toLowerCase().includes(lower));
}

export type SearchState =
  | { status: "idle" | "loading" | "empty" | "failed" }
  | { status: "success"; cards: CardData[]; commus: CommunityPrompt[] };

export function searchResult(cards: CardData[], commus: CommunityPrompt[], lookupFailed = false): SearchState {
  if (cards.length || commus.length) return { status: "success", cards, commus };
  // 收藏查询失败且其他来源无命中时，不能断言搜索为空。
  return { status: lookupFailed ? "failed" : "empty" };
}
