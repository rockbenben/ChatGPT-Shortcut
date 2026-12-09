---
sidebar_label: Deployment
title: AI Short Deployment Guide | Vercel/Docker Setup
description: Deploy your own AI Short prompt project fast! Supports Vercel, Cloudflare, and Docker, with customization and automatic update guides.
---

# Project Deployment

> **Audience**: developers who want to self-host or customize AiShort. Regular users can just use [aishort.top](https://www.aishort.top) and don't need this page.

## Choosing a deployment model

Pick the deployment model that fits your needs:

| Model | Backend | Notes |
| ----- | ------- | ----- |
| **Standard deployment** (default) | Reuses the official shared backend | After forking you can customize the site name, description, prompts, and more (see [Configuration and customization](./deploy/configuration)); sign-in, favorites, community, and sync work out of the box |
| **Offline edition** | No backend, data stored locally in the browser | Corporate intranets, government networks, and other air-gapped environments; no account needed |
| **Full self-hosting with a backend** | Your own separate backend | When you need your own account system, full control of your data, and a private community |

The first two are covered by this guide. For the third, because the backend service is not open source, [email the developer](mailto:qingwhat@gmail.com) with a short note about your use case and scale to get a deployment plan and support.

## Deployment docs

The deployment flow is split across the following pages — read whichever you need:

- **[Standard deployment](./deploy/standard)** — reuses the official shared backend, with local build, Vercel, Cloudflare Pages, and Docker as the four supported methods.
- **[Offline edition](./deploy/offline)** — an offline solution for corporate intranets, government networks, and other air-gapped environments, requiring neither a backend nor an account.
- **[Configuration and customization](./deploy/configuration)** — change the site title, description, and prompts, and connect a custom backend.
- **[Keeping your fork in sync](./deploy/sync-updates)** — keep your fork following upstream automatically so it never falls behind on features.
