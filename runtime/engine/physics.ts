import type { ParticleConfig, ParticleData } from "../types";
import { clamp } from "./utils/math";
/** Semi-implicit Euler, called with fixed 1/120-second steps by the engine. */
export function integrateParticle(p: ParticleData, target: { x: number; y: number }, force: { x: number; y: number }, dt: number, config: ParticleConfig) {
  const step = clamp(dt, 0, 1 / 60);
  const stiffness = 12 + config.interaction.recoveryStrength * 108;
  const damping = config.interaction.damping;
  p.vx += ((target.x - p.x) * stiffness + force.x - damping * p.vx) * step;
  p.vy += ((target.y - p.y) * stiffness + force.y - damping * p.vy) * step;
  p.x += p.vx * step;
  p.y += p.vy * step;
}
