"use client";

import { useEffect, useRef, useState } from "react";
import { IconPlayerPause, IconPlayerPlay, IconRefresh, IconArrowsMaximize, IconRestore } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import ParticleImage from "@/runtime/ParticleImage";
import { useEditorStore } from "@/features/editor/store/editor-store";

export function PreviewCanvas({ mobileCompact = false }: { mobileCompact?: boolean }) {
  const config = useEditorStore((s) => s.config);
  const asset = useEditorStore((s) => s.asset);
  const paused = useEditorStore((s) => s.paused);
  const replayKey = useEditorStore((s) => s.replayKey);
  const togglePause = useEditorStore((s) => s.togglePause);
  const replay = useEditorStore((s) => s.replay);
  const reset = useEditorStore((s) => s.reset);
  const [stats, setStats] = useState({ particleCount: 0, fps: 0, frameTime: 0, initTime: 0 });
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 4000);
    return () => window.clearTimeout(timeout);
  }, [notice]);
  const container = useRef<HTMLDivElement>(null);
  const checker = {
    backgroundColor: "#ffffff", backgroundImage: "linear-gradient(45deg,var(--checker-dark) 25%,transparent 25%),linear-gradient(-45deg,var(--checker-dark) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,var(--checker-dark) 75%),linear-gradient(-45deg,transparent 75%,var(--checker-dark) 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0,0 10px,10px -10px,-10px 0",
  };
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (container.current?.requestFullscreen) await container.current.requestFullscreen();
      else setNotice("此瀏覽器不支援全螢幕，請使用瀏覽器的全螢幕功能。");
    } catch { setNotice("無法開啟全螢幕，請使用瀏覽器的全螢幕功能。"); }
  }
  return <section ref={container} aria-label="粒子即時預覽" className={`flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card lg:h-full ${mobileCompact ? "max-lg:h-60" : ""}`}>
    <div className={`flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2 ${mobileCompact ? "max-lg:hidden" : ""}`}>
      <h1 className="text-sm font-semibold">即時預覽</h1>
    </div>
    <div className={`relative flex min-h-72 flex-1 items-center justify-center overflow-hidden bg-muted p-3 sm:p-4 lg:min-h-0 ${mobileCompact ? "max-lg:min-h-0 max-lg:p-2" : ""}`}>
      <div className={`w-full max-w-3xl overflow-hidden rounded-md border border-border shadow-sm ${mobileCompact ? "max-lg:h-full max-lg:max-w-full! max-lg:min-w-0!" : ""}`} style={{ ...checker, maxWidth: `min(100%, calc((100dvh - 240px) * ${config.canvas.aspectRatio}))`, minWidth: "min(240px,100%)" }}>
        <ParticleImage src={asset.src} config={config} alt={`互動粒子作品：${asset.name}`} paused={paused} replayKey={replayKey} onStats={setStats} className={mobileCompact ? "max-lg:h-full! max-lg:aspect-auto!" : undefined} />
      </div>
    </div>
    <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-3 py-2">
      <div className="flex items-center gap-1">
        <Button variant="outline" className="min-h-8 min-w-8" onClick={togglePause} aria-label={paused ? "播放" : "暫停"} title={paused ? "播放" : "暫停"}>{paused ? <IconPlayerPlay className="size-4" aria-hidden /> : <IconPlayerPause className="size-4" aria-hidden />}</Button>
        <Button variant="ghost" className="min-h-8" onClick={replay} aria-label="重播" title="重播"><IconRefresh className="size-4" aria-hidden /><span className="hidden sm:inline">重播</span></Button>
        <Button variant="ghost" className="min-h-8" onClick={() => { reset(); setNotice(""); }} title="重設效果參數"><IconRestore className="size-4" aria-hidden /><span className="hidden sm:inline">重設</span></Button>
      </div>
      <Button variant="ghost" className="min-h-8 min-w-8" onClick={() => void fullscreen()} aria-label="全螢幕預覽" title="全螢幕預覽"><IconArrowsMaximize className="size-4" aria-hidden /></Button>
    </div>
    <div className={`flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-4 py-2 text-xs text-muted-foreground ${mobileCompact ? "max-lg:hidden" : ""}`}>
      <span>{stats.particleCount.toLocaleString()} 粒子</span>
      <span title={`幀時間 ${stats.frameTime.toFixed(1)} ms · 初始化 ${stats.initTime.toFixed(0)} ms`} className="tabular-nums">{paused ? "已暫停" : `${stats.fps.toFixed(0)} FPS`}</span>
    </div>
    {notice && <p role="status" className="border-t border-border px-4 py-2 text-xs text-muted-foreground">{notice}</p>}
  </section>;
}
