import isEqual from "lodash/isEqual";
import { getMySpace, updateCustomTags, updateMySpaceOrder } from "@site/src/api/myspace";
import { getAuthToken } from "@site/src/api/token";
import { beginSpaceEdit, captureDeferredResume } from "@site/src/utils/spaceActivity";
import { applySpaceEdit, normalizeMySpace, tagAssignments, type MySpaceData, type SpaceEdit } from "@site/src/utils/myspaceUtils";
import type { AuthContext } from "../../AuthContext";

export type SpaceSession = Pick<React.ContextType<typeof AuthContext>, "getUserAuth" | "syncMySpaceState" | "refreshUserAuth">;

// 全量 PATCH 必须基于服务端确认的快照。队列跨卸载存活，导出也等待同一队列。
let pending = Promise.resolve();

// 只在排队或校验读取期间合并同一会话的标签分配，不增加等待时间。
// 次序或定义操作是批次边界，PATCH 发出后的新编辑必须重新校验。
type Assignment = Extract<SpaceEdit, { kind: "assignment" }>;
let collecting: { token: string; owner: MySpaceData; edits: Map<string, Assignment> } | undefined;

export class SpaceConflict extends Error {}

export function saveSpaceEdit(edit: SpaceEdit, { getUserAuth, syncMySpaceState, refreshUserAuth }: SpaceSession) {
  const token = getAuthToken();
  const owner = getUserAuth()?.data;
  if (edit.kind === "assignment" && collecting && collecting.token === token && collecting.owner === owner) {
    const first = collecting.edits.get(edit.key);
    collecting.edits.set(edit.key, first ? { ...edit, before: first.before } : edit);
    return pending;
  }
  const batch = edit.kind === "assignment" && token && owner
    ? { token, owner, edits: new Map([[edit.key, edit]]) }
    : undefined;
  collecting = batch;
  const seal = () => {
    if (collecting === batch) collecting = undefined;
  };
  const finish = beginSpaceEdit();
  const run = async () => {
    const current = getUserAuth()?.data;
    if (!token || token !== getAuthToken() || !current || !owner || owner.favoriteId !== current.favoriteId || owner.id !== current.id) {
      throw new Error("Session changed");
    }
    const validated = captureDeferredResume();
    const { data } = await getMySpace(AbortSignal.timeout(12_000), "validate");
    seal();
    if (token !== getAuthToken() || !Array.isArray(data?.items) ||
        (!Array.isArray(data.customTags) && !Array.isArray(data.customTags?.definitions)) || data.favoriteId !== current.favoriteId || data.id !== current.id) {
      throw new Error("Invalid or superseded MySpace snapshot");
    }
    const fresh = normalizeMySpace(data);
    // 上一个标签页释放锁后，storage 事件可能晚于本页开始读取。
    // 只有两端完整快照一致才接受这个变化，不能只比较账号或更新时间。
    const latest = getUserAuth()?.data;
    if (!latest || (latest !== current && !isEqual(normalizeMySpace(latest), fresh))) {
      throw new Error("Superseded MySpace snapshot");
    }
    let next = fresh;
    for (const change of batch ? batch.edits.values() : [edit]) {
      next = applySpaceEdit(next, change);
      if (!next) {
        validated();
        syncMySpaceState(fresh);
        throw new SpaceConflict("MySpace changed on another device");
      }
    }
    if (next !== fresh) {
      if (edit.kind === "order") await updateMySpaceOrder(edit.after);
      else await updateCustomTags(tagAssignments(next.items, next.customTags));
    }

    if (token !== getAuthToken()) throw new Error("Session changed");
    validated();
    if (latest === getUserAuth()?.data) syncMySpaceState(next);
    else await refreshUserAuth();
  };
  pending = pending.catch(() => {}).then(() =>
    globalThis.navigator?.locks ? navigator.locks.request("aishort-space-write", run) : run()
  ).finally(() => {
    seal();
    finish();
  });
  return pending;
}

export async function waitForSpaceSaves() {
  let last: Promise<void>;
  do {
    last = pending;
    await last.catch(() => {});
  } while (last !== pending);
}
