import { useEffect, useRef, useState } from "react";
import { getCommPrompts } from "@site/src/api/prompts";
import { searchCardsLocally } from "@site/src/api/homepage";

interface UseFallbackSearchParams {
  /** 本地筛选结果数——为 0 且有搜索词时触发降级搜索 */
  filteredCount: number;
  searchQuery: string;
  currentLanguage: string;
}

/** 降级搜索：本地无结果时搜索精选提示词库，精选也无结果则搜索社区 */
export function useFallbackSearch({ filteredCount, searchQuery, currentLanguage }: UseFallbackSearchParams) {
  const [fallbackCards, setFallbackCards] = useState<any[]>([]);
  const [fallbackSource, setFallbackSource] = useState<"curated" | "community">("curated");
  // 在 effect 启动前就隔离上一轮推荐，避免新搜索先定位到旧卡片或临时空状态。
  const query = filteredCount === 0 ? searchQuery : "";
  const [settledQuery, setSettledQuery] = useState("");
  const [failedQuery, setFailedQuery] = useState("");
  const [retryNonce, setRetryNonce] = useState(0);
  const retryFor = useRef("");

  useEffect(() => {
    const force = !!query && retryFor.current === query;
    retryFor.current = "";
    if (!force) setFailedQuery("");
    if (!query) {
      setFallbackCards([]);
      setSettledQuery("");
      return;
    }

    let cancelled = false;
    setSettledQuery("");

    (async () => {
      try {
        const data = await searchCardsLocally([], query, currentLanguage);
        if (cancelled) return;

        if (data.length > 0) {
          setFailedQuery("");
          setFallbackSource("curated");
          setFallbackCards(data.slice(0, 12));
          return;
        }

        // 精选也无结果，尝试搜索社区提示词
        const result = await getCommPrompts(1, 12, "upvoteDifference", "desc", query, { force });
        if (cancelled) return;
        const commuPrompts = Array.isArray(result) ? result[0] : [];
        setFailedQuery("");
        setFallbackSource("community");
        setFallbackCards(commuPrompts);
      } catch {
        if (!cancelled) {
          setFallbackCards([]);
          setFailedQuery(query);
        }
      } finally {
        if (!cancelled) setSettledQuery(query);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [query, currentLanguage, retryNonce]);

  return {
    fallbackCards: query && query === settledQuery ? fallbackCards : [],
    fallbackSource,
    isFallbackLoading: !!query && query !== settledQuery,
    fallbackFailed: !!query && failedQuery === query,
    retryFallback: () => {
      if (!query || failedQuery !== query || settledQuery !== query) return;
      retryFor.current = query;
      setRetryNonce((n) => n + 1);
    },
  };
}
