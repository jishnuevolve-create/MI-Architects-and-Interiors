/**
 * Brand files from the MIARQ wordmark (Concept 02, "Angles Meet Curves", from the
 * logo concept presentation). The master is the wordmark cut out of the presentation
 * as white on transparent; it is only recoloured and resized here, never redrawn.
 *
 * Writes to public/brand/:
 *   logo-dark.png   wordmark in espresso, for light backgrounds (header, schema logo)
 *   logo-light.png  wordmark in white, for dark backgrounds (footer)
 *   favicon.png     the wordmark's M on ivory (browser tab / home-screen icon)
 *   og-image.jpg    link-preview image from the hero photograph
 *
 * Run on its own with `node scripts/brand.mjs`; `npm run images` also runs it.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const srcRoot = path.join(root, 'assets-src');
const brandOut = path.join(root, 'public', 'brand');

const ESPRESSO = [74, 51, 38];
const IVORY = '#F6F1E8';

export async function buildBrand() {
  const master = path.join(srcRoot, 'brand', 'miarq-wordmark.png');
  if (!fs.existsSync(master)) return;
  fs.mkdirSync(brandOut, { recursive: true });

  const { data, info } = await sharp(master).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const tint = (rgb) => {
    const px = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      px[i * 4] = rgb[0];
      px[i * 4 + 1] = rgb[1];
      px[i * 4 + 2] = rgb[2];
      px[i * 4 + 3] = data[i * 4 + 3];
    }
    return sharp(px, { raw: { width, height, channels: 4 } });
  };
  // 2x the largest drawn size (header ~40px tall) keeps it sharp on retina screens.
  const H = 96;
  await tint(ESPRESSO).resize({ height: H }).png().toFile(path.join(brandOut, 'logo-dark.png'));
  await tint([255, 255, 255]).resize({ height: H }).png().toFile(path.join(brandOut, 'logo-light.png'));

  // Favicon: the M (first letter, about 21% of the wordmark's width) on ivory.
  const mWidth = Math.round(width * 0.21);
  const m = await tint(ESPRESSO).extract({ left: 0, top: 0, width: mWidth, height }).png().toBuffer();
  const mark = await sharp(m).trim().resize(132, 132, { fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: IVORY } })
    .composite([{ input: mark, gravity: 'centre' }])
    .flatten({ background: IVORY })
    .png()
    .toFile(path.join(brandOut, 'favicon.png'));

  const hero = path.join(srcRoot, 'photos', 'residence-lounge.jpg');
  if (fs.existsSync(hero)) {
    await sharp(hero)
      .resize(1200, 630, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 82 })
      .toFile(path.join(brandOut, 'og-image.jpg'));
  }
  console.log(`brand: wordmark ${width}x${height}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await buildBrand();
