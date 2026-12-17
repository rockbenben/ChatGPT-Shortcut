import React, { useCallback, useContext } from "react";
import { useAppFeedback } from "../contexts/AppFeedbackContext";
import Translate from "@docusaurus/Translate";
import { AuthContext } from "../components/AuthContext";
import { beginSpaceEdit, withSpaceWriteLock } from "../utils/spaceActivity";
import { projectFavorites, reconcileFavorites, type FavoriteEdit } from "../utils/myspaceUtils";
import { getAuthToken } from "../api/token";
import type { FavoriteDeltaOps } from "../api/favorites";

interface UseFavoriteReturn {
  addFavorite: (id: number, isComm?: boolean) => Promise<void>;
  /** 返回是否真的取消成功；内部已自行提示错误，调用方据此决定后续动作即可 */
  removeFavorite: (id: number, isComm?: boolean) => Promise<boolean>;
  confirmRemoveFavorite: (id: number, isComm?: boolean) => void;
  /** 收藏开关：**是否已收藏由本 hook 内部用权威 getUserAuth() 判定**。
   *  调用方一律用它，不要自己读 userAuth 再分支——渲染期 state 在 startTransition
   *  未提交的窗口内仍是旧值，连点两次会重复走 add 分支，多打一发 PATCH /favorites/me
   *  和一次投票请求。这个坑在 5 个调用点里前后踩中了 4 次。 */
  toggleFavorite: (id: number, isComm?: boolean) => void;
}

// 同一会话的所有卡片共享写入队列。界面叠加未完成操作，缓存只保存服务端确认的结果。
let pending: { sameSession: () => boolean; edits: Set<FavoriteEdit> } | undefined;

// 刷新会丢弃尚未发出的操作，只在当前会话仍有收藏待确认时提示。
function guardPendingFavorites(event: BeforeUnloadEvent) {
  if (!pending?.edits.size || !pending.sameSession()) return;
  event.preventDefault();
  event.returnValue = true;
}

export const useFavorite = (): UseFavoriteReturn => {
  const { getUserAuth, refreshUserAuth, previewFavorites, confirmFavorites, getConfirmedItems } = useContext(AuthContext);
  const { message, modal } = useAppFeedback();

  const mutate = useCallback(async (id: number, isComm: boolean, action: "add" | "remove") => {
    const data = getUserAuth()?.data;
    const token = getAuthToken();
    if (!data || !token) return false;
    const source = isComm ? "community" : "card";
    const field = isComm ? "commLoves" : "loves";
    if (data.favorites[field].includes(id) === (action === "add")) return action === "remove";

    if (!pending?.sameSession()) {
      const owner = data.id;
      pending = { sameSession: () => token === getAuthToken() && getUserAuth()?.data?.id === owner, edits: new Set() };
      window.addEventListener("beforeunload", guardPendingFavorites);
    }
    const queue = pending;
    const { sameSession } = queue;
    const finish = beginSpaceEdit();
    const edit: FavoriteEdit = { id, source, action, updatedAt: new Date().toISOString() };
    queue.edits.add(edit);
    previewFavorites(projectFavorites(queue.edits));

    const rollback = () => {
      if (queue.edits.delete(edit) && sameSession()) previewFavorites(projectFavorites(queue.edits));
    };
    const run = async () => {
      const { patchFavorites } = await import("../api/favorites");
      if (!sameSession()) return false;
      const ops: FavoriteDeltaOps = {
        [field]: { add: action === "add" ? [id] : [], remove: action === "remove" ? [id] : [] },
      };
      const delta = await patchFavorites(ops);
      const current = getConfirmedItems();
      if (!sameSession() || !current) return false;
      queue.edits.delete(edit);
      confirmFavorites({ items: reconcileFavorites(current, delta), favoriteId: delta.favoriteId }, projectFavorites(queue.edits));
      return ![...queue.edits].some((other) => other.id === id && other.source === source);
    };

    try {
      const saved = await withSpaceWriteLock(() => run().finally(rollback));
      if (!sameSession() || !saved) return false;
      if (isComm && action === "add") {
        import("../api/prompts").then(({ voteOnUserPrompt }) => {
          if (sameSession()) return voteOnUserPrompt(id, "upvote");
        }).catch(() => {});
      }
      return true;
    } catch (error) {
      if (!sameSession()) return false;
      rollback(); // 浏览器拒绝加锁时 run 未执行。
      throw error;
    } finally {
      finish();
      if (pending === queue && (!queue.edits.size || !sameSession())) {
        window.removeEventListener("beforeunload", guardPendingFavorites);
        pending = undefined;
      }
    }
  }, [getUserAuth, previewFavorites, confirmFavorites, getConfirmedItems]);

  // pending 窗口（登录/刷新后 AuthProvider 首轮 fetchUser 还在飞行中）：
  // 等 fetchUser 完成再 PATCH，避免 race（GET 响应晚到时会覆盖掉 PATCH 后的本地 state）。
  const ensureAuthReady = useCallback(async () => {
    if (getUserAuth()?.pending) {
      await refreshUserAuth();
    }
  }, [getUserAuth, refreshUserAuth]);

  const addFavorite = useCallback(
    async (id: number, isComm: boolean = false) => {
      await ensureAuthReady();

      if (isComm && getUserAuth()?.data?.userprompts.some((p) => p.id === id)) {
        message.error(<Translate id="message.cannotFavorOwn">不能收藏自己的提示词</Translate>);
        return;
      }

      try {
        if (!(await mutate(id, isComm, "add"))) return;
        message.success(<Translate id="message.addFavorite.success">已添加到收藏</Translate>);
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error && "strapiMessage" in err ? err.strapiMessage : null;
        if (typeof errorMessage === "string" && errorMessage) {
          message.error(errorMessage);
        } else {
          message.error(<Translate id="message.addFavorite.error">收藏失败，请稍后重试</Translate>);
        }
      }
    },
    [ensureAuthReady, mutate, getUserAuth, message]
  );

  const removeFavorite = useCallback(
    async (id: number, isComm: boolean = false) => {
      await ensureAuthReady();
      try {
        if (!(await mutate(id, isComm, "remove"))) return false;
        message.success(<Translate id="message.removeFavorite.success">已取消收藏</Translate>);
        return true;
      } catch (err) {
        console.error(err);
        message.error(<Translate id="message.removeFavorite.error">移除收藏失败，请稍后重试</Translate>);
        return false;
      }
    },
    [ensureAuthReady, mutate, getUserAuth, message]
  );

  const confirmRemoveFavorite = useCallback(
    (id: number, isComm: boolean = false) => {
      modal.confirm(`remove-favorite:${isComm ? "community" : "official"}:${id}`, {
        title: <Translate id="message.removeFavorite.confirm.title">移除收藏</Translate>,
        content: <Translate id="message.removeFavorite.confirm.content">确定要取消收藏这个提示词吗？</Translate>,
        icon: null,
        width: 400,
        onOk: async () => {
          await removeFavorite(id, isComm);
        },
        okText: <Translate id="message.removeFavorite.confirm.title">移除收藏</Translate>,
        cancelText: <Translate id="action.cancel">取消</Translate>,
        centered: true,
      });
    },
    [modal, removeFavorite]
  );

  // 收藏开关：判定与执行都在 hook 内部完成，调用点无从读错状态
  const toggleFavorite = useCallback(
    (id: number, isComm: boolean = false) => {
      const favorites = getUserAuth()?.data?.favorites;
      const loves: number[] = (isComm ? favorites?.commLoves : favorites?.loves) || [];
      if (loves.includes(id)) {
        confirmRemoveFavorite(id, isComm);
      } else {
        addFavorite(id, isComm);
      }
    },
    [getUserAuth, addFavorite, confirmRemoveFavorite]
  );

  return { addFavorite, removeFavorite, confirmRemoveFavorite, toggleFavorite };
};
