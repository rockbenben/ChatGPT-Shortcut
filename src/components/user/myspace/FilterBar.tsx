import React, { useState, useEffect, useCallback } from "react";
import clsx from "clsx";
import Translate, { translate } from "@docusaurus/Translate";
import { Segmented, Button, Input } from "antd";
import { AppstoreOutlined, EditOutlined, HeartOutlined, TagOutlined, SearchOutlined, ArrowRightOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";
import searchStyles from "@site/src/components/SearchBar/styles.module.css";
import { SearchShortcutHint } from "@site/src/components/SearchBar/SearchShortcutHint";
import { InputClearIcon } from "@site/src/components/InputClearIcon";
import { resolveTagDotColor } from "./tagColors";
import styles from "./FilterBar.module.css";
import type { CustomTag, FilterType } from "./types";

const FilterBar: React.FC<{
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  customTags: CustomTag[];
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  onManageTags: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}> = ({ filter, setFilter, customTags, selectedTags, setSelectedTags, onManageTags, searchQuery, setSearchQuery }) => {
  const [inputValue, setInputValue] = useState(searchQuery);
  const inputRef = React.useRef<any>(null);
  const tagListRef = React.useRef<HTMLDivElement | null>(null);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const [scrollState, setScrollState] = useState({ hasOverflow: false, fadeStart: false, fadeEnd: false });

  const updateScrollState = useCallback(() => {
    const el = tagListRef.current;
    const next =
      !el || tagsExpanded || el.clientWidth === 0
        ? { hasOverflow: false, fadeStart: false, fadeEnd: false }
        : (() => {
            const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
            const hasOverflow = maxScroll > 2;
            const offset = Math.abs(el.scrollLeft);
            return {
              hasOverflow,
              fadeStart: hasOverflow && offset > 2,
              fadeEnd: hasOverflow && maxScroll - offset > 2,
            };
          })();

    setScrollState((prev) =>
      prev.hasOverflow === next.hasOverflow && prev.fadeStart === next.fadeStart && prev.fadeEnd === next.fadeEnd ? prev : next,
    );
  }, [tagsExpanded]);

  useEffect(() => {
    if (customTags.length === 0) {
      setTagsExpanded(false);
    }
  }, [customTags.length]);

  useEffect(() => {
    updateScrollState();
    const el = tagListRef.current;
    const observer = typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(updateScrollState) : null;
    if (el && observer) {
      observer.observe(el);
    }
    window.addEventListener("resize", updateScrollState);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [customTags, tagsExpanded, updateScrollState]);

  // 扩展侧边栏等桌面窄屏下没有触摸横滑，将纵向滚轮转成横向滚动；滚到头尾时放行页面纵滚
  useEffect(() => {
    const el = tagListRef.current;
    if (!el || tagsExpanded) return;

    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.deltaY === 0) return;

      const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1;
      const prev = el.scrollLeft;
      el.scrollLeft += e.deltaY * dir;
      if (el.scrollLeft !== prev) {
        e.preventDefault();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [customTags.length, tagsExpanded]);

  useEffect(() => {
    if (tagsExpanded || selectedTags.length === 0) return;
    const el = tagListRef.current;
    const activeEl = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    activeEl?.scrollIntoView({ block: "nearest", inline: "nearest" });
    updateScrollState();
  }, [selectedTags, tagsExpanded, updateScrollState]);

  // 同步外部searchQuery变化到本地inputValue
  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  // Ctrl+K / ⌘K 聚焦搜索框（与首页 SearchBar 一致的终端 command palette 惯例，对应 suffix 键帽提示）。
  // MySpace 与首页 SearchBar 互斥渲染（collection 视图下首页不挂 SearchBar），不会出现双重 Ctrl+K 监听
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
    setSearchQuery(inputValue);
  }, [inputValue, setSearchQuery]);

  // 清空时立即触发搜索
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setInputValue(val);
      if (val === "") {
        setSearchQuery("");
      }
    },
    [setSearchQuery],
  );

  const filterOptions = [
    {
      label: (
        <span className={styles.segLabel}>
          <AppstoreOutlined className={styles.segIcon} />
          <span className={styles.segText}>
            <Translate id="myspace.filter.all">全部</Translate>
          </span>
        </span>
      ),
      value: "all",
    },
    {
      label: (
        <span className={styles.segLabel}>
          <EditOutlined className={styles.segIcon} />
          <span className={styles.segText}>
            <Translate id="myspace.filter.prompts">提示词</Translate>
          </span>
        </span>
      ),
      value: "prompt",
    },
    {
      label: (
        <span className={styles.segLabel}>
          <HeartOutlined className={styles.segIcon} />
          <span className={styles.segText}>
            <Translate id="myspace.filter.favorites">收藏</Translate>
          </span>
        </span>
      ),
      value: "favorite",
    },
  ];

  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      // If already selected, deselect it
      setSelectedTags([]);
    } else {
      // Single select: replace with this tag only
      setSelectedTags([tagId]);
    }
  };

  return (
    <div className={styles.filterBar}>
      <Segmented className={styles.typeSegmented} options={filterOptions} value={filter} onChange={(value) => setFilter(value as FilterType)} />

      <div
        className={clsx(
          styles.tagRow,
          customTags.length === 0 && styles.tagRowEmpty,
          tagsExpanded && styles.tagRowExpanded,
          !tagsExpanded && scrollState.hasOverflow && styles.tagRowOverflow,
        )}>
        {customTags.length > 0 && (
          <div
            id="myspace-custom-tags"
            ref={tagListRef}
            onScroll={updateScrollState}
            className={clsx(
              styles.tagList,
              tagsExpanded && styles.tagListExpanded,
              !tagsExpanded && scrollState.fadeStart && !scrollState.fadeEnd && styles.tagListFadeStart,
              !tagsExpanded && !scrollState.fadeStart && scrollState.fadeEnd && styles.tagListFadeEnd,
              !tagsExpanded && scrollState.fadeStart && scrollState.fadeEnd && styles.tagListFadeBoth,
            )}>
            {customTags.map((tag) => {
              const isSelected = selectedTags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleTag(tag.id)}
                  className={clsx(styles.tagPill, isSelected && styles.tagPillSelected)}>
                  <span aria-hidden className={styles.tagDot} style={{ background: resolveTagDotColor(tag.color) }} />
                  <span className={styles.tagLabel} title={tag.name}>
                    {tag.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className={styles.tagActions}>
          {customTags.length > 0 && (scrollState.hasOverflow || tagsExpanded) && (
            <Button
              type="text"
              size="small"
              icon={tagsExpanded ? <UpOutlined /> : <DownOutlined />}
              onClick={() => setTagsExpanded((prev) => !prev)}
              className={clsx(styles.expandTagsBtn, tagsExpanded && styles.expandTagsBtnActive)}
              aria-controls="myspace-custom-tags"
              aria-expanded={tagsExpanded}
              aria-label={tagsExpanded ? translate({ id: "filter.lessTags", message: "收起" }) : translate({ id: "action.showTags", message: "显示标签" })}
            />
          )}

          <Button
            type="text"
            icon={<TagOutlined />}
            onClick={onManageTags}
            size="small"
            className={styles.manageTagsBtn}
            aria-label={translate({ id: "myspace.manageTags", message: "管理标签" })}>
            <span className={styles.manageTagsLabel}>
              <Translate id="myspace.manageTags">管理标签</Translate>
            </span>
          </Button>
        </div>
      </div>

      <div className={clsx(searchStyles.searchInput, styles.searchWrap)}>
        <Input
          aria-label={translate({ id: "search.submit", message: "搜索" })}
          ref={inputRef}
          placeholder={translate({ id: "input.search.placeholder", message: "写作、翻译…" })}
          value={inputValue}
          onChange={handleChange}
          onPressEnter={handleSearch}
          onKeyDown={(e) => {
            // Esc 退出聚焦（与 Ctrl+K 进入对应）。isComposing 守卫避免打断输入法候选词
            if (e.key === "Escape" && !e.nativeEvent.isComposing) (e.target as HTMLInputElement).blur();
          }}
          allowClear={{ clearIcon: <InputClearIcon /> }}
          prefix={<SearchOutlined className={searchStyles.searchIcon} aria-hidden />}
          suffix={
            <>
              <SearchShortcutHint />
              <Button
                type="text"
                size="small"
                icon={<ArrowRightOutlined />}
                onClick={handleSearch}
                aria-label={translate({ id: "search.submit", message: "搜索" })}
              />
            </>
          }
        />
      </div>
    </div>
  );
};

export default FilterBar;
