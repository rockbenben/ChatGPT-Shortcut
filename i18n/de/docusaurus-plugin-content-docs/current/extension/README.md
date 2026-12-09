---
sidebar_label: Browser-Erweiterung installieren
title: AI Short Erweiterung | Seitenleiste ChatGPT/Gemini/Claude · Installation Chrome/Edge/Firefox
description: Rufen Sie die AiShort-Prompts direkt in der Browser-Seitenleiste auf, neben den Chat-Seiten von ChatGPT, Gemini und Claude, ohne Tab-Wechsel für Kopieren und Einfügen. Installation in einem Klick für Chrome, Edge und Firefox.
---

# Browser-Erweiterung installieren

Die Erweiterung AI Short (ChatGPT Shortcut) enthält über 5 000 Prompts lokal und stellt sie in drei Formen bereit — **Seitenleiste, Popup und eigenständiges Fenster** — direkt neben den Chat-Seiten von ChatGPT, Gemini, Claude, DeepSeek usw.; kein Wechsel zurück zu aishort.top zum Kopieren und Einfügen mehr. Kompatibel mit Chrome, Edge und Firefox; mit `Alt + Shift + S` schnell aufrufen.

## Installationsarten

### 1. App-Stores (empfohlen, Installation in einem Klick)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (seit v4.4.0 an die Chrome-Version angeglichen, Unterschiede unter [Firefox-Erweiterungseinstellungen](./firefox-extension-setting))

### 2. Store nicht erreichbar? Lokales Paket installieren

Laden Sie von folgenden Kanälen herunter und installieren Sie dann nach der jeweiligen Anleitung:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **China-Spiegel**: [Alist](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension) ; [Lanzou Cloud (Passwort: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Installationsanleitungen: [CRX-Datei](./manual-chrome-extension) · [ZIP-Datei](./manual-chrome-extension-zip)

## Nach der Installation

Mit `Alt + Shift + S` aufrufen oder auf das Symbol in der Symbolleiste klicken. Ausführliche Nutzung im [Nutzungsleitfaden](./usage).

## Datenschutz

- die Erweiterung enthält die Prompt-Bibliothek; Browsen, Suchen und Kopieren erfordern kein Konto, und es werden keine Inhalte in die von Ihnen besuchten Websites eingefügt
- Einstellungen wie Sprache, Theme und Anzeigemodus werden im lokalen Speicher der Erweiterung gespeichert
- nur Funktionen mit Konto — Anmeldung, Community, Favoriten-Synchronisierung — fragen die AiShort-API ab; die Erweiterung liest oder verändert nicht die Inhalte der von Ihnen besuchten Webseiten (maßgeblich sind die Berechtigungsbeschreibungen der jeweiligen App-Stores)
- Details zur Datenverarbeitung in der [Datenschutzrichtlinie](../privacy-policy)

## Userscript (Tampermonkey)

Neben der Erweiterung bieten wir das [**Userscript ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere) an.
Tampermonkey ist eine Browser-Erweiterung, mit der Nutzer eigene Skripte ausführen können, um Webseiten zu erweitern.

Mit diesem Skript lässt sich die AiShort-Seitenleiste auf jeder Website aufrufen. Zu beachten ist jedoch: Da die offizielle ChatGPT-Seite die Skriptinjektion einschränkt, läuft das Skript dort über ein **Popup** statt über eine Seitenleiste.

Nach Aktivierung der AiShort-Seitenleiste erscheint unten rechts auf unterstützten Seiten ein grünes Symbol: Ein Klick darauf öffnet oder schließt die Seitenleiste. Standardmäßig unterstützt werden ChatGPT, Gemini, Claude, Doubao usw.

![](/img/docs/extension-sidebar.webp)
