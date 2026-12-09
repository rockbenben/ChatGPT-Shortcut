---
sidebar_label: 設定與自訂
title: AI Short 設定與自訂 | 修改標題、提示詞、自訂後端
description: 自訂 AI Short——修改網站標題與描述、新增首頁提示詞、對接自訂後端，含建置產物與 API 模組結構說明。
---

# 設定與自訂

AI Short 開源，可以自由修改網站名稱、描述、提示詞與後端等內容。

## 網站標題和描述

編輯 `docusaurus.config.js`：

- `title` / `tagline`：全站標題和副標題
- `url` / `baseUrl`：部署位址
- `i18n`：語言與預設語言

首頁的 SEO 標題、描述和標語在 `src/data/constants.tsx`（`TITLE`、`DESCRIPTION`、`SLOGAN`、`SITE_NAME` 等）。

## 使用說明和介紹

改 `docs/` 目錄下的對應檔案；其他語言的翻譯在 `i18n/<locale>/docusaurus-plugin-content-docs/current/`。側邊欄結構在 `sidebars.js`。

## 首頁提示詞

來源資料在 `src/data/prompt.json`——一個陣列，每個物件依 `zh` / `en` / `ja` 等語言代碼鍵存放所有語言的版本。新增提示詞時格式如下：

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- `tags` 取值見 `src/data/tags.tsx`，新增標籤需要同時補上 18 種語言的翻譯（`i18n/<locale>/code.json`）
- `website` 為來源連結，沒有就填 `null`
- `weight` 用於排序權重；首頁預設順序還受 `src/data/constants.tsx` 的 `ALL_IDS` 影響

編輯後執行 `python CodeUpdateHandler.py`，腳本會：

1. 依語言拆分產生 `src/data/prompt_<locale>.json`
2. 為每條提示詞、每種語言產生 `src/data/cards/<id>_<locale>.json`（含相關推薦、meta 標題/描述、FAQ、發佈時間）
3. 產生 `src/data/default/` 下的預設收藏 / 其他卡片組合
4. 用 OpenCC 做簡繁轉換
5. 產生各語言的首頁包裝檔案 `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx`（預設語言直接用 `src/pages/index.tsx`）

![資料流水線：主資料 prompt.json 經 python CodeUpdateHandler.py 依語言拆分，產生各語言的 prompt 檔案、各 id 的卡片 JSON，並用 OpenCC 做簡繁轉換](/img/docs/zh/data-pipeline.svg)

`src/data/meta_cards.json` 是各提示詞的 SEO 標題/描述編輯來源，`src/data/meta_faqs.json` 是詳情頁 FAQ 的編輯來源；兩者都會被 `CodeUpdateHandler.py` 依語言嵌入對應卡片。

> **注意**：建議將 `id` 設為 500 以上，避免與現有提示詞或社群內容的 ID 衝突。`CodeUpdateHandler.py` 產生卡片資料，詳情頁外殼由 `scripts/genPromptPages.mjs` 產生——兩者都在 pre 鉤子裡透過 `scripts/generate.mjs` 自動執行，無需手動建立頁面檔案。自訂提示詞預設沒有精選 meta 描述和評論資料。

## 建置期產物

以下檔案由腳本產生，**請勿手動編輯**（多數也在 `.gitignore` 裡）：

| 產物 | 產生腳本 |
| --- | --- |
| `src/css/antd.dark.css`（明暗兩套 antd 樣式） | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` 與各語言外殼 | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json`（社群首屏快照） | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/`（社群全量語料，僅部署分支） | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` 同源分片 | `plugin-community-shards.js`（`postBuild`） |

`scripts/generate.mjs` 是唯一的編排入口：`prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` 都只是 `node scripts/generate.mjs [--prod]`。腳本會跳過目前分支不存在的產生器，所以同一份程式碼在 `speed` / `main` / `offline` 分支都能用。開發時社群快照預設寫入空 stub（不連網），只有 `--prod` 才抓真實資料。

## 自訂後端

專案預設連線一個共享後端（登入、收藏、社群、評論、跨裝置同步等功能都依賴它），`src/api` 提供了完整的介面契約可供參考。後端服務本身並未開源；如需**帶後端的完整自部署**，參見[選擇部署形態](../deploy#選擇部署形態)。

API 模組結構：

```
src/api/
├── index.ts        # 統一匯出入口
├── config.ts       # API URL 設定
├── client.ts       # Axios 客戶端（含認證攔截器）
├── token.ts        # token 讀寫（獨立於 axios，避免主包引入 axios）
├── auth.ts         # 認證 API（登入/註冊/OAuth/免密碼）
├── user.ts         # 使用者資訊
├── prompts.ts      # 提示詞 CRUD + 搜尋 + 投票
├── favorites.ts    # 收藏增量更新
├── myspace.ts      # 我的空間資料（核心資料來源）
├── comments.ts     # 評論系統
├── homepage.ts     # 首頁卡片資料（全部讀靜態 JSON，不走後端）
└── sessionCache.ts # 登出時要清的本地痕跡（三條登出路徑共用）
```

快取機制：API 資料透過 `lscache` 結合 ETag 實現智慧快取——伺服器回傳 304 Not Modified 時直接沿用本地快取，減少資料傳輸。首頁提示詞資料依語言打包為靜態 JSON，不走後端。

## 主題與樣式

- Ant Design 主題 token 在 `src/theme/antdTokens.mjs`，由 `src/theme/Root.tsx`（執行時 `ConfigProvider`）和 `scripts/genAntdCss.mjs`（建置期靜態擷取）共用
- 站點層級 CSS 變數和明暗兩套顏色在 `src/css/custom.css`
- 修改 token 或元件用法後，執行 `node scripts/genAntdCss.mjs --force` 強制重新產生樣式，再 `yarn start` 預覽
