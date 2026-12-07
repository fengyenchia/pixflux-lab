import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CodeBlock } from "./_components/CodeBlock";
import { InstallCommand } from "./_components/InstallCommand";
import { DocsNavigation } from "./_components/DocsNavigation";
import { DocsContent } from "./_components/DocsContent";
import { Disclosure } from "@/components/motion/Disclosure";

export const metadata: Metadata = { title: "使用文件" };

const sections = [
  ["start", "快速開始"],
  ["export", "匯出與整合"],
  ["parameters", "效果設定"],
  ["faq", "常見問題"],
];

const settings = [
  ["粒子外觀", "調整大小、密度、形狀與透明度；隨機偏移會讓排列更鬆散。"],
  ["色彩", "保留原色，或使用單色、單色灰階與雙色漸層。"],
  [
    "動畫",
    "漂浮與波浪可疊加；發散讓粒子散開再聚合，進場組合可按重播重新觀看。",
  ],
  ["互動", "選擇排斥或吸引，調整半徑與強度；復原強度與阻尼控制回彈速度。"],
  ["畫布", "設定比例、圖片縮放與背景。預覽底色不會改變匯出的背景設定。"],
];

const questions = [
  [
    "圖片會被上傳或儲存嗎？",
    "圖片只在瀏覽器內處理，不會上傳。重新整理會清除目前編輯內容，請先匯出。",
  ],
  [
    "為什麼圖片背景也變成粒子？",
    "不透明的背景也會被取樣。本工具沒有去背功能，請使用有透明背景的 PNG 或 WebP。",
  ],
  [
    "畫面不順暢或沒有動畫？",
    "可降低取樣密度、粒子上限或像素倍率。若系統啟用「減少動態效果」，作品會呈現靜態粒子。無法啟用渲染時會顯示原圖與錯誤提示。",
  ],
];

export default function Docs() {
  return (
    <>
      <Header active="docs" />
      <main
        id="main"
        className="page-container grid gap-6 py-8 lg:grid-cols-[216px_minmax(0,1fr)]"
      >
        <aside>
          <DocsNavigation sections={sections} />
        </aside>
        <DocsContent>
          <h1 className="text-2xl font-bold">使用文件</h1>

          <section id="start" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-semibold">快速開始</h2>
            <ol className="list-decimal space-y-2 pl-6 text-sm leading-relaxed">
              <li>
                進入
                <Link href="/editor" className="text-primary underline">
                  實驗室
                </Link>
                ，使用範例或上傳 PNG、JPG、WebP（最多 15 MB）。
              </li>
              <li>選擇預設樣式，再調整外觀、動畫與互動，於畫布測試效果。</li>
              <li>完成後按「Export Code」，下載原始碼 ZIP。</li>
            </ol>
          </section>

          <section id="export" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-semibold">匯出與整合</h2>
            <ol className="list-decimal space-y-2 pl-6 text-sm leading-relaxed">
              <li>
                解壓 ZIP，將{" "}
                <code className="font-mono">components/pixflux</code>{" "}
                放入元件目錄，<code className="font-mono">public/pixflux</code>{" "}
                放入專案的公開目錄。
              </li>
              <li>安裝 PixiJS：</li>
            </ol>
            <InstallCommand />
            <p className="text-sm leading-relaxed text-muted-foreground">
              使用 ZIP 隨附的 Next.js 或 React 範例。Next.js 的引用方式如下：
            </p>
            <CodeBlock>{`import ParticleImage from "@/components/pixflux/ParticleImage";
import { particleConfig } from "@/components/pixflux/config";

export default function Page() {
  return (
    <ParticleImage
      src="/pixflux/實際素材檔名.png"
      config={particleConfig}
      alt="我的互動粒子作品"
    />
  );
}`}</CodeBlock>
            <p className="text-sm leading-relaxed text-muted-foreground">
              素材路徑請沿用 ZIP 範例中的實際檔名。React / Vite 專案改用相對
              import；完整步驟見 ZIP 內的 README。元件不需要
              Tailwind，也不依賴本站服務。
            </p>
          </section>

          <section id="parameters" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-semibold">效果設定</h2>
            <dl className="divide-y rounded-lg border bg-card px-4">
              {settings.map(([label, description]) => (
                <div
                  key={label}
                  className="grid gap-1 py-3 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="text-sm font-medium">{label}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="faq" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-semibold">常見問題</h2>
            {questions.map(([question, answer]) => (
              <Disclosure key={question} title={question}>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {answer}
                </p>
              </Disclosure>
            ))}
          </section>
        </DocsContent>
      </main>
      <Footer />
    </>
  );
}
