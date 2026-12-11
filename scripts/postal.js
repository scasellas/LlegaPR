// Genera la Postal ReviewsPR en PDF (y PNG de vista previa) desde docs/postal/.
//   node scripts/postal.js                         → postal en blanco, para la imprenta (cuadro vacío para la etiqueta)
//   node scripts/postal.js cafe "Café del Pueblo"  → postal lista de un negocio, con su QR y nombre impresos (impresora de casa / Cricut)
//                                                    y su etiqueta de 2×2 in suelta, por si la postal vino de la imprenta.
// Usa el Chromium con Playwright de la máquina (require('playwright')).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import QRCode from 'qrcode';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(raiz, 'docs/postal');
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Etiqueta de 2×2 in: QR del enlace ?qr y el nombre del negocio.
export function etiquetaSVG(negocio, nombre) {
  const url = `https://reviewspr.com/${negocio}/resena?qr`;
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const n = qr.modules.size;
  const lado = 200, qrLado = 150, x0 = (lado - qrLado) / 2, y0 = 12, m = qrLado / n;
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(y, x)) d += `M${(x0 + x * m).toFixed(3)} ${(y0 + y * m).toFixed(3)}h${m.toFixed(3)}v${m.toFixed(3)}h-${m.toFixed(3)}z`;
  const letra = Math.min(15, 176 / (nombre.length * 0.55));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" width="2in" height="2in">
<rect width="${lado}" height="${lado}" rx="12" fill="#fff"/>
<path d="${d}" fill="#14110F" shape-rendering="crispEdges"/>
<text x="100" y="180" text-anchor="middle" font-family="Bricolage Grotesque, Helvetica, Arial, sans-serif" font-weight="800" font-size="${letra.toFixed(1)}" fill="#14110F">${esc(nombre)}</text>
<text x="100" y="193" text-anchor="middle" font-family="DM Mono, monospace" font-size="7" letter-spacing="1" fill="#8a8178">REVIEWSPR.COM/${esc(negocio.toUpperCase())}</text>
</svg>`;
}

async function main() {
  const [negocio, nombre] = process.argv.slice(2);
  const { chromium } = createRequire(import.meta.url)('playwright');
  const salida = path.join(dir, 'salida');
  await mkdir(salida, { recursive: true });
  let etiqueta = '';
  if (negocio) {
    if (!nombre) throw new Error('Falta el nombre: node scripts/postal.js cafe "Café del Pueblo"');
    const svg = etiquetaSVG(negocio, nombre);
    await writeFile(path.join(salida, `etiqueta-${negocio}.svg`), svg);
    etiqueta = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 504, height: 696 }, deviceScaleFactor: 2 });
  const piezas = [['exterior', etiqueta ? `?etiqueta=${encodeURIComponent(etiqueta)}` : ''], ['interior', '']];
  const sufijo = negocio ? `-${negocio}` : '-imprenta';
  for (const [pieza, q] of piezas) {
    const url = pathToFileURL(path.join(dir, `${pieza}.html`)).href;
    await p.goto(url + q); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.pdf({ path: path.join(salida, `${pieza}${sufijo}.pdf`), width: '5.25in', height: '7.25in', printBackground: true, pageRanges: '1' });
    await p.goto(url + (q ? q + '&' : '?') + 'guias'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(salida, `${pieza}${sufijo}-guias.png`) });
  }
  await b.close();
  console.log('Listo en', path.relative(raiz, salida));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
