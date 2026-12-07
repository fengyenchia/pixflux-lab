import type { Metadata } from "next";
import "./globals.css";
import { SiteMotion } from "@/components/motion/SiteMotion";

export const metadata: Metadata = {
  metadataBase: new URL("https://pixflux-lab.vercel.app"),
  title: { default: "PixFlux Lab — Pixels in motion.", template: "%s · PixFlux Lab" },
  description: "互動式影像粒子實驗室 - Interactive Particle Playground",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className="h-full font-sans antialiased"
    >
      <body className="min-h-full flex flex-col"><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:p-3 focus:text-white">跳至主要內容</a><SiteMotion>{children}</SiteMotion></body>
    </html>
  );
}
