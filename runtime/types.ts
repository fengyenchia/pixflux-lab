import type { CSSProperties } from "react";

export interface ParticleConfig {
  version: 1;
  seed: number;
  particle: { size: number; density: number; shape: "circle" | "square"; colorMode: "original" | "solid" | "gradient"; solidStyle?: "flat" | "grayscale"; color: string; gradientColors: [string, string]; opacity: number; jitter: number };
  animation: {
    floating: { enabled: boolean; speed: number; amplitude: number };
    dispersion: { enabled: boolean; strength: number; duration: number; loop: boolean };
    assemble: { enabled: boolean; duration: number };
    wave: { enabled: boolean; speed: number; amplitude: number; frequency: number };
  };
  interaction: { mode: "none" | "repel" | "attract"; radius: number; force: number; recoveryStrength: number; damping: number };
  canvas: { background: string; transparent: boolean; aspectRatio: number; imageScale: number };
  performance: { maxParticles: number; maxDpr: number };
}

export interface ParticleData {
  baseX: number; baseY: number; x: number; y: number; vx: number; vy: number;
  color: number; alpha: number; size: number; phase: number;
  jitterX: number; jitterY: number; scatterX: number; scatterY: number;
}
export interface RuntimeStats { particleCount: number; fps: number; frameTime: number; initTime: number }
export interface ParticleImageProps {
  src: string; config?: ParticleConfig; alt?: string; className?: string; style?: CSSProperties;
  paused?: boolean; replayKey?: number; onStats?: (stats: RuntimeStats) => void;
}
