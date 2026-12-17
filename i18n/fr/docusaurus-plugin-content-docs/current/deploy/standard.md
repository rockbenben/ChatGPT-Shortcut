---
sidebar_label: Déploiement standard
title: Déploiement standard AI Short | Build local, Vercel, Cloudflare, Docker
description: "Tutoriel de déploiement standard d'AI Short, réutilisant le back-end partagé officiel : build local, déploiement Vercel en un clic, Cloudflare Pages et Docker, prêt à l'emploi."
---

# Déploiement standard

Réutilise le back-end partagé officiel et fonctionne immédiatement. Commencez par forker le projet, puis déployez avec l'une des méthodes ci-dessous.

**Prérequis** : [Node.js 20.19.x / 22.12.0](https://nodejs.org/) ou version supérieure, sous macOS, Windows (y compris WSL) ou Linux. Le build nécessite également un accès réseau (pour récupérer l'instantané des prompts communautaires ; s'il échoue, l'instantané local est réutilisé sans empêcher le build).

![Topologie du déploiement standard : après avoir forké le projet, déployez via build local, Vercel, Cloudflare Pages ou Docker en un clic, et réutilisez le back-end partagé officiel (connexion, favoris, communauté, commentaires, synchronisation entre appareils)](/img/docs/standard-deploy-topology.svg)

## Build local

```shell
# installer les dépendances
yarn

# développement local
yarn start

# build : compile les 18 langues par blocs (un seul passage épuise la mémoire), sortie dans le répertoire build ; pour une seule langue, voir --locale ci-dessous
yarn build
```

> **Compiler uniquement certaines langues** : utilisez `yarn build --locale <locale>` (par ex. `zh-Hans`, `en`, `ja`… la liste complète des locales se trouve dans `scripts/i18nLocales.mjs`).
>
> ⚠ Si vous n'indiquez qu'**une seule locale non par défaut**, cette langue devient la racine du site (la sortie se retrouve directement dans `build/`, sans préfixe `/en/` dans les URL). Pour produire plusieurs langues en une fois, listez toutes les locales dans **la même** commande, celle par défaut en premier : `yarn build --locale zh-Hans --locale en` (→ `build/` comme racine chinoise + `build/en/`). Pour les 18 langues, utilisez simplement `yarn build` (découpage automatique + fusion du sitemap).

Une fois le build terminé, `build/` contient les fichiers déployables sur n'importe quel serveur statique ; vous pouvez lancer `yarn serve` en local pour prévisualiser.

> Le hook pré-build exécute automatiquement `scripts/generate.mjs` : génération des styles antd statiques, des coques de page de détail des 5 000+ prompts, de l'instantané communautaire, etc. Un premier build plus lent est normal.

## Déploiement Vercel

Cliquez sur le bouton ci-dessous pour un déploiement en un clic sur Vercel :

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Remarque** : la version gratuite de Vercel peut échouer par manque de mémoire. Il suffit alors de déployer une seule langue — dans le projet, allez dans **Settings → Build & Deployment → Build Command**, cliquez sur **Override** et saisissez une commande mono-langue (`yarn build --locale zh-Hans` pour le chinois, `yarn build --locale pt` pour le portugais, etc.).
>
> Pour pouvoir suivre ensuite les mises à jour de l'amont en un clic, utilisez un Fork plutôt que la création d'un nouveau dépôt ; voir [Activer la synchronisation des mises à jour](./sync-updates).

## Déploiement Cloudflare Pages

Commencez par 👉 [forker ce projet](https://github.com/rockbenben/ChatGPT-Shortcut/fork), puis suivez les étapes ci-dessous :

1. Ouvrez la [page de création Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) et choisissez **Connect to Git**. Si vous arrivez sur la page Create a Worker, l'entrée Pages se trouve dans **Get started** en bas
2. Associez le dépôt que vous venez de forker
3. Configurez le build :
   - **Build command** : `yarn build --locale zh-Hans` (remplacez la locale par la langue à déployer, `yarn build --locale pt` pour le portugais)
   - **Output directory** : `build`
   - **Environment variables** : `YARN_VERSION` = `1.22.22`
4. Cliquez sur **Déployer** et attendez que le build Cloudflare Pages se termine

> **`YARN_VERSION` est indispensable** : le système de build v3 de Cloudflare utilise Yarn 4.9.1 par défaut et ne déduit plus la version depuis `yarn.lock` comme le faisait v2. Ce dépôt utilise un lockfile v1 de Yarn Classic : sans épingler la version, Yarn 4 prend la main. Inutile de configurer Node — v3 utilise 22.16.0 par défaut, déjà au-dessus des 22.12 requis par le projet.

Ensuite, chaque push de nouveau code déclenche automatiquement un build et un déploiement.

## Déploiement Docker

Déploiement en une seule ligne :

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Ou avec `docker-compose` :

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

L'image est construite et publiée lors des releases GitHub ; elle prend en charge amd64 et arm64, et `latest` suit les versions stables. Vous pouvez aussi construire directement à la racine de ce dépôt :

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Documentation associée

- [Configuration et personnalisation](./configuration) - Modifier le titre, les prompts et le back-end du site
- [Version de déploiement hors ligne](./offline) - Solution hors ligne sans accès Internet
- [Activer la synchronisation des mises à jour](./sync-updates) - Faire suivre l'amont au fork
