---
sidebar_label: Установка расширения для браузера
title: Расширение AI Short | Боковая панель ChatGPT/Gemini/Claude · установка в Chrome/Edge/Firefox
description: Вызывайте промпты AiShort прямо из боковой панели браузера рядом с чатами ChatGPT, Gemini и Claude — без переключения вкладок и копирования. Установка в Chrome, Edge и Firefox в один клик.
---

# Установка расширения для браузера

Расширение AI Short (ChatGPT Shortcut) упаковывает 5000+ промптов локально в самом расширении и работает в виде **боковой панели, всплывающего окна и отдельного окна** рядом с чатами ChatGPT, Gemini, Claude, DeepSeek и других — больше не нужно возвращаться на aishort.top, чтобы копировать и вставлять. Поддерживаются Chrome, Edge и Firefox; быстрое открытие по `Alt + Shift + S`.

## Установка

### 1. Магазины приложений (рекомендуется, установка в один клик)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (начиная с v4.4.0 синхронизирована с версией для Chrome; об отличиях — в разделе [Настройки расширения Firefox](./firefox-extension-setting))

### 2. Магазин не открывается? Локальный установочный пакет

Скачайте из источников ниже и установите по соответствующей инструкции:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **Зеркала в Китае**: [облачный диск Alist](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (пароль: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Инструкции по установке: [файл CRX](./manual-chrome-extension) · [файл ZIP](./manual-chrome-extension-zip)

## После установки

Нажмите `Alt + Shift + S` или нажмите на значок на панели инструментов. Подробности использования — в [руководстве по использованию](./usage).

## Конфиденциальность

- В расширении встроена библиотека промптов: для просмотра, поиска и копирования аккаунт не нужен, и оно не внедряет содержимое в посещаемые вами сайты
- Язык, тема, режим отображения и другие предпочтения хранятся в локальном хранилище расширения
- К AiShort API обращаются только функции, требующие аккаунта: вход, сообщество, синхронизация избранного и т. п.; содержимое посещаемых страниц не читается и не изменяется (действуют описания разрешений в каждом магазине приложений)
- Подробные сведения об обработке данных — в [Политике конфиденциальности](../privacy-policy)

## Скрипт Tampermonkey

Помимо расширения, у нас есть [**скрипт ChatGPT Shortcut Anywhere для Tampermonkey**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey — расширение браузера, позволяющее запускать собственные скрипты для улучшения возможностей сайтов.

С этим скриптом можно открыть боковую панель AiShort на любом сайте. Учтите: официальная страница ChatGPT ограничивает внедрение скриптов, поэтому там скрипт работает через **всплывающее окно**, а не боковую панель.

После включения боковой панели AiShort в правом нижнем углу поддерживаемых сайтов появляется значок-переключатель зелёного цвета. Нажмите его, чтобы открыть или закрыть боковую панель. Сейчас по умолчанию поддерживаются ChatGPT, Gemini, Claude, Doubao и другие.

![](/img/docs/extension-sidebar.webp)
