---
sidebar_label: Deploy standard
title: Deploy standard di AI Short | Build locale, Vercel, Cloudflare, Docker
description: "Tutorial per il deploy standard di AI Short: backend ufficiale condiviso, build locale, deploy con un clic su Vercel, Cloudflare Pages e Docker, pronti all'uso."
---

# Deploy standard

Riutilizza il backend ufficiale condiviso, pronto all'uso. Prima fai il fork del progetto, poi scegli uno dei metodi di deploy.

**Requisiti**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) o versione successiva, con supporto a macOS, Windows (incluso WSL) e Linux. La build richiede anche l'accesso alla rete (per scaricare lo snapshot dei prompt della community; se non è raggiungibile si usa lo snapshot locale e la build riesce comunque).

![Topologia del deploy standard: dopo il fork del progetto, distribuisci con build locale, Vercel, Cloudflare Pages o Docker e riutilizzi subito il backend ufficiale condiviso (accesso, preferiti, community, commenti, sincronizzazione tra dispositivi)](/img/docs/standard-deploy-topology.svg)

## Build locale

```shell
# installa le dipendenze
yarn

# sviluppo locale
yarn start

# build: compila tutte le 18 lingue a blocchi (una sola passata esaurisce la memoria), output in build/; per una sola lingua vedi --locale sotto
yarn build
```

> **Build solo di alcune lingue**: usa `yarn build --locale <locale>` (ad esempio `zh-Hans`, `en`, `ja`… l'elenco completo dei locale è in `scripts/i18nLocales.mjs`).
>
> ⚠ Indicando **un solo locale non predefinito**, quella lingua diventa la radice del sito (l'output finisce direttamente in `build/`, URL senza prefisso `/en/`). Per produrre più lingue in una volta, elenca tutti i locale nello **stesso** comando, con la lingua predefinita per prima: `yarn build --locale zh-Hans --locale en` (→ `build/` come radice cinese + `build/en/`). Per tutte le 18 lingue usa direttamente `yarn build` (suddivisione automatica + sitemap unito).

A build terminata, `build/` è il prodotto distribuibile su qualsiasi server statico; in locale puoi fare l'anteprima con `yarn serve`.

> Prima della build l'hook pre esegue automaticamente `scripts/generate.mjs`: genera gli stili statici di antd, le shell di oltre 5000 pagine di dettaglio dei prompt, lo snapshot della community e altro. La prima build è più lenta: è normale.

## Deploy su Vercel

Clicca il pulsante qui sotto per distribuire su Vercel con un clic:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Nota**: il piano gratuito di Vercel potrebbe dare errori per memoria insufficiente. In tal caso passa a un deploy per una sola lingua: nel progetto vai su **Settings → Build & Deployment → Build Command**, clicca **Override** e imposta il comando per una singola lingua (cinese `yarn build --locale zh-Hans`, portoghese `yarn build --locale pt`, ecc.).
>
> Se vuoi poter seguire in seguito gli aggiornamenti upstream con un clic, usa il Fork invece di creare un nuovo repository: dettagli in [Attivare gli aggiornamenti sincronizzati](./sync-updates).

## Deploy su Cloudflare Pages

Prima 👉 [fai il fork del progetto](https://github.com/rockbenben/ChatGPT-Shortcut/fork), poi segui questi passi:

1. Apri la [pagina di creazione di Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) e scegli **Connect to Git**. Se finisci sulla pagina Create a Worker, l'accesso a Pages è in fondo alla voce **Get started**
2. Collega il repository appena forkato
3. Configura la build:
   - **Build command**: `yarn build --locale zh-Hans` (cambia il locale secondo la lingua da distribuire; per il portoghese `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Clicca **Deploy** e attendi il completamento della build di Cloudflare Pages

> **`YARN_VERSION` non è opzionale**: il sistema di build v3 di Cloudflare usa di default Yarn 4.9.1 e non deduce più la versione da `yarn.lock` come faceva la v2. Questo repository ha un lockfile di Yarn Classic v1: senza bloccare la versione, il progetto viene preso in carico da Yarn 4. Node non va impostato — la v3 usa di default la 22.16.0, già superiore al minimo di 22.12 richiesto dal progetto.

Da quel momento ogni push di nuovo codice attiva automaticamente build e deploy.

## Deploy con Docker

Deploy con una riga di comando:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Oppure con `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

L'immagine viene costruita e pubblicata in occasione delle release su GitHub, con supporto sia amd64 sia arm64; il tag `latest` si aggiorna con le versioni stabili. Puoi anche costruirla direttamente nella radice di questo repository:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Documentazione correlata

- [Configurazione e personalizzazione](./configuration) - Modificare titolo, prompt e backend del sito
- [Versione con deploy offline](./offline) - Soluzione offline per ambienti senza Internet
- [Attivare gli aggiornamenti sincronizzati](./sync-updates) - Mantenere aggiornato il fork
