# Sunrise Web

**Sunrise CMSとAPI連携する、ヘッドレスCMS連携型Webサイト**

[公開サイトを見る](https://sunrise-web-one.vercel.app/) · [GitHubリポジトリ](https://github.com/ryu929ful/sunrise-web) · [Sunrise CMS](https://github.com/ryu929ful/sunrise-cms)

## 概要

Sunrise Webは、別アプリケーションとして開発した **Sunrise CMS** で管理するコンテンツを取得・表示する、Next.js製のWebサイトです。

CMSの管理画面と公開サイトを分離し、APIを通じて記事・制作実績などのコンテンツを表示する構成を個人開発で実装しました。コンテンツの更新と公開サイトの表示を分担させることで、ヘッドレスCMSの基本的な仕組みを実践しています。

## 主な画面・機能

| 画面 | 内容 |
| --- | --- |
| Home | サイトのトップページ。主要コンテンツと自己紹介を掲載 |
| Works | Sunrise CMSで管理する制作実績を表示 |
| Articles | Sunrise CMSで管理する記事を表示 |
| About | 自己紹介と使用技術を紹介 |

- **CMSとのAPI連携**：Sunrise CMSから取得したコンテンツを画面に反映
- **リッチテキスト表示**：CMS側でLexicalを使って作成した記事本文を閲覧用に表示
- **レスポンシブデザイン**：PC・タブレット・スマートフォンの画面幅に合わせたレイアウト
- **コンポーネント設計**：ヘッダー、フッター、各ページの表示要素を再利用可能な単位に分割
- **画像表示**：Next.jsの画像機能を使い、CMSから参照するメディアを表示

## 技術スタック

| 分野 | 技術 |
| --- | --- |
| フレームワーク | Next.js 16（App Router） |
| UI | React 19 / TypeScript |
| スタイリング | Tailwind CSS 4 / MUI / Emotion |
| リッチテキスト表示 | Lexical |
| コンテンツ取得 | Sunrise CMSのAPI |
| デプロイ | Vercel |

※ バージョンは公開リポジトリの `package.json` を確認した時点のものです。

## システム構成

```mermaid
flowchart LR
    A[管理者] --> B[Sunrise CMS]
    B --> C[(Supabase / PostgreSQL)]
    B --> D[Supabase Storage]
    E[閲覧者] --> F[Sunrise Web / Next.js]
    F -->|APIからコンテンツを取得| B
    F -->|画像を表示| D
```

Sunrise Webは公開側のアプリケーションです。コンテンツ管理・データ保存はSunrise CMS側で行い、Sunrise WebはAPI経由で情報を取得して表示します。Sunrise Web自体にはPrismaやDBの管理機能を持たせていません。

## ディレクトリ構成（主な部分）

```text
sunrise-web/
├── app/                 # App Routerのページ・レイアウト
├── components/          # 共通UIコンポーネント
├── lib/
│   └── api/             # CMSとのAPI連携処理
├── public/
│   └── images/          # 静的画像
├── types/               # TypeScriptの型定義
├── next.config.ts       # Next.js設定
└── package.json
```

## ローカルでの起動

### 1. リポジトリを取得

```bash
git clone https://github.com/ryu929ful/sunrise-web.git
cd sunrise-web
npm install
```

### 2. 環境変数を設定

プロジェクト直下に `.env.local` を作成し、接続先のSunrise CMSを指定します。

```env
CMS_API_URL=http://localhost:3000
```

`CMS_API_URL` はCMS側の起動先URLに合わせて変更してください。公開環境では、デプロイ先の環境変数にもCMSのURLを設定します。

### 3. 開発サーバーを起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

> Sunrise CMSも同じPCで起動する場合、**両アプリでポート3000を同時に使うことはできません**。例えばCMSを3001で起動し、`CMS_API_URL=http://localhost:3001` に変更してください。CMS側の認証設定によってはAPIの利用設定も必要です。

## 実装で意識したこと

### 管理画面と公開画面の分離

記事や制作実績の更新処理をCMS側に集約し、公開サイトではコンテンツの取得・表示に責務を絞りました。複数のアプリケーションがAPIを介して連携する構成を学ぶことが目的です。

### コンテンツとUIの分離

記事・制作実績などのコンテンツを固定のJSXに埋め込まず、CMSのデータから表示する構成にしました。

### レスポンシブ対応

画面幅に応じてカラム数・余白・画像の表示サイズを調整し、モバイルとデスクトップの双方で閲覧しやすいレイアウトを意識しました。

## 今後の改善予定

- 主要画面・API取得処理に対する自動テストの追加
- 読み込み中・取得エラー時の表示の統一
- アクセシビリティ・パフォーマンスの検証
- READMEへのスクリーンショット追加

## 関連プロジェクト

**[Sunrise CMS](https://github.com/ryu929ful/sunrise-cms)**：記事、制作実績、カテゴリ、タグ、画像などを管理する個人開発のヘッドレスCMS。Next.js / TypeScript / Prisma / Supabaseなどを使用。

---

本プロジェクトは、Next.jsとAPI連携型CMSの設計・実装を学ぶために制作した個人開発作品です。
