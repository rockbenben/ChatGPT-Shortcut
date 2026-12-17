import { getAuthToken } from "@site/src/api/token";

// 标签接口替换整份分配。队列跨 MySpace 卸载存活，用户中心导出时也能等到最后一笔提交。
let pending = Promise.resolve();

export function saveTags(save: (isCurrent: () => boolean) => Promise<void>) {
  const token = getAuthToken();
  const isCurrent = () => !!token && token === getAuthToken();
  pending = pending.catch(() => {}).then(async () => {
    if (isCurrent()) await save(isCurrent);
  });
  return pending;
}

export async function waitForTagSaves() {
  let last: Promise<void>;
  do {
    last = pending;
    await last.catch(() => {});
  } while (last !== pending);
}
