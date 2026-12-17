import { useCallback, useEffect, useRef, useState } from "react";
import { translate } from "@docusaurus/Translate";
import { updateCustomTags } from "@site/src/api";
import { itemKey, tagAssignments, type MySpaceStatePatch, type UserAuth } from "@site/src/utils/myspaceUtils";
import type { SpaceItem } from "./types";
import { saveTags, waitForTagSaves } from "./tagSaves";

interface UseTagAssignmentParams {
  spaceItems: SpaceItem[];
  setSpaceItems: React.Dispatch<React.SetStateAction<SpaceItem[]>>;
  getUserAuth: () => UserAuth;
  syncMySpaceState: (partial: MySpaceStatePatch) => void;
  messageApi: { error(text: string): void };
}

// 浅比较两个 string[]（无序）
const tagsEqual = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((t) => b.includes(t));

/**
 * 标签分配：save on dropdown close
 * 心理模型：dropdown 是一次"编辑会话"，关闭即提交。
 * 点 tag = 纯本地 toggle，关闭 dropdown = 一次 API 提交（无变化跳过）。
 */
export function useTagAssignment({ spaceItems, setSpaceItems, getUserAuth, syncMySpaceState, messageApi }: UseTagAssignmentParams) {
  // 受控管理"哪张卡片的 tag dropdown 当前展开"——为了 multi-select：点 menu item 不关闭，点外面或 manage 才关
  const [openTagDropdownItemId, setOpenTagDropdownItemId] = useState<string | null>(null);

  const spaceItemsRef = useRef(spaceItems);
  spaceItemsRef.current = spaceItems;
  // 当前打开的 dropdown：itemId + 打开那一刻的 tag 状态（失败回滚 + diff 判断用）
  const dropdownEditRef = useRef<{ itemId: string; originalTags: string[] } | null>(null);
  const persistAssignment = useCallback((itemId: string, tags: string[]) => {
    return saveTags(async (isCurrent) => {
      const data = getUserAuth()?.data;
      if (!data) return;
      const updated = tagAssignments(data.items, data.customTags);
      if (tags.length) updated.itemTags[itemId] = tags;
      else delete updated.itemTags[itemId];
      await updateCustomTags(updated);
      const current = getUserAuth()?.data;
      if (!isCurrent() || !current || current.id !== data.id) return;
      syncMySpaceState({ items: current.items.map((item) => itemKey(item) === itemId ? { ...item, tags } : item) });
    });
  }, [getUserAuth, syncMySpaceState]);

  // 提交当前编辑会话——dropdown 关闭、点"管理标签"、卸载时调用
  const saveTagAssignment = useCallback(async () => {
    const editing = dropdownEditRef.current;
    if (!editing) return waitForTagSaves();
    dropdownEditRef.current = null;

    const currentItem = spaceItemsRef.current.find((i) => i.id === editing.itemId);
    if (!currentItem) return;
    const currentTags = currentItem.customTags || [];

    // 无变化（开了 dropdown 但什么都没改）→ 跳过 API
    if (tagsEqual(currentTags, editing.originalTags)) return waitForTagSaves();

    try {
      await persistAssignment(editing.itemId, [...currentTags]);
    } catch (error) {
      console.error("Failed to update item tags:", error);
      messageApi.error(translate({ id: "message.tagsUpdateFailed", message: "标签更新失败，请稍后重试" }));
      // 回滚到打开 dropdown 那一刻的 originalTags（中间的 toggle 全部撤销）
      setSpaceItems((items) => items.map((i) => (i.id === editing.itemId ? { ...i, customTags: editing.originalTags } : i)));
    }
  }, [persistAssignment, messageApi, setSpaceItems]);

  // 切换项目标签——纯本地 toggle，不发 API
  // functional updater 防 stale state（rapid click 安全）
  const handleToggleTag = useCallback(
    (itemId: string, tagId: string) => {
      setSpaceItems((items) =>
        items.map((i) => {
          if (i.id !== itemId) return i;
          const currentTags = i.customTags || [];
          const newTags = currentTags.includes(tagId) ? currentTags.filter((t) => t !== tagId) : [...currentTags, tagId];
          return { ...i, customTags: newTags };
        }),
      );
    },
    [setSpaceItems],
  );

  // 卸载兜底：用户在 dropdown 开着的时候 F5 / 路由跳走 → fire-and-forget 提交
  // 浏览器在 unload 期间通常会让 in-flight 请求继续完成；rare case 失败接受丢失（用户可重新 toggle）
  useEffect(() => {
    return () => {
      const editing = dropdownEditRef.current;
      if (!editing) return;
      dropdownEditRef.current = null;
      const currentItem = spaceItemsRef.current.find((i) => i.id === editing.itemId);
      if (!currentItem || tagsEqual(currentItem.customTags || [], editing.originalTags)) return;
      persistAssignment(editing.itemId, [...(currentItem.customTags || [])]).catch(() => {});
    };
  }, [persistAssignment]);

  return { openTagDropdownItemId, setOpenTagDropdownItemId, dropdownEditRef, saveTagAssignment, handleToggleTag };
}
