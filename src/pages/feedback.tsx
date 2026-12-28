import React, { Suspense, useState } from "react";
import Layout from "@theme/Layout";
import Translate, { translate } from "@docusaurus/Translate";
import { Button, Typography, Row, Col, Flex, Space, Skeleton } from "antd";
import { GithubOutlined } from "@ant-design/icons";
import { lazyWithRetry } from "@site/src/utils/lazyRetry";

// 见 PromptPage 同名注释：静态 import 会把 Pagination + Form + react-markdown
// 全链拖进 eager common chunk。这里评论就是页面主体，多一次请求换所有其他页面不背这份包。
const Comments = lazyWithRetry(() => import("@site/src/components/Comments"));

const REPO = "rockbenben/ChatGPT-Shortcut";
const ISSUES_BASE = `https://github.com/${REPO}/issues`;

// 按 GitHub 标签浏览已有反馈。
// 主按钮则跳到 /issues/new（新建反馈），二者语义分离：browse vs create
const ISSUE_FILTERS = [
  { label: translate({ id: "feedback.type.bug", message: "报告问题" }), labelQuery: "bug" },
  { label: translate({ id: "feedback.type.suggestion", message: "功能建议" }), labelQuery: "enhancement" },
  { label: translate({ id: "feedback.type.help", message: "使用帮助" }), labelQuery: "question" },
];

const Dot = () => <span style={{ opacity: 0.5 }}>·</span>;

const FeedbackPage = () => {
  // 外层 eyebrow «讨论 · N» — 由内层 Comments 通过 onCountChange 回传
  const [commentCount, setCommentCount] = useState(0);

  return (
    <Layout
      title={translate({ id: "feedback.title", message: "反馈与建议" })}
      description={translate({
        id: "feedback.description",
        message: "你的反馈对我们很重要！",
      })}>
      <main className="margin-vert--md">
        <section className="margin-bottom--sm">
          {/* docusaurus container = 主页同款 ~1320px max；内层 Col xl={18} ≈ 990px 阅读宽度,
              比详情页 (~880px) 宽一档（discussion 流不应该太窄），又比主页 (1320px) 窄留呼吸 */}
          <div className="container">
            <Row justify="center">
              <Col xs={24} sm={22} md={20} lg={20} xl={18} className="full-width-col">
                <Flex vertical gap={12}>
                  <Flex align="center" justify="space-between" wrap gap={12}>
                    <Typography.Title level={1} className="comp-sheet-title" style={{ margin: 0 }}>
                      <Translate id="feedback.welcome">反馈与建议</Translate>
                    </Typography.Title>
                    <Button
                      type="primary"
                      icon={<GithubOutlined aria-hidden />}
                      href={`${ISSUES_BASE}/new`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ maxWidth: "100%", height: "auto", minHeight: 36, whiteSpace: "normal", overflowWrap: "anywhere" }}>
                      <Translate id="feedback.newIssue">在 GitHub 提交反馈</Translate>
                    </Button>
                  </Flex>
                  <Space separator={<Dot />} wrap style={{ fontSize: 13, color: "var(--site-color-text-tertiary)" }}>
                    <span>
                      <Translate id="feedback.responseTime">通常 24 小时内回复</Translate>
                    </span>
                    <span>
                      <Translate id="feedback.maintainer">维护者</Translate>{" "}
                      <a href="https://github.com/rockbenben" target="_blank" rel="noopener noreferrer" style={{ color: "var(--site-color-tag-selected-text)" }}>
                        @rockbenben
                      </a>
                    </span>
                  </Space>
                  <Flex wrap gap="6px 18px" style={{ fontSize: 14 }}>
                    {ISSUE_FILTERS.map(({ label, labelQuery }) => (
                      <a key={labelQuery} href={`${ISSUES_BASE}?q=is%3Aissue+label%3A${labelQuery}`} target="_blank" rel="noopener noreferrer">
                        {label}
                      </a>
                    ))}
                  </Flex>
                </Flex>

                {/* Comments wrapping — 跟 PromptPage / CommunityPromptPage 同款 hairline + eyebrow + count */}
                <Flex vertical gap={14} style={{ marginTop: 24, paddingTop: 22, borderTop: "1px solid var(--site-color-hairline)" }}>
                  <span className="comp-sheet-eyebrow">
                    <Translate id="comments.heading">讨论</Translate>
                    {commentCount > 0 && (
                      <>
                        {" · "}
                        <span style={{ fontVariantNumeric: "tabular-nums" }}>{commentCount}</span>
                      </>
                    )}
                  </span>
                  <Suspense fallback={<Skeleton active paragraph={{ rows: 4 }} />}>
                    <Comments pageId={1000} type="page" onCountChange={setCommentCount} />
                  </Suspense>
                </Flex>
              </Col>
            </Row>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default FeedbackPage;
