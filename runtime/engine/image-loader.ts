export function loadImage(src: string, signal?: AbortSignal): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    let settled = false;
    const clean = () => { image.onload = null; image.onerror = null; signal?.removeEventListener("abort", abort); };
    const abort = () => { if (settled) return; settled = true; clean(); image.src = ""; reject(new DOMException("Image loading cancelled", "AbortError")); };
    image.onload = () => { if (settled) return; settled = true; clean(); if (!image.naturalWidth || !image.naturalHeight) reject(new Error("The image has no pixels.")); else resolve(image); };
    image.onerror = () => { if (settled) return; settled = true; clean(); reject(new Error("Unable to read this image. Use PNG, JPG or WebP; remote images must allow CORS.")); };
    if (signal?.aborted) return abort();
    signal?.addEventListener("abort", abort, { once: true });
    image.src = src;
  });
}
