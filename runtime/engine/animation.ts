import type { ParticleConfig, ParticleData } from "../types";
import { clamp } from "./utils/math";

export interface ImageMapping { x: number; y: number; width: number; height: number; canvasWidth: number; canvasHeight: number }
export interface AnimationTimes { assemble: number; dispersion: number }
export function imageMapping(width: number, height: number, aspect: number, scale: number): ImageMapping {
  const fitWidth = Math.min(width, height * aspect) * scale;
  const fitHeight = fitWidth / aspect;
  return { x: (width - fitWidth) / 2, y: (height - fitHeight) / 2, width: fitWidth, height: fitHeight, canvasWidth: width, canvasHeight: height };
}
export function animationTarget(p: ParticleData, time: number, config: ParticleConfig, map: ImageMapping, reduced = false, elapsed?: AnimationTimes) {
  let x = map.x + p.baseX * map.width + p.jitterX * config.particle.jitter;
  let y = map.y + p.baseY * map.height + p.jitterY * config.particle.jitter;
  if (reduced) return { x, y };
  const { floating, wave, dispersion, assemble } = config.animation;
  if (floating.enabled) {
    x += floating.amplitude * Math.sin(time * floating.speed + p.phase);
    y += floating.amplitude * Math.cos(time * floating.speed + p.phase);
  }
  if (wave.enabled) {
    y += wave.amplitude * Math.sin(p.baseX * Math.PI * 2 * wave.frequency + time * wave.speed + p.phase * 0.15);
  }
  if (dispersion.enabled) {
    const dispersionTime = elapsed?.dispersion ?? time;
    const progress = dispersion.loop ? dispersionTime % dispersion.duration / dispersion.duration : clamp(dispersionTime / dispersion.duration, 0, 1);
    const amount = Math.sin(progress * Math.PI) ** 2 * dispersion.strength;
    x += (p.baseX - 0.5) * map.canvasWidth * amount * 1.5;
    y += (p.baseY - 0.5) * map.canvasHeight * amount * 1.5;
  }
  const assembleTime = elapsed?.assemble ?? time;
  if (assemble.enabled && assembleTime < assemble.duration) {
    const remaining = (1 - clamp(assembleTime / assemble.duration, 0, 1)) ** 3;
    x += p.scatterX * map.canvasWidth * remaining;
    y += p.scatterY * map.canvasHeight * remaining;
  }
  return { x, y };
}
