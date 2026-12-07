export const PIXI_VERSION = "8.23.0";

export function generateReadme(assetName: string): string {
  return `# PixFlux 粒子作品

這份 ZIP 包含 React 元件、效果設定、原圖，以及 PixFlux Lab 使用的共用粒子引擎。
圖片取樣、動畫、互動與渲染都在瀏覽器內執行，無須 PixFlux 服務、帳號、API、資料庫、Tailwind 或 Zustand。

## 安裝

使用既有的 React + TypeScript 專案（React 18 或 19），並安裝指定版本的 PixiJS。以下指令擇一執行：

\`\`\`bash
# npm
npm install pixi.js@${PIXI_VERSION}

# pnpm
pnpm add pixi.js@${PIXI_VERSION}

# yarn
yarn add pixi.js@${PIXI_VERSION}

# bun
bun add pixi.js@${PIXI_VERSION}
\`\`\`

請保留套件鎖定檔。PixiJS 的 ParticleContainer API 可能隨版本改變。

## Next.js App Router

1. 將 \`components/pixflux/\` 複製至專案的 \`components/pixflux/\`；若專案使用 \`src/\`，則放至 \`src/components/pixflux/\`。
2. 將 \`public/pixflux/${assetName}\` 複製至專案的相同路徑。
3. 參考 \`example-next.tsx\`，將元件用法放入頁面。
4. 範例的 \`@/*\` 須對應專案根目錄，或使用 \`src/\` 時的來源目錄；請依專案設定調整 import。
5. 執行專案的開發伺服器與正式建置。

ParticleImage 已宣告 \`"use client"\`，並在 Effect 中初始化 PixiJS。
可直接從 Server Component 引用，頁面本身不必加上 Client 指令。

## 一般 React / Vite

1. 將 \`components/pixflux/\` 複製至 \`src/components/pixflux/\`。
2. 將 \`public/pixflux/\` 複製至 Vite 專案的相同路徑。
3. 參考 \`example.tsx\` 作為 \`src/App.tsx\`，或依元件位置調整相對 import。
4. 執行專案的開發伺服器與正式建置。

Runtime 不依賴 Next.js API。若網站部署在子路徑，圖片網址也須包含該路徑，例如 \`/my-site/pixflux/${assetName}\`。

## 元件參數

| Prop | 型別 | 用途 |
|---|---|---|
| src | string | 本機或允許 CORS 的圖片網址 |
| config | ParticleConfig（選填） | 粒子、動畫、互動、畫布與效能設定 |
| alt | string（選填） | 無障礙描述與備援圖片文字 |
| className | string（選填） | 容器的 CSS class |
| style | React.CSSProperties（選填） | 容器尺寸與行內樣式 |
| paused | boolean（選填） | 暫停播放 |
| replayKey | number（選填） | 改變此值以重新播放 |
| onStats | function（選填） | 接收低頻的粒子數與效能資訊 |

元件已提供預設寬度與畫布比例，不需要額外 CSS 框架或字體。
可修改 \`config.ts\` 調整效果；保留相同 \`seed\` 可維持一致的初始粒子分布。

## 設定與單位

- Density、Opacity 與標準化強度：0–1。
- 粒子大小、互動半徑、振幅與隨機偏移：CSS px。
- 動畫時間：秒；漂浮／波浪速度：弧度／秒；波浪頻率：圖片範圍內的週期數。
- Assemble 與 Dispersion 各自計時，啟用發散不會重播進場或重設其他動畫；重播會重啟整體時間軸。
- Recovery Strength 控制彈簧復原，Damping 降低殘留速度。
- \`canvas.transparent\` 控制實際作品的透明背景；編輯器棋盤格不會匯出。
- 圖片放入畫布時保留原始比例，\`imageScale\` 調整圖片縮放。
- Runtime 會將無效或超出範圍的值修正至安全範圍，詳細限制見 \`default-config.ts\`。
- 粒子數有上限，觸控裝置可能採用較低上限；流暢度取決於裝置與設定。

## 無障礙、圖片與資源釋放

元件遵循系統的減少動態偏好，頁面或畫布不可見時會暫停。
請提供適合的 alt 描述；圖片載入中或渲染失敗時會顯示靜態原圖。
滑鼠、觸控筆與觸控均使用 Pointer Events；全螢幕控制由整合端自行提供。
元件卸載時會釋放自己建立的 GPU 資源、觀察器與事件。

附帶圖片保留原始格式與 Alpha。遠端圖片伺服器必須允許 CORS，才能進行 Canvas 像素取樣。
支援 PNG、JPEG、WebP，不提供自動去背。

## 同時使用多個作品

圖片檔名包含唯一識別碼，避免複製素材時覆蓋同名檔案。
每份匯出都有自己的 \`config.ts\`；使用多個作品時，請將元件資料夾分別命名，例如 \`components/rose/\` 與 \`components/wave/\`，並調整範例的 import。

## 檔案內容

- \`components/pixflux/\`：完整 React 元件與 TypeScript 粒子引擎。
- \`components/pixflux/config.ts\`：目前作品的效果設定。
- \`public/pixflux/${assetName}\`：原始圖片。
- \`example.tsx\`：使用相對 import 的一般 React 範例。
- \`example-next.tsx\`：使用 @ 路徑別名的 Next.js 範例。

請將這些原始碼整合至既有專案；ZIP 本身不是可直接啟動的獨立網站。
`;
}
