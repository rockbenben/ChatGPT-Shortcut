---
sidebar_label: 标准部署
title: AI Short 标准部署 | 本地构建、Vercel、Cloudflare、Docker
description: AI Short 标准部署教程，复用官方共享后端，支持本地构建、Vercel 一键部署、Cloudflare Pages 与 Docker，开箱即用。
---

# 标准部署

复用官方共享后端，开箱即用。先 fork 本项目，再选一种方式部署。

**环境要求**：[Node.js 20.19.x / 22.12.0](https://nodejs.org/) 或更高版本，支持 macOS、Windows（含 WSL）和 Linux。构建时还需要能访问网络（用于抓取社区提示词快照；抓不到时沿用本地快照，不影响构建成功）。

![标准部署拓扑：fork 项目后，用本地构建、Vercel、Cloudflare Pages 或 Docker 任选一种方式部署，开箱即用地复用官方共享后端（登录、收藏、社区、评论、跨设备同步）](/img/docs/zh/standard-deploy-topology.svg)

## 本地构建

```shell
# 安装依赖
yarn

# 本地开发
yarn start

# 构建：分块构建全部 18 种语言（一次性构建会 OOM），产物在 build 目录；只要一种语言见下方 --locale
yarn build
```

> **只构建部分语言**：用 `yarn build --locale <locale>`（如 `zh-Hans`、`en`、`ja`……完整 locale 列表见 `scripts/i18nLocales.mjs`）。
>
> ⚠ 只列**一个非默认** locale 时，该语言就是站点根（产物直接落 `build/`、URL 不带 `/en/` 前缀）。要一次产出多门语言，把 locale 全部列在**同一条**命令里、默认语言在前：`yarn build --locale zh-Hans --locale en`（→ `build/` 中文根 + `build/en/`）。全部 18 种语言直接用 `yarn build`（自动分块 + 合并 sitemap）。

构建完成后 `build/` 是可部署到任意静态服务器的产物；本地可运行 `yarn serve` 预览。

> 构建前的 pre 钩子会自动运行 `scripts/generate.mjs`：生成 antd 静态样式、5000+ 个提示词详情页外壳、社区快照等。首次构建较慢属于正常现象。

## Vercel 部署

点下方按钮一键部署到 Vercel：

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **注意**：Vercel 免费版可能因内存不足报错。改单语言部署即可——进入项目 **Settings → Build & Deployment → Build Command**，点 **Override**，改成单语言命令（中文 `yarn build --locale zh-Hans`，葡萄牙语 `yarn build --locale pt`，其他类推）。
>
> 如果希望后续能一键跟随上游更新，请用 Fork 而不是新建仓库，详见[开启同步更新](./sync-updates)。

## Cloudflare Pages 部署

先 👉 [Fork 本项目](https://github.com/rockbenben/ChatGPT-Shortcut/fork)，再按以下步骤部署：

1. 打开 [Pages 创建页](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages)，选 **Connect to Git**。若落到 Create a Worker 页面，Pages 入口在底部的 **Get started**
2. 绑定刚 Fork 的仓库
3. 配置构建：
   - **Build command**：`yarn build --locale zh-Hans`（按要部署的语言换 locale，葡萄牙语用 `yarn build --locale pt`）
   - **Output directory**：`build`
   - **Environment variables**：`YARN_VERSION` = `1.22.22`
4. 点 **部署**，等待 Cloudflare Pages 构建完成

> **`YARN_VERSION` 不能省**：Cloudflare 的 v3 构建系统默认 Yarn 4.9.1，且不再像 v2 那样从 `yarn.lock` 推断版本。本仓库是 Yarn Classic 的 v1 lockfile，不锁版本就会被 Yarn 4 接管。Node 不用设 —— v3 默认 22.16.0，已满足本项目要求的 22.12 以上。

之后每次推新代码会自动触发构建和部署。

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

镜像在 GitHub 发版时构建并推送，同时支持 amd64 和 arm64；`latest` 随正式版更新。也可以在本仓库根目录直接构建：

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## 相关文档

- [配置与自定义](./configuration) - 修改站点标题、提示词和后端
- [离线部署版](./offline) - 无外网环境的离线方案
- [开启同步更新](./sync-updates) - 让 fork 跟随上游
