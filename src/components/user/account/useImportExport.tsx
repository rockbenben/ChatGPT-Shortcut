import React, { useCallback, useRef, useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";
import { submitPrompt, updatePrompt, patchFavorites, getPrompts } from "@site/src/api";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import type { UserAuth } from "@site/src/utils/myspaceUtils";
import { waitForSpaceSaves } from "../myspace/spaceSaves";
import { withSpaceWriteLock } from "@site/src/utils/spaceActivity";
import { getAuthToken } from "@site/src/api/token";

interface UseImportExportParams {
  getUserAuth: () => UserAuth;
  currentLanguage: string;
  refreshUserAuth: () => Promise<void>;
}

/** 用户中心的提示词导出（JSON 下载）与导入（更新/新建/合并收藏）流程 */
export function useImportExport({ getUserAuth, currentLanguage, refreshUserAuth }: UseImportExportParams) {
  const { message } = useAppFeedback();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);

  const handleExportPrompts = useCallback(async () => {
    try {
      const token = getAuthToken();
      await waitForSpaceSaves();
      const data = getUserAuth()?.data;
      if (!token || token !== getAuthToken() || !data) return;
      if (!data.items.length) {
        message.warning(<Translate id="message.export.noPrompts">暂无可导出的提示词，先创建或收藏一些吧</Translate>);
        return;
      }

      const promptIds = data.userprompts.map((item) => item.id);
      const { loves: cardFavoriteIds, commLoves: commFavoriteIds } = data.favorites;
      const [userPromptsData, cardFavoritesData, commFavoritesData] = await Promise.all([
        promptIds.length > 0 ? getPrompts("userprompts", promptIds) : [],
        cardFavoriteIds.length > 0 ? getPrompts("cards", cardFavoriteIds, currentLanguage) : [],
        commFavoriteIds.length > 0 ? getPrompts("commus", commFavoriteIds) : [],
      ]);

      if (token !== getAuthToken()) return;
      // favorites: 只包含 ID 数组（用于导入）
      const favorites = {
        card: cardFavoriteIds,
        community: commFavoriteIds,
      };

      // favoriteDetails: 详细内容供用户查看（导入时忽略）
      const favoriteDetails = [
        ...cardFavoritesData.map((p) => {
          const langData = p[currentLanguage] || p["zh-Hans"] || p["en"] || {};
          return {
            id: p.id,
            source: "card" as const,
            ...(langData.title && { title: langData.title }),
            ...(langData.prompt && { prompt: langData.prompt }),
            ...(langData.remark && { remark: langData.remark }),
          };
        }),
        ...commFavoritesData.map((p) => ({
          id: p.id,
          source: "community" as const,
          ...(p.title && { title: p.title }),
          ...(p.description && { prompt: p.description }),
          ...(p.remark && { remark: p.remark }),
          ...(p.notes && { notes: p.notes }),
        })),
      ];

      // 备份排序和标签归属；联网版导入只合并提示词及收藏。
      const { items, customTags } = data;
      const myspaceOrder = items.map((item) => ({
        id: item.id,
        type: item.type,
        source: item.source,
        ...(item.tags?.length > 0 && { tags: item.tags }),
      }));

      const exportData = {
        exportTime: new Date().toISOString(),
        prompts: userPromptsData.map((prompt) => ({
          id: prompt.id,
          title: prompt.title,
          prompt: prompt.description,
          ...(prompt.remark && { remark: prompt.remark }),
          ...(prompt.notes && { notes: prompt.notes }),
          share: prompt.share,
        })),
        favorites,
        ...(favoriteDetails.length > 0 && { favoriteDetails }),
        ...(myspaceOrder.length > 0 && { myspaceOrder }),
        ...(customTags.length > 0 && { customTags }),
      };

      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `my-prompts-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      message.success(<Translate id="message.export.success">提示词已导出</Translate>);
    } catch (error) {
      console.error("Export error:", error);
      message.error(<Translate id="message.export.error">导出失败，请稍后重试</Translate>);
    }
  }, [getUserAuth, message, currentLanguage]);

  // 导入单个 JSON 文件处理（文件选择与拖放共用）
  const handleImportFile = useCallback(
    async (file: File) => {
      if (!file.name.toLowerCase().endsWith(".json") && file.type && file.type !== "application/json") {
        message.error(<Translate id="message.import.parseError">JSON 解析失败，请检查文件格式</Translate>);
        return;
      }

      try {
        const token = getAuthToken();
        const content = await file.text();
        const parsed = JSON.parse(content);

        // 解析数据
        let prompts: any[] = [];
        let favorites: { card: number[]; community: number[] } = { card: [], community: [] };

        if (Array.isArray(parsed)) {
          prompts = parsed;
        } else if (parsed.prompts) {
          prompts = parsed.prompts;
          if (parsed.favorites) {
            favorites.card = parsed.favorites.card || [];
            favorites.community = parsed.favorites.community || [];
          }
        } else if (parsed.title && (parsed.prompt || parsed.description)) {
          prompts = [parsed];
        }

        // 标准化 prompt 字段
        prompts = prompts.map((p) => ({ ...p, prompt: p.prompt || p.description || "" })).filter((p) => p.title && p.prompt);

        const hasFavorites = favorites.card.length > 0 || favorites.community.length > 0;
        if (prompts.length === 0 && !hasFavorites) {
          message.error(<Translate id="message.import.invalid">无效的数据格式</Translate>);
          return;
        }

        setImporting(true);

        // 就绪守卫：冷缓存/刚登录时 userAuth 还是 {pending, data:null} 占位，
        // 此刻读 userPromptIds 会得到空数组，让**每一条**带 id 的提示词都走新建分支，
        // 把用户整个提示词库静默复制一份私有副本。先把 /myspace 拉完再读。
        // 只在 data 未就绪时等待（pending/null）；用户本就没有提示词时 data 已就绪、userprompts 为空，不触发。
        if (!getUserAuth()?.data) {
          await refreshUserAuth();
        }
        if (!token || token !== getAuthToken() || !getUserAuth()?.data) {
          setImporting(false);
          message.error(<Translate id="message.loadFailed">加载数据失败，请稍后重试</Translate>);
          return;
        }
        // 读权威即时值（refreshUserAuth 走 startTransition，await 后 state 未必已 commit，但 ref 已更新）
        const userPromptIds = getUserAuth()?.data?.userprompts?.map((p) => p.id) || [];

        // 获取现有提示词详情（用于对比内容）
        const conflictIds = prompts.filter((p) => p.id && userPromptIds.includes(p.id)).map((p) => p.id);
        const existingPromptsMap = new Map<number, CommunityPrompt>();
        if (conflictIds.length > 0) {
          try {
            const existingPrompts = await getPrompts("userprompts", conflictIds);
            for (const prompt of existingPrompts) existingPromptsMap.set(prompt.id, prompt);
          } catch {
            // 获取失败时继续导入，只是无法跳过相同内容
          }
        }

        let successCount = 0;
        let errorCount = 0;

        // 最多同时写 4 条，限制大文件导入的瞬时请求量。
        const importPrompt = async (prompt: any) => {
          if (prompt.id && userPromptIds.includes(prompt.id)) {
            // 检查内容是否相同，相同则跳过
            const existing = existingPromptsMap.get(prompt.id);
            if (existing) {
              const isSame =
                existing.title === prompt.title &&
                existing.description === prompt.prompt &&
                (existing.remark || "") === (prompt.remark || "") &&
                (existing.notes || "") === (prompt.notes || "") &&
                existing.share === (prompt.share ?? false);
              if (isSame) {
                return { status: "skipped" as const };
              }
            }
            // 更新现有提示词
            await updatePrompt(prompt.id, {
              title: prompt.title,
              description: prompt.prompt,
              remark: prompt.remark,
              notes: prompt.notes,
              share: prompt.share ?? false,
            });
            return { status: "success" as const };
          } else if (!prompt.id) {
            // 没有 id：新创建提示词，默认公开
            await submitPrompt({
              title: prompt.title,
              description: prompt.prompt,
              remark: prompt.remark,
              notes: prompt.notes,
              share: prompt.share ?? true,
            });
            return { status: "success" as const };
          } else {
            // 有 id 但不属于当前用户：导入为新提示词，强制私密
            await submitPrompt({
              title: prompt.title,
              description: prompt.prompt,
              remark: prompt.remark,
              notes: prompt.notes,
              share: false,
            });
            return { status: "success" as const };
          }
        };

        for (let offset = 0; offset < prompts.length; offset += 4) {
          const promptResults = await Promise.allSettled(prompts.slice(offset, offset + 4).map(importPrompt));
          for (const result of promptResults) {
            if (result.status === "fulfilled") {
              if (result.value.status !== "skipped") {
                successCount++;
              }
            } else {
              errorCount++;
            }
          }
        }

        // 处理收藏（合并模式）—— 一次 PATCH 处理 loves 和 commLoves 的增量
        // server 端 merge 保证多设备并发安全（无 lost-update 风险）
        if (hasFavorites) {
          // 读权威值：上面导入提示词的循环里已 await 过多次，闭包里的渲染期快照已经过时。
          // 用旧快照去重会把服务端已有的 id 重新塞进 PATCH，白白加大请求体。
          const current = getUserAuth()?.data?.favorites;
          const existingLoves = new Set(current?.loves);
          const existingCommLoves = new Set(current?.commLoves);

          const cardAdds = (favorites.card || []).map(Number).filter((id) => !existingLoves.has(id));
          const commAdds = (favorites.community || []).map(Number).filter((id) => !existingCommLoves.has(id));

          if (cardAdds.length > 0 || commAdds.length > 0) {
            try {
              await withSpaceWriteLock(async () => {
                if (!token || token !== getAuthToken()) throw new Error("Session changed");
                await patchFavorites({
                  loves: { add: cardAdds, remove: [] },
                  commLoves: { add: commAdds, remove: [] },
                });
              });
              if (cardAdds.length > 0) successCount++;
              if (commAdds.length > 0) successCount++;
            } catch {
              errorCount++;
            }
          }
        }

        // myspaceOrder 和 customTags 仅作为导出备份数据保留在 JSON 中
        // 联网版导入时不恢复排序和标签：
        // - 排序中的 prompt ID 是源用户的，导入后新建 prompt 有新 ID，无法对应
        // - 覆盖式写入会破坏目标用户已有的排序和标签体系
        // 本地版可安全使用这些字段（写入 localStorage，不涉及多用户冲突）

        setImporting(false);

        // successCount === 0 && errorCount === 0 是「一条都没导入」——不是失败，而是文件里的东西
        // 目标账号已经全有了（收藏去重后 cardAdds/commAdds 皆空，patchFavorites 整块被跳过）。
        // 这一支此前也落进下面的 success，于是导入一份自己刚导出的文件会提示「已导入」，
        // 而计数一个没变。实测复现过：报成功，实际零变更。成功提示必须对应真的发生过的事。
        if (errorCount === 0 && successCount === 0) {
          message.info(<Translate id="message.import.nothing">文件里的内容都已存在，没有需要导入的</Translate>);
        } else if (errorCount === 0) {
          message.success(<Translate id="message.import.success">已导入</Translate>);
        } else if (successCount > 0) {
          message.warning(`${translate({ id: "message.import.partial", message: "部分提示词已导入" })} (${successCount}/${successCount + errorCount})`);
        } else {
          message.error(<Translate id="message.import.failed">导入失败</Translate>);
        }

        // 刷新 MySpace 数据（prompts 和 favorites）
        await refreshUserAuth();
      } catch (error) {
        setImporting(false);
        console.error("Import error:", error);
        message.error(<Translate id="message.import.parseError">JSON 解析失败，请检查文件格式</Translate>);
      }
    },
    [getUserAuth, message, refreshUserAuth],
  );

  // 文件选择器变更回调
  const handleImportPrompts = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      // 重置 input 以允许重复选择同一文件
      event.target.value = "";
      await handleImportFile(file);
    },
    [handleImportFile],
  );

  return { fileInputRef, importing, handleExportPrompts, handleImportPrompts, handleImportFile };
}
