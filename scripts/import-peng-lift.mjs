// Copies PengLift's mark and converts its screenshots to WebP for the "What we've built" section.
// Re-run when they change. Expects the peng-lift repo cloned next to this one.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const REPO = '../peng-lift';
const SRC = `${REPO}/docs/images`;
const OUT = 'public/work/peng-lift';
mkdirSync(OUT, { recursive: true });

for (const name of ['simulator', 'compare']) {
  await sharp(`${SRC}/${name}.png`).resize(800).webp({ quality: 80 }).toFile(`${OUT}/${name}.webp`);
}
// The front card: the first tower from the phone screenshot.
await sharp(`${SRC}/mobile.png`)
  .extract({ left: 0, top: 0, width: 780, height: 830 })
  .resize(400)
  .webp({ quality: 82 })
  .toFile(`${OUT}/phone.webp`);

// The favicon darkens in light mode; the project tabs are always on navy, so drop that rule.
const mark = readFileSync(`${REPO}/public/lift.svg`, 'utf8').replace(/\s*<style>[\s\S]*?<\/style>/, '');
writeFileSync(`${OUT}/logo-dark.svg`, mark);
console.log(`wrote ${OUT}`);
