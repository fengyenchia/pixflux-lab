import type { ParticleConfig } from "./types";
import { clamp } from "./engine/utils/math";

export const defaultConfig: ParticleConfig = {
  version: 1, seed: 100,
  particle: { size: 2, density: 0.8, shape: "circle", colorMode: "original", solidStyle: "flat", color: "#b04d72", gradientColors: ["#b04d72", "#e8b98d"], opacity: 1, jitter: 0 },
  animation: {
    floating: { enabled: true, speed: 0.7, amplitude: 6 },
    dispersion: { enabled: false, strength: 0.5, duration: 4, loop: true },
    assemble: { enabled: true, duration: 1.5 },
    wave: { enabled: false, speed: 1, amplitude: 15, frequency: 2 },
  },
  interaction: { mode: "repel", radius: 100, force: 0.5, recoveryStrength: 0.5, damping: 10 },
  canvas: { background: "#f7f5ef", transparent: true, aspectRatio: 4 / 3, imageScale: 0.85 },
  performance: { maxParticles: 20000, maxDpr: 2 },
};

const number = (value: number, fallback: number, min: number, max: number) => clamp(Number.isFinite(value) ? value : fallback, min, max);
const color = (value: string, fallback: string) => /^#[\da-f]{6}$/i.test(value) ? value : fallback;
/** Validates public runtime inputs. Durations use seconds; speed uses radians/s;
 * frequency is cycles across the image; damping uses inverse seconds. */
export function normalizeConfig(input: ParticleConfig = defaultConfig): ParticleConfig {
  const d = defaultConfig;
  const p = { ...d.particle, ...input.particle };
  const a = input.animation;
  const f = { ...d.animation.floating, ...a?.floating };
  const w = { ...d.animation.wave, ...a?.wave };
  const s = { ...d.animation.dispersion, ...a?.dispersion };
  const assemble = { ...d.animation.assemble, ...a?.assemble };
  const i = { ...d.interaction, ...input.interaction };
  const c = { ...d.canvas, ...input.canvas };
  const perf = { ...d.performance, ...input.performance };
  return {
    version: 1, seed: number(input.seed, d.seed, 0, 0xffffffff) >>> 0,
    particle: { size: number(p.size, 2, 0.5, 20), density: number(p.density, 0.8, 0, 1), shape: p.shape === "square" ? "square" : "circle", colorMode: p.colorMode === "solid" || p.colorMode === "gradient" ? p.colorMode : "original", solidStyle: p.solidStyle === "grayscale" ? "grayscale" : "flat", color: color(p.color, d.particle.color), gradientColors: [color(p.gradientColors?.[0], d.particle.gradientColors[0]), color(p.gradientColors?.[1], d.particle.gradientColors[1])], opacity: number(p.opacity, 1, 0, 1), jitter: number(p.jitter, 0, 0, 100) },
    animation: {
      floating: { enabled: Boolean(f.enabled), speed: number(f.speed, 0.7, 0, 3), amplitude: number(f.amplitude, 6, 0, 100) },
      wave: { enabled: Boolean(w.enabled), speed: number(w.speed, 1, 0, 3), amplitude: number(w.amplitude, 15, 0, 100), frequency: number(w.frequency, 2, 0.1, 5) },
      dispersion: { enabled: Boolean(s.enabled), strength: number(s.strength, 0.5, 0, 1), duration: number(s.duration, 4, 0.2, 20), loop: Boolean(s.loop) },
      assemble: { enabled: Boolean(assemble.enabled), duration: number(assemble.duration, 1.5, 0.2, 10) },
    },
    interaction: { mode: i.mode === "attract" || i.mode === "none" ? i.mode : "repel", radius: number(i.radius, 100, 10, 500), force: number(i.force, 0.5, 0, 1), recoveryStrength: number(i.recoveryStrength, 0.5, 0, 1), damping: number(i.damping, 10, 1, 30) },
    canvas: { background: color(c.background, d.canvas.background), transparent: Boolean(c.transparent), aspectRatio: number(c.aspectRatio, 4 / 3, 0.25, 4), imageScale: number(c.imageScale, 0.85, 0.1, 2) },
    performance: { maxParticles: Math.floor(number(perf.maxParticles, 20000, 100, 50000)), maxDpr: number(perf.maxDpr, 2, 1, 3) },
  };
}
