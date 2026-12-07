import { defaultConfig } from "@/runtime/default-config";
import type { ParticleConfig } from "@/runtime/types";

function preset(update: (config: ParticleConfig) => void) {
  const config = structuredClone(defaultConfig);
  update(config);
  return config;
}

export const presets = [
  { name: "Default", description: "原色・輕盈的日常", symbol: "◌", config: preset(() => {}) },
  { name: "Soft Float", description: "緩慢呼吸，柔和漂浮", symbol: "≋", config: preset((c) => {
    c.animation.floating = { enabled: true, speed: 0.35, amplitude: 14 };
    c.particle.size = 2.5;
    c.interaction.force = 0.25;
  }) },
  { name: "Scatter", description: "散開，再重新相遇", symbol: "✳", config: preset((c) => {
    c.animation.dispersion = { enabled: true, strength: 0.7, duration: 5, loop: true };
    c.animation.floating.enabled = false;
  }) },
  { name: "Wave", description: "讓影像跟著波浪流動", symbol: "∿", config: preset((c) => {
    c.animation.wave = { enabled: true, speed: 1, amplitude: 22, frequency: 2 };
    c.animation.floating.enabled = false;
  }) },
];
