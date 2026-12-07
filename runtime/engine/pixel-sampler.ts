export interface PixelSample { width: number; height: number; data: Uint8ClampedArray; aspectRatio: number }
export function sampleImage(image: HTMLImageElement, maxSide = 512): PixelSample {
  const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas pixel sampling is unavailable in this browser.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  try {
    return { width: canvas.width, height: canvas.height, data: context.getImageData(0, 0, canvas.width, canvas.height).data, aspectRatio: image.naturalWidth / image.naturalHeight };
  } catch {
    throw new Error("Pixel access was blocked. The image host must allow CORS; try a local image instead.");
  } finally { canvas.width = 0; canvas.height = 0; }
}
