"use client";
import { useState } from "react";
import {
  IconPlayerPause,
  IconPlayerPlay,
  IconRefresh,
} from "@tabler/icons-react";
import ParticleImage from "@/runtime/ParticleImage";
import { defaultConfig } from "@/runtime/default-config";
import { Button } from "@/components/ui/button";
const config = {
  ...defaultConfig,
  canvas: { ...defaultConfig.canvas, aspectRatio: 1.35, imageScale: 0.85 },
  particle: { ...defaultConfig.particle, size: 2.6 },
  animation: {
    ...defaultConfig.animation,
    floating: { enabled: true, speed: 0.7, amplitude: 7 },
    assemble: { enabled: true, duration: 2 },
  },
};
export function HeroDemo() {
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  return (
    <div className="relative grid min-w-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-xl bg-card shadow-sm lg:h-[clamp(360px,32vw,420px)]">
      <div className="relative aspect-[1.35] lg:aspect-auto lg:min-h-0">
        <ParticleImage
          src="/presets/bloom.png"
          config={config}
          alt="玫瑰粉花朵的互動粒子作品，可移動游標探索"
          paused={paused}
          replayKey={replay}
          style={{ height: "100%", aspectRatio: "auto" }}
        />
      </div>
      <div className="absolute bottom-0 right-0 flex justify-end gap-1 px-3 py-2">
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11"
          title={paused ? "播放展示" : "暫停展示"}
          aria-label={paused ? "播放展示" : "暫停展示"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <IconPlayerPlay /> : <IconPlayerPause />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11"
          title="重播展示"
          aria-label="重播展示"
          onClick={() => setReplay(replay + 1)}
        >
          <IconRefresh />
        </Button>
      </div>
    </div>
  );
}
