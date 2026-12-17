// 与 Docusaurus 的路由预取保持一致。实际打开弹窗仍由 lazyWithRetry 负责。
export function preloadDetail() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
  void import("@site/src/components/PromptDetailModal").catch(() => {});
}
