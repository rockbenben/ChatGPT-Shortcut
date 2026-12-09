---
sidebar_label: 同期更新をオンにする
title: AI Short 同期更新｜fork をアップストリームに自動追従
description: あなたの AI Short fork をアップストリームの更新に追従させます。Vercel デプロイで更新が通知されない問題を解決し、GitHub の Sync fork または手動マージで同期します。
---

# 同期更新をオンにする

Vercel でのワンクリックデプロイでは、Vercel は既定で fork ではなく**新しいリポジトリを作成**するため、アップストリームの更新を検知できず、プロジェクトは古いバージョンのまま止まってしまいます。解決方法は、先に Fork してからその fork を Vercel にインポートすることです：

1. GitHub のプロジェクトページで右上の **Fork** ボタンをクリック
2. [Vercel の新規プロジェクトページ](https://vercel.com/new)を開き、Import Git Repository で先ほど fork したリポジトリを選択してデプロイ
3. 以降はアップストリームを同期するたびに、Vercel が自動的に再ビルドします

## アップストリームのコードを同期する

### 方法 1：GitHub のページから同期（推奨）

1. fork したリポジトリのページを開きます
2. ブランチの上にある **Sync fork** をクリックします
3. **Update branch** をクリックします

同期後、Vercel が自動的にデプロイを 1 回実行します。GitHub のネイティブ機能なので、Actions などの追加設定は不要です。

### 方法 2：ローカルで手動マージ

```bash
# アップストリームのリポジトリを追加（初回のみ）
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# アップストリームの更新を取得
git fetch upstream

# 自分のブランチへマージ（デプロイするブランチに応じて main または speedup/data-retrieval を選択）
git checkout main
git merge upstream/main

# fork へ push
git push origin main
```

[GitHub の fork 同期ドキュメント](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork)も参照してください。

## 注意事項

- **ブランチの選択**：`main` はオープンソースのベースライン（広告・統計なし）、`speedup/data-retrieval` はオンライン用のデプロイブランチ、オフライン版は `offline` です。デプロイ方法に応じて対応するブランチを同期してください。
- **カスタマイズはできるだけ集中させる**：サイトタイトル、プロンプト、設定を変更した後は、アップストリームとの同期でコンフリクトが起きる可能性があります。カスタム変更は別のコミットにまとめ、コンフリクト時は自分の変更を残せば問題ありません。
- **`gh-pages` は同期しない**：これはデプロイ成果物のブランチで、Actions が自動的に更新します。
- プロジェクトに Star / Watch を付けると、新機能の通知をいち早く受け取れます。
