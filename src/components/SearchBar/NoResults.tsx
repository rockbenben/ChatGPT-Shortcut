import React, { useState, useEffect } from "react";
import { Spin, Button } from "antd";
import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import Translate from "@docusaurus/Translate";
import { EmptyState } from "@site/src/components/EmptyState";
import { useClearFilters } from "./index";

// NoResults 组件：先显示 "Searching..." 150ms，再显示真正的"无结果"提示，防止瞬间搜索完成时的闪烁
export const NoResults = ({ context }: { context: "explore" | "community" }) => {
  const [showNoResult, setShowNoResult] = useState(false);
  // 首页通过搜索框或分类栏清除条件，社区页在空状态提供清除入口。
  const { activeFilterCount, clearFilters } = useClearFilters();

  useEffect(() => {
    const timer = setTimeout(() => setShowNoResult(true), 150);
    return () => clearTimeout(timer);
  }, []);

  if (!showNoResult) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <Spin />
      </div>
    );
  }

  return (
    <EmptyState
      icon={<SearchOutlined />}
      title={<Translate id="noResults.title">未找到相关提示词</Translate>}
      description={context === "explore" && <Translate id="noResults.description">尝试其他关键词或清除筛选</Translate>}
      action={
        context === "community" && activeFilterCount > 0 && (
          <Button icon={<CloseOutlined aria-hidden />} onClick={clearFilters}>
            <Translate id="action.clearFilters" values={{ count: activeFilterCount }}>
              {"清除筛选 ({count})"}
            </Translate>
          </Button>
        )
      }
    />
  );
};
