#!/usr/bin/env node
/**
 * SoftX World — blog cover without a photo (SXW-1).
 *
 * Turns one of the company's own brand backgrounds
 * (marketing/linkedin/launch-kit/backgrounds/*.png — abstract, on-palette,
 * generated with the brief "no text, no logos, no people, negative space for
 * text overlay") into a landscape blog cover, the way the LinkedIn compositor
 * (composite-graphics-batch3.mjs) does it: background full-bleed, then a soft
 * brand-navy scrim so the page's white headline stays readable. No text is
 * baked in — the post page and the listing card print the title themselves.
 *
 * Used for a post whose third-party stock photo has been deleted, so the
 * cover no longer depends on a hot-linked URL. No network access and no new
 * dependency: sharp is a transitive dependency of next, so run this with
 * node_modules installed (npm ci).
 *
 * Usage:  node scripts/make-blog-cover.mjs <slug> [--background post-6-few-clients] [--out dir]
 * Deterministic for a given sharp/libvips build: no clock, seed or network.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KIT = path.join(root, 'marketing/linkedin/launch-kit/backgrounds');

const args = process.argv.slice(2);
const [slug, ...rest] = args;
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('usage: node scripts/make-blog-cover.mjs <slug> [--background post-6-few-clients] [--out dir]');
  process.exit(2);
}
const arg = (name, fallback) => {
  const i = rest.indexOf(name);
  return i === -1 ? fallback : rest[i + 1];
};
const background = arg('--background', 'post-6-few-clients');
if (!/^[a-z0-9-]+$/.test(background)) {
  console.error(`check the --background name: ${background}`);
  process.exit(2);
}
const outDir = path.resolve(arg('--out', path.join(root, 'public/media/blog')));
await mkdir(outDir, { recursive: true }); // --out may name a folder that does not exist yet

// 1200x630 (~1.9:1): the standard Open Graph image size, wide enough for the
// full-width hero and matching the 1200 px width of the other covers.
const W = 1200;
const H = 630;
// The same scrim the compositor draws over its background, at its strength.
// The page adds its own bg-secondary-900/60 on top in the hero.
const SCRIM = '#08284b'; // brand navy (rgba(8,40,75) in the compositor)
const SCRIM_OPACITY = 0.28;

const src = path.join(KIT, `${background}.png`);
const out = path.join(outDir, `${slug}.webp`);
const source = await sharp(src).metadata();
if (!source.width || !source.height) throw new Error(`cannot read ${path.relative(root, src)}`);

await sharp(src)
  // cover-crop the square background to 1.9:1, keeping the middle band
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${SCRIM}" fill-opacity="${SCRIM_OPACITY}"/></svg>`) }])
  .webp({ quality: 82, effort: 6 })
  .toFile(out);

const meta = await sharp(out).metadata();
console.log(`wrote ${path.relative(root, out)} ${meta.width}x${meta.height} ${meta.format} (background: ${background}.png ${source.width}x${source.height})`);
