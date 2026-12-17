import React, { useContext, useState, useEffect, useCallback, useRef, startTransition } from "react";

import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { translate } from "@docusaurus/Translate";

import { Input, Button, type InputRef } from "antd";
import { SearchOutlined, ArrowRightOutlined } from "@ant-design/icons";

import { AuthContext } from "@site/src/components/AuthContext";
import { InputClearIcon } from "@site/src/components/InputClearIcon";

import { changeName, matchesSearch, parseFilters, readSearchName, searchResult, SearchNameQueryKey, type SearchState } from "./searchState";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import { TagList } from "@site/src/data/tags";
import { searchCardsLocally, type CardData } from "@site/src/api/homepage";
import { getWeight } from "@site/src/utils/formatters";

import styles from "./styles.module.css";
import { SearchShortcutHint } from "./SearchShortcutHint";

type UserState = {
  scrollTopPosition: number;
  focusedElementId: string | undefined;
};

export function prepareUserState(): UserState | undefined {
  if (ExecutionEnvironment.canUseDOM) {
    return {
      scrollTopPosition: window.scrollY,
      focusedElementId: document.activeElement?.id,
    };
  }

  return undefined;
}

const NO_CARDS: CardData[] = [];
const NO_COMMUS: CommunityPrompt[] = [];
const IDLE: SearchState = { status: "idle" };
const LOADING: SearchState = { status: "loading" };
const NO_FILTERS = parseFilters("", TagList);

export function useFilteredPrompts(searchMode: "default" | "myfavor" | "myprompts" = "default") {
  const location = useLocation<UserState>();
  const { i18n } = useDocusaurusContext();
  const currentLanguage = i18n.currentLocale;
  const [{ selectedTags, searchName, operator }, setFilters] = useState(NO_FILTERS);
  const [result, setResult] = useState<SearchState>(IDLE);
  const [retryNonce, setRetryNonce] = useState(0);
  const retryForceRef = useRef(false);
  const { userAuth } = useContext(AuthContext);
  const prompts = userAuth?.data?.userprompts;
  const loves = userAuth?.data?.favorites?.loves;
  const commLoves = userAuth?.data?.favorites?.commLoves;

  useEffect(() => {
    const filters = parseFilters(location.search, TagList);
    const active = filters.selectedTags.length > 0 || !!filters.searchName;
    // 同批进入加载态，避免先闪空结果。无筛选时复用引用，不触发首页网格重绘。
    startTransition(() => {
      setFilters(active ? filters : NO_FILTERS);
      setResult(active ? LOADING : IDLE);
    });
  }, [location.search]);

  useEffect(() => {
    if (!selectedTags.length && !searchName) return;
    let cancelled = false;
    const force = retryForceRef.current;
    retryForceRef.current = false;
    const lower = searchName?.toLowerCase() ?? "";

    async function search(): Promise<SearchState> {
      if (searchMode === "myprompts") {
        if (!prompts?.length) return searchResult([], []);
        const { getPrompts } = await import("@site/src/api/prompts");
        const rows = await getPrompts("userprompts", prompts);
        return searchResult([], rows.filter((row) => matchesSearch(row, lower)));
      }

      if (searchMode === "myfavor") {
        if (!loves && !commLoves) return searchResult([], []);
        const cards = await searchCardsLocally(selectedTags, searchName, currentLanguage, operator);
        const favorites = cards.filter((card) => loves?.includes(card.id));
        if (cancelled || !commLoves?.length) return searchResult(favorites, []);
        const { getPrompts } = await import("@site/src/api/prompts");
        const rows = await getPrompts("commus", commLoves);
        return searchResult(favorites, rows.filter((row) => matchesSearch(row, lower)));
      }

      let lookupFailed = false;
      async function searchPersonal(): Promise<CommunityPrompt[]> {
        if (selectedTags.length || (!prompts?.length && !commLoves?.length)) return [];
        try {
          const { getPrompts } = await import("@site/src/api/prompts");
          const [own, shared] = await Promise.all([
            prompts?.length ? getPrompts("userprompts", prompts) : [],
            commLoves?.length ? getPrompts("commus", commLoves) : [],
          ]);
          return [...own, ...shared].filter((row) => matchesSearch(row, lower));
        } catch (error) {
          lookupFailed = true;
          console.error("Local prompt lookup failed during search:", error);
          return [];
        }
      }

      const [cards, local] = await Promise.all([
        searchCardsLocally(selectedTags, searchName, currentLanguage, operator),
        searchPersonal(),
      ]);
      if (cancelled) return IDLE;
      if (cards.length || local.length || !searchName) {
        // 无标签时 cards 可能来自共享缓存，排序前复制。
        return searchResult([...cards].sort((a, b) => getWeight(b) - getWeight(a)), local, lookupFailed);
      }

      // 同一查询的收藏更新不重挂网格，只有真正需要请求社区时才显示加载态。
      setResult(LOADING);
      const { getCommPrompts } = await import("@site/src/api/prompts");
      const [community] = await getCommPrompts(1, 12, "upvoteDifference", "desc", searchName, { force });
      return searchResult([], community, lookupFailed);
    }

    search().then(
      (next) => {
        if (!cancelled) startTransition(() => setResult(next));
      },
      (error) => {
        console.error("Error fetching and filtering prompts:", error);
        if (!cancelled) setResult({ status: "failed" });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [selectedTags, searchName, operator, currentLanguage, searchMode, retryNonce, prompts, loves, commLoves]);

  // 相同搜索词不会重复 push，显式重试单独触发并绕过社区请求的失败抑制窗口。
  const retry = useCallback(() => {
    retryForceRef.current = true;
    setResult(LOADING);
    setRetryNonce((n) => n + 1);
  }, []);

  return {
    filteredCommus: result.status === "success" ? result.commus : NO_COMMUS,
    filteredCards: result.status === "success" ? result.cards : NO_CARDS,
    isFiltered: result.status !== "idle",
    isSearching: result.status === "loading",
    searchFailed: result.status === "failed",
    retry,
  };
}

/**
 * 「清除筛选」的唯一定义，供筛选栏与无结果空状态共用。
 * 两处曾各算各的：筛选栏只数标签、空状态数标签+关键词，同屏出现两个同名按钮却显示不同数字。
 * 计数与清除范围必须是同一件事，所以合并到这里。
 */
export function useClearFilters() {
  const location = useLocation();
  const history = useHistory();
  const isBrowser = useIsBrowser();

  const activeFilterCount = React.useMemo(() => {
    if (!isBrowser) return 0;
    const params = new URLSearchParams(location.search);
    return params.getAll("tags").length + (params.get(SearchNameQueryKey) ? 1 : 0);
  }, [isBrowser, location.search]);

  const clearFilters = useCallback(() => {
    const params = new URLSearchParams(location.search);
    params.delete("tags");
    params.delete(SearchNameQueryKey);
    params.delete("operator");
    history.push({ ...location, search: params.toString() });
  }, [location, history]);

  return { activeFilterCount, clearFilters };
}

interface SearchBarProps {
  beforeSearch?: (value: string | null) => boolean | void;
}

function SearchBar({ beforeSearch }: SearchBarProps) {
  const history = useHistory();
  const location = useLocation<UserState>();
  const [value, setValue] = useState<string | null>(null);
  const inputRef = useRef<InputRef>(null);

  useEffect(() => {
    setValue(readSearchName(location.search));
  }, [location]);

  useEffect(() => {
    if (location.state?.focusedElementId === "searchbar" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [location.state]);

  // Ctrl+K / ⌘K 聚焦搜索框（终端 command palette 惯例，与 suffix 键帽提示对应）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = useCallback(() => {
    if (beforeSearch && beforeSearch(value) === false) {
      return;
    }
    const search = changeName(location.search, value);
    if (search === null) return;
    history.push({
      ...location,
      search,
      state: prepareUserState(),
    });
  }, [value, location, history, beforeSearch]);

  useEffect(() => {
    if (value === "") {
      handleSearch();
    }
  }, [value, handleSearch]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div className={styles.searchInput}>
      <Input
        ref={inputRef}
        id="searchbar"
        aria-label={translate({ id: "search.submit", message: "搜索" })}
        placeholder={translate({
          message: "写作、翻译…",
          id: "input.search.placeholder",
        })}
        value={value ?? undefined}
        onChange={handleInput}
        onPressEnter={handleSearch}
        onKeyDown={(e) => {
          // Esc 退出聚焦（与 Ctrl+K 进入对应）。isComposing 守卫避免打断输入法候选词
          if (e.key === "Escape" && !e.nativeEvent.isComposing) (e.target as HTMLInputElement).blur();
        }}
        allowClear={{ clearIcon: <InputClearIcon /> }}
        prefix={<SearchOutlined className={styles.searchIcon} aria-hidden />}
        suffix={
          <>
            <SearchShortcutHint />
            <Button
              icon={<ArrowRightOutlined />}
              onClick={handleSearch}
              type="text"
              size="small"
              aria-label={translate({ id: "search.submit", message: "搜索" })}
            />
          </>
        }
      />
    </div>
  );
}

export default SearchBar;
