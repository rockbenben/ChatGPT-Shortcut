---
sidebar_label: Standard Deployment
title: AI Short Standard Deployment | Local Build, Vercel, Cloudflare, Docker
description: AI Short standard deployment guide — reuse the official shared backend with a local build, one-click Vercel, Cloudflare Pages, or Docker, ready out of the box.
---

# Standard Deployment

Reuses the official shared backend and works out of the box. Fork this project first, then deploy one of the ways below.

**Requirements**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) or later, on macOS, Windows (including WSL), or Linux. Building also needs network access (to fetch the community prompt snapshot; if it can't, the local snapshot is used and the build still succeeds).

![Standard deployment topology: after forking the project, deploy via a local build, Vercel, Cloudflare Pages, or Docker, reusing the official shared backend (sign-in, favorites, community, comments, cross-device sync)](/img/docs/standard-deploy-topology.svg)

## Local build

```shell
# install dependencies
yarn

# local development
yarn start

# build: builds all 18 locales in chunks (a single pass runs out of memory); output goes to build/ — for one language only, see --locale below
yarn build
```

> **Building only some languages**: use `yarn build --locale <locale>` (e.g. `zh-Hans`, `en`, `ja`… the full locale list is in `scripts/i18nLocales.mjs`).
>
> ⚠ Listing **a single non-default** locale makes that language the site root (output lands directly in `build/`, URLs without the `/en/` prefix). To emit several languages at once, list every locale in **one** command with the default first: `yarn build --locale zh-Hans --locale en` (→ `build/` as the Chinese root plus `build/en/`). For all 18 languages just run `yarn build` (chunked automatically + merged sitemap).

When the build finishes, `build/` is an artifact you can deploy to any static server; run `yarn serve` to preview it locally.

> The pre-build hook runs `scripts/generate.mjs` automatically: it generates the antd static styles, the shells for 5,000+ prompt detail pages, the community snapshot, and more. A slow first build is normal.

## Vercel deployment

Click the button below for one-click deployment to Vercel:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Note**: the Vercel free tier may fail with out-of-memory errors. Switch to a single-language deployment — go to the project's **Settings → Build & Deployment → Build Command**, click **Override**, and set a single-language command (`yarn build --locale zh-Hans` for Chinese, `yarn build --locale pt` for Portuguese, and so on).
>
> If you want to keep following upstream updates with one click later, use Fork rather than creating a new repository — see [Keeping your fork in sync](./sync-updates).

## Cloudflare Pages deployment

First 👉 [Fork this project](https://github.com/rockbenben/ChatGPT-Shortcut/fork), then deploy as follows:

1. Open the [Pages creation page](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) and choose **Connect to Git**. If you land on the Create a Worker page instead, the Pages entry is the **Get started** link at the bottom
2. Connect the repository you just forked
3. Configure the build:
   - **Build command**: `yarn build --locale zh-Hans` (swap the locale for the language you're deploying; Portuguese uses `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Click **Deploy** and wait for Cloudflare Pages to finish building

> **`YARN_VERSION` is not optional**: Cloudflare's v3 build system defaults to Yarn 4.9.1 and no longer infers the version from `yarn.lock` the way v2 did. This repository ships a Yarn Classic v1 lockfile, so without pinning it, Yarn 4 takes over. Node needs no setting — v3 defaults to 22.16.0, already above the 22.12 this project requires.

Every push afterwards triggers a build and deploy automatically.

## Docker deployment

One-line deployment:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Or with `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

The images are built and pushed on each GitHub release, support both amd64 and arm64, and `latest` tracks stable releases. You can also build directly in the repository root:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Related Documentation

- [Configuration and customization](./configuration) - Change the site title, prompts, and backend
- [Offline edition](./offline) - An offline solution for air-gapped environments
- [Keeping your fork in sync](./sync-updates) - Keep your fork following upstream
