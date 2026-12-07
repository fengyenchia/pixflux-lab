import type { Metadata } from "next";
import { ParticleEditor } from "./_components/ParticleEditor";

export const metadata: Metadata = {
  title: "Editor",
  description: "上傳圖片，即時調整粒子、動畫與互動，匯出獨立 React / Next.js 元件。",
};

export default function EditorPage() {
  return <ParticleEditor />;
}
