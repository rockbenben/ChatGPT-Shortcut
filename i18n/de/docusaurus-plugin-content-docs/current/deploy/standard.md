---
sidebar_label: Standardbereitstellung
title: Standardbereitstellung AI Short | Lokaler Build, Vercel, Cloudflare, Docker
description: "Anleitung zur Standardbereitstellung von AI Short mit dem offiziellen gemeinsam genutzten Backend: lokaler Build, Vercel-Bereitstellung in einem Klick, Cloudflare Pages und Docker – sofort einsatzbereit."
---

# Standardbereitstellung

Nutzt das offizielle gemeinsam genutzte Backend und ist sofort einsatzbereit. Forken Sie zuerst das Projekt und wählen Sie dann eine der folgenden Bereitstellungsarten.

**Voraussetzungen**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) oder neuer, unterstützt macOS, Windows (einschließlich WSL) und Linux. Für den Build ist außerdem Netzwerkzugriff erforderlich (zum Abrufen des Community-Prompt-Snapshots; schlägt er fehl, wird der lokale Snapshot weiterverwendet, ohne den Build zu verhindern).

![Topologie der Standardbereitstellung: Nach dem Forken des Projekts über lokalen Build, Vercel, Cloudflare Pages oder Docker in einem Klick bereitstellen und das offizielle gemeinsam genutzte Backend nutzen (Anmeldung, Favoriten, Community, Kommentare, geräteübergreifende Synchronisierung)](/img/docs/standard-deploy-topology.svg)

## Lokaler Build

```shell
# Abhängigkeiten installieren
yarn

# lokale Entwicklung
yarn start

# Build: alle 18 Sprachen in Blöcken bauen (ein Durchgang führt zu einem Speicherüberlauf), Ausgabe im Verzeichnis build; nur eine Sprache siehe --locale unten
yarn build
```

> **Nur ausgewählte Sprachen bauen**: Verwenden Sie `yarn build --locale <locale>` (z. B. `zh-Hans`, `en`, `ja`… die vollständige Liste steht in `scripts/i18nLocales.mjs`).
>
> ⚠ Wird nur **eine nicht-standardmäßige Locale** angegeben, wird diese Sprache zur Website-Wurzel (die Ausgabe landet direkt in `build/`, URLs ohne Präfix `/en/`). Sollen mehrere Sprachen auf einmal entstehen, geben Sie alle Locales in **demselben** Befehl an, die Standardsprache zuerst: `yarn build --locale zh-Hans --locale en` (→ `build/` als chinesische Wurzel + `build/en/`). Für alle 18 Sprachen verwenden Sie einfach `yarn build` (automatische Aufteilung + zusammengeführte Sitemap).

Nach dem Build ist `build/` auf jedem statischen Server einsetzbar; lokal lässt sich `yarn serve` zur Vorschau starten.

> Der Pre-Build-Hook führt automatisch `scripts/generate.mjs` aus: Erzeugung der statischen antd-Stile, der Detailseiten-Gerüste für über 5 000 Prompts, des Community-Snapshots usw. Dass der erste Build länger dauert, ist normal.

## Bereitstellung auf Vercel

Klicken Sie auf die Schaltfläche unten für die Bereitstellung auf Vercel in einem Klick:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Hinweis**: Die kostenlose Vercel-Version kann wegen zu geringem Speicher fehlschlagen. Dann genügt eine einsprachige Bereitstellung — gehen Sie im Projekt zu **Settings → Build & Deployment → Build Command**, klicken Sie auf **Override** und tragen Sie einen einsprachigen Befehl ein (`yarn build --locale zh-Hans` für Chinesisch, `yarn build --locale pt` für Portugiesisch usw.).
>
> Wenn Sie später Upstream-Updates mit einem Klick folgen möchten, verwenden Sie einen Fork statt eines neuen Repositorys; siehe [Automatische Updates aktivieren](./sync-updates).

## Bereitstellung auf Cloudflare Pages

Forken Sie zuerst 👉 [dieses Projekt](https://github.com/rockbenben/ChatGPT-Shortcut/fork) und folgen Sie dann diesen Schritten:

1. Öffnen Sie die [Pages-Erstellungsseite](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) und wählen Sie **Connect to Git**. Landen Sie auf der Seite Create a Worker, finden Sie den Pages-Einstieg unter **Get started** unten
2. Verbinden Sie das soeben geforkte Repository
3. Konfigurieren Sie den Build:
   - **Build command**: `yarn build --locale zh-Hans` (ersetzen Sie die Locale durch die Sprache, z. B. `yarn build --locale pt` für Portugiesisch)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Klicken Sie auf **Bereitstellen** und warten Sie, bis der Cloudflare Pages-Build abgeschlossen ist

> **`YARN_VERSION` ist zwingend erforderlich**: Das v3-Build-System von Cloudflare verwendet standardmäßig Yarn 4.9.1 und leitet die Version nicht mehr wie v2 aus `yarn.lock` ab. Dieses Repository nutzt eine v1-Lockfile von Yarn Classic: Ohne feste Version übernimmt Yarn 4. Node muss nicht konfiguriert werden — v3 verwendet standardmäßig 22.16.0, was bereits über den erforderlichen 22.12 liegt.

Danach löst jeder Push neuen Codes automatisch einen Build und eine Bereitstellung aus.

## Bereitstellung mit Docker

Bereitstellung mit einer einzigen Zeile:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Oder mit `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

Das Image wird bei GitHub-Releases gebaut und veröffentlicht, unterstützt amd64 und arm64, und `latest` folgt den stabilen Versionen. Sie können auch direkt im Wurzelverzeichnis dieses Repositorys bauen:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Verwandte Dokumentation

- [Konfiguration und Anpassung](./configuration) - Titel, Prompts und Backend der Website ändern
- [Offline-Variante](./offline) - Offline-Lösung ohne Internetzugang
- [Automatische Updates aktivieren](./sync-updates) - Den Fork dem Upstream folgen lassen
