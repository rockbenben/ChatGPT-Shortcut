import { getMySpace, updateCustomTags, updateMySpaceOrder } from "@site/src/api/myspace";
import { getAuthToken } from "@site/src/api/token";
import { beginSpaceEdit } from "@site/src/utils/spaceActivity";
import { applySpaceEdit, normalizeMySpace, tagAssignments, type SpaceEdit } from "@site/src/utils/myspaceUtils";
import type { AuthContext } from "../../AuthContext";

export type SpaceSession = Pick<React.ContextType<typeof AuthContext>, "getUserAuth" | "syncMySpaceState" | "refreshUserAuth">;

// 全量 PATCH 必须基于服务端确认的快照。队列跨卸载存活，导出也等待同一队列。
let pending = Promise.resolve();

export class SpaceConflict extends Error {}

export function saveSpaceEdit(edit: SpaceEdit, { getUserAuth, syncMySpaceState, refreshUserAuth }: SpaceSession) {
  const token = getAuthToken();
  const owner = getUserAuth()?.data;
  const finish = beginSpaceEdit();
  const run = async () => {
    const current = getUserAuth()?.data;
    if (!token || token !== getAuthToken() || !current || !owner || owner.favoriteId !== current.favoriteId || owner.id !== current.id) {
      throw new Error("Session changed");
    }
    const { data } = await getMySpace(AbortSignal.timeout(12_000), "validate");
    if (token !== getAuthToken() || current !== getUserAuth()?.data || !Array.isArray(data?.items) ||
        (!Array.isArray(data.customTags) && !Array.isArray(data.customTags?.definitions)) || data.favoriteId !== current.favoriteId || data.id !== current.id) {
      throw new Error("Invalid or superseded MySpace snapshot");
    }
    const fresh = normalizeMySpace(data);
    const next = applySpaceEdit(fresh, edit);
    if (!next) {
      syncMySpaceState(fresh);
      throw new SpaceConflict("MySpace changed on another device");
    }

    if (edit.kind === "order") await updateMySpaceOrder(edit.after);
    else await updateCustomTags(tagAssignments(next.items, next.customTags));

    if (token !== getAuthToken()) throw new Error("Session changed");
    if (current === getUserAuth()?.data) syncMySpaceState(next);
    else await refreshUserAuth();
  };
  pending = pending.catch(() => {}).then(() =>
    globalThis.navigator?.locks ? navigator.locks.request("aishort-space-write", run) : run()
  ).finally(finish);
  return pending;
}

export async function waitForSpaceSaves() {
  let last: Promise<void>;
  do {
    last = pending;
    await last.catch(() => {});
  } while (last !== pending);
}
