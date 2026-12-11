// Dibuja las imágenes de un post de redes desde su archivo, en public/social/:
// la foto 4:5 (`image`, desde `card:`) o las láminas de un carrusel (`slides`, desde `cards:`, una
// tarjeta por lámina, 1080 × 1350; la primera es la portada y lleva «Desliza»; cada una lleva su n/total).
// Todo sale en JPEG (.jpg), que es lo único que acepta la API de Instagram.
// Layouts y campos: brand/templates/social-post.html. Portado de Estable Studio (mismo dueño).
//
//   node brand/render-post.mjs content/social/2026-12-15-enlace-de-resenas.md
//
// Usa Playwright si está (en la nube de Claude Code ya viene); si no, playwright-core con CHROME_PATH.
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const file = process.argv[2];
if (!file) throw new Error('Dale el archivo del post: node brand/render-post.mjs content/social/<post>.md');

const src = readFileSync(resolve(root, file), 'utf8').replace(/\r\n/g, '\n');
const front = /^---\n([\s\S]*?)\n---\n/.exec(src);
if (!front) throw new Error(`${file}: no tiene front matter`);
const meta = parse(front[1]);
const names = [meta.image, ...(Array.isArray(meta.slides) ? meta.slides : [])].filter(Boolean);
if (!names.length) throw new Error(`${file}: necesita image: (con card:) o slides: (con cards:)`);
for (const name of names)
  if (!/^[a-z0-9-]+\.jpg$/.test(name)) throw new Error(`${file}: ${name}: las imágenes van en minúsculas-con-guiones.jpg`);
if (meta.image && !meta.card) throw new Error(`${file}: image: necesita card:`);
if (meta.slides && (!Array.isArray(meta.cards) || meta.cards.length !== meta.slides.length))
  throw new Error(`${file}: slides: y cards: deben tener la misma cantidad (una tarjeta por lámina)`);

async function chromium() {
  try {
    return (await import('playwright')).chromium;
  } catch {
    try {
      const global = execSync('npm root -g').toString().trim();
      return createRequire(join(global, 'x.js'))('playwright').chromium;
    } catch {
      return (await import('playwright-core')).chromium;
    }
  }
}
const browser = await (await chromium()).launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

async function render(height, fileName, c) {
  const page = await browser.newPage({ viewport: { width: 1200, height: height + 120 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${pathToFileURL(join(here, 'templates/social-post.html')).href}#${encodeURIComponent(JSON.stringify({ ...c, height }))}`);
  await page.evaluate(() => Promise.all(['800 16px "Bricolage Grotesque"', '500 16px "DM Mono"', 'italic 16px "Instrument Serif"'].map((f) => document.fonts.load(f))));
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() =>
    ['Bricolage Grotesque', 'DM Mono', 'Instrument Serif'].filter((f) => ![...document.fonts].some((ff) => ff.family.replace(/"/g, '') === f && ff.status === 'loaded')));
  if (missing.length) throw new Error(`No cargaron las fuentes: ${missing.join(', ')} (brand/templates/fonts/)`);
  // Las fuentes cambian el tamaño del texto: vuelve a dibujar para que el ajuste del titular las use.
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  if (errors.length) throw new Error(`${file}: la plantilla falló: ${errors.join('; ')}`);
  const error = await page.evaluate(() => (document.getElementById('card').className ? '' : document.getElementById('card').textContent));
  if (error) throw new Error(`${file}: ${error}`);
  const problems = await page.evaluate(() => (window.fitProblems ? window.fitProblems() : []));
  if (problems.length) throw new Error(`${file}: ${fileName}: ${problems.join('; ')}`);
  const out = join(root, 'public/social', fileName);
  mkdirSync(dirname(out), { recursive: true });
  const box = await page.evaluate((h) => {
    const r = document.getElementById('card').getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), width: 1080, height: h };
  }, height);
  await page.screenshot({ path: out, clip: box, type: 'jpeg', quality: 92 });
  await page.close();
  console.log(`✓ public/social/${fileName}`);
}

if (meta.image) await render(1350, meta.image, meta.card);
if (meta.slides) {
  const total = meta.slides.length;
  for (let i = 0; i < total; i++)
    await render(1350, meta.slides[i], { hint: i === 0 ? 'Desliza' : undefined, ...meta.cards[i], n: i + 1, total });
}
await browser.close();
