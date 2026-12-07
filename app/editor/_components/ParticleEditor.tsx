"use client";

import { useEffect, useState } from "react";
import { IconCode, IconPhoto, IconAdjustments } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { ExportDialog } from "./ExportDialog";
import { useEditorStore } from "@/features/editor/store/editor-store";
import { AssetPanel } from "./AssetPanel";
import { SettingsPanel } from "./SettingsPanel";
import { PreviewCanvas } from "./PreviewCanvas";
import { RevealPanel } from "@/components/motion/Reveal";

export function ParticleEditor() {
  const config = useEditorStore((s) => s.config);
  const asset = useEditorStore((s) => s.asset);
  const [exportOpen, setExportOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"assets" | "settings">(
    "assets",
  );
  const [assetError, setAssetError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    if (!useEditorStore.getState().asset.blob) {
      fetch("/presets/bloom.png", { signal: controller.signal })
        .then((response) => {
          if (!response.ok)
            throw new Error("範例素材載入失敗，請上傳圖片後再匯出。");
          return response.blob();
        })
        .then((blob) => useEditorStore.getState().setDefaultBlob(blob))
        .catch((reason: unknown) => {
          if (!controller.signal.aborted)
            setAssetError(
              reason instanceof Error ? reason.message : "範例素材載入失敗。",
            );
        });
    }
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="group/editor flex min-h-dvh flex-col bg-background lg:fixed lg:inset-0 lg:h-dvh lg:overflow-hidden">
      <Header
        active="editor"
        actions={
          <Button
            size="lg"
            className="gap-1.5 px-3"
            disabled={!asset.blob}
            onClick={() => setExportOpen(true)}
          >
            <IconCode className="size-4" aria-hidden />
            <span>Export Code</span>
          </Button>
        }
      />
      <div className="flex shrink-0 justify-end gap-2 px-4 py-2 sm:px-5 lg:hidden">
        <Button
          variant={mobilePanel === "assets" ? "secondary" : "outline"}
          aria-controls="asset-panel"
          aria-expanded={mobilePanel === "assets"}
          onClick={() => setMobilePanel("assets")}
        >
          <IconPhoto className="size-4" aria-hidden />
          素材
        </Button>
        <Button
          variant={mobilePanel === "settings" ? "secondary" : "outline"}
          aria-controls="settings-panel"
          aria-expanded={mobilePanel === "settings"}
          onClick={() => setMobilePanel("settings")}
        >
          <IconAdjustments className="size-4" aria-hidden />
          設定
        </Button>
      </div>
      {assetError && !asset.blob && (
        <p role="alert" className="px-5 pb-2 text-xs text-destructive">
          {assetError}
        </p>
      )}
      <main
        id="main"
        className="flex min-h-0 flex-1 flex-col gap-3 px-3 pb-3 lg:grid lg:grid-cols-[216px_minmax(0,1fr)_304px] lg:items-stretch lg:pt-3"
      >
        <RevealPanel
          id="asset-panel"
          className={`order-2 min-h-0 ${mobilePanel === "assets" ? "block" : "hidden"} lg:order-1 lg:block`}
        >
          <AssetPanel />
        </RevealPanel>
        <div className="sticky top-14 z-30 order-1 w-full min-h-0 min-w-0 self-start group-has-[[data-header-hidden=true]]/editor:top-0 lg:static lg:order-2 lg:z-auto lg:self-stretch">
          <PreviewCanvas mobileCompact />
        </div>
        <RevealPanel
          id="settings-panel"
          className={`order-2 min-h-0 ${mobilePanel === "settings" ? "block" : "hidden"} lg:order-3 lg:block`}
        >
          <SettingsPanel />
        </RevealPanel>
      </main>
      {asset.blob && (
        <ExportDialog
          config={config}
          image={asset.blob}
          imageName={asset.name}
          open={exportOpen}
          onOpenChange={setExportOpen}
        />
      )}
    </div>
  );
}
