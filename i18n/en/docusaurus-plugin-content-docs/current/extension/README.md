---
sidebar_label: Install Browser Extension
title: AI Short Extension | ChatGPT/Gemini/Claude Sidebar · Chrome/Edge/Firefox
description: AiShort prompts in a sidebar, popup, or standalone window right beside ChatGPT, Gemini, Claude, and DeepSeek chat pages — no more tab switching to copy and paste. One-click install for Chrome, Edge, and Firefox.
---

# Installing the Browser Extension

The AI Short (ChatGPT Shortcut) extension bundles 5,000+ prompts inside the extension itself and puts them right next to ChatGPT, Gemini, Claude, DeepSeek, and other chat pages as a **side panel, popup, or standalone window** — no more switching back to aishort.top to copy and paste. It supports Chrome, Edge, and Firefox, and can be summoned quickly with `Alt + Shift + S`.

## Installation

### 1. App stores (recommended, one-click install)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (aligned with the Chrome build since v4.4.0; see [Firefox extension settings](./firefox-extension-setting) for the differences)

### 2. Store won't open? Use a local install package

Download from one of the sources below, then install following the matching guide:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **China mirrors**: [Alist cloud drive](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (password: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Install guides: [CRX file](./manual-chrome-extension) · [ZIP file](./manual-chrome-extension-zip)

## After installing

Press `Alt + Shift + S` to bring it up, or click the toolbar icon. See the [usage guide](./usage) for details.

## Privacy

- The extension bundles the prompt library, so browsing, searching, and copying need no account — and it never injects content into the sites you visit
- Preferences such as language, theme, and display mode are stored in the browser extension's local storage
- Only features that need an account (sign-in, community, favorites sync) request the AiShort API; it never reads or modifies the content of the pages you visit (refer to each app store's permission description)
- See the [Privacy Policy](../privacy-policy) for detailed data handling

## Tampermonkey script

Besides the extension, we also provide the [**ChatGPT Shortcut Anywhere Tampermonkey script**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey is a browser extension that lets users run custom scripts to enhance web pages.

With this script you can call up the AiShort side panel on any website. Note, however, that because ChatGPT's official page restricts script injection, on that page the script runs as a **popup** rather than a side panel.

Once the AiShort side panel is enabled, you will see a green icon toggle in the bottom-right corner of supported pages. Click it to open or close the side panel. ChatGPT, Gemini, Claude, Doubao, and others are supported by default.

![AiShort sidebar in a chat page](/img/docs/extension-sidebar.webp)
