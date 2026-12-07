import type { ParticleConfig, ParticleData } from "../types";
import type { PixelSample } from "./pixel-sampler";
import { seededRandom } from "./utils/random";

/** Uniform seeded reservoir sampling prevents a particle cap from cropping the image. */
export function generateParticles(sample: PixelSample, config: ParticleConfig): ParticleData[] {
  const random = seededRandom(config.seed);
  const cap = Math.floor(config.performance.maxParticles * config.particle.density);
  if (cap <= 0) return [];
  const selected: number[] = [];
  let seen = 0;
  for (let index = 0; index < sample.width * sample.height; index++) {
    if (sample.data[index * 4 + 3] === 0) continue;
    seen++;
    if (selected.length < cap) selected.push(index);
    else {
      const pick = Math.floor(random() * seen);
      if (pick < cap) selected[pick] = index;
    }
  }
  selected.sort((a, b) => a - b);
  // A second stream keeps visual noise stable when the number of source pixels changes.
  const noise = seededRandom(config.seed ^ 0x9e3779b9);
  return selected.map((index) => {
    const offset = index * 4;
    return { baseX: ((index % sample.width) + 0.5) / sample.width, baseY: (Math.floor(index / sample.width) + 0.5) / sample.height,
      x: 0, y: 0, vx: 0, vy: 0,
      color: sample.data[offset] << 16 | sample.data[offset + 1] << 8 | sample.data[offset + 2], alpha: sample.data[offset + 3] / 255,
      size: config.particle.size, phase: noise() * Math.PI * 2,
      jitterX: noise() * 2 - 1, jitterY: noise() * 2 - 1, scatterX: noise() * 2 - 1, scatterY: noise() * 2 - 1 };
  });
}
