---
sidebar_label: 安裝瀏覽器擴充功能
title: AI Short 擴充功能 | ChatGPT/Gemini/Claude 側邊欄 · Chrome/Edge/Firefox 安裝
description: 在瀏覽器側邊欄直接呼叫 AiShort 提示詞，與 ChatGPT、Gemini、Claude 對話頁並排，不用切換分頁複製貼上。Chrome、Edge、Firefox 一鍵安裝。
---

# 安裝瀏覽器擴充功能

AI Short (ChatGPT Shortcut) 擴充功能把 5000+ 提示詞隨擴充功能本地打包，以**側邊欄、彈窗、獨立視窗**三種形式貼著 ChatGPT、Gemini、Claude、DeepSeek 等對話頁使用，不用再切回 aishort.top 複製貼上。支援 Chrome、Edge、Firefox，按 `Alt + Shift + S` 快速喚出。

## 安裝方式

### 1. 應用程式商店（推薦，一鍵安裝）

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/)（自 v4.4.0 起與 Chrome 版對齊，差異見 [Firefox 擴充功能設定](./firefox-extension-setting)）

### 2. 商店打不開？本地安裝檔

從以下管道下載，再依對應教學安裝：

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **中國鏡像**: [Alist 雲盤](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension)；[藍奏雲（密碼: 1qow）](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 安裝教學：[CRX 檔案](./manual-chrome-extension) · [ZIP 檔案](./manual-chrome-extension-zip)

## 安裝完成後

按 `Alt + Shift + S` 喚出，或點擊工具列圖示。詳細用法見[使用教學](./usage)。

## 隱私說明

- 擴充功能內建提示詞庫，瀏覽、搜尋、複製不需要帳戶，也不會向你造訪的網站注入內容
- 語言、主題、顯示模式等偏好儲存在瀏覽器擴充功能的本地儲存空間
- 只有登入、社群、收藏同步等需要帳號的功能才會請求 AiShort API；不讀取或修改你造訪的網頁內容（以各應用程式商店的權限說明為準）
- 詳細的資料處理說明見[隱私政策](../privacy-policy)

## 油猴腳本（Tampermonkey）

除了擴充功能形式，我們還提供了 [**ChatGPT Shortcut Anywhere 油猴腳本**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere)。
油猴（Tampermonkey）是一款瀏覽器擴充功能，可以讓使用者執行自訂腳本來增強網頁功能。

透過該腳本，你可以在任意網站調出 AiShort 側邊欄。但需注意，由於 ChatGPT 官方頁面限制腳本注入，在該頁面中，腳本將透過**彈窗**而非側邊欄的形式執行。

啟用 AiShort 側邊欄後，你會在支援網頁的右下角看到一個綠色圖示開關。點擊此圖示，便可開啟或關閉側邊欄。目前預設支援 ChatGPT、Gemini、Claude、豆包等。

![](/img/docs/extension-sidebar.webp)
