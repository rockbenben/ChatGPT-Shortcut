---
sidebar_label: 標準部署
title: AI Short 標準部署 | 本地建置、Vercel、Cloudflare、Docker
description: AI Short 標準部署教學，沿用官方共享後端，支援本地建置、Vercel 一鍵部署、Cloudflare Pages 與 Docker，開箱即用。
---

# 標準部署

沿用官方共享後端，開箱即用。先 fork 本專案，再選一種方式部署。

**環境需求**：[Node.js 20.19.x / 22.12.0](https://nodejs.org/) 或更高版本，支援 macOS、Windows（含 WSL）和 Linux。建置時還需要能連上網路（用於抓取社群提示詞快照；抓不到時沿用本地快照，不影響建置成功）。

![標準部署拓撲：fork 專案後，用本地建置、Vercel、Cloudflare Pages 或 Docker 任選一種方式部署，開箱即用地沿用官方共享後端（登入、收藏、社群、評論、跨裝置同步）](/img/docs/zh/standard-deploy-topology.svg)

## 本地建置

```shell
# 安裝依賴
yarn

# 本機開發
yarn start

# 建置：分塊建置全部 18 種語言（一次建置會 OOM），產物在 build 目錄；只要一種語言見下方 --locale
yarn build
```

> **只建置部分語言**：用 `yarn build --locale <locale>`（如 `zh-Hans`、`en`、`ja`……完整 locale 清單見 `scripts/i18nLocales.mjs`）。
>
> ⚠ 只列**一個非預設** locale 時，該語言就是站點根（產物直接落 `build/`、URL 不帶 `/en/` 前綴）。要一次產出多門語言，把 locale 全部列在**同一條**命令裡、預設語言在前：`yarn build --locale zh-Hans --locale en`（→ `build/` 中文根 + `build/en/`）。全部 18 種語言直接用 `yarn build`（自動分塊 + 合併 sitemap）。

建置完成後 `build/` 是可部署到任意靜態伺服器的產物；本機可執行 `yarn serve` 預覽。

> 建置前的 pre 鉤子會自動執行 `scripts/generate.mjs`：產生 antd 靜態樣式、5000+ 個提示詞詳情頁外殼、社群快照等。首次建置較慢屬於正常現象。

## Vercel 部署

點下方按鈕一鍵部署到 Vercel：

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **注意**：Vercel 免費版可能因記憶體不足而報錯。改成單語言部署即可——進入專案 **Settings → Build & Deployment → Build Command**，點 **Override**，改成單語言命令（中文 `yarn build --locale zh-Hans`，葡萄牙語 `yarn build --locale pt`，其他類推）。
>
> 如果希望後續能一鍵跟隨上游更新，請用 Fork 而不是新建儲存庫，詳見[開啟同步更新](./sync-updates)。

## Cloudflare Pages 部署

先 👉 [Fork 本專案](https://github.com/rockbenben/ChatGPT-Shortcut/fork)，再依以下步驟部署：

1. 開啟 [Pages 建立頁](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages)，選 **Connect to Git**。若落到 Create a Worker 頁面，Pages 入口在底部的 **Get started**
2. 綁定剛 Fork 的儲存庫
3. 設定建置：
   - **Build command**：`yarn build --locale zh-Hans`（依要部署的語言換 locale，葡萄牙語用 `yarn build --locale pt`）
   - **Output directory**：`build`
   - **Environment variables**：`YARN_VERSION` = `1.22.22`
4. 點 **部署**，等待 Cloudflare Pages 建置完成

> **`YARN_VERSION` 不能省**：Cloudflare 的 v3 建置系統預設 Yarn 4.9.1，且不再像 v2 那樣從 `yarn.lock` 推斷版本。本儲存庫是 Yarn Classic 的 v1 lockfile，不鎖版本就會被 Yarn 4 接管。Node 不用設 —— v3 預設 22.16.0，已滿足本專案要求的 22.12 以上。

之後每次推新程式碼都會自動觸發建置和部署。

## Docker 部署

一行命令部署：

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

或用 `docker-compose`：

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

鏡像在 GitHub 發版時建置並推送，同時支援 amd64 和 arm64；`latest` 隨正式版更新。也可以在本儲存庫根目錄直接建置：

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## 相關文件

- [設定與自訂](./configuration) - 修改站點標題、提示詞和後端
- [離線部署版](./offline) - 無外網環境的離線方案
- [開啟同步更新](./sync-updates) - 讓 fork 跟隨上游
