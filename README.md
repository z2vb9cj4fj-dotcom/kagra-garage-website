# KAGRA GARAGE Official Website v1.3

旧車・絶版車専門店 **KAGRA GARAGE** の公式ホームページ。

## 技術スタック

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Vercel デプロイ対応

## ページ構成

| パス | 内容 |
|------|------|
| `/` | TOP（Hero・特徴・最新在庫3台） |
| `/inventory` | 在庫一覧（available / reserved） |
| `/inventory/[id]` | 車両詳細 |
| `/buyback` | 買取 |
| `/about` | 事業紹介 |
| `/contact` | お問い合わせ |

## 在庫データ

在庫は `src/lib/api/inventory.ts` 経由でのみ取得します。コンポーネントに直接データを書きません。

現段階は仮データ。将来 KAGRA SYSTEM API 連携時:

```env
KAGRA_SYSTEM_API_URL=https://your-api.example.com
```

## セットアップ

```bash
npm install
cp .env.example .env.local   # 任意
npm run dev
```

## ビルド確認

```bash
npm run build
npm run start
```

## ファイル構成

```
src/types/vehicle.ts      # Vehicle 型定義
src/lib/api/inventory.ts  # getInventory / getAvailableVehicles 等
public/images/hero-z1.jpg # Hero 背景
```

© 2026 KAGRA GARAGE
