---
sidebar_label: ブラウザ拡張機能のインストール
title: AI Short 拡張機能 | ChatGPT/Gemini/Claude サイドバー · Chrome/Edge/Firefox インストール
description: ブラウザのサイドバーから AiShort プロンプトを直接呼び出し、ChatGPT、Gemini、Claude のチャットページと並べて使えます。タブを切り替えてコピー＆ペーストする必要はもうありません。Chrome、Edge、Firefox にワンクリックでインストール。
---

# ブラウザ拡張機能のインストール

AI Short (ChatGPT Shortcut) 拡張機能は 5000+ のプロンプトを拡張機能内にローカル同梱し、**サイドバー、ポップアップ、独立ウィンドウ**の 3 つの形式で ChatGPT、Gemini、Claude、DeepSeek などのチャットページに寄り添います。もう aishort.top に戻ってコピー＆ペーストする必要はありません。Chrome、Edge、Firefox に対応し、`Alt + Shift + S` ですばやく呼び出せます。

## インストール方法

### 1. アプリストア（推奨、ワンクリックインストール）

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/)（v4.4.0 以降は Chrome 版と同等です。差分は [Firefox 拡張機能の設定](./firefox-extension-setting)を参照）

### 2. ストアが開けない？ローカルインストールパッケージ

以下のチャンネルからダウンロードし、対応するチュートリアルに従ってインストールしてください：

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **中国国内向けミラー**: [Alist クラウドストレージ](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension)。[藍奏雲（パスワード: 1qow）](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 インストールガイド：[CRX ファイル](./manual-chrome-extension) · [ZIP ファイル](./manual-chrome-extension-zip)

## インストール後

`Alt + Shift + S` で呼び出すか、ツールバーのアイコンをクリックします。詳しい使い方は[使用ガイド](./usage)をご覧ください。

## プライバシーについて

- 拡張機能にはプロンプトライブラリが内蔵されており、閲覧・検索・コピーにアカウントは不要です。あなたが訪問するサイトにコンテンツを注入することもありません
- 言語、テーマ、表示モードなどの設定は、ブラウザ拡張機能のローカルストレージに保存されます
- ログイン、コミュニティ、コレクション同期などアカウントが必要な機能だけが AiShort API を呼び出します。あなたが訪問する Web ページの内容を読み取ったり変更したりすることはありません（各アプリストアの権限説明に準じます）
- データ処理の詳細は[プライバシーポリシー](../privacy-policy)をご覧ください

## Tampermonkey スクリプト

拡張機能の形式に加えて、[**ChatGPT Shortcut Anywhere Tampermonkey スクリプト**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere)も提供しています。
Tampermonkey は、ユーザーがカスタムスクリプトを実行して Web ページの機能を拡張できるブラウザ拡張機能です。

このスクリプトを使えば、任意の Web サイトで AiShort のサイドバーを呼び出せます。ただし、ChatGPT の公式ページではスクリプトの注入が制限されているため、そのページではスクリプトはサイドバーではなく**ポップアップ**の形式で動作します。

AiShort のサイドバーを有効にすると、対応ページの右下に緑色のアイコンのスイッチが表示されます。このアイコンをクリックすると、サイドバーを開いたり閉じたりできます。現在、ChatGPT、Gemini、Claude、Doubao などを既定でサポートしています。

![](/img/docs/extension-sidebar.webp)
