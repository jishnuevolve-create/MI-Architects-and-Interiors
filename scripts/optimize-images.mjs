/**
 * Converts source photos in /assets-src into responsive WebP files in /public/images
 * and writes a manifest (src/data/image-manifest.json) that the <Picture> component reads.
 *
 * Usage: npm run images
 * To add a real project photo: drop the JPG/PNG into assets-src/photos, run the script,
 * then reference it by file name (without extension) in src/data/projects.js.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { buildBrand } from './brand.mjs';
import { buildClientLogos } from './client-logos.mjs';

const root = path.resolve(import.meta.dirname, '..');
const srcRoot = path.join(root, 'assets-src');
const outRoot = path.join(root, 'public', 'images');
const manifestPath = path.join(root, 'src', 'data', 'image-manifest.json');
const TARGET_WIDTHS = [480, 800, 1200, 1600, 2000];

fs.mkdirSync(outRoot, { recursive: true });
const manifest = {};

// Folders to convert. "work/<project>" holds the sector portfolio, one folder per project.
const folders = ['photos', 'film'];
const workDir = path.join(srcRoot, 'work');
if (fs.existsSync(workDir)) {
  for (const p of fs.readdirSync(workDir)) {
    if (fs.statSync(path.join(workDir, p)).isDirectory()) folders.push(`work/${p}`);
  }
}

for (const folder of folders) {
  const dir = path.join(srcRoot, folder);
  if (!fs.existsSync(dir)) continue;
  fs.mkdirSync(path.join(outRoot, folder), { recursive: true });
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const name = file.replace(/\.[^.]+$/, '');
    const input = path.join(dir, file);
    const { width, height } = await sharp(input).metadata();
    const widths = TARGET_WIDTHS.filter((w) => w < width * 0.95);
    if (width <= 2000) widths.push(width);
    for (const w of widths) {
      await sharp(input)
        .rotate()
        .resize({ width: w })
        .webp({ quality: 84, effort: 5 })
        .toFile(path.join(outRoot, folder, `${name}-${w}.webp`));
    }
    // Tiny blurred placeholder used while the real image loads.
    const blur = await sharp(input).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer();
    manifest[`${folder}/${name}`] = {
      base: `/images/${folder}/${name}`,
      widths,
      width,
      height,
      placeholder: `data:image/webp;base64,${blur.toString('base64')}`,
    };
    console.log(`${folder}/${name}  ${width}x${height}  -> ${widths.join(', ')}`);
  }
}

Object.assign(manifest, await buildClientLogos(srcRoot, outRoot));

fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

// Brand: logo, favicon and link-preview image.
await buildBrand();
