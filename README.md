# PixFlux Lab

**Pixels in motion.** 互動式影像粒子實驗室。

將圖片轉為互動式 2D 粒子動畫，並匯出可獨立使用的 React / Next.js 原始碼。

## 功能

| 項目 | 內容 |
|---|---|
| 圖片 | PNG、JPG、WebP 上傳與替換，保留色彩與透明度 |
| 粒子 | 大小、密度、形狀、色彩、透明度與位置偏移 |
| 動畫 | 漂浮、發散聚合、進場組合、波浪 |
| 互動 | 游標排斥、吸引與平滑復原 |
| 預覽 | 播放、暫停、重播、重設、全螢幕、畫布背景設定 |
| 匯出 | Runtime、設定、原圖、React / Next.js 範例與 README |
| 介面 | 淡米黃與玫瑰粉，固定淺色主題，支援行動版 |

- 圖片在瀏覽器內處理，不會上傳。
- 圖片上限：15 MB、4,000 萬像素；取樣長邊最多 512 px。
- 重新整理會清除編輯內容，請先匯出。
- 不提供去背、帳號或雲端專案儲存。

## 啟動

| 環境 | 版本 |
|---|---|
| Node.js | 22.13+ |
| pnpm | 11.8.0 |
| PixiJS | 8.23.0 |

```bash
pnpm install
pnpm dev
```

| 路由 | 頁面 |
|---|---|
| `/` | 首頁與互動展示 |
| `/editor` | 圖片、效果設定、即時預覽與匯出 |
| `/docs` | 操作與整合文件 |

## 專案目錄

| 路徑 | 用途 |
|---|---|
| `app/` | 頁面、Layout 與全域樣式 |
| `app/**/_components/` | 各頁專用元件 |
| `components/` | 共用 UI、Header 與 Footer |
| `public/presets/` | 範例素材 |
| `features/editor/` | Zustand、素材驗證與 Presets |
| `features/exporter/` | 設定、範例、README 與 ZIP 產生器 |
| `runtime/` | 可獨立匯出的 React 元件與粒子引擎 |
| `scripts/` | 開發、匯出模板與範例素材生成 |
| `docs/` | 專案規格 |

- `app/globals.css`：全站色彩與字體設定。
- Runtime 依賴 React 與 PixiJS，不依賴編輯器 UI 或 Zustand。
- 開發與建置會自動同步 Runtime 模板。
- 請勿手動修改 `features/exporter/generated/runtime-sources.ts`。

## 常用指令

| 指令 | 用途 |
|---|---|
| `pnpm dev` | 啟動開發伺服器並監聽 Runtime 變更 |
| `pnpm build` | 同步模板並建置正式版本 |
| `pnpm start` | 啟動正式版本 |
| `pnpm lint` | ESLint 檢查 |
| `pnpm typecheck` | TypeScript 檢查 |
| `node scripts/generate-demo-assets.mjs` | 重建範例圖片 |

## 匯出整合

1. 解壓 ZIP。
2. 將 `components/pixflux/` 放入目標專案的元件目錄。
3. 將 `public/pixflux/` 放入目標專案的公開目錄。
4. 安裝 `pixi.js@8.23.0`。
5. 使用隨附範例，保留實際素材檔名。

| 檔案 | 用途 |
|---|---|
| `example-next.tsx` | Next.js 使用範例 |
| `example.tsx` | 一般 React 使用範例 |
| `components/pixflux/config.ts` | 匯出的效果設定 |
| `README.md` | 繁體中文安裝與整合說明 |

- 元件無須 Tailwind，預設提供寬度與畫布比例。
- 請透過 `alt` 提供作品描述。
- 支援觸控、Reduced Motion 與背景暫停。
- 外部圖片網址需允許 CORS。

## 部署設定

| Vercel 設定 | 值 |
|---|---|
| Framework | Next.js |
| Root Directory | 專案根目錄 |
| Install Command | `pnpm install --frozen-lockfile` |
| Build Command | `pnpm build` |
| 環境變數 | 無須設定 |

## 相關文件

- [專案規格](docs/PixFlux-Lab-Specification-v1.7.md)
