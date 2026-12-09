---
sidebar_label: 开启同步更新
title: AI Short 同步更新 | Fork 自动跟随上游
description: 让你的 AI Short fork 跟随上游更新——解决 Vercel 部署不提示更新的问题，用 GitHub 的 Sync fork 或手动合并同步。
---

# 开启同步更新

用 Vercel 一键部署时，Vercel 默认会**新建一个仓库**而不是 fork，因此它无法感知上游更新，项目会一直停在旧版本。解决方法是先 Fork，再把 fork 导入 Vercel：

1. 在 GitHub 项目页点右上角的 **Fork** 按钮
2. 打开 [Vercel 新项目页面](https://vercel.com/new)，在 Import Git Repository 处选择刚 fork 的仓库并部署
3. 之后每次同步上游，Vercel 会自动重新构建

## 同步上游代码

### 方式一：GitHub 页面同步（推荐）

1. 打开你 fork 的仓库页面
2. 在分支上方点 **Sync fork**
3. 点 **Update branch**

同步后 Vercel 会自动触发一次部署。这是 GitHub 的原生功能，不需要额外配置 Actions。

### 方式二：本地手动合并

```bash
# 添加上游仓库（只需一次）
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# 拉取上游更新
git fetch upstream

# 合并到你的分支（按部署分支选择 main 或 speedup/data-retrieval）
git checkout main
git merge upstream/main

# 推回你的 fork
git push origin main
```

也可以参考 [GitHub 同步 fork 文档](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork)。

## 注意事项

- **分支选择**：`main` 是开源基线（无广告/统计），`speedup/data-retrieval` 是线上部署分支，离线版用 `offline`。按你的部署方式同步对应分支。
- **自定义内容尽量集中**：改了站点标题、提示词或配置后，同步上游可能产生冲突。把自定义修改放在单独的提交里，冲突时保留自己的改动即可。
- **不要跟着同步 `gh-pages`**：那是部署产物分支，由 Actions 自动更新。
- 给项目点 Star / Watch，可以及时收到新功能通知。
