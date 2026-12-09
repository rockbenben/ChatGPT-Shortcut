---
sidebar_label: Offline Edition (Intranet)
title: AI Short Offline Deployment | Corporate Intranets, No External Server
description: The AI Short offline edition is built for enterprises and teams cut off from the public internet. No backend server, no account, data stored in the browser — ready to use out of the box.
---

# Offline Deployment

> **Audience**: the IT administrator or technical lead responsible for deployment. Regular users just visit the intranet URL the admin deployed — they don't need this page.

**When to use it**: corporate intranets, government networks, classified environments, campus networks, and any environment where **the public internet is unavailable or inconvenient**.

No backend, no registration — all data is stored in the browser. Once deployed, the intranet team opens a browser and starts using it.

## How your team uses it

The offline edition is a pure static site. After it is deployed to an intranet server, members open the intranet address in their browser:

1. **The admin** deploys the offline edition to an intranet server (e.g. `http://192.168.1.100:3000`)
2. **Team members** open that address in a browser and can browse, search, and copy prompts
3. Each person's **favorites and self-created prompts are stored in their own browser** and don't affect anyone else
4. No account registration, no software to install — open and use

![Offline edition data architecture: one intranet server hosts a shared, read-only prompt library; each user's favorites, prompts, ordering, and tags live in their own browser's localStorage, independent of each other and needing no account](/img/docs/offline-architecture.svg)

:::tip[Tip]

The prompt library (curated prompts) is static data bundled at build time, so every user sees the same content. Each user's favorites, self-created prompts, ordering, and tags are kept in their own browser's localStorage, fully independent.

:::

## Differences from the online edition

| Feature | Online edition | Offline edition |
| ---- | ------ | ------ |
| Browsing / searching / filtering prompts | ✅ | ✅ |
| Copying prompts / filling variables | ✅ | ✅ |
| Favorites management | Server storage | Browser local storage |
| Custom prompts | Server storage | Browser local storage |
| My collection (drag sorting, 11-color tags) | ✅ | ✅ |
| My account page (local nickname/level/data management) | ✅ | ✅ (no password, no sign-in) |
| Level system (L00–L09) | ✅ | ✅ |
| Multi-language support (18 languages) | ✅ | ✅ |
| Data import / export | ✅ | ✅ (formats interchangeable) |
| Prompt detail pages | ✅ | ✅ (static data, no comments) |
| User registration / sign-in | ✅ | ❌ (no account needed) |
| Community prompt list / voting | ✅ | ❌ (the list page says it is online-only) |
| Comments, discussion, AI replies | ✅ | ❌ |

## Data storage

Each user's data is kept in **their own browser's** localStorage, independent of the server:

| Data | Storage key | Description |
| ---- | ------ | ---- |
| Favorites list | `local_favorites` | Array of favorited prompt IDs |
| Self-created prompts | `local_user_prompts` | Prompt data created by the user |
| Card ordering | `local_myspace_order` | Card order in My collection |
| Custom tags | `local_custom_tags` | Tag definitions and assignments |
| Local nickname | `local_display_name` | Username shown on the My account page |

:::caution[Caution]

- Browser local storage tops out at about 5 MB, which is enough for everyday use.
- Clearing browser data will lose personal data — back up regularly through "My account → Data management → Export data".
- Changing computers or browsers means importing the data again.
- **Offline-edition "Clear cache" permanently deletes all data in this browser** (favorites, prompts, tags, ordering, nickname) with no way to recover it. It does not mean the same thing as the online edition's "Clear cache", which merely re-syncs. Export a backup before using it.

:::

## Deployment

The offline edition is based on the `offline` branch. Once an administrator has deployed it, team members need to do nothing to use it.

### Docker deployment (recommended)

The simplest option — one command runs it on an intranet server:

```bash
# use the prebuilt offline image
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# or pull from Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

After deployment, team members access `http://<server-ip>:3000`.

Using `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Building from source

If you need to customize prompt content or change the configuration:

```bash
# clone the offline branch
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# install dependencies
yarn

# local development
yarn start

# build a single-language version (Chinese)
yarn build --locale zh-Hans

# build all languages
yarn build
```

The build output lands in the `build/` directory and can be served by any static file server (Nginx, Apache, Caddy, etc.). The offline branch has no community-fetching step, so the build needs no internet access.

### Sample Nginx configuration

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Platform deployment

When deploying to Vercel, Cloudflare Pages, or similar platforms, simply select the `offline` branch; all other steps are the same as the online edition. See [Project Deployment](../deploy) for details.

## My account page

The offline edition has no account system, but it keeps the "My account" page for managing your local profile and backups:

- **Local profile**: shows the nickname (click edit to change it); there is no password, sign-in, or sign-out, and the email field is empty
- **Level card**: calculates your level from the number of locally **shared** prompts, using the same rules as the online edition
- **Data management**: export, import, and clear local data

## Data import and export

### Export

Go to "My account → Data management → Export data" to export your favorites and self-created prompts as a JSON file. The exported file contains prompts, favorites, ordering, custom tags, and tag assignments.

### Import

The following JSON formats are supported:

- **Backups exported from this machine**: restores prompts in place by ID (even edited content can be restored) and fully restores favorites, ordering, tag definitions, and tag assignments
- **Files from other sources** (including online-edition exports, older offline exports, and files shared by others):
  - User prompts → merged with duplicate removal by title; same-title entries never overwrite existing local content
  - Curated favorites (card) → merged into local favorites
  - Community favorites (community) → automatically converted into local custom prompts and kept private
  - MySpace ordering → restored locally
  - Custom tags → appended and merged (existing ones are not overwritten)

### Migrating from the online edition

1. Export your data from the "My account" page of the online edition (aishort.top)
2. Import that JSON file in "My account → Data management" of the offline edition
3. Community favorites are converted into local prompts automatically, and curated favorites sync as usual

## FAQ

### How does the team use it after deployment?

Once the admin has deployed it to an intranet server, just share the access address (e.g. `http://192.168.1.100:3000`) with the team. Everyone opens it in a browser — no installation, no registration.

### Will each person's data affect the others?

No. Each person's favorites and self-created prompts live in their own browser's localStorage, completely independent. The server only holds the shared prompt library (read-only).

### Will data be lost?

The following actions cause personal data loss:

- Clearing browser data / cache
- Browsing in private / incognito mode
- Changing computers or browsers
- Clicking "Clear all cache" in "My account → Data management" (the offline edition deletes all local data outright)

We recommend backing up important data regularly as a JSON file via "My account → Data management → Export data".

### Can self-created prompts be shared across the team?

Yes. After one person exports a JSON file, other members import it via "My account → Data management → Import data"; duplicates are removed automatically by title, and importing someone else's file never overwrites your existing entries with the same title.

### How do I update the prompt library?

The prompt library is static data bundled at build time. To update it:

1. The admin pulls the latest code from the `offline` branch
2. Rebuild and redeploy (or pull the latest Docker image)
3. Team members refresh the browser to see the new content (personal data is unaffected)

### Is the offline edition's data format compatible with the online edition?

Yes. Exported JSON can be imported in both directions. Prompt IDs differ (the online edition uses server IDs, the offline edition uses timestamp IDs), but imports remove duplicates by title, so there is no conflict; the offline edition's own backups are restored exactly by ID.
