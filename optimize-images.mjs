/**
 * Responsive image pipeline for the portfolio.
 * Run from the site root (folder that contains images/):
 *   node optimize-images.mjs
 *
 * Requires: npm i sharp
 * For each master file below, writes:
 *   name-{w}.jpg, name-{w}.webp, name-{w}.avif
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

const OUT = 'images';
const jobs = [
  // [master path or null if already sized, basename, widths, fit]
  { master: 'images/portrait-880.jpg', base: 'portrait', widths: [480, 880], aspect: [4, 5] },
  { master: 'images/smile-720.jpg', base: 'smile', widths: [96, 360, 720], aspect: null },
  { master: 'images/oh-table-900.jpg', base: 'oh-table', widths: [320, 480, 720, 900], aspect: null },
  { master: 'images/oh-swing-900.jpg', base: 'oh-swing', widths: [320, 480, 720, 900], aspect: null },
  { master: 'images/py-2-800.jpg', base: 'py-2', widths: [320, 480, 800], aspect: null },
  { master: 'images/py-1-800.jpg', base: 'py-1', widths: [320, 480, 800], aspect: null },
  { master: 'images/flyer-860.jpg', base: 'flyer', widths: [430, 860], aspect: null },
  { master: 'images/avatar-120.jpg', base: 'avatar', widths: [42, 84, 120], aspect: [1, 1] },
];

if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

async function encode(buf, width, base) {
  const pipeline = sharp(buf).resize({ width, withoutEnlargement: true });
  await Promise.all([
    pipeline.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, `${base}-${width}.jpg`)),
    pipeline.clone().webp({ quality: 78 }).toFile(join(OUT, `${base}-${width}.webp`)),
    pipeline.clone().avif({ quality: 50 }).toFile(join(OUT, `${base}-${width}.avif`)),
  ]);
  console.log('  wrote', base, width);
}

for (const job of jobs) {
  if (!existsSync(job.master)) {
    console.warn('skip (missing):', job.master);
    continue;
  }
  console.log('processing', job.master);
  const buf = await sharp(job.master).rotate().toBuffer();
  for (const w of job.widths) {
    await encode(buf, w, job.base);
  }
}
console.log('Done. Point HTML srcset at the new files (AVIF → WebP → JPEG).');
