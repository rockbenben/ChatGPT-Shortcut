import React, { useMemo } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import { Button, Flex, Tooltip, Dropdown, Col, type MenuProps } from "antd";
import { TagOutlined } from "@ant-design/icons";
import SortableCard from "./SortableCard";
import { resolveTagDotColor } from "./tagColors";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import type { OpenPrompt } from "@site/src/components/PromptCard/types";
import type { CustomTag, FavoriteData, SpaceItem } from "./types";

// 每个 item 一个 row 组件，让 React.memo 形成边界：
// 不抽出去时 MySpace 每次 re-render（点 favorite/搜索/切 filter/开 dropdown）都会重建
// extraActions JSX + tagMenuItems 数组 + 内联 onEdit 闭包，让 PromptCard 的 React.memo 全失败。
// 抽出后只有 props 真变的 row 才 re-render（典型：只有当前打开/切换 dropdown 的那张卡）。
type MenuClick = Parameters<MenuProps["onClick"]>[0];

interface SpaceItemRowProps {
  item: SpaceItem;
  customTags: CustomTag[];
  isTagDropdownOpen: boolean;
  onToggleTag: (itemId: string, tagId: string) => void;
  setOpenTagDropdownItemId: (id: string | null) => void;
  setTagManagerOpen: (open: boolean) => void;
  saveTagAssignment: () => void;
  dropdownEditRef: React.MutableRefObject<{ itemId: string; originalTags: string[] } | null>;
  handleDeletePrompt: (id: number, title: string) => void;
  handleEditPrompt: (data: CommunityPrompt) => void;
  handleRemoveFavorite: (id: number, isComm?: boolean) => void;
  handleConvertToPrivate: (data: FavoriteData) => void;
  onOpenModal?: OpenPrompt;
}

const SpaceItemRow = React.memo<SpaceItemRowProps>(
  ({
    item,
    customTags,
    isTagDropdownOpen,
    onToggleTag,
    setOpenTagDropdownItemId,
    setTagManagerOpen,
    saveTagAssignment,
    dropdownEditRef,
    handleDeletePrompt,
    handleEditPrompt,
    handleRemoveFavorite,
    handleConvertToPrivate,
    onOpenModal,
  }) => {
    const hasAnyTag = useMemo(() => {
      if (!item.customTags?.length || customTags.length === 0) return false;
      const validIds = new Set(customTags.map((t) => t.id));
      return item.customTags.some((id: string) => validIds.has(id));
    }, [item.customTags, customTags]);

    const tagMenuItems = useMemo(
      () => [
        ...customTags.map((tag) => {
          const isAssigned = item.customTags?.includes(tag.id);
          return {
            key: tag.id,
            label: (
              <Flex align="center" justify="space-between" gap={12} style={{ minWidth: 168, maxWidth: 240 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0, flex: 1 }}>
                  <span
                    aria-hidden
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: resolveTagDotColor(tag.color),
                      flexShrink: 0,
                    }}
                  />
                  <span
                    title={tag.name}
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: 13,
                      fontWeight: isAssigned ? 600 : 400,
                      color: isAssigned ? "var(--ifm-color-content)" : "var(--ifm-color-content-secondary)",
                    }}>
                    {tag.name}
                  </span>
                </span>
                <span
                  aria-hidden
                  style={{
                    color: isAssigned ? "var(--site-color-tag-selected-text)" : "transparent",
                    fontSize: 14,
                    fontWeight: 600,
                    minWidth: 16,
                    textAlign: "right",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}>
                  ✓
                </span>
              </Flex>
            ),
            onClick: (info: MenuClick) => {
              info.domEvent?.stopPropagation();
              onToggleTag(item.id, tag.id);
            },
          };
        }),
        { type: "divider" as const },
        {
          key: "__manage",
          label: (
            <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--site-color-text-tertiary)" }}>
              <Translate id="myspace.manageTags">管理标签</Translate>
            </span>
          ),
          onClick: (info: MenuClick) => {
            info.domEvent?.stopPropagation();
            saveTagAssignment();
            setOpenTagDropdownItemId(null);
            setTagManagerOpen(true);
          },
        },
      ],
      [customTags, item.id, item.customTags, onToggleTag, saveTagAssignment, setOpenTagDropdownItemId, setTagManagerOpen],
    );

    // antd Tooltip 不会把 title 写进子元素的 aria-label，纯图标按钮的无障碍名会回落到
    // @ant-design/icons 的英文图标名（实测读屏念 "tag"）。同一份文案喂给 Tooltip 与 aria-label。
    const assignTagLabel = translate({ id: "myspace.assignTag", message: "分配标签" });
    const extraActions = (
      <Tooltip title={assignTagLabel}>
        {customTags.length > 0 ? (
          <Dropdown
            menu={{ items: tagMenuItems }}
            trigger={["click"]}
            open={isTagDropdownOpen}
            onOpenChange={(open, info) => {
              if (!open && info?.source === "menu") return;
              if (open) {
                dropdownEditRef.current = { itemId: item.id, originalTags: [...(item.customTags || [])] };
                setOpenTagDropdownItemId(item.id);
              } else {
                setOpenTagDropdownItemId(null);
                saveTagAssignment();
              }
            }}>
            <Button
              type="text"
              size="small"
              icon={<TagOutlined style={hasAnyTag ? { color: "var(--site-color-tag-selected-text)" } : undefined} />}
              aria-label={assignTagLabel}
              onClick={(e) => e.stopPropagation()}
            />
          </Dropdown>
        ) : (
          <Button
            type="text"
            size="small"
            icon={<TagOutlined />}
            aria-label={assignTagLabel}
            onClick={(e) => {
              e.stopPropagation();
              setTagManagerOpen(true);
            }}
          />
        )}
      </Tooltip>
    );

    return (
      <Col xs={24} sm={12} md={8} lg={6} xl={6}>
        {item.type === "prompt" ? (
          <SortableCard type="user" data={item.data} sortableId={item.id} extraActions={extraActions}
            onOpenModal={onOpenModal} onDelete={handleDeletePrompt} onEdit={handleEditPrompt} />
        ) : (
          <SortableCard type="favorite" data={item.data} sortableId={item.id} extraActions={extraActions}
            onOpenModal={onOpenModal} onRemoveFavorite={handleRemoveFavorite} onConvertToPrivate={handleConvertToPrivate} />
        )}
      </Col>
    );
  },
);
SpaceItemRow.displayName = "SpaceItemRow";

export default SpaceItemRow;
