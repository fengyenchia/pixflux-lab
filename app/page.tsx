import {
  IconAdjustmentsHorizontal,
  IconCode,
  IconPhoto,
  IconPointer,
} from "@tabler/icons-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroDemo } from "./_components/HeroDemo";
import { RevealCard, RevealSection } from "@/components/motion/Reveal";
const features = [
  {
    icon: IconPhoto,
    title: "圖片取樣",
    text: "支援 PNG、JPG、WebP，保留圖片色彩與透明度。",
  },
  {
    icon: IconAdjustmentsHorizontal,
    title: "調整效果",
    text: "設定粒子外觀，組合漂浮、波動與聚散動畫。",
  },
  {
    icon: IconPointer,
    title: "滑鼠與觸控互動",
    text: "支援游標排斥、吸引與平滑復原。",
  },
  {
    icon: IconCode,
    title: "匯出元件",
    text: "下載可獨立使用的 React / Next.js 原始碼與素材。",
  },
];
export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <RevealSection className="page-container grid items-center gap-6 pt-6 pb-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8 lg:pt-8">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold leading-tight">
              讓靜態影像，
              <br />
              <span className="text-primary">有了流動的可能。</span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              把圖片轉成互動粒子動畫，調整效果並匯出網頁元件。
            </p>
          </div>
          <HeroDemo />
        </RevealSection>
        <section className="page-container pb-10" aria-label="功能介紹">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }, index) => (
              <RevealCard key={title} index={index} className="rounded-lg border bg-card p-5">
                <Icon className="mb-3 size-6 text-primary" aria-hidden />
                <h2 className="mb-2 text-lg font-semibold">{title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </RevealCard>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
