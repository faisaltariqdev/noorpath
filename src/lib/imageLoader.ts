/**
 * next/image loader for the static Cloudflare export.
 * Serves the WebP copies built by scripts/images/build-webp.mjs and picks the
 * smallest pre-built width that covers the requested width, so srcset works
 * without an image server. Any image not in the manifest (SVG, icons, other
 * folders) is returned unchanged.
 */
import manifest from "./webp-manifest.json";

type Entry = { webp: string; width: number; widths: number[] };
const MAP = manifest as Record<string, Entry>;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const entry = MAP[src];
  if (!entry) return src;
  const fit = entry.widths.find((w) => w >= width);
  if (fit === undefined) return entry.webp;
  return entry.webp.replace(/\.webp$/, `-${fit}.webp`);
}
