#!/usr/bin/env node
// ReviewsPR: crea un enlace y su código QR listo para imprimir.
//
//   node scripts/nuevo.js cafe --resena <Place ID>      reviewspr.com/cafe/resena
//   node scripts/nuevo.js cafe --mapa <Place ID>        reviewspr.com/cafe/mapa
//   node scripts/nuevo.js cafe --wa 7875551234          reviewspr.com/cafe/wa
//   node scripts/nuevo.js cafe bb1 https://cafe.com --fuente billboard --campana verano --vence 2027-03-31
//
// Opciones: --fuente, --medio, --campana (etiquetas de campaña), --vence <fecha>,
// --respaldo <URL> (adónde va el enlace vencido), --local (base de datos local),
// --seco (solo muestra el SQL y hace el QR, sin guardar).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import QRCode from 'qrcode';

const NOMBRE = /^[a-z0-9][a-z0-9-]*$/;
// Rutas del propio sitio: no pueden ser nombre de negocio.
const RESERVADOS = new Set(['api', 'panel', 'sticker', 'stand', 'cuenta', 'robots.txt', 'blog', 'social', 'sitemap.xml']); // igual que en cuenta.js

export function crearEnlace({ business, use = '', destination, opciones = {} }) {
  if (opciones.resena) { use = 'resena'; destination = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(opciones.resena)}`; }
  else if (opciones.mapa) { use = 'mapa'; destination = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business)}&destination_place_id=${encodeURIComponent(opciones.mapa)}`; }
  else if (opciones.wa) {
    let tel = opciones.wa.replace(/\D/g, '');
    if (tel.length === 10) tel = '1' + tel; // número de Puerto Rico sin el 1
    if (tel.length < 11) throw new Error(`Teléfono incompleto: ${opciones.wa}`);
    use = 'wa'; destination = `https://wa.me/${tel}`;
  }

  if (!NOMBRE.test(business || '')) throw new Error('El nombre del negocio solo lleva minúsculas, números y guiones: cafe, cafe-del-pueblo.');
  if (RESERVADOS.has(business)) throw new Error(`"${business}" está reservado para el sitio. Usa otro nombre.`);
  if (use && !NOMBRE.test(use)) throw new Error('El uso solo lleva minúsculas, números y guiones: resena, mapa, bb1.');
  if (!destination) throw new Error('Falta el destino: una URL, o --resena, --mapa o --wa.');
  for (const u of [destination, opciones.respaldo]) {
    if (u && !/^https?:\/\//.test(new URL(u).href)) throw new Error(`No es una URL http(s): ${u}`);
  }
  let vence = null;
  if (opciones.vence) {
    // Una fecha sola vence al final de ese día en Puerto Rico (UTC-4).
    const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(opciones.vence) ? `${opciones.vence}T23:59:59-04:00` : opciones.vence);
    if (isNaN(d)) throw new Error(`Fecha no válida: ${opciones.vence}`);
    vence = d.toISOString().replace(/\.\d+Z$/, 'Z');
  }

  const ruta = use ? `${business}/${use}` : business;
  const sql = (v) => (v == null ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);
  const valores = [business, use, destination, opciones.fuente, opciones.medio, opciones.campana, vence, opciones.respaldo];
  return {
    ruta,
    // El QR lleva ?qr para distinguir escaneado de escrito. El texto impreso no.
    urlQR: `https://reviewspr.com/${ruta}?qr`,
    // El chip NFC de la Postal ReviewsPR lleva ?nfc: así se cuenta tocado aparte de escaneado.
    urlNFC: `https://reviewspr.com/${ruta}?nfc`,
    texto: `ReviewsPR.com/${ruta}`,
    sql: `INSERT INTO links (business, use, destination, utm_source, utm_medium, utm_campaign, expires_at, fallback) VALUES (${valores.map(sql).join(', ')});`,
  };
}

export async function qrSVG(enlace) {
  const qr = QRCode.create(enlace.urlQR, { errorCorrectionLevel: 'M' });
  const n = qr.modules.size, margen = 4, ancho = n + margen * 2;
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (qr.modules.get(y, x)) d += `M${x + margen} ${y + margen}h1v1h-1z`;
  }
  const letra = Math.min(2.4, (ancho - 2) / (enlace.texto.length * 0.56));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${ancho + 7}" width="${ancho * 10}" height="${(ancho + 7) * 10}">
<rect width="100%" height="100%" fill="#fff"/>
<path d="${d}" fill="#000" shape-rendering="crispEdges"/>
<text x="${ancho / 2}" y="${ancho + 1}" text-anchor="middle" font-family="Bricolage Grotesque, Helvetica, Arial, sans-serif" font-size="${letra.toFixed(2)}" font-weight="700" fill="#14110F">${enlace.texto}</text>
<text x="${ancho / 2}" y="${ancho + 4.6}" text-anchor="middle" font-family="Bricolage Grotesque, Helvetica, Arial, sans-serif" font-size="2" fill="#14110F">Escanea y reseña.</text>
</svg>
`;
}

async function main() {
  const { values: opciones, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      resena: { type: 'string' }, mapa: { type: 'string' }, wa: { type: 'string' },
      fuente: { type: 'string' }, medio: { type: 'string' }, campana: { type: 'string' },
      vence: { type: 'string' }, respaldo: { type: 'string' },
      local: { type: 'boolean' }, seco: { type: 'boolean' },
    },
  });
  const atajo = opciones.resena || opciones.mapa || opciones.wa;
  const [business, use, destination] = atajo ? [positionals[0]] : positionals.length === 2 ? [positionals[0], '', positionals[1]] : positionals;
  const enlace = crearEnlace({ business, use, destination, opciones });

  if (opciones.seco) console.log(enlace.sql);
  else execFileSync('npx', ['wrangler', 'd1', 'execute', 'reviewspr', opciones.local ? '--local' : '--remote', '--command', enlace.sql], { stdio: 'inherit' });

  mkdirSync('qr', { recursive: true });
  const archivo = `qr/${enlace.ruta.replace('/', '-')}.svg`;
  writeFileSync(archivo, await qrSVG(enlace));
  console.log(`Enlace: https://reviewspr.com/${enlace.ruta}\nQR:     ${archivo}\nChip NFC (escribir en la etiqueta): ${enlace.urlNFC}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
