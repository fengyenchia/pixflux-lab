import JSZip from "jszip";
import type { ParticleConfig } from "../../runtime/types";
import { runtimeSources } from "./generated/runtime-sources";
import { generateConfig } from "./generate-config";
import { generateExample } from "./generate-example";
import { generateReadme } from "./generate-readme";

export interface ExportInput {
  config: ParticleConfig;
  image: Blob;
  imageName?: string;
  /** Used by the dialog to keep the preview URL identical to the downloaded example. */
  id?: string;
}

export function createAssetName(image: Blob, imageName = "source.png", id = crypto.randomUUID()): string {
  const mimeExtensions: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
  };
  const originalExtension = imageName.split(".").pop()?.toLowerCase();
  const extension = mimeExtensions[image.type] ?? (!image.type && originalExtension && ["png", "jpg", "jpeg", "webp"].includes(originalExtension) ? originalExtension : undefined);
  if (!extension) throw new Error("請使用 PNG、JPG 或 WebP 圖片。");
  if (!image.size) throw new Error("圖片檔案沒有內容，請重新上傳。");
  const safeId = id.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 36);
  if (!safeId) throw new Error("無法建立素材識別碼，請重新匯出。");
  return `source-${safeId}.${extension}`;
}

export function createExportFiles(config: ParticleConfig, assetName: string): Record<string, string> {
  const files: Record<string, string> = {};
  for (const [path, source] of Object.entries(runtimeSources)) {
    files[`components/pixflux/${path}`] = source;
  }
  if (!files["components/pixflux/ParticleImage.tsx"]) throw new Error("Runtime 模板不完整，請重新建置網站。");
  files["components/pixflux/config.ts"] = generateConfig(config);
  files["example.tsx"] = generateExample(assetName);
  files["example-next.tsx"] = generateExample(assetName, "next");
  files["README.md"] = generateReadme(assetName);
  return files;
}

export async function buildExportZip(input: ExportInput): Promise<Uint8Array> {
  const assetName = createAssetName(input.image, input.imageName, input.id);
  const zip = new JSZip();
  for (const [path, content] of Object.entries(createExportFiles(input.config, assetName))) zip.file(path, content);
  zip.file(`public/pixflux/${assetName}`, new Uint8Array(await input.image.arrayBuffer()));
  return zip.generateAsync({ type: "uint8array", compression: "DEFLATE", compressionOptions: { level: 6 } });
}

export async function downloadExport(input: ExportInput): Promise<void> {
  const bytes = await buildExportZip(input);
  // Copy the typed-array view into an owned ArrayBuffer for Blob compatibility.
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/zip" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "pixflux-export.zip";
  document.body.append(anchor);
  try { anchor.click(); } finally {
    anchor.remove();
    // Let the browser start reading the download before releasing the object URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}
