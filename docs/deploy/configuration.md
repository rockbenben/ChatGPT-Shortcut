---
sidebar_label: 配置与自定义
title: AI Short 配置与自定义 | 修改标题、提示词、自定义后端
description: 自定义 AI Short——修改网站标题与描述、新增主页提示词、对接自定义后端，含构建产物与 API 模块结构说明。
---

# 配置与自定义

AI Short 开源，可以自由修改网站名称、描述、提示词与后端等内容。

## 网站标题和描述

编辑 `docusaurus.config.js`：

- `title` / `tagline`：全站标题和副标题
- `url` / `baseUrl`：部署地址
- `i18n`：语言与默认语言

首页的 SEO 标题、描述和口号在 `src/data/constants.tsx`（`TITLE`、`DESCRIPTION`、`SLOGAN`、`SITE_NAME` 等）。

## 使用说明和介绍

改 `docs/` 目录下的对应文件；其他语言的翻译在 `i18n/<locale>/docusaurus-plugin-content-docs/current/`。侧边栏结构在 `sidebars.js`。

## 主页提示词

源数据在 `src/data/prompt.json`——一个数组，每个对象按 `zh` / `en` / `ja` 等语言代码键存放所有语言的版本。新增提示词时格式如下：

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

- `tags` 取值见 `src/data/tags.tsx`，新增标签需要同时补上 18 种语言的翻译（`i18n/<locale>/code.json`）
- `website` 为来源链接，没有就填 `null`
- `weight` 用于排序权重；首页默认顺序还受 `src/data/constants.tsx` 的 `ALL_IDS` 影响

编辑后运行 `python CodeUpdateHandler.py`，脚本会：

1. 按语言拆分生成 `src/data/prompt_<locale>.json`
2. 为每条提示词、每种语言生成 `src/data/cards/<id>_<locale>.json`（含相关推荐、meta 标题/描述、FAQ、发布时间）
3. 生成 `src/data/default/` 下的默认收藏 / 其他卡片集合
4. 用 OpenCC 做简繁转换
5. 生成各语言的首页包装文件 `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx`（默认语言直接用 `src/pages/index.tsx`）

![数据流水线：主数据 prompt.json 经 python CodeUpdateHandler.py 按语言拆分，生成各语言的 prompt 文件、各 id 的卡片 JSON，并用 OpenCC 做简繁转换](/img/docs/zh/data-pipeline.svg)

`src/data/meta_cards.json` 是各提示词的 SEO 标题/描述编辑源，`src/data/meta_faqs.json` 是详情页 FAQ 的编辑源；两者都会被 `CodeUpdateHandler.py` 按语言嵌入对应卡片。

> **注意**：建议将 `id` 设为 500 以上，避免与现有提示词或社区内容的 ID 冲突。`CodeUpdateHandler.py` 生成卡片数据，详情页外壳由 `scripts/genPromptPages.mjs` 生成——两者都在 pre 钩子里通过 `scripts/generate.mjs` 自动运行，无需手动创建页面文件。自定义提示词默认没有精选元描述和评论数据。

## 构建期生成物

以下文件由脚本生成，**不要手工编辑**（多数也在 `.gitignore` 里）：

| 生成物 | 生成脚本 |
| --- | --- |
| `src/css/antd.dark.css`（明暗两套 antd 样式） | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` 与各语言外壳 | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json`（社区首屏快照） | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/`（社区全量语料，仅部署分支） | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` 同源分片 | `plugin-community-shards.js`（`postBuild`） |

`scripts/generate.mjs` 是唯一的编排入口：`prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` 都只是 `node scripts/generate.mjs [--prod]`。脚本会跳过当前分支不存在的生成器，所以同一份代码在 `speed` / `main` / `offline` 分支都能用。开发时社区快照默认写空 stub（不联网），只有 `--prod` 才抓真实数据。

## 自定义后端

项目默认连接一个共享后端（登录、收藏、社区、评论、跨设备同步等功能都依赖它），`src/api` 提供了完整的接口契约可供参考。后端服务本身并未开源；如需**带后端的完整自部署**，参见[选择部署形态](../deploy#选择部署形态)。

API 模块结构：

```
src/api/
├── index.ts        # 统一导出入口
├── config.ts       # API URL 配置
├── client.ts       # Axios 客户端（含认证拦截器）
├── token.ts        # token 读写（独立于 axios，避免主包引入 axios）
├── auth.ts         # 认证 API（登录/注册/OAuth/免密）
├── user.ts         # 用户信息
├── prompts.ts      # 提示词 CRUD + 搜索 + 投票
├── favorites.ts    # 收藏增量更新
├── myspace.ts      # 我的空间数据（核心数据源）
├── comments.ts     # 评论系统
├── homepage.ts     # 首页卡片数据（全部读静态 JSON，不走后端）
└── sessionCache.ts # 登出时要清的本地痕迹（三条登出路径共用）
```

缓存机制：API 数据通过 `lscache` 结合 ETag 实现智能缓存——服务器返回 304 Not Modified 时直接复用本地缓存，减少数据传输。首页提示词数据按语言打包为静态 JSON，不走后端。

## 主题与样式

- Ant Design 主题 token 在 `src/theme/antdTokens.mjs`，由 `src/theme/Root.tsx`（运行时 `ConfigProvider`）和 `scripts/genAntdCss.mjs`（构建期静态提取）共用
- 站点级 CSS 变量和明暗两套颜色在 `src/css/custom.css`
- 修改 token 或组件用法后，运行 `node scripts/genAntdCss.mjs --force` 强制重新生成样式，再 `yarn start` 预览
