import React, { useState, useEffect } from "react";
import clsx from "clsx";
import Translate, { translate } from "@docusaurus/Translate";
import { Segmented, Button } from "antd";
import { AppstoreOutlined, EditOutlined, HeartOutlined, TagOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";
import { scrollChildIntoHorizontalView, useHorizontalScrollStrip } from "@site/src/hooks/useHorizontalScrollStrip";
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
}> = ({ filter, setFilter, customTags, selectedTags, setSelectedTags, onManageTags }) => {
  const tagListRef = React.useRef<HTMLDivElement | null>(null);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const { scrollState, updateScrollState } = useHorizontalScrollStrip(tagListRef, tagsExpanded, [customTags]);

  useEffect(() => {
    if (customTags.length === 0) {
      setTagsExpanded(false);
    }
  }, [customTags.length]);

  useEffect(() => {
    if (tagsExpanded || selectedTags.length === 0) return;
    const el = tagListRef.current;
    const activeEl = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && activeEl) {
      scrollChildIntoHorizontalView(el, activeEl);
      updateScrollState();
    }
  }, [selectedTags, tagsExpanded, updateScrollState]);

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
    </div>
  );
};

export default FilterBar;
