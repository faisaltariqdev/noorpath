#!/usr/bin/env node
/**
 * Builds WebP copies of raster images in public/marketing (originals are kept,
 * because OG/social tags and old image-search URLs still point at them).
 * For each image: name.webp (original width) and name-{640,960,1280}.webp
 * (only widths smaller than the original). The next/image loader in
 * src/lib/imageLoader.ts picks the right width for srcset.
 * Usage: node scripts/images/build-webp.mjs
 */
import { readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join, extname, basename } from "node:path";
import sharp from "sharp";

export const WIDTHS = [640, 960, 1280];
const DIRS = ["public/marketing", "public/marketing/noorani-qaida"];
let before = 0, after = 0;
const manifest = {};
for (const dir of DIRS) {
  for (const f of readdirSync(dir)) {
    const ext = extname(f).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const src = join(dir, f);
    const name = basename(f, extname(f));
    const meta = await sharp(src).metadata();
    before += statSync(src).size;
    const targets = [[join(dir, `${name}.webp`), meta.width]];
    for (const w of WIDTHS) if (w < meta.width) targets.push([join(dir, `${name}-${w}.webp`), w]);
    for (const [out, w] of targets) {
      if (!existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs) {
        await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(out);
      }
    }
    const publicPath = "/" + src.replace(/^public\//, "");
    manifest[publicPath] = {
      webp: publicPath.replace(/\.(jpe?g|png)$/i, ".webp"),
      width: meta.width,
      widths: targets.slice(1).map(([, w]) => w),
    };
    const full = statSync(targets[0][0]).size;
    after += full;
    console.log(`${f}: ${statSync(src).size} -> ${full} (${targets.length} files)`);
  }
}
writeFileSync("src/lib/webp-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`total full-size: ${before} -> ${after} bytes`);
