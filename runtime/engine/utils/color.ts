import { lerp } from "./math";
import type { ParticleConfig } from "../../types";
export const parseColor = (color: string) => parseInt(color.slice(1), 16);
export function mixColor(a: string, b: string, t: number) {
  const x = parseColor(a), y = parseColor(b);
  return (Math.round(lerp(x >> 16 & 255, y >> 16 & 255, t)) << 16)
    | (Math.round(lerp(x >> 8 & 255, y >> 8 & 255, t)) << 8)
    | Math.round(lerp(x & 255, y & 255, t));
}

/** Shades through the chosen color while preserving source brightness. Rec.709
 * weights operate on sRGB channels here, not physically linear light. Shadows
 * interpolate black→tint; highlights interpolate tint→white. */
export function resolveParticleColor(original: number, baseX: number, settings: ParticleConfig["particle"]): number {
  if (settings.colorMode === "original") return original;
  if (settings.colorMode === "gradient") return mixColor(settings.gradientColors[0], settings.gradientColors[1], baseX);
  const tint = parseColor(settings.color);
  if (settings.solidStyle !== "grayscale") return tint;
  const brightness = ((original >> 16 & 255) * 0.2126 + (original >> 8 & 255) * 0.7152 + (original & 255) * 0.0722) / 255;
  const red = tint >> 16 & 255, green = tint >> 8 & 255, blue = tint & 255;
  const anchor = (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255;
  if (brightness <= anchor && anchor > 0) {
    const shade = brightness / anchor;
    return Math.round(red * shade) << 16 | Math.round(green * shade) << 8 | Math.round(blue * shade);
  }
  // A black tint (anchor=0) still has highlights instead of collapsing to black.
  const highlight = anchor < 1 ? (brightness - anchor) / (1 - anchor) : brightness;
  return Math.round(lerp(red, 255, highlight)) << 16
    | Math.round(lerp(green, 255, highlight)) << 8
    | Math.round(lerp(blue, 255, highlight));
}
