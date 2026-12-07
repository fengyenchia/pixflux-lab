"use client";

import { useEffect, useRef, useState } from "react";
import type { ParticleEngine } from "./engine/ParticleEngine";
import type { ParticleImageProps } from "./types";
import { defaultConfig, normalizeConfig } from "./default-config";

export default function ParticleImage({ src, config = defaultConfig, alt = "Interactive particle artwork", className, style, paused = false, replayKey = 0, onStats }: ParticleImageProps) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<ParticleEngine | null>(null);
  const latest = useRef({ config, paused, onStats });
  const [state, setState] = useState<{ src: string; ready: boolean; error?: string }>({ src: "", ready: false });

  useEffect(() => { latest.current = { config, paused, onStats }; engine.current?.setStatsCallback(onStats); engine.current?.updateConfig(config); engine.current?.setPaused(paused); }, [config, paused, onStats]);

  useEffect(() => {
    let cancelled = false;
    let instance: ParticleEngine | undefined;
    async function initialize() {
      try {
        // Pixi is imported only in the browser. No DOM/WebGL module runs during SSR.
        const { ParticleEngine } = await import("./engine/ParticleEngine");
        if (cancelled || !host.current) return;
        setState({ src, ready: false });
        instance = new ParticleEngine(host.current, latest.current.config, (stats) => latest.current.onStats?.(stats));
        engine.current = instance;
        instance.setPaused(latest.current.paused);
        await instance.init(src);
        if (!cancelled) { instance.updateConfig(latest.current.config); instance.setPaused(latest.current.paused); setState({ src, ready: true }); }
      } catch (error) {
        instance?.destroy();
        if (!cancelled) setState({ src, ready: false, error: error instanceof Error ? error.message : "The particle renderer is unavailable." });
      }
    }
    void initialize();
    return () => { cancelled = true; instance?.destroy(); if (engine.current === instance) engine.current = null; };
  }, [src]);

  useEffect(() => { engine.current?.replay(); }, [replayKey]);
  const normalized = normalizeConfig(config);
  const ready = state.src === src && state.ready;
  return (
    <div className={className} role="img" aria-label={alt} data-particle-status={ready ? "ready" : state.error && state.src === src ? "error" : "loading"}
      style={{ position: "relative", width: "100%", aspectRatio: normalized.canvas.aspectRatio, overflow: "hidden", background: normalized.canvas.transparent ? "transparent" : normalized.canvas.background, ...style }}>
      <div ref={host} style={{ position: "absolute", inset: 0, touchAction: "none", visibility: ready ? "visible" : "hidden" }} />
      {!ready && <>
        {/* A plain image keeps the exported component independent of Next.js. */}
        <img src={src} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", position: "absolute", inset: 0, objectFit: "contain", padding: `${Math.max(0, (1 - normalized.canvas.imageScale) * 50)}%` }} />
        <span role="status" style={{ position: "absolute", bottom: 12, left: 12, right: 12, borderRadius: 6, padding: "6px 10px", background: "rgba(255,255,255,.92)", color: "#292724", fontFamily: "sans-serif", fontSize: 12 }}>
          {state.src === src && state.error ? `${state.error} Showing the original image.` : "Preparing particles…"}
        </span>
      </>}
    </div>
  );
}

export type { ParticleImageProps } from "./types";
