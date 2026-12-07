# PixFlux Lab｜專案企畫暨技術架構

**Pixels in motion.**

版本：v1.7 開發規格｜2026-12-08

## 01｜專案企劃

| 項目 | 內容 |
|---|---|
| 專案名稱 | PixFlux Lab（Pixel + Flux + Laboratory） |
| 中文副標題 | 互動式影像粒子實驗室 |
| 英文副標題 | Interactive Particle Playground |
| GitHub Repository | `pixflux-lab` |
| 網站網址 | `https://pixflux-lab.vercel.app/` |
| 作品類型 | Web-based Interactive Visual Authoring Tool |
| 開發模式 | Client-side Processing |
| 輸出形式 | React / Next.js 原始碼（ZIP） |

### 1.1 專案背景與動機

互動式粒子動畫經常應用於網頁主視覺、品牌形象網站、數位藝術及互動式作品集，透過影像的解構、重組與動態變化，創造不同於靜態圖片的視覺體驗。然而，製作此類效果需要圖片處理、粒子系統、物理運算、動畫渲染與前端開發等知識，並耗費時間反覆調整與測試。

PixFlux Lab 將上述技術整合為視覺化創作工具，讓使用者透過圖片上傳、參數調整、即時預覽與互動測試，快速建立具有個人風格的粒子動畫，並匯出可獨立運行的網頁元件。

### 1.2 核心概念

以 2D 影像粒子化為核心。使用者上傳圖片後，系統透過像素取樣重新組成大量粒子，保留原始影像色彩、輪廓與透明度，並賦予粒子自然動態與互動行為。使用者自由調整視覺屬性、動畫效果和互動參數，最終匯出 React / Next.js 原始碼，整合至自己的網站。

**Upload → Generate → Customize → Interact → Export**

### 1.3 專案目標

- 降低互動式粒子動畫的技術門檻，提供直覺的視覺編輯方式。
- 提升創作效率，減少從零開發與反覆測試的時間。
- 提供多種粒子樣式、動態與互動效果的組合自由度。
- 建立可移植性：匯出完整、可修改且不依賴原平台的元件。
- 建立模組化粒子引擎，提升維護性與擴充性。

### 1.4 目標使用者

| 使用者 | 使用需求 |
|---|---|
| 前端開發者 | 快速製作網站 Hero、互動圖片與粒子動畫 |
| 網頁設計師 | 探索視覺效果並交付可整合的原始碼 |
| 互動設計師 | 測試輸入、粒子回饋與動態行為 |
| 數位藝術創作者 | 將靜態影像轉為互動式生成視覺 |

### 1.5 產品特色與範圍

- 視覺化創作：不需要自行撰寫粒子演算法即可調整效果。
- 即時互動：粒子可自動播放動畫並回應滑鼠移動及觸控。
- 原始碼可移植：下載完整元件、引擎、設定與圖片，而非嵌入第三方服務。
- 本機處理：圖片讀取、取樣、渲染與 ZIP 匯出均在瀏覽器完成。

**已定案不做：** 3D、視角旋轉、AI、去背、會員系統、資料庫（Neon / Supabase）、雲端圖片儲存、iframe 嵌入及獨立後端。第一版僅提供 React / Next.js 原始碼匯出。介面採米白底色、玫瑰粉強調色的 Light Mode，不開發 Dark Mode。

### 1.6 預期成果

完成可公開使用的互動式影像粒子生成網站，以及可獨立運行的 2D Particle Engine。編輯器與匯出元件共用核心，確保初始粒子分布、動畫及互動規則一致。

## 02｜產品功能規格

### 2.1 使用者流程

```mermaid
flowchart LR
    A[Upload] --> B[Generate]
    B --> C[Customize]
    C --> D[Interact]
    D --> E[Export]
    D --> C
```

無須註冊或登入。上傳圖片後即可編輯，反覆調整與測試，再下載原始碼。

### 2.2 網站路由與編輯器

| Route | 功能 |
|---|---|
| `/` | Landing Page：介紹、動態展示、進入編輯器 |
| `/editor` | 圖片上傳、參數設定、即時預覽、匯出 |
| `/docs` | 安裝、元件整合、參數與使用文件 |

網站分享圖片使用 `app/opengraph-image.png`，替代文字由同名 `.alt.txt` 提供；根 Layout 的 `metadataBase` 設為 `https://pixflux-lab.vercel.app`，避免分享圖片產生本機網址。

編輯器採三欄配置：左側圖片素材／Presets（預設樣式），中央粒子畫布／播放、暫停、重播、全螢幕預覽，右側粒子、動畫、互動與畫布設定。頂部提供使用文件與 Export Code。小於 1024 px 時，即時預覽以 240 px 高度固定於捲動區上方，保留播放工具列，隱藏預覽標題與效能列；素材／Presets 與效果設定在預覽下方透過「素材」「設定」按鈕切換。預覽隨 Header 的顯示狀態調整頂端位置。

### 2.3 Image Processing｜圖片處理

| 功能 | 說明 |
|---|---|
| Upload / Drag & Drop | 支援 PNG、JPG、WebP，可拖曳上傳 |
| Replace Image | 替換目前圖片並重新取樣 |
| Image Sampling | 讀取 RGBA 像素並取樣 |
| Alpha Detection | 排除完全透明像素，保留部分透明度 |
| Aspect Ratio | 保留原始圖片比例 |
| Image Scaling | 調整圖片在畫布中的顯示比例 |

第一版不提供自動去背；透明背景效果須使用本身具 Alpha 的素材，例如透明 PNG。

上傳檔案最多 15 MB、4,000 萬像素；取樣長邊最多 512 px。圖片在瀏覽器內處理，重新整理不保留編輯內容。

### 2.4 Particle Styling｜粒子樣式

| 參數 | 說明 | 建議預設 |
|---|---|---|
| Point Size | 粒子直徑（CSS px） | 2 px |
| Density | 取樣密度（0–1） | 0.8 |
| Shape | 圓形／方形 | Circle |
| Color Mode | 原色／單色／漸層 | Original |
| Solid Style | 單色模式下可選純單色／單色灰階；後者依原圖明暗呈現所選顏色的深淺 | Flat |
| Opacity | 全域透明度乘上原始 Alpha | 1 |
| Jitter | 位置隨機偏移（px） | 0 |
| Background | 透明／指定顏色 | Transparent |

### 2.5 Particle Animation｜自然動態

| 效果 | 行為 | 主要參數 |
|---|---|---|
| Floating | 粒子在原始位置附近漂浮 | Speed、Amplitude |
| Dispersion | 粒子向外散開後聚合 | Strength、Duration、Loop |
| Assemble | 粒子從分散位置組成圖片，可用於進場 | Duration |
| Wave | 依時間、位置與相位週期起伏 | Speed、Amplitude、Frequency |

預設啟用 Floating（Speed 0.7、Amplitude 6 px）與 Assemble（1.5 秒）。Dispersion 預設關閉，Strength 0.5、Duration 4 秒、Loop 開啟；Wave 預設關閉，Speed 1、Amplitude 15 px、Frequency 2。

各效果可個別啟停。Floating 與 Wave 可疊加；Dispersion 作為週期性的較大位移；Assemble 作為獨立進場動畫。Assemble 與 Dispersion 各自記錄啟用時間，不重設其他動畫的進度。啟用 Dispersion 時保留粒子當前位置，由物理系統逐漸跟隨新週期；啟用 Assemble 本身會重新套用固定 Seed 的分散起點。「重播」或重新生成粒子會共同重啟整體時間軸。

### 2.6 Particle Interaction｜互動行為

| 功能 | 說明 |
|---|---|
| Repulsion | 滑鼠靠近時，附近粒子向外散開 |
| Attraction | 粒子向滑鼠位置聚集 |
| Recovery | 互動結束後，以彈簧與阻尼逐漸復原 |

| 參數 | 建議預設 |
|---|---|
| Interaction Mode | Repel（None / Repel / Attract） |
| Interaction Radius | 100 px |
| Interaction Force | 0.5 |
| Recovery Strength | 0.5 |
| Damping | 10 s⁻¹ |

動畫與互動為獨立系統，可同時運作。滑鼠離開時，粒子回到當前動畫所指定的目標位置，而非完全靜止。

### 2.7 Live Preview 與 Code Export

| 模組 | 功能 |
|---|---|
| Live Preview | 即時更新、播放／暫停、重播、重設、固定透明棋盤格底色、全螢幕、粒子數與 FPS；作品背景由 Canvas 設定 |
| Code Export | 預覽使用方式、複製使用範例、ZIP 下載、繁體中文 README 安裝文件 |
| Independent Runtime | 不依賴 PixFlux Lab 網站、API 或資料庫 |

Presets 提供 Default、Soft Float、Scatter、Wave；不做雲端專案儲存。

畫布預設為透明背景、4:3、圖片縮放 0.85；指定底色的初始值為 `#F7F5EF`。粒子上限預設 20,000、DPR 上限 2、Seed 為 100。套用 Preset 保留畫布及效能設定，重設則恢復完整預設值。

## 03｜技術架構

### 3.1 Technology Stack

| 分類 | 技術 | 用途 |
|---|---|---|
| Framework | Next.js App Router | 網站與編輯器 |
| Language | TypeScript | 核心邏輯與型別 |
| Styling / UI | Tailwind CSS、shadcn/ui | 編輯器介面 |
| UI Primitives | Base UI | 按鈕、選單等互動元件 |
| Icons | Tabler Icons | UI 圖示 |
| State | Zustand | 低頻編輯設定 |
| Image Processing | Canvas API | RGBA 取樣 |
| Rendering | PixiJS v8 | GPU 加速 2D 粒子渲染 |
| Physics | Custom TypeScript | 受力、速度、位置計算（CPU） |
| Animation Loop | PixiJS Ticker | 每幀更新 |
| UI Motion | Motion | 頁面、面板、導覽與 Header 動態 |
| Source Export | Build-time Source Templates | 共用原始碼打包 |
| ZIP | JSZip | 瀏覽器端 ZIP Blob |
| Tooling | pnpm、GitHub、Vercel | 套件、版本控制、部署 |

### 3.2 整體系統架構

```mermaid
flowchart TD
    U[User] --> UI[Editor UI]
    UI --> L[Image Loader]
    UI --> Z[Zustand Store]
    L --> S[Canvas Pixel Sampler]
    S --> G[Particle Generator]
    G --> P[Particle Data]
    Z --> A[Animation System]
    Z --> I[Interaction System]
    Z --> G
    Z --> R[PixiJS Renderer]
    U -->|Pointer Events| I
    P --> H[Physics System]
    A --> H
    I --> H
    H --> R
    R --> V[Live Preview]
    Z --> C[Config Generator]
    L --> F[Original Image Asset]
    T[Build-time Runtime Sources] --> X[JSZip Export]
    C --> X
    F --> X
    UI -->|Export| X
    X --> E[Independent React / Next.js Project]
```

| Layer | 職責 |
|---|---|
| Editor Layer | 圖片上傳、參數操作、預覽、匯出對話框 |
| State Layer | 記錄可序列化設定與編輯狀態 |
| Engine Layer | 圖片取樣、粒子生成、動畫、互動、物理及渲染 |
| Export Layer | 生成設定與使用範例、打包 Runtime 及圖片 |

### 3.3 共用 Runtime

```mermaid
flowchart TD
    Z[Editor: Zustand Store] --> W[ParticleImage React Wrapper]
    C[Export: Props / Config] --> W
    W --> E[Shared Particle Engine]
    E --> V[PixiJS Canvas]
    E --> T[Build-time Source Bundle]
    T --> B[Browser ZIP Export]
```

核心原則：Runtime 不得依賴 Zustand、shadcn/ui、Tailwind CSS 或 JSZip。編輯器與匯出元件共用 ParticleImage 與粒子引擎；設定來源不同，演算法一致。匯出端只需要 React 環境與指定的 PixiJS 版本。

## 04｜核心粒子引擎設計

### 4.1 圖片讀取與粒子生成

```mermaid
flowchart LR
    A[File / Image URL] --> B[Image Decode]
    B --> C[Canvas RGBA]
    C --> D[Sample + Alpha Filter]
    D --> E[Particle Data]
    E --> F[PixiJS]
```

1. Image Loader：上傳檔案以 Object URL 提供給 HTMLImageElement 解碼；同樣支援圖片 URL。
2. Pixel Sampler：繪製至離屏 Canvas，透過 getImageData() 取得 RGBA；限制取樣解析度。
3. Generator：依 Density 決定取樣間距／數量，過濾透明像素，設定粒子上限。
4. 固定 Seed：相同圖片、參數及取樣規則產生一致初始分布。
5. 正規化座標：原始位置以 0–1 表示，再映射至響應式畫布。

```ts
const canvas = document.createElement("canvas");
canvas.width = width;
canvas.height = height;
const ctx = canvas.getContext("2d");
if (!ctx) throw new Error("Canvas is unavailable");
ctx.drawImage(image, 0, 0, width, height);
const pixels = ctx.getImageData(0, 0, width, height).data;
// pixels[i..i+3] = R, G, B, A (0–255)
```

以本機或同源圖片為主；如果匯出元件接收跨來源 URL，該圖片來源必須允許 CORS，否則 Canvas 像素讀取可能失敗。

### 4.2 Particle Data Structure

```ts
export interface ParticleData {
  baseX: number; // normalized 0–1
  baseY: number;
  x: number;     // current canvas position
  y: number;
  vx: number;    // velocity
  vy: number;
  color: number; // packed RGB
  alpha: number; // normalized 0–1
  size: number;  // CSS px
  phase: number; // animation phase
  jitterX: number; // seeded pixel offsets
  jitterY: number;
  scatterX: number; // seeded intro offsets
  scatterY: number;
}
```

先以物件陣列實作，若物理運算或記憶體成為瓶頸，再改成 Float32Array 等 TypedArray。每幀粒子狀態由引擎自行管理，不進入 React State / Zustand。

### 4.3 Particle Physics｜粒子物理

不需要粒子間碰撞或剛體引擎。以單位質量近似，將總受力作為加速度：

- 復原力：F_return = k × (target − position)。距目標越遠，復原力越大。
- 滑鼠排斥：當 0 < d < R，F = S × (1 − d / R)，方向為從滑鼠指向粒子；超出範圍則為零。吸引效果反轉方向；d 接近 0 時須避免除零。
- 阻尼：F_damping = −c × velocity，降低速度與持續震盪。
- 每幀更新：v_next = v + a × Δt；p_next = p + v_next × Δt。

Δt 使用秒為單位；單幀累積時間限制為 50 ms，以 1/120 秒固定步長積分，避免不同更新率、背景分頁切換造成不穩定。復原係數為 `12 + recoveryStrength × 108`，指標受力將標準化 Force 乘上 9,000 後計算。

### 4.4 Animation System｜動畫系統

動畫系統計算粒子目標位置，物理系統以彈簧、阻尼等方式讓粒子移動至目標位置。

| 模式 | 運算規則 |
|---|---|
| Floating | x_target = x₀ + A sin(ωt + φ)；y_target = y₀ + A cos(ωt + φ) |
| Dispersion | 以圖片中心的徑向方向與週期進度計算偏移 |
| Assemble | 設定固定 Seed 的分散初始位置，再收斂至圖片目標位置 |
| Wave | 以時間、座標及相位計算週期位移 |

A 為振幅、ω 為角頻率、φ 為個別粒子相位。動畫與互動分開運算；復原位置應為當前動畫目標。

### 4.5 Rendering System｜PixiJS

| API | 用途 |
|---|---|
| Application | 非同步初始化渲染器、畫布及場景 |
| ParticleContainer / Particle | 大量粒子渲染 |
| Texture | 共用圓形或方形材質 |
| Ticker | 更新動畫與物理運算 |
| Renderer | GPU 繪製至畫布 |

```ts
const container = new ParticleContainer({
  dynamicProperties: {
    position: true,
    rotation: false,
    vertex: false,
    color: false,
  },
});
```

每幀主要更新位置；大小、顏色及其他靜態屬性變更時，依鎖定版本 API 更新資料並通知 Container（如 update()）。同形狀粒子共用 Texture，不為每個粒子建立獨立材質。ParticleContainer 相關 API 屬實驗性介面，須鎖定版本並實測相容性。

```mermaid
flowchart TD
    A[Ticker / Delta Time] --> B[Animation Target]
    B --> C[Pointer Forces]
    C --> D[Spring + Damping]
    D --> E[Update Velocity / Position]
    E --> F[Sync Pixi Particles]
    F --> G[GPU Render]
    G --> A
```

PixiJS 負責 GPU 渲染，第一版的物理模擬仍在 CPU 執行；若實測 CPU 瓶頸，再考慮 GPU-based Simulation。

## 05｜狀態管理與設定檔

### 5.1 狀態分工

| Zustand（低頻） | Particle Engine（高頻） |
|---|---|
| 圖片素材／編輯器狀態 | 粒子即時位置、速度、受力 |
| 粒子樣式、動畫與互動設定 | Pointer 座標及狀態 |
| 畫布、Presets、預覽控制 | Ticker 時間、PixiJS Instances |

Zustand 儲存可序列化的 Config 與本機圖片參照；引擎透過外部傳入的設定更新，不直接 import Zustand。

### 5.2 ParticleConfig｜統一設定結構

```ts
export interface ParticleConfig {
  version: 1;
  seed: number;
  particle: {
    size: number;
    density: number;
    shape: "circle" | "square";
    colorMode: "original" | "solid" | "gradient";
    solidStyle?: "flat" | "grayscale";
    color: string;
    gradientColors: [string, string];
    opacity: number;
    jitter: number;
  };
  animation: {
    floating: {
      enabled: boolean;
      speed: number;
      amplitude: number;
    };
    dispersion: {
      enabled: boolean;
      strength: number;
      duration: number;
      loop: boolean;
    };
    assemble: {
      enabled: boolean;
      duration: number;
    };
    wave: {
      enabled: boolean;
      speed: number;
      amplitude: number;
      frequency: number;
    };
  };
  interaction: {
    mode: "none" | "repel" | "attract";
    radius: number;
    force: number;
    recoveryStrength: number;
    damping: number;
  };
  canvas: {
    background: string;
    transparent: boolean;
    aspectRatio: number;
    imageScale: number;
  };
  performance: {
    maxParticles: number;
    maxDpr: number;
  };
}
```

Density、Opacity、標準化 Strength 為 0–1；Size、Radius、Amplitude、Jitter 使用 CSS px；Duration 使用秒。Speed、Frequency、Damping 的範圍與 UI 映射由 Runtime 設定與控制項定義。

### 5.3 參數更新策略

| 變化 | 引擎行為 |
|---|---|
| 更換圖片 | 重新取樣、生成粒子 |
| Density / Seed / Max Particles | 依既有取樣重建粒子並重啟時間軸 |
| Shape | 更新共用 Texture |
| Size / Color / Opacity | 更新對應屬性 |
| Animation / Interaction | 更新參數，不重建粒子 |
| Resize | 重新計算畫布映射 |
| Background | 更新背景顯示 |

不要在 Slider 每次變化時重新初始化 PixiJS Application。

## 06｜Code Export System

### 6.1 匯出流程

```mermaid
flowchart TD
    A[Export Code] --> B[Read Current Config]
    A --> C[Load Runtime Source Bundle]
    A --> D[Read Original Image File]
    B --> E[Generate config.ts]
    E --> Z[JSZip]
    C --> Z
    D --> Z
    R[README / Usage Example] --> Z
    Z --> F[ZIP Blob Download]
```

使用固定的 TypeScript Runtime 原始碼，不以 AI 生成程式。建置時以 `scripts/generate-export-template.mjs` 讀取根目錄 `runtime/` 實際原始碼，產生供瀏覽器打包的模板；`pnpm dev` 監聽 Runtime 原始碼變更，正式 build 也先同步生成模板。匯出時加入使用者 Config、圖片、範例、README，由 JSZip 產生 ZIP Blob 並下載。保留圖片原始格式、使用安全且唯一的檔名，並在範例中引用實際檔名。

### 6.2 匯出檔案結構

```text
pixflux-export.zip
├── components/
│   └── pixflux/
│       ├── ParticleImage.tsx
│       ├── config.ts
│       ├── types.ts
│       ├── default-config.ts
│       └── engine/
│           ├── ParticleEngine.ts
│           ├── image-loader.ts
│           ├── pixel-sampler.ts
│           ├── particle-generator.ts
│           ├── animation.ts
│           ├── interaction.ts
│           ├── physics.ts
│           ├── renderer.ts
│           └── utils/
│               ├── math.ts
│               ├── color.ts
│               └── random.ts
├── public/
│   └── pixflux/
│       └── source.png
├── example.tsx
├── example-next.tsx
└── README.md
```

範例中的 source.png 僅為示意，實際匯出須依原圖格式命名，並保留 Runtime 的所有傳遞依賴。多次匯出的素材應避免覆蓋同名檔案；可使用簡短唯一 ID。

### 6.3 使用者安裝與整合

將 `components/` 與 `public/` 中的內容放到使用者專案對應位置，安裝 PixiJS。匯出 README 以繁體中文說明安裝、React／Next.js 整合、元件參數與單位、無障礙、圖片限制及多作品用法，並指定 PixiJS 8.23.0；程式碼、檔名與參數名稱保留原文。

```bash
pnpm add pixi.js@8.23.0
```

```tsx
import ParticleImage from "@/components/pixflux/ParticleImage";
import { particleConfig } from "@/components/pixflux/config";

export default function Home() {
  return (
    <ParticleImage
      src="/pixflux/source.png"
      config={particleConfig}
      alt="Interactive particle artwork"
      className="w-full"
    />
  );
}
```

一般 React（例如 Vite）專案需依其路徑與靜態素材設定調整 import；README 提供不依賴 Next.js 特定 API 的範例。元件預設應有可用的寬度與 aspect-ratio，無須 Tailwind 才能顯示。

### 6.4 React Component API

```tsx
export interface ParticleImageProps {
  src: string;
  config?: ParticleConfig;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  paused?: boolean;
  replayKey?: number;
  onStats?: (stats: RuntimeStats) => void;
}
```

- `"use client"`；在 useEffect 中初始化 PixiJS Application（非同步 init）。
- 正確處理 React Strict Mode、非同步初始化取消、圖片切換競態。
- 監聽 ResizeObserver、Pointer Events，處理觸控及座標轉換。
- 接收新 Config 更新引擎，無須整體重新初始化。
- `paused` 控制暫停，改變 `replayKey` 會重播，`onStats` 回傳低頻粒子數與效能資訊；`RuntimeStats` 定義於 `runtime/types.ts`。
- 元件卸載時停止 Ticker、取消觀察及事件、清除 Texture、Application 與 Object URL（僅釋放本元件擁有的資源）。
- 提供載入／錯誤／無法啟用渲染器時的靜態圖片或適當提示。

### 6.5 原始碼一致性與相依性

編輯器與匯出內容從同一份 Runtime 取得核心原始碼，避免手動維護兩份粒子引擎。Runtime 只採相對路徑 import，避免依賴 `@/`、Next.js 特定工具、Zustand、shadcn/ui、Tailwind 或 JSZip。React 與鎖定版本的 PixiJS 是匯出元件的必要執行依賴。匯出內容提供 Next.js 與一般 React 的使用範例。

## 07｜專案目錄與開發

### 7.1 Repository Structure

```text
pixflux-lab/
├── app/
│   ├── _components/
│   │   └── HeroDemo.tsx
│   ├── docs/
│   │   ├── _components/
│   │   │   ├── CodeBlock.tsx
│   │   │   ├── DocsContent.tsx
│   │   │   ├── DocsNavigation.tsx
│   │   │   └── InstallCommand.tsx
│   │   └── page.tsx
│   ├── editor/
│   │   ├── _components/
│   │   │   ├── AssetPanel.tsx
│   │   │   ├── ExportDialog.tsx
│   │   │   ├── ParticleEditor.tsx
│   │   │   ├── PreviewCanvas.tsx
│   │   │   ├── settings/
│   │   │   │   └── Controls.tsx
│   │   │   └── SettingsPanel.tsx
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── opengraph-image.alt.txt
│   ├── opengraph-image.png
│   └── page.tsx
├── public/
│   ├── logo-bloom-v2.png
│   └── presets/
│       └── bloom.png
├── components/
│   ├── CodeBlock.tsx
│   ├── InstallCommand.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── ScrollHeader.tsx
│   ├── motion/
│   │   ├── Disclosure.tsx
│   │   ├── Reveal.tsx
│   │   └── SiteMotion.tsx
│   └── ui/
│       ├── button.tsx
│       └── select.tsx
├── features/
│   ├── editor/
│   │   ├── image-validation.ts
│   │   ├── presets/
│   │   │   └── presets.ts
│   │   └── store/
│   │       └── editor-store.ts
│   └── exporter/
│       ├── export-zip.ts
│       ├── generate-config.ts
│       ├── generate-example.ts
│       ├── generate-readme.ts
│       └── generated/
│           └── runtime-sources.ts
├── runtime/
│   ├── default-config.ts
│   ├── engine/
│   │   ├── animation.ts
│   │   ├── image-loader.ts
│   │   ├── interaction.ts
│   │   ├── particle-generator.ts
│   │   ├── ParticleEngine.ts
│   │   ├── physics.ts
│   │   ├── pixel-sampler.ts
│   │   ├── renderer.ts
│   │   └── utils/
│   │       ├── color.ts
│   │       ├── math.ts
│   │       └── random.ts
│   ├── ParticleImage.tsx
│   └── types.ts
├── lib/
│   └── utils.ts
├── scripts/
│   ├── dev.mjs
│   ├── generate-demo-assets.mjs
│   └── generate-export-template.mjs
├── docs/
│   └── PixFlux-Lab-Specification-v1.7.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── components.json
├── eslint.config.mjs
├── AGENTS.md
├── next.config.ts
├── tsconfig.json
└── README.md
```

採用 Next.js 預設根目錄結構，不使用 `src/`：`app/` 與 `public/` 是同層的獨立目錄。`{A,B}` 表示同一層級的多個獨立檔案／目錄。`runtime/` 是可獨立運行與匯出的核心；`features/` 依功能切分編輯器及匯出器；`scripts/` 自動生成模板。`@/*` 對應專案根目錄。

### 7.2 開發與建置

開發環境需要 Node.js 22.13+ 與 pnpm 11.8.0；版本要求分別由 `package.json` 的 `engines` 與 `packageManager` 指定。

```bash
pnpm install
pnpm dev
```

正式版本使用 `pnpm build` 建置、`pnpm start` 啟動。開發與建置會自動同步 Runtime 匯出模板；保留 `pnpm-lock.yaml`，PixiJS 固定使用 8.23.0。

## 08｜效能與品質規格

### 8.1 效能最佳化

| 項目 | 策略 |
|---|---|
| 大圖與大量粒子 | 限制檔案／取樣尺寸與粒子上限，使用 ParticleContainer |
| GPU 資源 | 同類粒子共用 Texture、僅更新必要動態屬性 |
| React | 每幀粒子狀態不進入 React / Zustand |
| 頻繁參數變化 | 即時更新與重建分流、必要時節流 |
| 高 DPR | 限制 Device Pixel Ratio |
| 非可視畫布 | 背景或不可見時暫停非必要動畫 |
| 記憶體 | 釋放 Ticker、事件、Texture、Object URL |
| RWD | ResizeObserver、正規化座標及比例映射 |
| 無障礙 | 支援 prefers-reduced-motion、暫停、替代文字 |
| 行動裝置 | Pointer Events／觸控、較低粒子上限 |

### 8.2 執行限制

預設粒子上限為 20,000；觸控裝置最多 10,000。Canvas 依設定限制 DPR，保留圖片比例與透明度。粒子數、畫布尺寸與裝置效能會影響流暢度；60 FPS 為設計目標，並非所有裝置的保證值。

## 09｜功能總覽

| 模組 | 內容 |
|---|---|
| 圖片處理 | PNG／JPG／WebP 上傳與替換、RGBA 取樣、透明度與固定 Seed |
| 粒子引擎 | PixiJS 渲染、粒子樣式、彈簧復原、阻尼、排斥與吸引 |
| 動畫 | Floating、Dispersion、Assemble、Wave，各效果可個別啟停 |
| 編輯器 | 素材與 Presets、效果設定、即時預覽、播放／暫停／重播／重設、全螢幕 |
| 原始碼匯出 | 共用 ParticleImage 與 Runtime、Config、React／Next.js 範例、README、原圖 ZIP |
| 網站 | 首頁、編輯器、Docs、固定淺色主題與響應式版面 |

## 10｜規格邊界與技術參考

本文件記錄功能、架構與介面規範。PixiJS 固定為 8.23.0；產品範圍限於瀏覽器端影像粒子編輯與 React／Next.js 原始碼匯出，不包含資料庫、iframe 或 AI 功能。效能依裝置與設定而異。

技術文件（供開發時查閱）：

- PixiJS v8 ParticleContainer：https://pixijs.com/8.x/guides/components/scene-objects/particle-container
- PixiJS v8 Application：https://pixijs.com/8.x/guides/components/application
- Next.js Server and Client Components：https://nextjs.org/docs/app/getting-started/server-and-client-components
- CanvasRenderingContext2D.getImageData：https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData
- Zustand：https://zustand.docs.pmnd.rs/
- JSZip：https://stuk.github.io/jszip/

## 11｜Design System — Warm Off-white × Rose Pink

### 11.1 視覺定位

第一版僅提供 Light Mode，不開發 Dark Mode 或主題切換。以暖米白作為網站背景、白色作為面板、暖灰米色作為工作區與輔助底色，玫瑰粉只用於主要操作、選取狀態與品牌識別。粉色約占視覺強調區域的少數，非固定量測比例。UI 主題與作品粒子的色彩、動畫及畫布設定完全獨立；預覽底色固定為透明棋盤格，作品背景由 Canvas 設定控制，不另提供預覽底色切換。

### 11.2 Color Tokens

色彩集中在 `app/globals.css`。`:root` 僅保留以下實際使用的基礎色與派生色，不預建未使用的元件色彩。

| CSS Variable（:root） | 值 | 用途 |
|---|---|---|
| `--background` | #FDFBF6 | 網站背景 |
| `--foreground` | #242424 | 主要文字與中性色的來源 |
| `--card` | #FFFFFF | 面板及主按鈕文字 |
| `--primary` | #B04D72 | 主要操作與選取狀態 |
| `--success` | #166534 | 成功訊息 |
| `--destructive` | #B91C1C | 錯誤訊息與危險操作 |
| `--muted` | 背景與白色各 50% 混合 | 輔助底色與工作區 |
| `--muted-foreground` | 主要文字色的 65% 不透明度 | 次要文字 |
| `--accent` | 主要文字色的 4% 不透明度 | 一般 Hover 背景 |
| `--border` | 主要文字色的 12% 不透明度 | 裝飾性邊框 |
| `--checker-dark` | 主要文字色的 6% 不透明度 | 透明棋盤格 |

`@theme inline` 直接映射實際使用的 Tailwind / shadcn 色彩名稱。主按鈕文字引用白色，Secondary 引用 `muted`，Focus Ring 引用 `primary`，不再為相同值建立一層 `:root` 別名。主色 Hover 在 `--color-primary-hover` 定義，輸入邊界在 `--color-input` 定義；兩者皆由主要色彩混合產生。

元件統一使用 `bg-card`、`text-muted-foreground`、`bg-muted`、`bg-accent`、`bg-primary` 與 `hover:bg-primary-hover`。淡粉選取底色直接使用 `bg-primary/10`，不另建品牌副色。`text-white` 與 `bg-white` 使用 Tailwind 原生白色。透明度與混色會受實際底色影響，元件狀態的可讀性須以渲染結果檢查；裝飾性邊框不作為控制項的唯一識別方式。

### 11.3 Typography、Spacing 與 Motion

**設計原則：字級、字重、行高、間距、圓角、陰影及動畫時間使用 Tailwind CSS 預設尺度，不再額外定義 CSS Tokens 或共用文字 class。** 只有品牌識別及需要跨元件統一管理的設定才建立自訂變數。下表是元件撰寫時的建議用法，不需要寫入 `globals.css`。

| 使用情境 | Tailwind Class | 預設字級（16 px 根字級） |
|---|---|---|
| 首頁大標題 | `text-3xl font-bold` | 30 px |
| 頁面標題 | `text-2xl font-bold` | 24 px |
| 區塊標題 | `text-lg font-semibold` | 18 px |
| 一般內文 | `text-base` | 16 px |
| 編輯器面板標題 | `text-sm font-semibold` | 14 px |
| 按鈕、參數標籤 | `text-sm` | 14 px |
| 程式碼預覽 | `font-mono text-sm` | 14 px |
| 輔助資訊 | `text-xs text-muted-foreground` | 12 px |

| 類別 | 設計規格 |
|---|---|
| Font family | Noto Sans TC / sans-serif（一般 UI、中英文、參數標籤與數值） |
| Code font | Geist Mono / ui-monospace / monospace（程式碼區塊與行內程式碼，使用 `font-mono`） |
| Font weight | `font-normal`、`font-medium`、`font-semibold`、`font-bold`（400 / 500 / 600 / 700） |
| Line height | `leading-tight`、`leading-normal` 等原生類別 |
| Responsive typography | 視需要使用 `md:text-xl` 等響應式 utility，不定義響應式字級變數 |
| Spacing | 使用 Tailwind 原生數值類別，例如 `gap-3`（12 px）、`p-6`（24 px）；不另建自訂間距變數 |
| Radius | 使用 Tailwind 預設圓角，元件直接使用 `rounded-md`、`rounded-lg`、`rounded-xl` 等類別；不另定義圓角基準或派生變數 |
| Shadow | `shadow-sm`、`shadow-md` 等原生類別 |
| Motion | `duration-150`、`duration-200`，搭配 `motion-reduce:transition-none` 等原生類別；Hover 不使用縮放效果 |

不建立 `--font-size-*`、自訂行高、間距、圓角、陰影、Icon 尺寸或動畫時間變數，也不建立 `.text-page-title`、`.text-section-title` 等自訂文字階層 class。shadcn 元件的圓角同樣使用 Tailwind 預設類別，不保留 `--radius` 基準、自訂圓角映射或直接引用圓角變數的運算式。

### 11.4 Responsive / Editor Layout

| 元件 | 建議規格 |
|---|---|
| Header | 56 px，品牌、使用文件與 Export Code；向下捲動時隱藏，向上捲動時顯示，鍵盤聚焦時顯示 |
| Left Panel | 216 px，圖片素材與 Presets |
| Center Preview | flex: 1，保留作品比例 |
| Right Panel | 304 px，粒子、動畫、互動及畫布設定 |
| Panel Gap | `gap-3`（12 px） |
| Control | 按鈕預設 `h-8`（32 px），大型按鈕 `h-9`（36 px）；分頁、輸入欄及標籤依操作需求調整點擊區域 |
| Icon | Tabler Icons，使用 `size-4` / `size-5`（16 / 20 px） |
| RWD | 小於 1024 px 時使用 240 px 高的 sticky 預覽，素材／Presets 與效果設定在下方切換；1024 px 起維持三欄配置 |

一般頁面以 `.page-container` 置中，左右留白採 20 / 32 / 40 px（於 768 與 1024 px 斷點調整），容器最大寬度為 1440 px（含桌面左右各 40 px 留白），桌面內容最大寬度為 1360 px。留白以 `px-5 md:px-8 lg:px-10` 定義，不建立版面尺寸變數。段落間距與正文寬度視頁面需求使用 Tailwind utility，不另外定義全域變數。Editor 使用全寬工作區，不套用一般頁面的內容最大寬度；左右面板尺寸直接寫入 Grid 欄寬 `216px minmax(0,1fr) 304px`。

元件須處理 Default、Hover、Active、Focus、Disabled 狀態，具備明確標籤與鍵盤操作。透明棋盤格僅供預覽，不應繪入作品或匯出資料。

### 11.5 globals.css 組織與 Tailwind / shadcn 整合

配套檔案為 v1.7（固定淺色主題版） `globals.css`，依照使用者提供的 globals.css 結構設計，直接放入根目錄的 `app/globals.css`，不再拆出另一個 design-tokens.css。CSS 為實際 Token 定義的唯一來源；本文的 UI utility 用法為設計建議。

| 區塊 | 職責 |
|---|---|
| `:root` | 實際使用的基礎色與派生色 |
| `@theme inline` | 實際使用的 Tailwind / shadcn 色彩映射，以及 `font-sans`、`font-mono` |
| `@layer base` | html 字體、body 背景與文字、shadcn 邊框與 outline、selection、focus-visible |
| `@layer components` | 僅保留 `.page-container` |

使用 `bg-background`、`bg-card`、`bg-primary`、`hover:bg-primary-hover`、`text-foreground`、`gap-3`、`p-6` 等語意類別。shadcn/ui 的 `bg-primary`、`bg-card`、`bg-secondary`、`text-muted-foreground`、`border-input` 等映射至同一套色彩；Secondary 與一般 Hover 採中性色，只有選取狀態額外使用 `bg-primary/10`。不重複維護 shadcn 預設的 `:root` 與 `.dark` 主題區塊。保留 `@import "tailwindcss";`、`@import "tw-animate-css";` 與 `@import "shadcn/tailwind.css";`，使用 `@custom-variant dark (&:where(:not(*)));` 明確停用 shadcn 元件內建的 `dark:` utility，避免 Tailwind 回到依系統色彩偏好啟用深色樣式的預設行為；`:root` 設置 `color-scheme: only light;`。不提供 `.dark` 主題、ThemeProvider、主題切換按鈕或系統主題同步，不新增 `dark:` 樣式。暫不使用 Chart 與 shadcn Sidebar，故移除其預設 tokens；未來若新增該類元件，再補對應語意變數。shadcn Button 預設 hover 可能使用 `hover:bg-primary/90` 等內建狀態，若要精確採用品牌 Hover 色，請調整對應元件 variant 或使用 `hover:bg-primary-hover`。

一般 UI 統一使用 Noto Sans TC（400 / 500 / 600 / 700），程式碼預覽與行內程式碼使用 Geist Mono（400 / 500），兩者由 globals.css 頂部同一個 Google Fonts CSS import 載入，不需另裝字體套件。`--font-sans` 直接定義 Noto Sans TC，`--font-mono` 直接定義 Geist Mono，不再建立額外的字體別名。程式碼區塊與自訂程式碼預覽元件使用 Tailwind 原生 `font-mono`，一般 UI 數值維持 Noto Sans TC。不新增字級變數或自訂文字 class。若網路無法載入 Google Fonts，UI 使用 sans-serif 備援，程式碼使用 ui-monospace / monospace 備援。Geist Mono 不涵蓋的中文字元由瀏覽器使用備援字體顯示。採用此 CSS 字體載入方式時，移除 Next.js 初始 layout.tsx 的預設 Geist / Geist Mono 字體載入、相關 className，以及衝突的 font 變數，避免重複載入。匯出元件及 `runtime/` 不依賴上述編輯器主題、Tailwind 或 shadcn。
