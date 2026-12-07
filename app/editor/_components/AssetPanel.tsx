"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconUpload,
  IconPhoto,
  IconCheck,
  IconLoader2,
} from "@tabler/icons-react";
import { useEditorStore } from "@/features/editor/store/editor-store";
import { presets } from "@/features/editor/presets/presets";

import { validateImageFile } from "@/features/editor/image-validation";

export function AssetPanel() {
  const asset = useEditorStore((s) => s.asset);
  const presetName = useEditorStore((s) => s.preset);
  const setAsset = useEditorStore((s) => s.setAsset);
  const applyPreset = useEditorStore((s) => s.applyPreset);
  const input = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(
    () => () => {
      request.current += 1;
    },
    [],
  );

  async function load(file?: File) {
    if (!file) return;
    const token = ++request.current;
    const validation = validateImageFile(file);
    if (validation) {
      setError(validation);
      setLoading(false);
      return;
    }
    setError("");
    setLoading(true);
    const url = URL.createObjectURL(file);
    try {
      const dimensions = await new Promise<{ width: number; height: number }>(
        (resolve, reject) => {
          const image = new Image();
          image.onload = () =>
            resolve({ width: image.naturalWidth, height: image.naturalHeight });
          image.onerror = () =>
            reject(
              new Error(
                "無法讀取圖片，請確認檔案完整並使用 PNG、JPG 或 WebP。",
              ),
            );
          image.src = url;
        },
      );
      if (token !== request.current) {
        URL.revokeObjectURL(url);
        return;
      }
      if (
        !dimensions.width ||
        !dimensions.height ||
        dimensions.width * dimensions.height > 40000000
      )
        throw new Error("圖片解析度過大，請使用 4,000 萬像素以內的圖片。");
      setAsset({
        src: url,
        blob: file,
        name: file.name,
        ...dimensions,
        ownedUrl: true,
      });
    } catch (reason) {
      URL.revokeObjectURL(url);
      if (token === request.current)
        setError(reason instanceof Error ? reason.message : "圖片讀取失敗。");
    } finally {
      if (token === request.current) setLoading(false);
    }
  }

  return (
    <aside
      aria-label="圖片與預設樣式"
      className="flex min-w-0 flex-col rounded-lg border border-border bg-card lg:h-full lg:overflow-y-auto"
    >
      <div className="flex min-h-12 items-center border-b border-border px-3 py-2">
        <h2 className="text-sm font-semibold">素材</h2>
      </div>
      <div className="space-y-3 p-3">
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          aria-label="上傳圖片"
          className="sr-only"
          onChange={(e) => {
            void load(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          aria-label="上傳或替換圖片"
          disabled={loading}
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void load(e.dataTransfer.files[0]);
          }}
          className={`flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-2 py-4 text-sm transition-colors disabled:opacity-60 motion-reduce:transition-none ${dragging ? "border-primary bg-primary/10" : "border-input bg-background hover:border-primary hover:bg-primary/4"}`}
        >
          {loading ? (
            <IconLoader2
              className="size-5 animate-spin motion-reduce:animate-none"
              aria-hidden
            />
          ) : (
            <IconUpload className="size-5 text-primary" aria-hidden />
          )}
          <span className="font-medium">
            {loading ? "正在讀取圖片…" : "上傳或拖曳圖片"}
          </span>
          <span className="text-[0.65rem] text-muted-foreground">
            PNG、JPG、WebP（最大 15 MB）
          </span>
        </button>
        {error && (
          <p role="alert" className="text-xs leading-relaxed text-destructive">
            {error}
          </p>
        )}
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="flex h-28 items-center justify-center bg-muted p-3">
            {/* Uploaded local files need native image URLs rather than remote image optimization. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset.src}
              alt="目前使用的原始圖片"
              className="size-full object-contain"
            />
          </div>
          <div className="p-2.5">
            <p className="truncate text-xs font-medium" title={asset.name}>
              {asset.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {asset.width} × {asset.height}
              {asset.blob ? ` · ${(asset.blob.size / 1024).toFixed(0)} KB` : ""}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-3 py-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <IconPhoto className="size-4" aria-hidden />
          預設樣式
        </h2>
      </div>
      <div className="space-y-2 px-3 pb-4">
        {presets.map((preset) => (
          <button
            type="button"
            key={preset.name}
            aria-pressed={presetName === preset.name}
            onClick={() => applyPreset(preset.config, preset.name)}
            className={`flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors motion-reduce:transition-none ${presetName === preset.name ? "border-primary/40 bg-primary/10" : "border-transparent hover:bg-accent"}`}
          >
            <span
              aria-hidden
              className={`flex size-9 shrink-0 items-center justify-center rounded-md text-2xl ${presetName === preset.name ? "bg-white/70 text-primary" : "bg-muted text-muted-foreground"}`}
            >
              {preset.symbol}
            </span>
            <span className="min-w-0 flex-1 text-sm font-medium">
              {preset.name}
            </span>
            {presetName === preset.name && (
              <IconCheck aria-hidden className="size-4 shrink-0 text-primary" />
            )}
          </button>
        ))}
      </div>
    </aside>
  );
}
