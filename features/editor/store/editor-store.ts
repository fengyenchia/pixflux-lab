"use client";

import { create } from "zustand";
import { defaultConfig, normalizeConfig } from "@/runtime/default-config";
import type { ParticleConfig } from "@/runtime/types";

export interface EditorAsset {
  src: string;
  blob: Blob | null;
  name: string;
  width: number;
  height: number;
  ownedUrl: boolean;
}

interface EditorState {
  config: ParticleConfig;
  asset: EditorAsset;
  paused: boolean;
  replayKey: number;
  preset: string;
  updateConfig: (update: (draft: ParticleConfig) => void) => void;
  applyPreset: (config: ParticleConfig, name: string) => void;
  setAsset: (asset: EditorAsset) => void;
  setDefaultBlob: (blob: Blob) => void;
  togglePause: () => void;
  replay: () => void;
  reset: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  config: structuredClone(defaultConfig),
  asset: {
    src: "/presets/bloom.png",
    blob: null,
    name: "bloom.png",
    width: 640,
    height: 640,
    ownedUrl: false,
  },
  paused: false,
  replayKey: 0,
  preset: "Default",
  updateConfig: (update) =>
    set((state) => {
      const config = structuredClone(state.config);
      update(config);
      return { config: normalizeConfig(config), preset: "Custom" };
    }),
  applyPreset: (config, preset) =>
    set((state) => ({
      config: normalizeConfig({
        ...structuredClone(config),
        canvas: state.config.canvas,
        performance: state.config.performance,
      }),
      preset,
      paused: false,
      replayKey: state.replayKey + 1,
    })),
  setAsset: (asset) =>
    set((state) => {
      if (state.asset.ownedUrl) URL.revokeObjectURL(state.asset.src);
      return { asset, replayKey: state.replayKey + 1 };
    }),
  setDefaultBlob: (blob) =>
    set((state) =>
      state.asset.ownedUrl ? {} : { asset: { ...state.asset, blob } },
    ),
  togglePause: () => set((state) => ({ paused: !state.paused })),
  replay: () =>
    set((state) => ({ paused: false, replayKey: state.replayKey + 1 })),
  reset: () =>
    set((state) => ({
      config: structuredClone(defaultConfig),
      preset: "Default",
      paused: false,
      replayKey: state.replayKey + 1,
    })),
}));
