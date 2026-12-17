/**
 * Prompts APIs - CRUD for prompts, search, voting
 */
import { apiClient } from "./client";
import {
  setCache,
  getCache,
  removeCache,
  flushCacheByPrefix,
  getPromptCacheKey,
  getPromptTTL,
  getListCacheKey,
  CACHE_TTL,
  CACHE_PREFIX,
  getETag,
  setCacheWithETag,
  extendCache,
  extendCacheIfNeeded,
  needsCacheExtension,
} from "@site/src/utils/cache";
import { clearMySpaceCache } from "./sessionCache";
import { fetchCardsByIds, type CardData } from "./homepage";
import type { MySpaceShape } from "@site/src/utils/myspaceUtils";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import { dedupe } from "@site/src/utils/dedupe";

/**
 * Batch fetch prompts by IDs with ETag conditional request support
 * Note: For "cards" type, uses local JSON data instead of API
 */
export function getPrompts(type: "cards", ids: number[], lang?: string): Promise<CardData[]>;
export function getPrompts(type: "commus", ids: number[]): Promise<CommunityPrompt[]>;
export function getPrompts(type: "userprompts", ids: number[] | { id: number }[]): Promise<CommunityPrompt[]>;
export async function getPrompts(type: "cards" | "commus" | "userprompts", ids: number[] | { id: number }[], lang?: string): Promise<CardData[] | CommunityPrompt[]> {
  if (!ids?.length) return [];

  const normalizedType = typeof type === "string" ? type.trim() : "";
  const safeType = normalizedType === "cards" || normalizedType === "userprompts" ? normalizedType : "commus";
  const sanitizedLang = typeof lang === "string" && lang.trim() ? lang.trim() : "zh-Hans";

  // Deduplicate and validate IDs
  const idsSeen = new Set<number>();
  const normalizedIds: number[] = [];
  ids.forEach((value) => {
    const numericId = Number(type === "userprompts" && typeof value === "object" ? value?.id : value);
    if (Number.isInteger(numericId) && numericId > 0 && !idsSeen.has(numericId)) {
      idsSeen.add(numericId);
      normalizedIds.push(numericId);
    }
  });

  if (!normalizedIds.length) {
    return [];
  }

  // This avoids API calls and uses the same cached prompt_*.json as search/filter
  if (safeType === "cards") {
    return fetchCardsByIds(normalizedIds, sanitizedLang);
  }

  // In-flight dedup for commus/userprompts: AuthContext prefetch + SearchBar/page rendering
  // can concurrently call getPrompts for the same id set (e.g., user's commLoves [118]).
  // Without dedup, each call independently runs cache validation → multiple
  // /userprompts/check-updates requests for the same ids. Sorted key for deterministic match.
  const dedupKey = `getPrompts_${safeType}_${[...normalizedIds].sort((a, b) => a - b).join(",")}`;
  const byId = await dedupe(dedupKey, () => fetchPromptsInner(safeType, normalizedIds));
  return normalizedIds.map((id) => byId.get(id)).filter(Boolean);
}

// safeType 只可能是 "commus" / "userprompts" —— cards 在 getPrompts 里已短路到 fetchCardsByIds。
// 两者的缓存键都与语言无关（`${prefix}${id}`），故一律不传 lang：曾经这里按语言传过 key，
// 导致 needsCacheExtension 恒为 true、每次页面加载都白打一发 check-updates。
async function fetchPromptsInner(safeType: "commus" | "userprompts", normalizedIds: number[], force = false) {
  const cachedPrompts = new Map<number, CommunityPrompt>();
  const idsToFetch: number[] = [];

  // Check cache for each id
  normalizedIds.forEach((id) => {
    const cacheKey = getPromptCacheKey(safeType, id);
    const cachedData = force ? null : getCache(cacheKey);

    if (cachedData) {
      cachedPrompts.set(id, cachedData);
    } else {
      idsToFetch.push(id);
    }
  });

  // Smart cache extension based on type
  // - Cards: Pure cache (count changes frequently, not reliable)
  // - Commus: Validate ONLY favorited items, auto-extend others
  // - Userprompts: Already validated by MySpace API, auto-extend

  if (cachedPrompts.size > 0) {
    const ttl = getPromptTTL(safeType);

    if (safeType === "commus") {
      // Get favorited commu IDs from MySpace cache
      const myspace: MySpaceShape | null = getCache("myspace");
      const favoredCommIds = new Set(myspace?.items?.filter((item) => item.type === "favorite" && item.source === "community")?.map((item) => item.id) || []);

      // Separate favorited and non-favorited
      const favoredToValidate: number[] = [];
      const nonFavoredToExtend: number[] = [];

      Array.from(cachedPrompts.keys()).forEach((id) => {
        if (favoredCommIds.size > 0 && favoredCommIds.has(id) && cachedPrompts.get(id)?.updatedAt) {
          favoredToValidate.push(id);
        } else {
          nonFavoredToExtend.push(id);
        }
      });

      // Auto-extend non-favorited commus
      nonFavoredToExtend.forEach((id) => {
        const cacheKey = getPromptCacheKey(safeType, id);
        extendCacheIfNeeded(cacheKey, ttl);
      });

      // Filter favorited commus: only validate those needing extension (< 50% TTL remaining)
      const favoredNeedingValidation = favoredToValidate.filter((id) => {
        const cacheKey = getPromptCacheKey(safeType, id);
        return needsCacheExtension(cacheKey, ttl);
      });

      // Validate favorited commus (only those needing validation)
      if (favoredNeedingValidation.length > 0) {
        try {
          const response = await apiClient.get("/userprompts/check-updates", {
            params: { ids: favoredNeedingValidation },
          });

          // Track which IDs were returned (still available)
          const returnedIds = new Set(response.data.map((item: { id: number }) => item.id));

          // Process returned (available) prompts
          response.data.forEach((serverItem: { id: number; updatedAt: string }) => {
            const cached = cachedPrompts.get(serverItem.id);
            const cacheKey = getPromptCacheKey(safeType, serverItem.id);

            if (cached?.updatedAt === serverItem.updatedAt) {
              // Same → Conditionally extend
              extendCacheIfNeeded(cacheKey, ttl);
            } else {
              // Changed → Clear and mark for refetch
              removeCache(cacheKey);
              cachedPrompts.delete(serverItem.id);
              idsToFetch.push(serverItem.id);
            }
          });

          // Process unavailable prompts (not returned = unshared/deleted)
          favoredNeedingValidation.forEach((id) => {
            if (!returnedIds.has(id)) {
              const cacheKey = getPromptCacheKey(safeType, id);
              const cached = cachedPrompts.get(id);

              if (cached) {
                // Has cache → Mark as unavailable, extend TTL to 1 year
                // User can still access cached content while it's private/deleted
                const unavailablePrompt = {
                  ...cached,
                  _unavailable: true,
                  _unavailableReason: "unshared",
                  _unavailableAt: new Date().toISOString(),
                };
                setCache(cacheKey, unavailablePrompt, CACHE_TTL.UNAVAILABLE_CACHE);
                cachedPrompts.set(id, unavailablePrompt);
                console.warn(`[getPrompts] Prompt ${id} is unavailable (unshared), cached for 1 year`);
              } else {
                // No cache → Mark for frontend handling (will be fetched via favorBulk)
                const placeholderPrompt = {
                  id,
                  title: "",
                  description: "",
                  _unavailable: true,
                  _unavailableReason: "unshared",
                  _noCache: true,
                  _unavailableAt: new Date().toISOString(),
                };
                setCache(cacheKey, placeholderPrompt, CACHE_TTL.UNAVAILABLE_CACHE);
                cachedPrompts.set(id, placeholderPrompt);
                console.warn(`[getPrompts] Prompt ${id} is unavailable and has no cache`);
              }
            }
          });
        } catch (error) {
          console.warn("[getPrompts] Favorited commus validation failed:", error);
        }
      }
    } else if (safeType === "userprompts") {
      // For userprompts: trust MySpace validation, conditionally extend
      cachedPrompts.forEach((_, id) => {
        const cacheKey = getPromptCacheKey(safeType, id);
        extendCacheIfNeeded(cacheKey, ttl);
      });
    }
  }

  // Return cached data if all present
  if (idsToFetch.length === 0) {
    return cachedPrompts;
  }

  const apiEndpoint = safeType === "userprompts" ? "/userprompts/favorbulk" : "/userprompts/bulk";

  const response = await apiClient.post<CommunityPrompt[]>(apiEndpoint, { ids: idsToFetch });
  const ttl = getPromptTTL(safeType);

  // Save fetched data to cache
  response.data.forEach((item) => {
    setCache(getPromptCacheKey(safeType, item.id), item, ttl);
    cachedPrompts.set(item.id, item);
  });

  return cachedPrompts;
}

/**
 * Submit a new user prompt
 */
export async function submitPrompt(values: { title: string; description: string; remark?: string; notes?: string; share?: boolean }) {
  const response = await apiClient.post(`/userprompts`, {
    data: {
      title: values.title,
      description: values.description,
      remark: values.remark,
      notes: values.notes,
      share: values.share,
      promptLength: values.description.length,
    },
  });
  clearMySpaceCache();
  return response.data;
}

/**
 * Update an existing user prompt
 */
export async function updatePrompt(
  id: number,
  values: {
    title: string;
    description: string;
    remark?: string;
    notes?: string;
    share?: boolean;
  },
) {
  if (!id) throw new Error("prompt id is required");
  const response = await apiClient.put(`/userprompts/${id}`, {
    data: {
      title: values.title,
      description: values.description,
      remark: values.remark,
      notes: values.notes,
      share: values.share,
      promptLength: values.description.length,
    },
  });

  // Clear cache
  removeCache(getPromptCacheKey("userprompts", id));
  clearMySpaceCache();

  return response.data;
}

/**
 * Delete a user prompt
 */
export async function deletePrompt(id: number) {
  if (!id) throw new Error("prompt id is required");
  const response = await apiClient.delete(`/userprompts/${id}`);

  // Clear cache
  removeCache(getPromptCacheKey("userprompts", id));
  clearMySpaceCache();

  return response;
}

// 请求发出前写入的 lastFetch 时效（分钟）。请求成功会被完整 TTL 覆盖；
// 失败时它就是"别再打了"的抑制窗口：按「优先保护后端」取 1 小时——一次瞬时抖动后
// 最多 1 小时内不重试、直接吃缓存，代价是这段时间拿不到新数据（可接受）。
const FAILED_FETCH_TTL_MIN = 60;

type CommunityPage = [CommunityPrompt[], { pagination: { total: number } }];

export async function getCommPrompts(page: number, pageSize: number, sortField: string, sortOrder: string, searchTerm?: string, options?: { force?: boolean }): Promise<CommunityPage> {
  const trimmedSearchTerm = typeof searchTerm === "string" ? searchTerm.trim() : "";
  // 按 Unicode 码点截断，避免在代理对中间切断导致 encodeURIComponent 抛错。
  const limitedSearchTerm = trimmedSearchTerm.length > 100 ? Array.from(trimmedSearchTerm).slice(0, 100).join("") : trimmedSearchTerm;
  const encodedSearchKey = trimmedSearchTerm ? encodeURIComponent(limitedSearchTerm) : "noTerm";

  // 缓存键的搜索段不能与"无搜索"哨兵 "noTerm" 碰撞：搜索词恰为 "noTerm" 时
  // encodeURIComponent 原样返回 "noTerm"，会与默认列表 key 撞键，导致搜索结果与默认列表互相污染
  //（搜 "noTerm" 命中默认全量，或清空搜索后默认页显示上次 "noTerm" 的搜索结果）。
  // 非空搜索加 "q_" 前缀隔离；空搜索仍用 "noTerm"，与 snapshotPrime 的默认列表 key 保持一致。
  const searchCacheSegment = trimmedSearchTerm ? `q_${encodedSearchKey}` : "noTerm";
  const cacheKey = getListCacheKey(CACHE_PREFIX.COMM_LISTS, page, pageSize, sortField, sortOrder, searchCacheSegment);
  const cachedData = getCache(cacheKey);
  const cachedEtag = getETag(cacheKey);

  // Poll throttling: only validate if >1 hour since last fetch
  const lastFetchKey = `${cacheKey}_lastFetch`;
  const lastFetchTime = getCache(lastFetchKey);
  const now = Date.now();
  const ONE_HOUR = 60 * 60 * 1000;

  // options.force：显式重试要绕过下面这段节流。
  // 请求失败时 lastFetch 标记会按 FAILED_FETCH_TTL_MIN（60 分钟）留着，这段时间内的
  // 调用直接吃缓存、不重发请求 —— 对「别再打后端」是对的，对用户点的「重试」是错的：
  // 按钮必须真发一次请求，否则失败态会被缓存数据「顶掉」成一次假成功。
  if (!options?.force && cachedData && lastFetchTime && now - lastFetchTime < ONE_HOUR) {
    // Within 1 hour, return cached data directly
    return cachedData;
  }

  let url = `/userprompts?pagination[withCount]=true&pagination[page]=${page}&pagination[pageSize]=${pageSize}&sort=${sortField}:${sortOrder}`;

  if (trimmedSearchTerm) {
    // 必须对查询值做 percent-encode：含 # 的词会被 XHR 当作 fragment 截断（"C#" → "C"），
    // 含 & 的词会注入额外 query 参数，含 + 的词被服务端解码成空格 —— 全部导致搜错内容。
    // 注意：URL 用 encodedSearchKey（真实编码词）；缓存键另用 searchCacheSegment（带 "q_" 前缀防哨兵碰撞）。
    url += `&filters[$or][0][description][$containsi]=${encodedSearchKey}&filters[$or][1][title][$containsi]=${encodedSearchKey}&filters[$or][2][remark][$containsi]=${encodedSearchKey}`;
  }

  // In-flight dedup（与 getPrompts 同一模式）：真正并发的调用共享同一个 Promise。
  // cacheKey 已含 page/size/sort/搜索词，直接用作 dedup key。
  return dedupe(cacheKey, async () => {
    // 发请求**前**先写 lastFetch 标记（TTL = FAILED_FETCH_TTL_MIN，刻意取满 1 小时，
    // 见常量注释的「优先保护后端」取舍）。这一行同时提供两件事：
    //  - **节流后续调用**：紧随其后的调用在上面的节流判断处直接吃缓存，不重复打后端
    //    （真正同时并发的调用由外层 dedupe 合并，不靠这个标记）；
    //  - **失败抑制**：请求失败时标记留着，FAILED_FETCH_TTL_MIN 内的重试直接吃缓存，
    //    不会对着已经挂掉的 Strapi 反复重试。
    // 成功后会用完整 TTL 覆盖（时间戳相同、语义变为「上次成功」）。
    //
    // 不要改成模块级的熔断器/退避状态机：这一行已经覆盖了并发与失败两种情况，
    // 而状态机需要额外处理探测、恢复、慢失败等分支，收益不抵复杂度。
    setCache(lastFetchKey, now, FAILED_FETCH_TTL_MIN);
    try {
      // Always fetch to check for updates (ETag will prevent unnecessary data transfer)
      // 仅在 ETag 与 cachedData 同时存在时才发条件请求，避免 304 空 body 走到 fallthrough
      const config = cachedEtag && cachedData ? { headers: { "If-None-Match": cachedEtag } } : {};
      const response = await apiClient.get(url, {
        ...config,
        validateStatus: (status) => status === 200 || status === 304,
      });

      // Handle 304 Not Modified
      // 进入此分支时 cachedData 必然存在（请求前已做过防御性同步）
      if (response.status === 304 && cachedData) {
        extendCache(cacheKey, CACHE_TTL.COMM_PROMPT_LISTS);
        // 只有真正拿到可用结果才记录 fetch 时间：网络失败/后续取详情失败时不设置，
        // 否则会在有旧 cachedData 的情况下被 throttle 满一小时，拿不到新数据
        setCache(lastFetchKey, now, CACHE_TTL.COMM_PROMPT_LISTS);
        return cachedData;
      }

      // Handle 200 OK
      const listItems = response.data.data; // [{ id: 73, updatedAt: "..." }, ...]
      const newEtag = response.headers["etag"];

      // Clear stale caches by comparing updatedAt
      listItems.forEach((item: { id: number; updatedAt: string }) => {
        const promptCacheKey = getPromptCacheKey("commus", item.id);
        const cachedPrompt = getCache(promptCacheKey);

        // If cached updatedAt differs from latest, clear the cache
        if (cachedPrompt && cachedPrompt.updatedAt !== item.updatedAt) {
          removeCache(promptCacheKey);
        }
      });

      // Fetch prompts (only uncached or rebuilt ones will be fetched)
      const ids = listItems.map((item: { id: number }) => item.id);
      const responseIds = await getPrompts("commus", ids);

      const result: CommunityPage = [responseIds, { pagination: response.data.meta.pagination }];

      // Save with ETag
      setCacheWithETag(cacheKey, result, CACHE_TTL.COMM_PROMPT_LISTS, newEtag);
      // 同上：结果已完整落盘后才记 fetch 时间（getPrompts 可能抛，抛了就不该 throttle）
      setCache(lastFetchKey, now, CACHE_TTL.COMM_PROMPT_LISTS);

      return result;
    } catch (error) {
      // Handle 304 in catch block
      if (error?.response?.status === 304 && cachedData) {
        extendCache(cacheKey, CACHE_TTL.COMM_PROMPT_LISTS);
        // 304 也是一次成功的校验，同样要记 fetch 时间，否则每次调用都会重新发条件请求
        setCache(lastFetchKey, now, CACHE_TTL.COMM_PROMPT_LISTS);
        return cachedData;
      }

      // 不清 lastFetch：上面写的失败抑制标记留着，撑住 FAILED_FETCH_TTL_MIN 的退避窗口。
      // 仍然 rethrow：吞掉错误会让 community-prompts.tsx 把任意旧缓存当成新鲜结果渲染，
      // 分页 total 与服务端不符、投票数是旧的，用户却完全看不出失败了。
      console.error(`Error fetching commPrompts:`, error);
      throw error;
    }
  });
}

/**
 * Vote on a user prompt
 */
export async function voteOnUserPrompt(promptId: number, action: "upvote" | "downvote") {
  if (!promptId) throw new Error("promptId is required");
  const result = await apiClient.post(`/userprompts/${promptId}/vote`, { action: action });

  // Update local cache with backend response
  if (result?.data?.counts) {
    const { upvotes, downvotes } = result.data.counts;
    const upvoteDifference = upvotes - downvotes;

    // Update prompt single cache（不 mutate cachedData，dedupe 后其他 holder 会共享同一引用）
    const cacheKey = getPromptCacheKey("commus", promptId);
    const cachedData = getCache(cacheKey);
    if (cachedData) {
      setCache(cacheKey, { ...cachedData, upvotes, downvotes, upvoteDifference }, getPromptTTL("commus"));
    }

    // Clear list cache
    flushCacheByPrefix(CACHE_PREFIX.COMM_LISTS);
  }

  return result;
}

/**
 * Fetch all copy counts — 返回 { [cardId]: count }。
 *
 * 失败语义照 myspace.ts 的既定范式：**有缓存降级返回缓存，无缓存抛出**。
 * 不要吞错返回 {} —— {} 是 truthy，调用方无法区分「后端挂了」和「这些卡片真的没人复制过」，
 * 复制数是展示型数据，一旦被渲染成 0 就是错数字而不是错误提示。
 * 接入方需自行 catch 并降级（例如不显示计数）；本函数目前没有调用点，别把「不会抛」当成前提。
 */
export async function fetchAllCopyCounts(): Promise<Record<number, number>> {
  const cacheKey = CACHE_PREFIX.COPY_COUNTS;
  const cachedData = getCache(cacheKey) as Record<number, number> | null;

  // 显式判空而非 `if (cachedData)`：服务端返回空数组时 reduce 出的是 {}，
  // 而 {} 是 truthy，用 truthy 判空会让这个"空结果"被当成有效缓存一直复用、永不刷新。
  if (cachedData && Object.keys(cachedData).length > 0) {
    return cachedData;
  }

  try {
    const response = await apiClient.get(`/cards/allcounts`);
    const counts = response.data.reduce((acc: Record<number, number>, item: { card_id: number; count: number }) => {
      acc[item.card_id] = item.count;
      return acc;
    }, {});

    setCache(cacheKey, counts, CACHE_TTL.COPY_COUNTS);
    return counts;
  } catch (error) {
    console.error("Error fetching all copy counts:", error);
    // 缓存读取已提到 try 之外，这里必然是网络/后端失败；不写空对象进缓存，
    // 否则一次抖动会把「0 复制」固化 10 天（COPY_COUNTS TTL）且不重试。
    throw error;
  }
}

/**
 * Update copy count for a card
 */
export async function updateCopyCount(cardId: number) {
  if (!cardId) return null;
  try {
    const response = await apiClient.post(`/cards/${cardId}/copy`);
    return response.data.count;
  } catch (error) {
    console.error("Error updating copy count:", error);
    return null;
  }
}

/**
 * Get a single community prompt by ID
 * Used for community prompt detail page
 */
export async function getSingleCommPrompt(id: number, options?: { force?: boolean }): Promise<CommunityPrompt | null> {
  if (!id || !Number.isInteger(id) || id <= 0) {
    return null;
  }
  if (options?.force) {
    const prompts = await dedupe(`getSingleCommPrompt_force_${id}`, () => fetchPromptsInner("commus", [id], true));
    return prompts.get(id) ?? null;
  }

  return (await getPrompts("commus", [id]))[0] ?? null;
}
