# KAGRA GARAGE Website — Vercel Deploy Guide (v3.9)

## 1. Vercel にプロジェクトをインポート

1. [Vercel](https://vercel.com) にログイン
2. **Add New → Project**
3. Git リポジトリを接続（または `kagra-garage-website` フォルダを Import）
4. **Framework Preset:** Next.js

## 2. 環境変数（必須）

| 変数 | 例 | 説明 |
|------|-----|------|
| `NEXT_PUBLIC_KAGRA_API_URL` | `https://api.example.com` | 公開アクセス可能な KAGRA API URL |
| `NEXT_PUBLIC_LINE_URL` | `https://lin.ee/qfnZC3o` | LINE 公式 URL |
| `NEXT_PUBLIC_SITE_URL` | `https://kagra-garage.vercel.app` | SEO / OGP / sitemap 用 |

> **重要:** Vercel では `localhost:8502` は使えません。API は別途公開ホスト（VPS / Cloudflare Tunnel / Railway 等）が必要です。

## 3. デプロイ

```bash
npm run build   # ローカルで事前確認
```

Vercel が自動で `npm run build` を実行します。

## 4. KAGRA SYSTEM API 側（CORS）

Website のドメインを API の CORS 許可リストに追加してください。

環境変数 `WEBSITE_CORS_ORIGINS` に Vercel URL をカンマ区切りで設定:

```
WEBSITE_CORS_ORIGINS=https://kagra-garage.vercel.app,https://www.kagra-garage.com
```

## 5. API 未接続時

在庫・販売実績ページは「現在在庫情報を取得できません」と表示し、**サイト全体は落ちません**。

## 6. ローカル開発

```bash
cp .env.example .env.local
npm run dev
```

KAGRA SYSTEM API を別ターミナルで起動:

```bash
py -m uvicorn api.website_api:app --host 127.0.0.1 --port 8502 --reload
```
