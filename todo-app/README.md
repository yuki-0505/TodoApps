# シンプル ToDo アプリ

Next.js (App Router) + TypeScript + Tailwind CSS で作った、日本語UIのシンプルなToDoアプリです。

## 機能

- タスクの追加
- 完了チェック（チェックすると取り消し線がつきます）
- タスクの削除
- ブラウザの `localStorage` にタスクを自動保存（再読み込みしても消えません）

## セットアップ

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開くと確認できます。

## Vercelへのデプロイ

このプロジェクトは追加設定なしでVercelにデプロイできる標準的なNext.js構成です。

1. このリポジトリをGitHub等にpush
2. [Vercel](https://vercel.com/new) でリポジトリをインポート（ルートディレクトリとして `todo-app` を指定）
3. フレームワークは自動で "Next.js" と検出されるので、そのままデプロイ

CLIから直接デプロイする場合:

```bash
npx vercel
```

## 技術スタック

- [Next.js](https://nextjs.org)（App Router）
- TypeScript
- Tailwind CSS
