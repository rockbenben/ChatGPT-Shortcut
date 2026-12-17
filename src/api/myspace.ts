import type { MySpaceShape, TagAssignments } from "../utils/myspaceUtils";
/**
 * MySpace APIs - 我的空间数据管理
 */
import { apiClient } from "./client";
import { getCache, removeCache, getPromptCacheKey, getETag, CACHE_PREFIX, CACHE_TTL, extendCache, setCacheWithETag } from "@site/src/utils/cache";

/**
 * 获取 MySpace 完整数据（带 ETag 优化）
 * 包含：favorites（收藏、排序、标签）、userprompts、updatedAt
 */
export async function getMySpace(signal: AbortSignal, mode: "read" | "validate" = "read") {
  const cacheKey = CACHE_PREFIX.MYSPACE;
  const cachedEtag = getETag(cacheKey);
  const cachedData: MySpaceShape | null = getCache(cacheKey);

  const unchanged = { unchanged: true, validated: true, data: cachedData, commit: () => extendCache(cacheKey, CACHE_TTL.MYSPACE) };

  try {
    const response = await apiClient.get<MySpaceShape>("/myspace", {
      signal,
      headers: {
        // 使用标准 If-None-Match header
        ...(cachedEtag && cachedData && { "If-None-Match": cachedEtag }),
      },
      validateStatus: (status) => status === 200 || status === 304,
    });

    // 处理 304 Not Modified
    if (response.status === 304) {
      return unchanged;
    }

    return { unchanged: false, validated: true, data: response.data, commit: () => cacheMySpace(response.data, response.headers["etag"]) };
  } catch (error) {
    if (signal.aborted) throw error;
    // 处理 304 在某些配置下被当作错误（与 try 内 304 路径保持一致：续期缓存）
    if (error.response?.status === 304 && cachedData) {
      return unchanged;
    }

    console.error("[MySpace] Error fetching data:", error);
    // 有缓存时降级返回缓存（应对 5xx/网络拒绝/DNS 等瞬时失败）；无缓存时必须抛出（而非吞错返回 null），
    // 否则有 token 无缓存的用户遇到快速失败时 fetchOnce 拿到 null 直接 return，既不重试也不降级登出，
    // userAuth 永久停在 {pending:true} → 骨架屏永不消失。
    // 例外：401（token 已失效，如服务端密钥轮换）绝不返回缓存——否则 AuthContext 误判为登录成功，
    // 当前会话变成"僵尸登录"（UI 显示已登录但所有写操作都 401）。与 getUserAllInfo 的 401 行为一致。
    if (mode === "read" && error.response?.status !== 401 && cachedData) {
      return { unchanged: true, validated: false, data: cachedData, commit: () => {} };
    }
    throw error;
  }
}

function cacheMySpace(newData: MySpaceShape, newEtag?: string) {
  setCacheWithETag(CACHE_PREFIX.MYSPACE, newData, CACHE_TTL.MYSPACE, newEtag);
  if (newData?.items) {
    newData.items.forEach((item) => {
      if (item.type === "prompt" && item.source === "userprompt") {
        const promptCacheKey = getPromptCacheKey("userprompts", item.id);
        const cachedPrompt = getCache(promptCacheKey);
        // If cached updatedAt differs from latest, clear the cache
        if (cachedPrompt && cachedPrompt.updatedAt !== item.updatedAt) {
          removeCache(promptCacheKey);
        }
      }
    });
  }
}

/**
 * 更新我的空间排序
 * @param order - 排序数组
 */
export async function updateMySpaceOrder(order: Array<{ id: number; type: string; source: string }>) {
  await apiClient.patch("/favorites/myspace-order", { order });
}

/**
 * 更新自定义标签
 * @param customTags - 完整的 customTags 对象
 */
export async function updateCustomTags(customTags: TagAssignments) {
  await apiClient.patch("/favorites/custom-tags", { customTags });
}
