// Builds PengEmployee's logo and screenshots for the "What we've built" section.
// Re-run when its screenshots or logo change. Expects the peng-employee repo cloned next to this one,
// and GEIST_TTF set to Geist-Medium.ttf from the `geist` npm package
// (npm pack geist, then dist/fonts/geist-sans/Geist-Medium.ttf in the tarball).
//
// public/work/peng-employee/logo-dark.svg is PengEmployee's own "first seat" logo
// (apps/web/src/components/Logo.tsx) in dark-card colours: the seats and "Peng" in #EEF2FF,
// the person and "Employee" in its opal mosaic, with the name outlined from Geist Medium so it
// renders the same everywhere (an SVG shown as an <img> cannot load web fonts).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { create } from 'fontkitten';
import sharp from 'sharp';

const REPO = '../peng-employee';
const SRC = `${REPO}/docs/images`;
const OUT = 'public/work/peng-employee';
mkdirSync(OUT, { recursive: true });

// Screenshots are 1440 wide; the cards use 16:10, so the 1440 × 900 top of each page.
const top = { left: 0, top: 0, width: 1440, height: 900 };
await sharp(`${SRC}/plan-ca.png`).extract(top).resize(800).webp({ quality: 80 }).toFile(`${OUT}/plan.webp`);
await sharp(`${SRC}/landing.png`).extract(top).resize(800).webp({ quality: 80 }).toFile(`${OUT}/landing.webp`);
// The front card: "Plan at a glance" from the budget plan, cropped from the 1440 × 1320 screenshot.
await sharp(`${SRC}/plan-us-budget.png`)
  .extract({ left: 976, top: 266, width: 296, height: 338 })
  .resize(400)
  .webp({ quality: 82 })
  .toFile(`${OUT}/budget.webp`);

// The logo.
if (!process.env.GEIST_TTF) throw new Error('Set GEIST_TTF to the path of Geist-Medium.ttf');
const font = create(readFileSync(process.env.GEIST_TTF));

const SIZE = 34; // font size in logo units: the same cap height as PengOPA's logo
const X0 = 72;
const BASELINE = 44;
const TRACKING = -0.02 * SIZE;
const scale = SIZE / font.unitsPerEm;

/** Outlines a word at x, returning its path data and where the next word starts. */
function outline(word, x) {
  const d = [];
  for (const g of font.glyphsForString(word)) {
    d.push(g.path.scale(scale, -scale).translate(x, BASELINE).toSVG());
    x += g.advanceWidth * scale + TRACKING;
  }
  return { d: d.join(' '), x };
}

const peng = outline('Peng', X0);
const employee = outline('Employee', peng.x);
const width = Math.ceil(employee.x - TRACKING + 3);
const mosaic = readFileSync(`${REPO}/apps/web/public/brand/opal-mosaic.webp`).toString('base64');
const img = (w, h) =>
  `<image href="data:image/webp;base64,${mosaic}" width="${w}" height="${h}" preserveAspectRatio="xMinYMin slice"/>`;
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 100) / 100));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 ${width - 3} 58" width="${width - 3}" height="58" role="img" aria-labelledby="t">
  <title id="t">PengEmployee</title>
  <defs><pattern id="opal" patternUnits="userSpaceOnUse" width="96" height="32">${img(96, 32)}</pattern><pattern id="opalw" patternUnits="userSpaceOnUse" width="420" height="140">${img(420, 140)}</pattern></defs>
  <g transform="translate(6 6) scale(1.625)"><g fill="#eef2ff"><rect x="17.5" y="0.5" width="14" height="14" rx="3.5"/><rect x="0.5" y="17.5" width="14" height="14" rx="3.5"/><rect x="17.5" y="17.5" width="14" height="14" rx="3.5"/></g><g fill="url(#opal)"><circle cx="7.5" cy="5" r="3.6"/><path d="M1.2 14.5c0-3.9 2.8-6.3 6.3-6.3s6.3 2.4 6.3 6.3z"/></g></g>
  <path fill="#eef2ff" d="${round(peng.d)}"/><path fill="url(#opalw)" d="${round(employee.d)}"/>
</svg>
`;
writeFileSync(`${OUT}/logo-dark.svg`, svg);
console.log(`wrote ${OUT} (logo ${width - 3} × 58)`);
