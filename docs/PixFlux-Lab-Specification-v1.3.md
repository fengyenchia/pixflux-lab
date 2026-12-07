# PixFlux Lab｜專案企畫暨技術架構

**Pixels in motion.**

版本：v1.3 開發規格｜2026-12-07

## 01｜專案企畫

| 項目 | 內容 |
|---|---|
| 專案名稱 | PixFlux Lab（Pixel + Flux + Laboratory） |
| 中文副標題 | 互動式影像粒子實驗室 |
| 英文副標題 | Interactive Particle Playground |
| GitHub Repository | `pixflux-lab` |
| 正式網址 | （尚未設定） |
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
- 即時互動：粒子可自動播放動畫並回應滑鼠、點擊及觸控。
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

編輯器建議採三欄配置：左側圖片素材／Presets（預設樣式），中央粒子畫布／播放、暫停、重播、全螢幕預覽，右側 Particle、Animation、Interaction、Canvas 設定。頂部提供 Docs 與 Export Code。行動版改為堆疊或抽屜式設定面板；正式 UI 尚未定案。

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

### 2.4 Particle Styling｜粒子樣式

| 參數 | 說明 | 建議預設 |
|---|---|---|
| Point Size | 粒子直徑（CSS px） | 2 px |
| Density | 取樣密度（0–1） | 0.8 |
| Shape | 圓形／方形 | Circle |
| Color Mode | 原色／單色／漸層 | Original |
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

各效果可個別啟停。Floating 與 Wave 可疊加；Dispersion 作為週期性的較大位移；Assemble 作為獨立進場動畫。

### 2.6 Particle Interaction｜互動行為

| 功能 | 說明 |
|---|---|
| Repulsion | 滑鼠靠近時，附近粒子向外散開 |
| Attraction | 粒子向滑鼠位置聚集 |
| Click Burst | 點擊／輕觸時，附近粒子受到瞬間向外衝量 |
| Recovery | 互動結束後，以彈簧與阻尼逐漸復原 |

| 參數 | 建議預設 |
|---|---|
| Interaction Mode | Repel（None / Repel / Attract） |
| Interaction Radius | 100 px |
| Interaction Force | 0.5 |
| Click Burst | On；半徑與強度可調 |
| Recovery Strength | 0.5 |
| Damping | 由引擎預設；待實測調校 |

動畫與互動為獨立系統，可同時運作。滑鼠離開時，粒子回到當前動畫所指定的目標位置，而非完全靜止。

### 2.7 Live Preview 與 Code Export

| 模組 | 功能 |
|---|---|
| Live Preview | 即時更新、播放／暫停、重播、重設、背景切換、全螢幕、粒子數與 FPS |
| Code Export | 預覽使用方式、複製使用範例、ZIP 下載、安裝文件 |
| Independent Runtime | 不依賴 PixFlux Lab 網站、API 或資料庫 |

Presets 可先提供 Default、Soft Float、Scatter、Wave；不做雲端專案儲存。

## 03｜技術架構

### 3.1 Technology Stack

| 分類 | 技術 | 用途 |
|---|---|---|
| Framework | Next.js App Router | 網站與編輯器 |
| Language | TypeScript | 核心邏輯與型別 |
| Styling / UI | Tailwind CSS、shadcn/ui | 編輯器介面 |
| Icons | Tabler Icons | UI 圖示 |
| State | Zustand | 低頻編輯設定 |
| Image Processing | Canvas API | RGBA 取樣 |
| Rendering | PixiJS v8 | GPU 加速 2D 粒子渲染 |
| Physics | Custom TypeScript | 受力、速度、位置計算（CPU） |
| Animation Loop | PixiJS Ticker | 每幀更新 |
| Source Export | Build-time Source Templates | 共用原始碼打包 |
| ZIP | JSZip | 瀏覽器端 ZIP Blob |
| Testing | Vitest、Playwright | 單元及端對端測試 |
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

核心原則：Runtime 不得依賴 Zustand、shadcn/ui、Tailwind CSS 或 JSZip。編輯器與匯出元件共用 ParticleImage 與粒子引擎；設定來源不同，演算法一致。匯出端只需要 React 環境與已測試的 PixiJS 版本。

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

1. Image Loader：讀取 File / 圖片 URL，以 Object URL 或 ImageBitmap 解碼。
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
}
```

先以物件陣列實作，若物理運算或記憶體成為瓶頸，再改成 Float32Array 等 TypedArray。每幀粒子狀態由引擎自行管理，不進入 React State / Zustand。

### 4.3 Particle Physics｜粒子物理

不需要粒子間碰撞或剛體引擎。以單位質量近似，將總受力作為加速度：

- 復原力：F_return = k × (target − position)。距目標越遠，復原力越大。
- 滑鼠排斥：當 0 < d < R，F = S × (1 − d / R)，方向為從滑鼠指向粒子；超出範圍則為零。吸引效果反轉方向；d 接近 0 時須避免除零。
- 阻尼：F_damping = −c × velocity，降低速度與持續震盪。
- 每幀更新：v_next = v + a × Δt；p_next = p + v_next × Δt。
- 點擊爆散：依點擊位置與半徑施加瞬間速度衝量，而非持續受力。

Δt 使用秒為單位；限制過大時間差，必要時採固定步長以避免不同更新率、背景分頁切換造成不穩定。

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
    clickBurst: {
      enabled: boolean;
      radius: number;
      strength: number;
    };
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

Density、Opacity、標準化 Strength 為 0–1；Size、Radius、Amplitude、Jitter 使用 CSS px；Duration 使用秒。Speed、Frequency、Damping 的實際範圍及 UI 映射需在引擎實作時明確定義與測試。

### 5.3 參數更新策略

| 變化 | 引擎行為 |
|---|---|
| 更換圖片 | 重新取樣、生成粒子 |
| Density | 重新取樣或選擇粒子（可節流） |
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

使用固定且可測試的 TypeScript Runtime 原始碼，不以 AI 生成程式。建置時以 `generate-export-template.mjs` 讀取 `src/runtime/` 實際原始碼，產生供瀏覽器打包的模板；開發與正式 build 均應同步生成模板。匯出時加入使用者 Config、圖片、範例、README，由 JSZip 產生 ZIP Blob 並下載。保留圖片原始格式、使用安全且唯一的檔名，並在範例中引用實際檔名。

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
└── README.md
```

範例中的 source.png 僅為示意，實際匯出須依原圖格式命名，並保留 Runtime 的所有傳遞依賴。多次匯出的素材應避免覆蓋同名檔案；可使用簡短唯一 ID。

### 6.3 使用者安裝與整合

將 `components/` 與 `public/` 中的內容放到使用者專案對應位置，安裝 PixiJS。正式 README 指定通過測試的確切版本。

```bash
pnpm add pixi.js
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
}
```

- `"use client"`；在 useEffect 中初始化 PixiJS Application（非同步 init）。
- 正確處理 React Strict Mode、非同步初始化取消、圖片切換競態。
- 監聽 ResizeObserver、Pointer Events，處理觸控及座標轉換。
- 接收新 Config 更新引擎，無須整體重新初始化。
- 元件卸載時停止 Ticker、取消觀察及事件、清除 Texture、Application 與 Object URL（僅釋放本元件擁有的資源）。
- 提供載入／錯誤／無法啟用渲染器時的靜態圖片或適當提示。

### 6.5 原始碼一致性與相依性

編輯器與匯出內容從同一份 Runtime 取得核心原始碼，避免手動維護兩份粒子引擎。Runtime 只採相對路徑 import，避免依賴 `@/`、Next.js 特定工具、Zustand、shadcn/ui、Tailwind 或 JSZip。React 與鎖定版本的 PixiJS 是匯出元件的必要執行依賴。匯出後必須在全新 Next.js 與一般 React 專案完成 dev / build 驗證。

## 07｜專案目錄與初始化

### 7.1 Repository Structure

```text
pixflux-lab/
├── public/
│   ├── images/
│   └── presets/
├── scripts/
│   └── generate-export-template.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── editor/page.tsx
│   │   └── docs/page.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/{Header,Footer}.tsx
│   │   └── landing/{Hero,FeatureShowcase}.tsx
│   ├── features/
│   │   ├── editor/
│   │   │   ├── components/
│   │   │   │   ├── ParticleEditor.tsx
│   │   │   │   ├── ImageUploader.tsx
│   │   │   │   ├── AssetPanel.tsx
│   │   │   │   ├── PreviewCanvas.tsx
│   │   │   │   ├── PreviewToolbar.tsx
│   │   │   │   ├── SettingsPanel.tsx
│   │   │   │   └── settings/
│   │   │   │       ├── ParticleSettings.tsx
│   │   │   │       ├── AnimationSettings.tsx
│   │   │   │       ├── InteractionSettings.tsx
│   │   │   │       └── CanvasSettings.tsx
│   │   │   ├── store/editor-store.ts
│   │   │   └── presets/presets.ts
│   │   └── exporter/
│   │       ├── ExportDialog.tsx
│   │       ├── generate-config.ts
│   │       ├── generate-readme.ts
│   │       ├── generate-example.ts
│   │       ├── export-zip.ts
│   │       └── generated/runtime-sources.ts
│   ├── runtime/
│   │   ├── ParticleImage.tsx
│   │   ├── types.ts
│   │   ├── default-config.ts
│   │   └── engine/
│   │       ├── ParticleEngine.ts
│   │       ├── image-loader.ts
│   │       ├── pixel-sampler.ts
│   │       ├── particle-generator.ts
│   │       ├── animation.ts
│   │       ├── interaction.ts
│   │       ├── physics.ts
│   │       ├── renderer.ts
│   │       └── utils/{math,color,random}.ts
│   └── lib/utils.ts
├── tests/{unit,e2e}/
├── package.json
├── pnpm-lock.yaml
├── next.config.ts
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
└── README.md
```

`{A,B}` 表示同一層級的多個獨立檔案／目錄。`runtime/` 是可獨立運行與匯出的核心；`features/` 依功能切分編輯器及匯出器；`scripts/` 自動生成模板；`tests/` 進行單元與端對端測試。

### 7.2 專案初始化指令

GitHub Repository：`pixflux-lab`

Description：A browser-based creative coding lab for transforming images into interactive particle animations and exporting reusable React components.

```bash
mkdir pixflux-lab
cd pixflux-lab
pnpm create next-app@latest .
```

選擇 TypeScript、Tailwind CSS、ESLint、App Router、src/ directory。

```bash
pnpm add pixi.js zustand jszip @tabler/icons-react
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button slider switch tabs dialog select input separator tooltip accordion scroll-area
pnpm add -D vitest @playwright/test
```

`latest` 僅用於初始化；完成驗證後保留 pnpm-lock.yaml，固定 PixiJS 測試版本。Playwright 需依其官方說明安裝瀏覽器。實作階段將 runtime 模板生成腳本納入開發及建置流程。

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

### 8.2 效能測試規劃

| 粒子數 | 測試定位 | 60 FPS 每秒粒子更新次數（理論） |
|---|---|---|
| 5,000 | 基礎流暢度 | 300,000 |
| 10,000 | 一般情境 | 600,000 |
| 20,000 | 高密度視覺 | 1,200,000 |
| 50,000 | 壓力測試 | 3,000,000 |

桌面以 60 FPS 為測試目標；記錄 FPS、幀時間、初始化耗時及記憶體趨勢，並比較不同裝置。初始建議粒子上限 20,000，依實測調整。以上均為測試級距、理論數量及目標，不是實測結果。

### 8.3 測試策略

| 測試 | 驗證內容 |
|---|---|
| Unit | RGBA 取樣、透明過濾、粒子生成、設定邊界 |
| Physics | 排斥／吸引方向、復原、阻尼、避免除零 |
| Deterministic | 相同 Seed、圖片與設定得到相同初始分布 |
| UI / E2E | 上傳、替換、調參、預覽、播放、重設 |
| Export | ZIP 內容、素材路徑、設定、Runtime 依賴完整性 |
| Integration | 全新 Next.js 與一般 React 專案 dev / build |
| Lifecycle | 非同步初始化、圖片切換、Strict Mode、卸載釋放 |
| Responsive | 多尺寸畫布、觸控、Reduced Motion |

## 09｜開發 Roadmap 與驗收

### Phase 01 — Project Initialization

- [ ] 初始化 Next.js、TypeScript、Tailwind CSS 與 GitHub。
- [ ] 安裝 PixiJS、Zustand、JSZip；建立 runtime / features 目錄。

### Phase 02 — Image Processing & Particle Engine

- [ ] 圖片解碼、RGBA 取樣、透明度處理、固定 Seed。
- [ ] 粒子生成、PixiJS 渲染、不同圖片與密度驗證。

### Phase 03 — Animation & Interaction

- [ ] Spring Force、Damping、Mouse Repulsion、Attraction。
- [ ] Floating、Dispersion、Assemble、Wave、Click Burst。

### Phase 04 — Visual Editor

- [ ] Zustand Store、上傳、Particle / Animation / Interaction / Canvas Settings。
- [ ] 套用 Part 11 的米白 × 玫瑰粉 Light Mode Design Tokens。
- [ ] 即時預覽、播放與重播、重設及 Presets。

### Phase 05 — Code Export

- [ ] 共用 ParticleImage Client Component、Runtime Source Generator。
- [ ] Config、README、範例、原圖 ZIP 打包。
- [ ] 在獨立 React / Next.js 專案執行與建置驗證。

### Phase 06 — Testing & Deployment

- [ ] 效能、資源釋放、響應式、觸控、Reduced Motion 測試。
- [ ] Landing Page、Docs、Vercel 部署。

### MVP 最終驗收條件

- [ ] PNG、JPG、WebP 可正確上傳並生成 2D 粒子，保留色彩與輪廓。
- [ ] 透明像素正確處理，圖片比例與畫布尺寸調整正常。
- [ ] 可即時調整粒子、動畫與互動設定。
- [ ] 自動浮動、發散、聚合及波動可依規格運作。
- [ ] 滑鼠靠近粒子時能散開，離開後平滑復原；支援點擊爆散。
- [ ] ZIP 含完整原始碼、設定、圖片、範例及文件。
- [ ] 匯出元件在獨立 React / Next.js 網站可運行，不依賴原平台。
- [ ] 全流程無須帳號、資料庫、雲端圖片儲存或 iframe。

**開發優先順序：Particle Engine → Animation & Interaction → Visual Editor → Code Export。** 先驗證引擎及匯出端共用架構，再投入首頁與介面的細部視覺設計。

## 10｜規格邊界與技術參考

本文件為討論定案後的開發規格，並非已完成的程式或測試報告。資料庫、iframe 及 AI 等排除項目為已確認範圍；參數預設值、20,000 粒子上限、Presets、測試工具、文件版面與建置細節為建議設計，待實作驗證。PixiJS Particle API 應鎖定實測版本。品牌名稱與建議網址尚未完成商標查核及實際設定。

技術文件（供開發時查閱）：

- PixiJS v8 ParticleContainer：https://pixijs.com/8.x/guides/components/scene-objects/particle-container
- PixiJS v8 Application：https://pixijs.com/8.x/guides/components/application
- Next.js Server and Client Components：https://nextjs.org/docs/app/getting-started/server-and-client-components
- CanvasRenderingContext2D.getImageData：https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData
- Zustand：https://zustand.docs.pmnd.rs/
- JSZip：https://stuk.github.io/jszip/



## 11｜Design System — Warm Off-white × Rose Pink

### 11.1 視覺定位

第一版僅提供 Light Mode，不開發 Dark Mode 或主題切換。以暖米白作為網站背景、白色作為面板、暖灰米色作為工作區與輔助底色，玫瑰粉只用於主要操作、選取狀態與品牌識別。粉色約占視覺強調區域的少數，非固定量測比例。UI 主題與作品粒子的色彩、動畫及畫布設定完全獨立；深色、淺色或透明棋盤格預覽僅用來檢查作品，不代表網站提供深色主題。

### 11.2 Color Tokens

| CSS Variable（:root） | HEX | 用途 |
|---|---|---|
| `--color-background` | #F7F5EF | 暖米白網站背景 |
| `--color-white` | #FFFFFF | 白色面板與主按鈕文字 |
| `--color-foreground` | #292724 | 主要文字 |
| `--color-gray` | #6C6861 | 次要文字 |
| `--color-muted` | #EEECE6 | 暖灰米色輔助底色 |
| `--color-border` | #DEDAD2 | 裝飾性邊框 |
| `--color-input` | #948B80 | 輸入控制項邊界 |
| `--color-surface-hover` | #F1EFE9 | 中性 Hover 背景 |
| `--color-brand-primary` | #B04D72 | 玫瑰粉，主要按鈕、Slider |
| `--color-brand-primary-hover` | #96395E | 主色 Hover |
| `--color-brand-primary-active` | #81304F | 主色 Active |
| `--color-brand-secondary` | #F4E4EA | 淡粉選取底色 |
| `--color-brand-secondary-foreground` | #96395E | 選取文字 |
| `--color-success` | #166534 | 成功 |
| `--color-warning` | #92400E | 警告 |
| `--color-destructive` | #B91C1C | 錯誤與刪除 |
| `--color-workspace` | #EEECE6 | 工作區 |
| `--color-preview-background` | #FFFFFF | 預覽底色 |
| `--color-checker-light` | #FFFFFF | 透明棋盤格 |
| `--color-checker-dark` | #E9E7E1 | 透明棋盤格 |

`--color-surface` 對應白色；`--color-ring` 對應品牌主色。主按鈕玫瑰粉與白字對比約 5.06:1，次要文字與網站背景約 5.08:1，玫瑰粉文字與米白背景約 4.64:1。以上為不透明色塊的計算值；實際元件的透明度、各種狀態及鍵盤操作仍需驗證。裝飾性邊框不作為控制項的唯一識別方式。

### 11.3 Typography、Spacing 與 Motion

| 類別 | 設計規格 |
|---|---|
| 全站字體 | Noto Sans TC / sans-serif（中英文字、數值及程式碼預覽統一） |
| Page Title | 32 / 36 / 40 px，依斷點調整 |
| Section Title | 24 px，桌面 28 px |
| Subheading | 18 px，桌面 20 px |
| Body / Supporting | 16 / 14 px |
| Editor | Panel Title 14、Control 13、Caption 12、Code 13 px |
| Font weight | 400 / 500 / 600 / 700 |
| Line height | 標題 1.3、內文 1.5 |
| Spacing | xs 4、s 8、m 12、l 16、xl 24、2xl 32、3xl 36、4xl 48、5xl 64、6xl 96 px |
| Radius | sm 4、md 6、lg 8、xl 12、2xl 16 px |
| Shadow | 暖灰色低強度陰影，Popover 與 Dialog 增加層次 |
| Motion | UI 150 / 200 ms，尊重 Reduced Motion |

### 11.4 Responsive / Editor Layout

| 元件 | 建議規格 |
|---|---|
| Header | 56 px，品牌與 Export Code |
| Left Panel | 216 px，圖片素材與 Presets |
| Center Preview | flex: 1，保留作品比例 |
| Right Panel | 304 px，粒子、動畫、互動及畫布設定 |
| Panel Gap | 12 px |
| Control | 桌面高度 32 px；觸控主要操作區至少 44 px |
| Icon | Tabler Icons 16 / 20 px |
| RWD | 1024 px 以下使用可收合面板或 Drawer |

一般頁面的左右留白採 20 / 32 / 40 px，段落間距採 36 / 48 / 64 px，內容最大寬度 560 / 960 / 1360 px，正文最大寬度 560 / 700 / 840 px，於 768 與 1024 px 斷點調整。Editor 使用全寬工作區，不套用一般頁面的內容最大寬度。

元件須處理 Default、Hover、Active、Focus、Disabled 狀態，具備明確標籤與鍵盤操作。透明棋盤格僅供預覽，不應繪入作品或匯出資料。

### 11.5 globals.css 組織與 Tailwind / shadcn 整合

配套檔案為 `globals.css`，依照使用者提供的 globals.css 結構重新設計，直接放入 `src/app/globals.css`，不再拆出另一個 design-tokens.css。

| 區塊 | 職責 |
|---|---|
| `:root` | 語意色彩、字級、版面、控件尺寸、圓角與動畫 |
| `@theme inline` | Tailwind 色彩與字體映射、固定間距、圓角與陰影 |
| `@media` | 768 / 1024 px 響應式變數與 Reduced Motion |
| `@layer base` | body、selection、focus-visible |
| `@layer components` | page-container、文字階層及 Editor 文字樣式 |

使用 `bg-background`、`bg-surface`、`bg-brand-primary`、`hover:bg-brand-primary-hover`、`text-foreground`、`gap-xl`、`p-2xl` 等語意類別。shadcn/ui 的 `bg-primary`、`bg-card`、`bg-secondary`、`text-muted-foreground`、`border-input` 等映射至同一套色彩；Secondary 與一般 Hover 採中性色，只有選取狀態額外使用 `bg-brand-secondary`。不重複維護 shadcn 預設的 `:root` 與 `.dark` 主題區塊。保留專案實際需要的 shadcn 樣式套件 import；如需 chart/sidebar 元件再補其語意變數。

全站字體統一使用 Noto Sans TC（400 / 500 / 600 / 700），由 globals.css 頂部 Google Fonts CSS import 載入，不需另裝字體套件。`--font-sans` 與 `--font-mono` 都映射至 Noto Sans TC；程式碼預覽也採同一字體，並不保證等寬對齊。若網路無法載入 Google Fonts，瀏覽器將使用系統 sans-serif 備援。若使用此 CSS，需移除 Next.js 初始 layout.tsx 的預設 Geist / Geist Mono 字體載入、相關 className，以及衝突的 font 變數。匯出元件及 `src/runtime` 不依賴上述編輯器主題、Tailwind 或 shadcn。

色碼、字級、控制項尺寸與斷點為初始設計規格，尚未經完整 Figma 高擬真設計或 Next.js 實際建置驗證。粒子引擎、無資料庫、React / Next.js 原始碼匯出等原定架構不變。
