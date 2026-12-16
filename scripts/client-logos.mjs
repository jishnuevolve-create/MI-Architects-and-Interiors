/**
 * Client logos: assets-src/clients/<name>.jpg|png -> public/images/clients/<name>-<w>.webp
 * Called by optimize-images.mjs (npm run images); returns manifest entries.
 *
 * Each logo keeps its own shape and colours. Its plain background (white or light grey) is
 * turned into pure white, matching the white tiles it sits on, and the empty margin is
 * trimmed, so every logo can be sized and centred the same way. Solid white instead of a
 * transparent background keeps each file a few KB.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const WIDTHS = [240, 480];

async function cleanLogo(input) {
  const { data, info } = await sharp(input).rotate().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  // Background colour = brightest of the four corners (all logos here sit on white or light grey).
  const corner = (x, y) => [...data.subarray((y * width + x) * 3, (y * width + x) * 3 + 3)];
  const bg = [corner(0, 0), corner(width - 1, 0), corner(0, height - 1), corner(width - 1, height - 1)]
    .sort((a, b) => b[0] + b[1] + b[2] - (a[0] + a[1] + a[2]))[0];

  const out = Buffer.alloc(width * height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    let a = 0;
    for (let c = 0; c < 3; c++) {
      const p = data[i + c];
      const room = p < bg[c] ? bg[c] : 255 - bg[c];
      if (room) a = Math.max(a, Math.abs(p - bg[c]) / room);
    }
    // Anything clearly different from the background is solid ink in its original colour;
    // only the soft edge in between is see-through. Faint JPEG noise is dropped.
    a = Math.min(1, Math.max(0, (a - 0.1) / 0.35));
    for (let c = 0; c < 3; c++) {
      out[o + c] = a ? Math.max(0, Math.min(255, Math.round(bg[c] + (data[i + c] - bg[c]) / a))) : 0;
    }
    out[o + 3] = Math.round(a * 255);
  }
  const trimmed = await sharp(out, { raw: { width, height, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
  return sharp(trimmed).flatten({ background: '#ffffff' }).png().toBuffer();
}

export async function buildClientLogos(srcRoot, outRoot) {
  const dir = path.join(srcRoot, 'clients');
  const entries = {};
  if (!fs.existsSync(dir)) return entries;
  fs.mkdirSync(path.join(outRoot, 'clients'), { recursive: true });
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const name = file.replace(/\.[^.]+$/, '');
    const logo = await cleanLogo(path.join(dir, file));
    const { width, height } = await sharp(logo).metadata();
    const widths = WIDTHS.filter((w) => w < width);
    widths.push(Math.min(width, 640));
    for (const w of widths) {
      await sharp(logo).resize({ width: w }).webp({ quality: 86, smartSubsample: true, effort: 6 })
        .toFile(path.join(outRoot, 'clients', `${name}-${w}.webp`));
    }
    entries[`clients/${name}`] = {
      base: `/images/clients/${name}`,
      widths,
      width,
      height,
      // Nothing behind a logo while it loads.
      placeholder: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
    };
    console.log(`clients/${name}  ${width}x${height}  -> ${widths.join(', ')}`);
  }
  return entries;
}
