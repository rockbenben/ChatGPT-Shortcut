import React, { useEffect, useRef, useState } from "react";
import { Grid, SearchBar, SearchContext, SearchContextManager } from "@giphy/react-components";
import { useColorMode } from "@docusaurus/theme-common";
import { translate } from "@docusaurus/Translate";
import { Button } from "antd";
import { EmptyState } from "../EmptyState";

const GIPHY_API_KEY = "36zezehgQXZMRV6Mko784D9OEBm0UHiP";

export const GiphySelector = ({ onGifSelect, width = 450, height = 300, columns = 3, gutter = 6 }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(0);
  const [failedSearch, setFailedSearch] = useState<string | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new ResizeObserver(([entry]) => setGridWidth(Math.floor(entry.contentRect.width)));
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  const { colorMode } = useColorMode();
  const isDarkMode = colorMode === "dark";

  return (
    <SearchContextManager
      apiKey={GIPHY_API_KEY}
      // 面板打开先铺热门 GIF：不开的话搜索前是 300px 无说明空白，像加载失败
      shouldDefaultToTrending
      theme={{
        darkMode: isDarkMode,
        searchbarHeight: 32,
      }}>
      <div className="giphy-selector" style={{ maxWidth: width, marginInlineStart: "5px" }}>
        <SearchBar placeholder={translate({ id: "comments.gif.searchPlaceholder", message: "搜索 GIF" })} />
        <div
          ref={gridRef}
          style={{
            height,
            overflowY: "auto",
            scrollbarWidth: "thin",
          }}>
          <SearchContext.Consumer>
            {({ fetchGifs, searchKey }) => gridWidth > 0 && (failedSearch === searchKey ? (
              <EmptyState
                compact
                title={translate({ id: "message.loadFailed", message: "加载失败" })}
                action={<Button onClick={() => setFailedSearch(null)}>{translate({ id: "action.retry", message: "重试" })}</Button>}
              />
            ) : (
              <Grid
                key={searchKey}
                onGifsFetchError={() => setFailedSearch(searchKey)}
                noResultsMessage={translate({ id: "filter.noMatch", message: "当前筛选条件下没有匹配项" })}
                onGifClick={(gif, e) => {
                  e.preventDefault();
                  onGifSelect(gif);
                }}
                fetchGifs={fetchGifs}
                width={gridWidth}
                columns={columns}
                gutter={gutter}
              />
            ))}
          </SearchContext.Consumer>
        </div>
      </div>
    </SearchContextManager>
  );
};
