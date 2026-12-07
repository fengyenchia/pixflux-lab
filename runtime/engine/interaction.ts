import type { ParticleConfig, ParticleData } from "../types";
export interface PointerState { x: number; y: number; active: boolean }
export function pointerForce(p: ParticleData, pointer: PointerState, config: ParticleConfig) {
  if (!pointer.active || config.interaction.mode === "none") return { x: 0, y: 0 };
  const dx = p.x - pointer.x, dy = p.y - pointer.y;
  const distance = Math.hypot(dx, dy), radius = config.interaction.radius;
  if (distance >= radius) return { x: 0, y: 0 };
  // Deterministic direction at the exact pointer coordinate avoids division by zero.
  const nx = distance > 0.001 ? dx / distance : Math.cos(p.phase);
  const ny = distance > 0.001 ? dy / distance : Math.sin(p.phase);
  const sign = config.interaction.mode === "attract" ? -1 : 1;
  const force = config.interaction.force * 9000 * (1 - distance / radius) * sign;
  return { x: nx * force, y: ny * force };
}
