const acceptedTypes = new Set(["image/png", "image/jpeg", "image/webp"]);

export function validateImageFile(file: File): string | null {
  if (!acceptedTypes.has(file.type)) return "請選擇 PNG、JPG 或 WebP 圖片。";
  if (file.size > 15 * 1024 * 1024) return "圖片超過 15 MB，請先縮小檔案。";
  if (file.size === 0) return "圖片檔案是空的，請選擇其他圖片。";
  return null;
}
