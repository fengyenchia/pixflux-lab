"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconCircles,
  IconWaveSine,
  IconPointer,
  IconLayoutDashboard,
} from "@tabler/icons-react";
import { useEditorStore } from "@/features/editor/store/editor-store";
import {
  RangeControl as Range,
  ToggleControl as Toggle,
  SelectControl as Select,
  ColorControl as Color,
  ControlGroup as Group,
} from "./settings/Controls";
import type { ParticleConfig } from "@/runtime/types";

const tabs = [
  { id: "particle", label: "粒子", icon: IconCircles },
  { id: "animation", label: "動畫", icon: IconWaveSine },
  { id: "interaction", label: "互動", icon: IconPointer },
  { id: "canvas", label: "畫布", icon: IconLayoutDashboard },
] as const;

export function SettingsPanel() {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("particle");
  const config = useEditorStore((s) => s.config);
  const update = useEditorStore((s) => s.updateConfig);
  const particle = config.particle;
  const animation = config.animation;
  const interaction = config.interaction;
  const canvas = config.canvas;
  return (
    <section
      aria-label="效果設定"
      className="min-w-0 rounded-lg border border-border bg-card lg:flex lg:h-full lg:flex-col"
    >
      <div className="flex min-h-12 items-center border-b border-border px-3 py-2">
        <h2 className="text-sm font-semibold">效果設定</h2>
      </div>
      <div
        role="tablist"
        aria-label="設定分類"
        className="grid grid-cols-4 border-b border-border px-2"
      >
        {tabs.map((t, index) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            onKeyDown={(event) => {
              let next = index;
              if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
              else if (event.key === "ArrowLeft")
                next = (index - 1 + tabs.length) % tabs.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = tabs.length - 1;
              else return;
              event.preventDefault();
              setTab(tabs[next].id);
              document.getElementById(`tab-${tabs[next].id}`)?.focus();
            }}
            className={`flex min-h-12 flex-col items-center justify-center gap-1 border-b-2 text-xs transition-colors motion-reduce:transition-none ${tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            <t.icon className="size-4" aria-hidden />
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: reduced ? 0 : 0.14 }}
          className="space-y-3 overflow-y-auto p-3 lg:min-h-0 lg:flex-1"
        >
          {tab === "particle" && (
            <>
              <Group title="外觀">
                <Range
                  label="粒子大小"
                  value={particle.size}
                  min={0.5}
                  max={12}
                  step={0.5}
                  unit="px"
                  onChange={(v) =>
                    update((c) => {
                      c.particle.size = v;
                    })
                  }
                />
                <Range
                  label="取樣密度"
                  value={particle.density}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(v) =>
                    update((c) => {
                      c.particle.density = v;
                    })
                  }
                />
                <Select
                  label="粒子形狀"
                  value={particle.shape}
                  onChange={(v) =>
                    update((c) => {
                      c.particle.shape =
                        v as ParticleConfig["particle"]["shape"];
                    })
                  }
                >
                  <option value="circle">圓形</option>
                  <option value="square">方形</option>
                </Select>
                <Range
                  label="不透明度"
                  value={particle.opacity}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(v) =>
                    update((c) => {
                      c.particle.opacity = v;
                    })
                  }
                />
                <Range
                  label="隨機偏移"
                  value={particle.jitter}
                  min={0}
                  max={40}
                  unit="px"
                  onChange={(v) =>
                    update((c) => {
                      c.particle.jitter = v;
                    })
                  }
                />
              </Group>
              <Group title="色彩">
                <Select
                  label="色彩模式"
                  value={particle.colorMode}
                  onChange={(v) =>
                    update((c) => {
                      c.particle.colorMode =
                        v as ParticleConfig["particle"]["colorMode"];
                    })
                  }
                >
                  <option value="original">圖片原色</option>
                  <option value="solid">單色</option>
                  <option value="gradient">雙色漸層</option>
                </Select>
                {particle.colorMode === "solid" && (
                  <>
                    <Select
                      label="單色樣式"
                      value={particle.solidStyle ?? "flat"}
                      onChange={(v) =>
                        update((c) => {
                          c.particle.solidStyle =
                            v === "grayscale" ? "grayscale" : "flat";
                        })
                      }
                    >
                      <option value="flat">純單色</option>
                      <option value="grayscale">單色灰階</option>
                    </Select>
                    <Color
                      label="粒子顏色"
                      value={particle.color}
                      onChange={(v) =>
                        update((c) => {
                          c.particle.color = v;
                        })
                      }
                    />
                  </>
                )}
                {particle.colorMode === "gradient" && (
                  <>
                    <Color
                      label="漸層起點"
                      value={particle.gradientColors[0]}
                      onChange={(v) =>
                        update((c) => {
                          c.particle.gradientColors[0] = v;
                        })
                      }
                    />
                    <Color
                      label="漸層終點"
                      value={particle.gradientColors[1]}
                      onChange={(v) =>
                        update((c) => {
                          c.particle.gradientColors[1] = v;
                        })
                      }
                    />
                  </>
                )}
              </Group>
            </>
          )}
          {tab === "animation" && (
            <>
              <Group title="自然漂浮">
                <Toggle
                  label="啟用漂浮"
                  checked={animation.floating.enabled}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.floating.enabled = v;
                    })
                  }
                />
                <Range
                  label="漂浮速度"
                  value={animation.floating.speed}
                  min={0.1}
                  max={3}
                  step={0.1}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.floating.speed = v;
                    })
                  }
                />
                <Range
                  label="漂浮振幅"
                  value={animation.floating.amplitude}
                  min={0}
                  max={60}
                  unit="px"
                  onChange={(v) =>
                    update((c) => {
                      c.animation.floating.amplitude = v;
                    })
                  }
                />
              </Group>
              <Group title="發散聚合">
                <Toggle
                  label="啟用發散"
                  checked={animation.dispersion.enabled}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.dispersion.enabled = v;
                    })
                  }
                />
                <Range
                  label="發散強度"
                  value={animation.dispersion.strength}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.dispersion.strength = v;
                    })
                  }
                />
                <Range
                  label="發散週期"
                  value={animation.dispersion.duration}
                  min={0.5}
                  max={15}
                  step={0.5}
                  unit="s"
                  onChange={(v) =>
                    update((c) => {
                      c.animation.dispersion.duration = v;
                    })
                  }
                />
                <Toggle
                  label="循環發散"
                  checked={animation.dispersion.loop}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.dispersion.loop = v;
                    })
                  }
                />
              </Group>
              <Group title="進場組合">
                <Toggle
                  label="啟用進場組合"
                  checked={animation.assemble.enabled}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.assemble.enabled = v;
                    })
                  }
                />
                <Range
                  label="組合時間"
                  value={animation.assemble.duration}
                  min={0.5}
                  max={10}
                  step={0.5}
                  unit="s"
                  onChange={(v) =>
                    update((c) => {
                      c.animation.assemble.duration = v;
                    })
                  }
                />
              </Group>
              <Group title="波浪起伏">
                <Toggle
                  label="啟用波浪"
                  checked={animation.wave.enabled}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.wave.enabled = v;
                    })
                  }
                />
                <Range
                  label="波浪速度"
                  value={animation.wave.speed}
                  min={0.1}
                  max={3}
                  step={0.1}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.wave.speed = v;
                    })
                  }
                />
                <Range
                  label="波浪振幅"
                  value={animation.wave.amplitude}
                  min={0}
                  max={60}
                  unit="px"
                  onChange={(v) =>
                    update((c) => {
                      c.animation.wave.amplitude = v;
                    })
                  }
                />
                <Range
                  label="波浪頻率"
                  value={animation.wave.frequency}
                  min={0.1}
                  max={5}
                  step={0.1}
                  onChange={(v) =>
                    update((c) => {
                      c.animation.wave.frequency = v;
                    })
                  }
                />
              </Group>
            </>
          )}
          {tab === "interaction" && (
            <>
              <Group title="游標互動">
                <Select
                  label="互動模式"
                  value={interaction.mode}
                  onChange={(v) =>
                    update((c) => {
                      c.interaction.mode =
                        v as ParticleConfig["interaction"]["mode"];
                    })
                  }
                >
                  <option value="none">無</option>
                  <option value="repel">排斥</option>
                  <option value="attract">吸引</option>
                </Select>
                <Range
                  label="互動半徑"
                  value={interaction.radius}
                  min={10}
                  max={300}
                  unit="px"
                  onChange={(v) =>
                    update((c) => {
                      c.interaction.radius = v;
                    })
                  }
                />
                <Range
                  label="互動強度"
                  value={interaction.force}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(v) =>
                    update((c) => {
                      c.interaction.force = v;
                    })
                  }
                />
              </Group>
              <Group title="彈簧復原">
                <Range
                  label="復原強度"
                  value={interaction.recoveryStrength}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(v) =>
                    update((c) => {
                      c.interaction.recoveryStrength = v;
                    })
                  }
                />
                <Range
                  label="阻尼"
                  value={interaction.damping}
                  min={1}
                  max={30}
                  step={0.5}
                  unit="s⁻¹"
                  onChange={(v) =>
                    update((c) => {
                      c.interaction.damping = v;
                    })
                  }
                />
              </Group>
            </>
          )}
          {tab === "canvas" && (
            <>
              <Group title="作品畫布">
                <Toggle
                  label="透明背景"
                  checked={canvas.transparent}
                  onChange={(v) =>
                    update((c) => {
                      c.canvas.transparent = v;
                    })
                  }
                />
                {!canvas.transparent && (
                  <Color
                    label="背景顏色"
                    value={canvas.background}
                    onChange={(v) =>
                      update((c) => {
                        c.canvas.background = v;
                      })
                    }
                  />
                )}
                <Select
                  label="畫布比例"
                  value={String(canvas.aspectRatio)}
                  onChange={(v) =>
                    update((c) => {
                      c.canvas.aspectRatio = Number(v);
                    })
                  }
                >
                  <option value={1}>1:1 正方形</option>
                  <option value={4 / 3}>4:3 橫向</option>
                  <option value={16 / 9}>16:9 寬螢幕</option>
                  <option value={3 / 4}>3:4 直向</option>
                  <option value={9 / 16}>9:16 直式</option>
                </Select>
                <Range
                  label="圖片縮放"
                  value={canvas.imageScale}
                  min={0.1}
                  max={1.5}
                  step={0.05}
                  onChange={(v) =>
                    update((c) => {
                      c.canvas.imageScale = v;
                    })
                  }
                />
              </Group>
              <Group title="效能">
                <Range
                  label="粒子上限"
                  value={config.performance.maxParticles}
                  min={1000}
                  max={50000}
                  step={1000}
                  onChange={(v) =>
                    update((c) => {
                      c.performance.maxParticles = v;
                    })
                  }
                />
                <Range
                  label="像素倍率上限"
                  value={config.performance.maxDpr}
                  min={1}
                  max={2}
                  step={0.25}
                  onChange={(v) =>
                    update((c) => {
                      c.performance.maxDpr = v;
                    })
                  }
                />
                <label className="block space-y-2 text-sm">
                  <span>隨機種子</span>
                  <input
                    type="number"
                    min={0}
                    max={2147483647}
                    className="min-h-11 w-full rounded-md border border-input px-2 text-sm lg:min-h-8"
                    value={config.seed}
                    onChange={(e) => {
                      if (e.target.value !== "")
                        update((c) => {
                          c.seed = Math.max(
                            0,
                            Math.min(
                              2147483647,
                              Math.floor(Number(e.target.value)),
                            ),
                          );
                        });
                    }}
                  />
                </label>
              </Group>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
