---
sidebar_label: 標準デプロイ
title: AI Short 標準デプロイ｜ローカルビルド、Vercel、Cloudflare、Docker
description: AI Short の標準デプロイチュートリアル。公式の共有バックエンドを再利用し、ローカルビルド、Vercel ワンクリックデプロイ、Cloudflare Pages、Docker に対応。すぐに使い始められます。
---

# 標準デプロイ

公式の共有バックエンドを再利用するため、すぐに使えます。まず本プロジェクトを fork し、次にいずれかの方法でデプロイします。

**動作環境**：[Node.js 20.19.x / 22.12.0](https://nodejs.org/) 以降。macOS、Windows（WSL を含む）、Linux に対応しています。ビルド時にはネットワークへアクセスできる必要があります（コミュニティプロンプトのスナップショット取得のため。取得できなくてもローカルのスナップショットを使用し、ビルドの成功には影響しません）。

![標準デプロイの構成：プロジェクトを fork した後、ローカルビルド、Vercel、Cloudflare Pages、Docker のいずれかでデプロイし、公式の共有バックエンド（ログイン、コレクション、コミュニティ、コメント、デバイス間同期）をそのまま利用できます](/img/docs/standard-deploy-topology.svg)

## ローカルビルド

```shell
# 依存関係をインストール
yarn

# ローカル開発
yarn start

# ビルド：全 18 言語を分割してビルド（一度にビルドすると OOM になります）。成果物は build ディレクトリ。1 言語だけなら下記の --locale を参照
yarn build
```

> **一部の言語だけをビルドする**：`yarn build --locale <locale>` を使います（例：`zh-Hans`、`en`、`ja`……locale の完全な一覧は `scripts/i18nLocales.mjs`）。
>
> ⚠ **既定以外**の locale を**1 つだけ**指定した場合、その言語がサイトのルートになります（成果物は直接 `build/` に出力され、URL に `/en/` のようなプレフィックスは付きません）。複数の言語を一度に生成するには、locale をすべて**同じ 1 つの**コマンドに並べ、既定言語を先頭にします：`yarn build --locale zh-Hans --locale en`（→ `build/` が中国語ルート＋`build/en/`）。全 18 言語を生成するなら `yarn build` をそのまま実行します（自動分割＋sitemap 結合）。

ビルド完了後の `build/` は、任意の静的サーバーにデプロイできる成果物です。ローカルでは `yarn serve` でプレビューできます。

> ビルド前の pre フックは `scripts/generate.mjs` を自動実行します：antd の静的スタイル、5000+ のプロンプト詳細ページのシェル、コミュニティスナップショットなどを生成します。初回ビルドが遅いのは正常な動作です。

## Vercel デプロイ

下のボタンから Vercel にワンクリックでデプロイできます：

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **注意**：Vercel の無料プランではメモリ不足のエラーが発生することがあります。単一言語のデプロイに変更してください——プロジェクトの **Settings → Build & Deployment → Build Command** で **Override** をクリックし、単一言語のコマンドに変更します（中国語 `yarn build --locale zh-Hans`、ポルトガル語 `yarn build --locale pt`、他の言語も同様）。
>
> 今後ワンクリックでアップストリームに追従したい場合は、新規リポジトリではなく Fork を使ってください。詳しくは[同期更新をオンにする](./sync-updates)をご覧ください。

## Cloudflare Pages デプロイ

まず 👉 [本プロジェクトを Fork](https://github.com/rockbenben/ChatGPT-Shortcut/fork) し、以下の手順でデプロイします：

1. [Pages 作成ページ](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages)を開き、**Connect to Git** を選択します。Create a Worker のページに飛んだ場合、Pages の入口は下部の **Get started** です
2. 先ほど Fork したリポジトリを紐付けます
3. ビルドを設定します：
   - **Build command**：`yarn build --locale zh-Hans`（デプロイする言語に合わせて locale を変更。ポルトガル語は `yarn build --locale pt`）
   - **Output directory**：`build`
   - **Environment variables**：`YARN_VERSION` = `1.22.22`
4. **デプロイ**をクリックし、Cloudflare Pages のビルド完了を待ちます

> **`YARN_VERSION` は省略できません**：Cloudflare の v3 ビルドシステムは既定で Yarn 4.9.1 を使用し、v2 のように `yarn.lock` からバージョンを推測しなくなりました。本リポジトリは Yarn Classic の v1 lockfile なので、バージョンを固定しないと Yarn 4 に切り替えられてしまいます。Node は設定不要です——v3 の既定は 22.16.0 で、本プロジェクトが要求する 22.12 以上を満たしています。

以降は新しいコードを push するたびに、自動的にビルドとデプロイが実行されます。

## Docker デプロイ

1 行のコマンドでデプロイできます：

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

または `docker-compose` を使用します：

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

イメージは GitHub でのリリース時にビルド・push され、amd64 と arm64 の両方をサポートします。`latest` は正式版に合わせて更新されます。本リポジトリのルートで直接ビルドすることもできます：

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## 関連ドキュメント

- [設定とカスタマイズ](./configuration) - サイトタイトル、プロンプト、バックエンドの変更
- [オフラインデプロイ版](./offline) - 外部ネットワークのない環境向けのオフライン方案
- [同期更新をオンにする](./sync-updates) - fork をアップストリームに追従させる
