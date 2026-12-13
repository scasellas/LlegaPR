// Renders a social post's images from its file, into content/social/images/: the square `image`
// from `card:`, the 4:5 `image_portrait` for an Instagram photo post if the post names one, and
// the carousel `slides` from `cards:` (one card per slide, 1080 × 1350; the first is the cover,
// which gets a swipe hint, and each card gets its `n` and `total`).
// A file named .jpg is saved as a JPEG, which is the only kind of image Instagram's API takes: the
// 4:5 image and the slides are .jpg, and so is the square one when it is the Instagram photo.
// A card is a headline and one device, or on a cover one picture (brand/templates/compose.js has
// the layouts and fields, art.js the pictures).
//
//   npm i --no-save playwright          (once; set CHROME_PATH to use a Chrome/Chromium you have)
//   node brand/render-post.mjs content/social/2026-12-15-nadie-pide-la-resena.md
//   node brand/render-post.mjs <post.md> --out <folder>     (a draft: the images go to that folder instead)
//
// Layouts and fields: brand/templates/compose.js and social-post.html. The cards never show a
// price, promise stars or offer anything for a review: brand/card-rules.mjs stops the obvious slips.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { broken, flagged } from './card-rules.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const outDir = outAt >= 0 && args[outAt + 1] ? resolve(args[outAt + 1]) : join(root, 'content/social/images');
const file = args.find((a, i) => !a.startsWith('--') && (outAt < 0 || i !== outAt + 1));
if (!file) throw new Error('Give the post file: node brand/render-post.mjs content/social/<post>.md [--out <folder>]');
/** A file's path as the report names it: from the repository's root when it is inside it. */
const named = (p) => (relative(root, p).startsWith('..') ? p : relative(root, p).replace(/\\/g, '/'));

const src = readFileSync(resolve(root, file), 'utf8').replace(/\r\n/g, '\n');
const front = /^---\n([\s\S]*?)\n---\n/.exec(src);
if (!front) throw new Error(`${file}: no front matter`);
const meta = parse(front[1]);
if (!meta.image || !meta.card) throw new Error(`${file}: needs image: and card:`);
for (const name of [meta.image, meta.image_portrait, ...(Array.isArray(meta.slides) ? meta.slides : [])])
  if (name && !/^[a-z0-9-]+\.(png|jpg)$/.test(name))
    throw new Error(`${file}: ${name}: an image is named lowercase-dashes.png, or .jpg for a JPEG`);
if (meta.slides && (!Array.isArray(meta.cards) || meta.cards.length !== meta.slides.length))
  throw new Error(`${file}: slides: and cards: must list the same number of entries (one card per slide)`);
const slips = broken([meta.card, meta.cards]);
if (slips.length) throw new Error(`${file}: the cards break the brand's rules:\n  - ${slips.join('\n  - ')}`);
const flags = flagged([meta.card, meta.cards]);
if (flags.length)
  console.warn(`! ${file}: read these before it goes out (right only on a card that quotes them as what not to say):\n  - ${flags.join('\n  - ')}`);

const FONTS = ['Bricolage Grotesque', 'Instrument Serif', 'Figtree'];
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

async function render(height, fileName, c = meta.card) {
  const page = await browser.newPage({ viewport: { width: 1200, height: height + 120 } });
  // A script error in the template would leave an empty card and a blank image: stop instead.
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(
    `${pathToFileURL(join(here, 'templates/social-post.html')).href}#${encodeURIComponent(JSON.stringify({ ...c, height }))}`,
  );
  // Load all three brand faces, even ones this layout doesn't use (the browser only loads fonts a
  // page uses), so the check below can tell a missing font file from an unused one.
  await page.evaluate(() =>
    Promise.all(
      ['800 16px "Bricolage Grotesque"', 'italic 400 16px "Instrument Serif"', '16px Figtree', '700 16px Figtree'].map(
        (f) => document.fonts.load(f),
      ),
    ),
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.evaluate(() => window.Compose && document.querySelector('.cx') && window.Compose.fit(document));
  const missing = await page.evaluate(
    (fonts) =>
      fonts.filter(
        (f) => ![...document.fonts].some((ff) => ff.family.replace(/"/g, '') === f && ff.status === 'loaded'),
      ),
    FONTS,
  );
  if (missing.length) throw new Error(`Fonts didn't load: ${missing.join(', ')} (see templates/fonts.css)`);
  const error = await page.evaluate(() =>
    document.getElementById('card').className ? '' : document.getElementById('card').textContent,
  );
  if (errors.length) throw new Error(`${file}: the card template failed: ${errors.join('; ')}`);
  if (error) throw new Error(`${file}: ${error}`);
  if (!(await page.evaluate(() => document.getElementById('card').innerHTML.trim())))
    throw new Error(`${file}: the card came out empty (brand/templates/social-post.html)`);
  // Nothing may spill past the card's edges or be cut off.
  const overflow = await page.evaluate(() => {
    const c = document.getElementById('card').getBoundingClientRect();
    return [...document.querySelectorAll('#card .main, #card .foot')].some((e) => {
      const r = e.getBoundingClientRect();
      return r.bottom > c.bottom - 60 || r.right > c.right - 60;
    });
  });
  if (overflow) throw new Error(`${file}: the card's text doesn't fit; shorten the title or body`);
  // The composed layouts (scene, cover, message, rows, verdict, close) say what doesn't fit themselves.
  const problems = await page.evaluate(() => (window.fitProblems ? window.fitProblems() : []));
  if (problems.length) throw new Error(`${file}: ${fileName}: ${problems.join('; ')}`);
  const out = join(outDir, fileName);
  mkdirSync(dirname(out), { recursive: true });
  const box = await page.evaluate((h) => {
    const r = document.getElementById('card').getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), width: 1080, height: h };
  }, height);
  // A JPEG at a quality where flat colour and small type stay clean.
  await page.screenshot({ path: out, clip: box, ...(fileName.endsWith('.jpg') ? { type: 'jpeg', quality: 95 } : {}) });
  await page.close();
  console.log(`✓ ${named(out)}`);
}

await render(1080, meta.image);
if (meta.image_portrait) await render(1350, meta.image_portrait);
if (meta.slides) {
  const total = meta.slides.length;
  for (let i = 0; i < total; i++) {
    const c = { hint: i === 0 ? 'Desliza' : undefined, ...meta.cards[i], n: i + 1, total };
    await render(1350, meta.slides[i], c);
  }
}
await browser.close();
