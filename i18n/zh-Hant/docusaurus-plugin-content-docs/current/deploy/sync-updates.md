---
sidebar_label: 開啟同步更新
title: AI Short 同步更新 | Fork 自動跟隨上游
description: 讓你的 AI Short fork 跟隨上游更新——解決 Vercel 部署不提示更新的問題，用 GitHub 的 Sync fork 或手動合併同步。
---

# 開啟同步更新

用 Vercel 一鍵部署時，Vercel 預設會**新建一個儲存庫**而不是 fork，因此它無法感知上游更新，專案會一直停在舊版本。解決方法是先 Fork，再把 fork 匯入 Vercel：

1. 在 GitHub 專案頁點右上角的 **Fork** 按鈕
2. 打開 [Vercel 新專案頁面](https://vercel.com/new)，在 Import Git Repository 處選擇剛 fork 的儲存庫並部署
3. 之後每次同步上游，Vercel 會自動重新建置

## 同步上游程式碼

### 方式一：GitHub 頁面同步（推薦）

1. 打開你 fork 的儲存庫頁面
2. 在分支上方點 **Sync fork**
3. 點 **Update branch**

同步後 Vercel 會自動觸發一次部署。這是 GitHub 的原生功能，不需要額外設定 Actions。

### 方式二：本地手動合併

```bash
# 添加上游儲存庫（只需一次）
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# 拉取上游更新
git fetch upstream

# 合併到你的分支（依部署分支選擇 main 或 speedup/data-retrieval）
git checkout main
git merge upstream/main

# 推回你的 fork
git push origin main
```

也可以參考 [GitHub 同步 fork 文件](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork)。

## 注意事項

- **分支選擇**：`main` 是開源基線（無廣告/統計），`speedup/data-retrieval` 是線上部署分支，離線版用 `offline`。依你的部署方式同步對應分支。
- **自訂內容盡量集中**：改了站點標題、提示詞或設定後，同步上游可能產生衝突。把自訂修改放在單獨的提交裡，衝突時保留自己的改動即可。
- **不要跟著同步 `gh-pages`**：那是部署產物分支，由 Actions 自動更新。
- 給專案點 Star / Watch，可以及時收到新功能通知。
