"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconCheck, IconCopy, IconDownload, IconX } from "@tabler/icons-react";
import type { ParticleConfig } from "@/runtime/types";
import { Button } from "@/components/ui/button";
import { createAssetName, downloadExport } from "@/features/exporter/export-zip";
import { generateExample } from "@/features/exporter/generate-example";
import { InstallCommand } from "@/components/InstallCommand";

interface ExportDialogProps {
  config: ParticleConfig;
  image: File | Blob;
  imageName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ExportDialog({ config, image, imageName, open, onOpenChange }: ExportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const titleId = useId();
  const descriptionId = useId();
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [framework, setFramework] = useState<"react" | "next">("next");
  const [downloaded, setDownloaded] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Image identity changes only when a new source is selected, not while adjusting sliders.
  const asset = useMemo(() => {
    const id = crypto.randomUUID();
    try { return { id, name: createAssetName(image, imageName, id), error: "" }; }
    catch (cause) { return { id, name: "", error: cause instanceof Error ? cause.message : "無法讀取圖片。" }; }
  }, [image, imageName]);
  const example = generateExample(asset.name || "source.png", framework);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    }
  }, [open]);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  async function copyExample() {
    setError("");
    try {
      if (!navigator.clipboard) throw new Error("瀏覽器無法存取剪貼簿，請選取程式碼手動複製。");
      await navigator.clipboard.writeText(example);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "複製失敗，請選取程式碼手動複製。");
    }
  }

  async function exportCode() {
    setBusy(true);
    setError("");
    setDownloaded(false);
    try {
      await downloadExport({ config, image, imageName, id: asset.id });
      setDownloaded(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "匯出失敗，請稍後再試。");
    } finally { setBusy(false); }
  }

  return (
    <AnimatePresence onExitComplete={() => opener.current?.focus()}>{open && <motion.dialog
      initial={{ opacity: 0, scale: 0.98, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, y: 4 }} transition={{ duration: reduced ? 0 : 0.18 }}
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      style={{ width: "min(42rem, calc(100vw - 32px))" }}
      className="m-auto max-h-[90dvh] overflow-y-auto rounded-xl border border-border bg-card p-0 text-foreground shadow-md backdrop:bg-foreground/30"
      onCancel={(event) => { event.preventDefault(); onOpenChange(false); }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}
    >
      <div>
        <header className="flex items-start justify-between gap-4 border-b p-6">
          <div>
            <h2 id={titleId} className="text-lg font-semibold">匯出原始碼</h2>
            <p id={descriptionId} className="mt-2 text-sm text-muted-foreground">ZIP 包含元件原始碼、目前設定、原圖與安裝文件。</p>
          </div>
          <Button variant="ghost" size="icon" aria-label="關閉匯出視窗" className="min-h-11 min-w-11" onClick={() => onOpenChange(false)}><IconX aria-hidden className="transition-transform duration-150 group-hover/button:scale-125 motion-reduce:transform-none motion-reduce:transition-none" /></Button>
        </header>
        <div className="space-y-5 p-6">
          <div className="rounded-lg border bg-background p-4 text-sm">
            <p className="font-medium">安裝 PixiJS</p>
            <InstallCommand />
          </div>
          <div>
            <p className="mb-3 text-sm font-medium">複製元件與素材</p>
            <p className="text-sm leading-relaxed text-muted-foreground">將 <code className="font-mono">components/</code> 放入專案原始碼目錄，<code className="font-mono">public/</code> 放入網站公開目錄。</p>
          </div>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium">使用元件</p>
              <div className="flex items-center gap-1">
                {(["next", "react"] as const).map((value) => <Button key={value} variant={framework === value ? "secondary" : "ghost"} className="min-h-8" aria-pressed={framework === value} onClick={() => { setFramework(value); setCopied(false); }}>{value === "next" ? "Next.js" : "React / Vite"}</Button>)}
                <Button variant="outline" className="min-h-8" onClick={copyExample} aria-label="複製使用範例">{copied ? <IconCheck aria-hidden /> : <IconCopy aria-hidden />}{copied ? "已複製" : "複製"}</Button>
              </div>
            </div>
            <AnimatePresence mode="wait" initial={false}><motion.pre key={framework} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: reduced ? 0 : 0.12 }} className="max-h-64 overflow-auto rounded-lg border bg-background p-4 font-mono text-sm leading-relaxed" tabIndex={0} aria-label="元件使用範例"><code>{example}</code></motion.pre></AnimatePresence>
          </div>
          {(error || asset.error) && <p role="alert" className="text-sm text-destructive">{error || asset.error}</p>}
          {downloaded && <p role="status" className="text-sm text-success">已開始下載。</p>}
        </div>
        <footer className="flex justify-end border-t p-6">
          <Button onClick={exportCode} disabled={busy || Boolean(asset.error)} className="min-h-11 px-5" aria-busy={busy}><IconDownload aria-hidden />{busy ? "正在打包…" : "下載原始碼 ZIP"}</Button>
        </footer>
      </div>
    </motion.dialog>}</AnimatePresence>
  );
}
