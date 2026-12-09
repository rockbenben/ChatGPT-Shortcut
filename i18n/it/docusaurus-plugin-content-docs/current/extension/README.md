---
sidebar_label: Installare l'estensione per browser
title: Estensione AI Short | Barra laterale di ChatGPT/Gemini/Claude · Chrome/Edge/Firefox
description: Richiama i prompt di AiShort dalla barra laterale del browser, accanto a ChatGPT, Gemini e Claude, senza cambiare scheda per copiare e incollare. Installazione in un clic su Chrome, Edge e Firefox.
---

# Installare l'estensione per browser

L'estensione di AI Short (ChatGPT Shortcut) porta con sé oltre 5000 prompt impacchettati localmente e li rende disponibili come **barra laterale, popup e finestra indipendente**, sempre accanto alle pagine di conversazione di ChatGPT, Gemini, Claude, DeepSeek e altri: non devi più tornare su aishort.top per copiare e incollare. È disponibile per Chrome, Edge e Firefox; si richiama rapidamente con `Alt + Shift + S`.

## Come installare

### 1. Store delle estensioni (consigliato, installazione in un clic)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (allineata alla versione per Chrome a partire dalla v4.4.0; differenze in [Impostazioni dell'estensione Firefox](./firefox-extension-setting))

### 2. Store non accessibile? Pacchetto di installazione locale

Scarica dai canali seguenti e installa seguendo il tutorial corrispondente:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **Mirror per la Cina**: [Alist cloud drive](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (password: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Tutorial di installazione: [file CRX](./manual-chrome-extension) · [file ZIP](./manual-chrome-extension-zip)

## Dopo l'installazione

Premi `Alt + Shift + S` per richiamarla, oppure clicca l'icona nella barra degli strumenti. Per l'uso dettagliato consulta il [tutorial d'uso](./usage).

## Privacy

- L'estensione include localmente la libreria dei prompt: sfogliare, cercare e copiare non richiede un account e non inietta contenuti nei siti che visiti
- Preferenze come lingua, tema e modalità di visualizzazione sono salvate nella memoria locale dell'estensione
- Solo le funzioni che richiedono un account, come accesso, community e sincronizzazione dei preferiti, chiamano le API di AiShort; il contenuto delle pagine che visiti non viene letto né modificato (fanno fede le autorizzazioni indicate nei rispettivi store)
- Per i dettagli sul trattamento dei dati consulta la [politica sulla privacy](../privacy-policy)

## Script Tampermonkey

Oltre all'estensione, mettiamo a disposizione lo [**script Tampermonkey ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey è un'estensione del browser che permette di eseguire script personalizzati per migliorare le funzionalità delle pagine web.

Con questo script puoi richiamare la barra laterale di AiShort su qualsiasi sito. Attenzione però: poiché la pagina ufficiale di ChatGPT limita l'iniezione di script, in quella pagina lo script funziona come **popup** invece che come barra laterale.

Una volta attivata la barra laterale di AiShort, in basso a destra dei siti supportati vedrai un'icona verde di attivazione: cliccala per aprire o chiudere la barra laterale. Al momento sono supportati di default ChatGPT, Gemini, Claude, Doubao e altri.

![](/img/docs/extension-sidebar.webp)
