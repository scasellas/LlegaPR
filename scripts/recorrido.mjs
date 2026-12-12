// Saca las capturas del embudo completo para la página "recorrido".
// Uso: node scripts/recorrido.mjs <carpeta-salida>   (antes: node scripts/vista-portada.mjs)
import { createRequire } from 'module';
import { execSync } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';
const require = createRequire(execSync('npm root -g').toString().trim() + '/');
const { chromium } = require('playwright');

const RAIZ = path.resolve(new URL('..', import.meta.url).pathname);
const OUT = path.resolve(process.argv[2] || 'recorrido');
const IMG = path.join(OUT, 'img');
fs.mkdirSync(IMG, { recursive: true });
const TIPOS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
function servir(raiz) {
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(r);
    }).listen(0, '127.0.0.1', () => ok(s));
  });
}
const portada = await servir(path.join(RAIZ, '.taste-skill/portada'));
const embudo = await servir(path.join(RAIZ, 'docs/embudo'));
const P = `http://127.0.0.1:${portada.address().port}/`;
const E = `http://127.0.0.1:${embudo.address().port}/`;
const SIN_BORRADOR = '.borrador{display:none!important}';

const b = await chromium.launch();
const datos = { anuncios: [], partes: {} };

async function pagina(w, h, dpr = 2) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
  return c.newPage();
}
async function cargar(p, url) {
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: SIN_BORRADOR });
  // baja por toda la página para que carguen las imágenes perezosas
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(400);
}
// Página entera en trozos (un JPEG muy alto no cabe en un solo archivo).
async function enTrozos(p, nombre, alto = 2400) {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const W = p.viewportSize().width;
  const lista = [];
  for (let y = 0, i = 1; y < H; y += alto, i++) {
    const f = `${nombre}-${i}.jpg`;
    await p.screenshot({ path: path.join(IMG, f), fullPage: true, type: 'jpeg', quality: 78, clip: { x: 0, y, width: W, height: Math.min(alto, H - y) } });
    lista.push(f);
  }
  datos.partes[nombre] = lista;
}

// 1. Anuncios
{
  const p = await pagina(1280, 900);
  await cargar(p, E + 'anuncios.html');
  const ads = p.locator('article.ad');
  const n = await ads.count();
  for (let i = 0; i < n; i++) {
    const a = ads.nth(i);
    const angulo = (await a.locator('.tipo b').first().textContent().catch(() => '')) || '';
    const porque = await a.locator('.tipo').first().evaluate(t => { const c = t.cloneNode(true); c.querySelectorAll('b,a').forEach(x => x.remove()); return c.textContent.trim(); }).catch(() => '');
    await a.locator('.tipo').evaluate(t => t.style.display = 'none').catch(() => {});
    const f = `anuncio-${i + 1}.jpg`;
    await a.screenshot({ path: path.join(IMG, f), type: 'jpeg', quality: 82 });
    datos.anuncios.push({ f, angulo: angulo.trim(), porque });
  }
  await p.context().close();
}
// 2. Página de venta: computadora (primera pantalla) y celular (entera)
{
  const p = await pagina(1440, 900, 1);
  await cargar(p, P);
  await p.screenshot({ path: path.join(IMG, 'venta-computadora.jpg'), type: 'jpeg', quality: 80 });
  await p.context().close();
  const m = await pagina(390, 844);
  await cargar(m, P);
  await enTrozos(m, 'venta');
  await m.context().close();
}
// 3. Pago con el bump
{
  const p = await pagina(390, 844);
  await cargar(p, E + 'pago.html');
  await enTrozos(p, 'pago');
  await p.check('#segundo');
  await p.locator('#segundo').evaluate(e => e.closest('label').scrollIntoView({ block: 'start' }));
  const caja = await p.evaluate(() => { const a = document.querySelector('label[for=segundo]').getBoundingClientRect(); return { y: a.top + scrollY - 12, h: a.height + 24 }; });
  await p.screenshot({ path: path.join(IMG, 'bumps-marcados.jpg'), type: 'jpeg', quality: 82, fullPage: true, clip: { x: 0, y: caja.y, width: 390, height: caja.h } });
  await p.locator('.resumen').screenshot({ path: path.join(IMG, 'resumen-marcado.jpg'), type: 'jpeg', quality: 82 });
  datos.total = await p.locator('#total').textContent();
  await p.context().close();
}
// 4. La oferta después del pago (letrero de puerta)
{
  const p = await pagina(390, 844);
  await cargar(p, E + 'oto.html');
  await enTrozos(p, 'oto');
  await p.context().close();
}
// 5. Gracias
{
  const p = await pagina(390, 844);
  await cargar(p, E + 'gracias.html');
  await enTrozos(p, 'gracias');
  await p.context().close();
}
// 6. Correos, uno por uno
{
  const p = await pagina(900, 900);
  await cargar(p, E + 'correos.html');
  const cartas = p.locator('.carta');
  const n = await cartas.count();
  datos.correos = [];
  for (let i = 0; i < n; i++) {
    const c = cartas.nth(i);
    const cuando = (await c.locator('.cuando').innerText()).replace(/\s+/g, ' ').trim();
    const asunto = (await c.locator('.asunto').innerText()).trim();
    const tipo = (await c.locator('.tipo').innerText().catch(() => '')).trim();
    const f = `correo-${i + 1}.jpg`;
    await c.screenshot({ path: path.join(IMG, f), type: 'jpeg', quality: 82 });
    datos.correos.push({ f, cuando, asunto, tipo });
  }
  await p.context().close();
}
// 7. La cuenta del dueño (miembros): usos del stand. Números de muestra, marcados como ejemplo.
{
  const { paginaCuenta } = await import(path.join(RAIZ, 'cuenta.js'));
  const destino = 'https://search.google.com/local/writereview?placeid=EJEMPLO';
  const html = paginaCuenta({
    slug: 'ejemplo', negocio: 'Café de ejemplo', destino, original: destino,
    datos: { hoy: 3, dias7: 21, dias30: 74, total: 74, primero: null,
      semanas: [0, 0, 0, 0, 9, 17, 27, 21].map((n, i) => ({ hace: 7 - i, n })) },
  });
  const p = await pagina(390, 844);
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => {
    const m = document.createElement('p');
    m.textContent = 'Ejemplo · números de muestra, no de un negocio real';
    m.style.cssText = 'margin:0;padding:.6rem 1rem;background:#FFC400;font:600 .85rem/1.3 system-ui;text-align:center';
    document.body.prepend(m);
  });
  await p.waitForTimeout(300);
  await enTrozos(p, 'cuenta');
  await p.context().close();
}
await b.close(); portada.close(); embudo.close();
fs.writeFileSync(path.join(OUT, 'datos.json'), JSON.stringify(datos, null, 1));
console.log(JSON.stringify(datos, null, 1));
