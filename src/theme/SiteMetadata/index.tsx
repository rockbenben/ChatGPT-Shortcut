import React from "react";
import Head from "@docusaurus/Head";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { PageMetadata, useThemeConfig } from "@docusaurus/theme-common";
import { DEFAULT_SEARCH_TAG } from "@docusaurus/theme-common/internal";
import OriginalSiteMetadata from "@theme-original/SiteMetadata";
import SearchMetadata from "@theme/SearchMetadata";

export default function SiteMetadata() {
  const { pathname } = useLocation();
  const { siteConfig, i18n } = useDocusaurusContext();
  const { metadata, image } = useThemeConfig();
  const shellPath = `${siteConfig.baseUrl}community-prompt`;
  if (pathname !== shellPath && pathname !== `${shellPath}/`) return <OriginalSiteMetadata />;

  // 详情页按查询参数区分内容。等正文解析出 ID 后，由 CommunityPromptPage 写入 URL 元数据。
  return (
    <>
      <Head>
        <meta name="twitter:card" content="summary_large_image" />
        <body />
      </Head>
      {image && <PageMetadata image={image} />}
      <SearchMetadata tag={DEFAULT_SEARCH_TAG} locale={i18n.currentLocale} />
      <Head>{metadata.map((item, index) => <meta key={index} {...item} />)}</Head>
    </>
  );
}
