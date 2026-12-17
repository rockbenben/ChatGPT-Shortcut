import { saveOrder } from "@site/src/api/localStore";
import { applySpaceEdit, type SpaceEdit } from "@site/src/utils/myspaceUtils";
import type { AuthContext } from "../../AuthContext";

export type SpaceSession = Pick<React.ContextType<typeof AuthContext>, "getUserAuth" | "syncMySpaceState">;

// 本地写入同步完成，连续编辑直接基于上一次提交后的状态。
export async function saveSpaceEdit(edit: SpaceEdit, { getUserAuth, syncMySpaceState }: SpaceSession) {
  const current = getUserAuth()?.data;
  const next = current && applySpaceEdit(current, edit);
  if (!next) throw new Error("Local space changed");
  if (next === current) return;
  if (edit.kind === "order") saveOrder(edit.after);
  syncMySpaceState(next);
}
