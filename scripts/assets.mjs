// Regenerates responsive images and the subset font. Run: npm run assets
import sharp from 'sharp';
import subsetFont from 'subset-font';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

await Promise.all(['public/img', 'public/fonts'].map((d) => mkdir(d, { recursive: true })));

const photos = {
  kirana: 'assets/kirana-shop.jpg',
  sweets: 'assets/indian-sweets.jpg',
  lehenga: 'assets/a-store-person-showcases-a-lehenga.jpg',
};
const widths = { kirana: [800, 1200, 1600], sweets: [480, 800, 1024], lehenga: [800, 1200, 1920] }; // keep in step with src/content.ts
const jobs = Object.entries(photos).flatMap(([name, src]) =>
  widths[name].map((w) =>
    sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).avif({ quality: 48, effort: 4 }).toFile(`public/img/${name}-${w}.avif`),
  ),
);

const files = 'node_modules/@fontsource-variable/anek-latin/files/anek-latin-';
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const font = async (from, text, to) =>
  writeFile(to, await subsetFont(await readFile(`${files}${from}-wght-normal.woff2`), text, { targetFormat: 'woff2' }));
jobs.push(font('latin', `${ascii}·–—‘’“”…©×`, 'public/fonts/anek.woff2'));
jobs.push(font('latin-ext', '₹', 'public/fonts/anek-inr.woff2'));
await Promise.all(jobs);
