import React from "react";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import CommunityPromptDetail from "@site/src/components/CommunityPromptDetail";
import { getCommunityPromptBootScript } from "@site/src/utils/communityPromptBoot";

// URL 形如 /community-prompt?id=123（全站 18 个语言共用这一套动态壳与同源 /community-data/*.json 分片）。
// 故意只做最薄的包装：URL 解析 + 分片/API 读取放在 <head> 引导脚本与 CommunityPromptDetail 的
// useEffect 里客户端完成，避免 SSR (location.search="") 与 CSR (location.search="?id=...") 的初始值差异
// 引发 hydration mismatch（React 18+ 会丢弃 SSR HTML 整树重渲染，LCP 反而变差）。
//
// ⚠️ 这里不能加 noindex：?id=123 与裸路径共享这同一份静态壳 HTML，
// Google 在原始 HTML 见到 noindex 会直接跳过 JS 渲染，CommunityPromptPage
// 里 CSR 注入的 per-id canonical/og/title 永远不生效 → 所有 ?id= 页被排除收录。
// 裸路径（无 id / 无效 id）的 noindex 由 CommunityPromptPage 的错误分支客户端注入。
export default function CommunityPromptDetailPage() {
  const { siteConfig } = useDocusaurusContext();
  const useStaticShards = siteConfig.customFields?.communityDataShards === true;

  return (
    <>
      <Head>
        <script id="aishort-cp-boot">{getCommunityPromptBootScript(useStaticShards)}</script>
      </Head>
      <CommunityPromptDetail />
    </>
  );
}
