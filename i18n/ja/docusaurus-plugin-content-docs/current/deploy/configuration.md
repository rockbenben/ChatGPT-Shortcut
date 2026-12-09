---
sidebar_label: 設定とカスタマイズ
title: AI Short 設定とカスタマイズ｜タイトル・プロンプト・カスタムバックエンド
description: AI Short をカスタマイズ——サイトのタイトルと説明の変更、ホームページのプロンプト追加、カスタムバックエンドの接続。ビルド生成物と API モジュール構造の説明も掲載。
---

# 設定とカスタマイズ

AI Short はオープンソースなので、サイト名、説明、プロンプト、バックエンドなどを自由に変更できます。

## サイトのタイトルと説明

`docusaurus.config.js` を編集します：

- `title` / `tagline`：サイト全体のタイトルとサブタイトル
- `url` / `baseUrl`：デプロイ先のアドレス
- `i18n`：言語と既定言語

ホームの SEO タイトル、説明、キャッチコピーは `src/data/constants.tsx`（`TITLE`、`DESCRIPTION`、`SLOGAN`、`SITE_NAME` など）にあります。

## 使用説明と紹介

`docs/` ディレクトリ内の該当ファイルを変更します。他言語の翻訳は `i18n/<locale>/docusaurus-plugin-content-docs/current/` にあります。サイドバー構造は `sidebars.js` です。

## ホームページのプロンプト

ソースデータは `src/data/prompt.json` にあります——配列で、各オブジェクトは `zh` / `en` / `ja` などの言語コードをキーに、すべての言語版を保持します。新しいプロンプトを追加するときの形式は次のとおりです：

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- `tags` の値は `src/data/tags.tsx` を参照してください。タグを追加する場合は、18 言語分の翻訳（`i18n/<locale>/code.json`）も併せて追加する必要があります
- `website` は出典リンクです。ない場合は `null` を設定します
- `weight` は並べ替えの重みです。ホームの既定順序は `src/data/constants.tsx` の `ALL_IDS` にも影響されます

編集後は `python CodeUpdateHandler.py` を実行します。スクリプトは次の処理を行います：

1. 言語ごとに分割して `src/data/prompt_<locale>.json` を生成
2. プロンプトごと、言語ごとに `src/data/cards/<id>_<locale>.json` を生成（関連するおすすめ、meta タイトル／説明、FAQ、公開日時を含む）
3. `src/data/default/` 配下に既定のコレクション／その他カード集合を生成
4. OpenCC で簡体字／繁体字変換を実行
5. 各言語のホームラッパーファイル `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` を生成（既定言語は `src/pages/index.tsx` を直接使用）

![データパイプライン：マスターデータ prompt.json を python CodeUpdateHandler.py が言語ごとに分割し、各言語の prompt ファイルと各 id のカード JSON を生成、さらに OpenCC で簡体字・繁体字変換を行う](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` は各プロンプトの SEO タイトル／説明の編集ソース、`src/data/meta_faqs.json` は詳細ページ FAQ の編集ソースです。どちらも `CodeUpdateHandler.py` によって言語ごとに該当カードへ埋め込まれます。

> **注意**：`id` は 500 以上に設定し、既存のプロンプトやコミュニティ内容の ID と衝突しないようにすることをおすすめします。`CodeUpdateHandler.py` がカードデータを生成し、詳細ページのシェルは `scripts/genPromptPages.mjs` が生成します——どちらも pre フックで `scripts/generate.mjs` を通じて自動実行されるため、ページファイルを手動で作成する必要はありません。カスタムプロンプトには既定で厳選メタ説明とコメントデータがありません。

## ビルド時に生成されるもの

以下のファイルはスクリプトが生成するもので、**手動で編集しないでください**（多くは `.gitignore` にも含まれています）：

| 生成物 | 生成スクリプト |
| --- | --- |
| `src/css/antd.dark.css`（明暗 2 セットの antd スタイル） | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` と各言語のシェル | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json`（コミュニティの初期表示スナップショット） | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/`（コミュニティ全量コーパス、デプロイブランチのみ） | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` の同一オリジン分割ファイル | `plugin-community-shards.js`（`postBuild`） |

`scripts/generate.mjs` は唯一のオーケストレーション入口です：`prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` はいずれも `node scripts/generate.mjs [--prod]` を実行するだけです。スクリプトは現在のブランチに存在しない生成器をスキップするため、同じコードが `speed` / `main` / `offline` の各ブランチで使えます。開発時はコミュニティスナップショットが既定で空のスタブを書き込み（ネットワーク接続なし）、`--prod` のときだけ実データを取得します。

## カスタムバックエンド

プロジェクトは既定で共有バックエンドに接続します（ログイン、コレクション、コミュニティ、コメント、デバイス間同期などの機能がこれに依存します）。`src/api` に完全なインターフェース契約の参考例があります。バックエンドサービス自体はオープンソース化されていません。**バックエンド付きのフルセルフデプロイ**が必要な場合は、[デプロイ形態を選ぶ](../deploy#デプロイ形態を選ぶ)を参照してください。

API モジュール構造：

```
src/api/
├── index.ts        # 統一エクスポート入口
├── config.ts       # API URL 設定
├── client.ts       # Axios クライアント（認証インターセプター付き）
├── token.ts        # token の読み書き（axios から独立し、メインバンドルへの axios 混入を回避）
├── auth.ts         # 認証 API（ログイン／登録／OAuth／パスワードレス）
├── user.ts         # ユーザー情報
├── prompts.ts      # プロンプト CRUD＋検索＋投票
├── favorites.ts    # コレクションの差分更新
├── myspace.ts      # マイスペースデータ（中核データソース）
├── comments.ts     # コメントシステム
├── homepage.ts     # ホームのカードデータ（すべて静的 JSON を読み、バックエンドを経由しない）
└── sessionCache.ts # ログアウト時に消すローカル痕跡（3 つのログアウト経路で共用）
```

キャッシュ機構：API データは `lscache` と ETag を組み合わせてインテリジェントにキャッシュします——サーバーが 304 Not Modified を返した場合はローカルキャッシュをそのまま再利用し、データ転送を削減します。ホームのプロンプトデータは言語ごとに静的 JSON としてパッケージされ、バックエンドを経由しません。

## テーマとスタイル

- Ant Design のテーマ token は `src/theme/antdTokens.mjs` にあり、`src/theme/Root.tsx`（実行時の `ConfigProvider`）と `scripts/genAntdCss.mjs`（ビルド時の静的抽出）が共用します
- サイトレベルの CSS 変数と明暗 2 セットの色は `src/css/custom.css`
- token やコンポーネントの使い方を変更したら、`node scripts/genAntdCss.mjs --force` を実行してスタイルを強制的に再生成し、`yarn start` でプレビューします
