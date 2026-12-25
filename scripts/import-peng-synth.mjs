// Copies PengSynth's mark and converts its screenshots to WebP for "Selected work".
// Re-run when they change. Expects the peng-synth repo cloned next to this one.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const REPO = '../peng-synth';
const SRC = `${REPO}/docs/images`;
const OUT = 'public/work/peng-synth';
mkdirSync(OUT, { recursive: true });

for (const name of ['find-nadia', 'result']) {
  await sharp(`${SRC}/${name}.png`).resize(800).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`);
}
// The front card: the downloads and privacy summary from the result page.
await sharp(`${SRC}/result.png`)
  .extract({ left: 1310, top: 492, width: 526, height: 570 })
  .resize(400)
  .webp({ quality: 84 })
  .toFile(`${OUT}/privacy.webp`);

// The mark from the site's header, in white on a square canvas, because the project tabs are always on navy.
const path = readFileSync(`${REPO}/web/src/components/Logo.astro`, 'utf8').match(/<path d="([^"]+)"/)[1];
writeFileSync(`${OUT}/logo-dark.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -3 32 32"><path fill="#fff" d="${path}"/></svg>\n`);
console.log(`wrote ${OUT}`);
