// Corre el worker contra el esquema real en SQLite local.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';
import { crearEnlace, qrSVG } from './scripts/nuevo.js';
import { datosDesdeD1 } from './panel.js';
import { paginaEntrar } from './entrar.js';
import { paginaSticker } from './sticker.js';
import { contarResenas, resenasNuevas, tocaContar } from './resenasGoogle.js';
import { buscarNegocios } from './buscarNegocios.js';
import { urlCuenta, usos, nombreCorto, nombreLibre, destinoPermitido } from './cuenta.js';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1';

// Imita la interfaz de Cloudflare D1 sobre node:sqlite.
function nuevaBase() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  const DB = {
    prepare: (sql) => ({
      bind: (...args) => ({
        first: async () => db.prepare(sql).get(...args) ?? null,
        run: async () => db.prepare(sql).run(...args),
        all: async () => ({ results: db.prepare(sql).all(...args) }),
      }),
    }),
  };
  return { db, DB };
}

async function visitar(DB, ruta, { ua = IPHONE, city = 'Ponce' } = {}) {
  const pendientes = [];
  const request = new Request(`https://reviewspr.com${ruta}`, { headers: ua ? { 'User-Agent': ua } : {} });
  Object.defineProperty(request, 'cf', { value: { city } });
  const res = await worker.fetch(request, { DB }, { waitUntil: (p) => pendientes.push(p) });
  await Promise.all(pendientes);
  return res;
}

test('reenvía, añade las etiquetas de campaña, pasa las del visitante y anota la visita', async () => {
  const { db, DB } = nuevaBase();
  db.exec(crearEnlace({ business: 'cafe', use: 'bb1', destination: 'https://cafe.example/menu?x=1', opciones: { fuente: 'billboard', campana: 'verano' } }).sql);

  const res = await visitar(DB, '/Cafe/bb1/?qr&afiliado=77&utm_source=otro');
  assert.equal(res.status, 302);
  const destino = new URL(res.headers.get('Location'));
  assert.equal(destino.origin + destino.pathname, 'https://cafe.example/menu');
  assert.deepEqual(Object.fromEntries(destino.searchParams), { x: '1', afiliado: '77', utm_source: 'billboard', utm_campaign: 'verano' });

  await visitar(DB, '/cafe/bb1', { ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', city: null });
  const visitas = db.prepare('SELECT * FROM visits ORDER BY id').all();
  assert.equal(visitas.length, 2);
  assert.deepEqual({ ...visitas[0], id: 0, ts: '' }, { id: 0, business: 'cafe', use: 'bb1', ts: '', city: 'Ponce', device: 'iphone', via: 'qr' });
  assert.match(visitas[0].ts, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  assert.deepEqual([visitas[1].city, visitas[1].device, visitas[1].via], [null, 'computadora', 'escrito']);
  // Privacidad: la tabla no tiene dónde guardar IP ni nombres.
  assert.deepEqual(Object.keys(visitas[0]).sort(), ['business', 'city', 'device', 'id', 'ts', 'use', 'via']);
});

test('los atajos --resena, --mapa y --wa apuntan a Google y WhatsApp', async () => {
  const { db, DB } = nuevaBase();
  db.exec(crearEnlace({ business: 'cafe', opciones: { resena: 'ChIJabc123' } }).sql);
  db.exec(crearEnlace({ business: 'cafe', opciones: { mapa: 'ChIJabc123' } }).sql);
  db.exec(crearEnlace({ business: 'cafe', opciones: { wa: '(787) 555-1234' } }).sql);

  assert.equal((await visitar(DB, '/cafe/resena?qr')).headers.get('Location'), 'https://search.google.com/local/writereview?placeid=ChIJabc123');
  assert.equal((await visitar(DB, '/cafe/mapa')).headers.get('Location'), 'https://www.google.com/maps/dir/?api=1&destination=cafe&destination_place_id=ChIJabc123');
  assert.equal((await visitar(DB, '/cafe/wa')).headers.get('Location'), 'https://wa.me/17875551234');

  const enlace = crearEnlace({ business: 'cafe', opciones: { resena: 'ChIJabc123' } });
  assert.equal(enlace.urlQR, 'https://reviewspr.com/cafe/resena?qr');
  assert.equal(enlace.urlNFC, 'https://reviewspr.com/cafe/resena?nfc');
  // El chip de la postal se cuenta como tocado, y la marca no llega a Google.
  const tocado = await visitar(DB, '/cafe/resena?nfc');
  assert.equal(tocado.headers.get('Location'), 'https://search.google.com/local/writereview?placeid=ChIJabc123');
  const vias = db.prepare("SELECT via FROM visits WHERE use = 'resena' ORDER BY id").all().map((v) => v.via);
  assert.deepEqual(vias, ['qr', 'nfc']);
  const svg = await qrSVG(enlace);
  assert.match(svg, /ReviewsPR\.com\/cafe\/resena/);
  assert.match(svg, /Escanea y reseña\./);
  assert.throws(() => crearEnlace({ business: "ca'fe", destination: 'https://x.example' }));
});

test('un enlace vencido va a su página de respaldo y no se cuenta', async () => {
  const { db, DB } = nuevaBase();
  db.exec(crearEnlace({ business: 'cafe', use: 'promo', destination: 'https://cafe.example/promo', opciones: { vence: '2020-01-31', respaldo: 'https://cafe.example/' } }).sql);
  db.exec(crearEnlace({ business: 'cafe', use: 'viejo', destination: 'https://cafe.example/viejo', opciones: { vence: '2020-01-31' } }).sql);
  db.exec(crearEnlace({ business: 'cafe', use: 'vivo', destination: 'https://cafe.example/vivo', opciones: { vence: '2999-01-31' } }).sql);

  assert.equal((await visitar(DB, '/cafe/promo')).headers.get('Location'), 'https://cafe.example/');
  const sinRespaldo = await visitar(DB, '/cafe/viejo');
  assert.equal(sinRespaldo.status, 410);
  assert.match(await sinRespaldo.text(), /Este enlace no existe o ya terminó\./);
  assert.equal((await visitar(DB, '/cafe/vivo')).headers.get('Location'), 'https://cafe.example/vivo');
  assert.deepEqual(db.prepare('SELECT use FROM visits').all().map((v) => v.use), ['vivo']);
});

test('los bots y las vistas previas de enlaces se reenvían pero no se cuentan', async () => {
  const { db, DB } = nuevaBase();
  db.exec(crearEnlace({ business: 'cafe', opciones: { resena: 'ChIJabc123' } }).sql);
  for (const ua of ['Googlebot/2.1 (+http://www.google.com/bot.html)', 'facebookexternalhit/1.1', 'WhatsApp/2.23.20 A', 'Slackbot-LinkExpanding 1.0', '']) {
    assert.equal((await visitar(DB, '/cafe/resena', { ua })).status, 302);
  }
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM visits').get().n, 0);
});

test('página principal, enlace desconocido y robots.txt', async () => {
  const { db, DB } = nuevaBase();
  const inicio = await visitar(DB, '/');
  assert.equal(inicio.status, 200);
  const portada = await inicio.text();
  // La portada es la página de venta del stand y se puede indexar.
  assert.match(portada, /Quiero el stand/);
  // Precios en la portada: el stand ($37) y el envío ($8.95), los dos desde la primera pantalla;
  // el segundo stand y el letrero salen solo en el pago.
  const precios = portada.match(/\$\d+(?:\.\d+)?/g);
  assert.ok(precios.length >= 1 && precios.every((p) => p === '$37' || p === '$8.95'), precios.join(' '));
  const hero = portada.slice(portada.indexOf('id="hero-h"'), portada.indexOf('id="problema"'));
  assert.match(hero, /Quiero el stand por \$37/);
  assert.match(hero, /Un solo pago, sin mensualidad · \+ \$8\.95 de envío/);
  // Meta: InitiateCheckout al tocar un botón que va al pago.
  assert.match(portada, /fbq\('track', 'InitiateCheckout', \{ value: 37, currency: 'USD'/);
  assert.doesNotMatch(portada, /noindex/);
  // /stand y /sticker fueron otras versiones de la página y ya no existen: llevan a la portada.
  for (const vieja of ['/stand', '/sticker']) {
    const res = await visitar(DB, vieja);
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('Location'), '/');
  }
  // El crédito de Estable, el mismo componente de los sitios de clientes (public/esensee-credit.js).
  assert.match(portada, /<esensee-credit lang="es"><a href="https:\/\/estable\.studio\/">Built by Estable Studio<\/a><\/esensee-credit>/);
  assert.doesNotMatch(portada, /Este enlace no existe/);

  for (const ruta of ['/nadie', '/nadie/resena', '/a/b/c']) {
    const res = await visitar(DB, ruta);
    assert.equal(res.status, 404);
    assert.match(await res.text(), /Este enlace no existe o ya terminó\./);
  }
  assert.equal(await (await visitar(DB, '/robots.txt')).text(), 'User-agent: *\nAllow: /$\nAllow: /blog/\nAllow: /sitemap.xml\nDisallow: /\n\nSitemap: https://reviewspr.com/sitemap.xml\n');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM visits').get().n, 0);

  // Las consultas del reporte corren contra el esquema.
  for (const consulta of readFileSync(new URL('./reporte.sql', import.meta.url), 'utf8').split(';')) {
    if (consulta.replace(/--.*$/gm, '').trim()) db.prepare(consulta).all();
  }
});

test('el panel cuenta las visitas de un negocio en hora de Puerto Rico', async () => {
  const { db, DB } = nuevaBase();
  const hoy = new Date('2026-12-10T16:00:00Z');
  const ins = db.prepare('INSERT INTO visits (business, use, ts, city, device, via) VALUES (?, ?, ?, ?, ?, ?)');
  ins.run('cafe', 'resena', '2026-12-10T14:05:00Z', 'Ponce', 'iphone', 'qr');      // jueves 10 a. m. en PR
  ins.run('cafe', 'resena', '2026-12-10T02:30:00Z', 'Ponce', 'android', 'qr');     // todavía miércoles 9 en PR
  ins.run('cafe', 'bb1', '2026-12-01T20:00:00Z', null, 'computadora', 'escrito');
  ins.run('cafe', 'resena', '2026-10-20T15:00:00Z', 'Ponce', 'iphone', 'qr');      // período anterior
  ins.run('otro', 'resena', '2026-12-10T14:00:00Z', 'Ponce', 'iphone', 'qr');      // otro negocio

  const d = await datosDesdeD1(DB, 'cafe', 'Café del Pueblo', hoy);
  assert.equal(d.dias.length, 30);
  assert.equal(d.dias.at(-1), '2026-12-10');
  assert.deepEqual([d.total.at(-1), d.total.at(-2)], [1, 1]);
  assert.equal(d.total.reduce((a, b) => a + b), 3);
  assert.equal(d.qr.reduce((a, b) => a + b), 2);
  assert.equal(d.anterior, 1);
  assert.equal(d.horas[4][10], 1);
  assert.deepEqual(d.ciudades.map((c) => [c.nombre, c.total]), [['Ponce', 2], ['Desconocida', 1]]);
  assert.deepEqual(d.enlaces.map((e) => e.nombre).sort(), ['Reseña en Google', 'Valla 1']);

  const res = await visitar(DB, '/panel/demo');
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Datos de ejemplo/);
  const resenas = await visitar(DB, '/panel/demo/resenas');
  assert.equal(resenas.status, 200);
  const textoResenas = await resenas.text();
  assert.match(textoResenas, /Esperan tu OK/);
  for (const sitio of ['Google', 'Facebook', 'Yelp', 'TripAdvisor']) assert.match(textoResenas, new RegExp(`data-f="${sitio}"`));
  const registro = await visitar(DB, '/panel/registro');
  assert.equal(registro.status, 200);
  assert.match(await registro.text(), /Todas tus reseñas en un solo lugar/);
  const suscribir = await visitar(DB, '/panel');
  assert.equal(suscribir.status, 200);
  const textoSuscribir = await suscribir.text();
  assert.match(textoSuscribir, /cada mes<\/b>, hasta que lo canceles/);
  assert.match(textoSuscribir, /el botón todavía no cobra/);
  assert.doesNotMatch(textoSuscribir, /checked|gratis por \d+ días|prueba gratis de/i);
  const entrar = await visitar(DB, '/panel/entrar');
  assert.equal(entrar.status, 200);
  const textoEntrar = await entrar.text();
  assert.match(textoEntrar, /Entra a <em>tu panel/);
  assert.match(textoEntrar, /el panel todavía no está abierto/);
  assert.match(paginaEntrar({ entrar: 'https://app.reviewspr.com' }), /href="https:\/\/app\.reviewspr\.com">Entrar</);
  assert.equal((await visitar(DB, '/panel/cafe')).status, 404);
  const sticker = await visitar(DB, '/');
  assert.equal(sticker.status, 200);
  const textoSticker = await sticker.text();
  // La portada (sticker.js): el precio del stand y el envío, sin el segundo stand ni el letrero.
  assert.ok(textoSticker.match(/\$\d+(?:\.\d+)?/g).every((p) => p === '$37' || p === '$8.95'));
  assert.match(textoSticker, /te devolvemos lo que pagaste por los productos de esa orden\. El envío y el IVU no se devuelven/);
  // Pedidos en vivo (2026-12-15): sin formulario, todos los botones van directo a la página de pago.
  assert.doesNotMatch(textoSticker, /Los pedidos abren pronto|href="#pedir"/);
  assert.equal((textoSticker.match(/href="https:\/\/pedidos\.reviewspr\.com\/" data-pedido/g) || []).length, 5);
  // Sin enlace de pago es una demo: los botones bajan al cierre, que avisa.
  assert.match(paginaSticker({ pedido: '' }), /Los pedidos abren pronto/);
  assert.doesNotMatch(textoSticker, /<form|<a[^>]+href="#form-pedido"/);
  assert.doesNotMatch(textoSticker, /Tú no dices nada|caja/);
  assert.match(paginaSticker({ pedido: '', formulario: true }), /el botón todavía no lleva al pago/);
  assert.match(paginaSticker({ pedido: 'https://pago.example/b', formulario: true }), /<form[^>]+action="https:\/\/pago\.example\/b"/);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM visits WHERE use = 'demo'").get().n, 0);
});

test('cuenta las reseñas de Google y calcula las nuevas desde que llegó el stand', async () => {
  const { db, DB } = nuevaBase();
  db.exec("INSERT INTO places (business, place_id, desde) VALUES ('cafe', 'ChIJabc', '2026-12-01T00:00:00Z'), ('taller', 'ChIJxyz', NULL)");
  db.exec("INSERT INTO review_counts (business, ts, total, rating) VALUES ('cafe', '2026-11-23T10:13:00Z', 20, 4.6), ('taller', '2026-12-09T10:13:00Z', 50, 4.8)");
  const pedidos = [];
  const totales = { ChIJabc: [23, 27], ChIJxyz: [51] };
  const fetcher = async (url, init) => {
    pedidos.push({ url, init });
    const id = url.split('/').pop();
    return new Response(JSON.stringify({ userRatingCount: totales[id].shift(), rating: 4.7 }));
  };
  const env = { DB, GOOGLE_PLACES_KEY: 'k' };

  // Día de llegada (martes): cuenta el café (primeros 15 días); el taller ya se contó hace poco y no es lunes.
  assert.deepEqual(await contarResenas(env, { hoy: new Date('2026-12-01T10:13:00Z'), fetcher }), ['cafe']);
  assert.equal(pedidos[0].init.headers['X-Goog-FieldMask'], 'rating,userRatingCount');
  assert.match(pedidos[0].url, /places\.googleapis\.com\/v1\/places\/ChIJabc$/);
  // El mismo día no se repite.
  assert.deepEqual(await contarResenas(env, { hoy: new Date('2026-12-01T18:00:00Z'), fetcher }), []);
  // Lunes 14: cuentan los dos.
  assert.deepEqual((await contarResenas(env, { hoy: new Date('2026-12-14T10:13:00Z'), fetcher })).sort(), ['cafe', 'taller']);

  assert.deepEqual(await resenasNuevas(DB, 'cafe'), { antes: 23, ahora: 27, nuevas: 4, rating: 4.7, desde: '2026-12-01T00:00:00Z', al: '2026-12-14T10:13:00Z' });
  assert.equal(await resenasNuevas(DB, 'taller'), null); // aún no le llega el stand
  await assert.rejects(contarResenas({ DB }), /GOOGLE_PLACES_KEY/);
});

test('solo consulta Google cuando hace falta', () => {
  const lunes = new Date('2026-12-14T10:13:00Z'), jueves = new Date('2026-12-17T10:13:00Z');
  assert.equal(tocaContar({ hoy: jueves, desde: null, ultimo: null }), true);
  assert.equal(tocaContar({ hoy: jueves, desde: null, ultimo: '2026-12-14T10:13:00Z' }), false);
  assert.equal(tocaContar({ hoy: lunes, desde: null, ultimo: '2026-12-07T10:13:00Z' }), true);
  assert.equal(tocaContar({ hoy: jueves, desde: '2026-12-10T00:00:00Z', ultimo: '2026-12-16T10:13:00Z' }), true);
  assert.equal(tocaContar({ hoy: jueves, desde: '2026-11-01T00:00:00Z', ultimo: '2026-12-16T10:13:00Z' }), false);
});

test('el buscador de negocios llama a Google desde el servidor y devuelve nombre, lugar y Place ID', async () => {
  const llamadas = [];
  const fetcher = async (url, init) => {
    llamadas.push({ url, init });
    return new Response(JSON.stringify({ suggestions: [
      { placePrediction: { placeId: 'ChIJcafe', text: { text: 'Café del Pueblo, Ponce' }, structuredFormat: { mainText: { text: 'Café del Pueblo' }, secondaryText: { text: 'Calle Isabel, Ponce' } } } },
      { queryPrediction: { text: { text: 'cafe' } } },
    ] }));
  };
  const env = { GOOGLE_PLACES_KEY: 'k', ORIGENES_PERMITIDOS: 'https://pago.reviewspr.com' };
  const pedir = (q, origen) => new Request(`https://reviewspr.com/api/negocios?q=${encodeURIComponent(q)}&sesion=abc-123`, { headers: origen ? { Origin: origen } : {} });

  const res = await buscarNegocios(pedir('cafe del pue', 'https://pago.reviewspr.com'), env, { fetcher });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), 'https://pago.reviewspr.com');
  assert.deepEqual(await res.json(), { negocios: [{ placeId: 'ChIJcafe', nombre: 'Café del Pueblo', lugar: 'Calle Isabel, Ponce' }] });
  const cuerpo = JSON.parse(llamadas[0].init.body);
  assert.deepEqual(cuerpo, { input: 'cafe del pue', includedRegionCodes: ['pr'], languageCode: 'es', sessionToken: 'abc-123' });
  assert.equal(llamadas[0].init.headers['X-Goog-Api-Key'], 'k');

  // Menos de 3 letras: no gasta una llamada.
  assert.deepEqual(await (await buscarNegocios(pedir('ca'), env, { fetcher })).json(), { negocios: [] });
  assert.equal(llamadas.length, 1);
  // Otro sitio no puede usar nuestra clave.
  assert.equal((await buscarNegocios(pedir('cafe', 'https://otro.com'), env, { fetcher })).status, 403);
  // Sin clave configurada.
  assert.equal((await buscarNegocios(pedir('cafe'), {}, { fetcher })).status, 503);
  // La ruta pasa por el worker, y "api" no puede ser un negocio.
  assert.equal((await worker.fetch(pedir('ca'), env, { waitUntil() {} })).status, 200);
  assert.throws(() => crearEnlace({ business: 'api', destination: 'https://x.com' }), /reservado/);
});

// ---------- Pedidos a Tap Tag (pedidos.js) ----------
import { armarPedido, verificarFirma, hmacHex, enlaceResena } from './pedidos.js';

const COMPRA = {
  pedido: '1042', nombre: 'Ana', apellido: 'Rivera', negocio: 'Café La Plaza', email: 'Ana@Example.com',
  place_id: 'ChIJabc123XYZ_-', direccion1: 'Calle Luna 12', ciudad: 'Ponce', zip: '00730',
  telefono: '+17875550100', segundo_stand: true, stickers: 3,
};
const SKUS = { skuStand: 'TT-STAND-SM-WHT', skuSticker: 'TT-STICKY-TAG' };

test('arma un solo pedido de Tap Tag con stands y stickers, al enlace de reseña y a Puerto Rico', () => {
  const { pedido, problemas } = armarPedido(COMPRA, SKUS);
  assert.equal(problemas, undefined);
  assert.equal(pedido.order_id, '1042');
  assert.deepEqual(pedido.ship_to, {
    first_name: 'Ana', last_name: 'Rivera', company: 'Café La Plaza', address1: 'Calle Luna 12',
    city: 'Ponce', province_code: 'PR', zip: '00730', country_code: 'US', phone: '+17875550100',
  });
  assert.equal(pedido.items.length, 2);
  assert.deepEqual(pedido.items.map((i) => [i.sku, i.quantity]), [['TT-STAND-SM-WHT', 2], ['TT-STICKY-TAG', 3]]);
  for (const i of pedido.items) {
    assert.equal(i.review_link, enlaceResena('ChIJabc123XYZ_-'));
    assert.equal(i.setup_on_arrival, undefined);
    assert.equal(i.artwork_url, undefined);
    assert.equal(i.website_link, undefined);
  }
  assert.equal(pedido.test, undefined);
  assert.equal(JSON.stringify(pedido).includes('GIFT'), false);
});

test('el pedido sin extras lleva solo un stand, y en modo prueba va marcado', () => {
  const { pedido } = armarPedido({ ...COMPRA, segundo_stand: false, stickers: 0 }, { skuStand: SKUS.skuStand, prueba: true });
  assert.deepEqual(pedido.items.map((i) => [i.sku, i.quantity]), [['TT-STAND-SM-WHT', 1]]);
  assert.equal(pedido.test, true);
});

test('el campo «Segundo stand» de HighLevel (si / sí / no, texto) se lee bien', () => {
  const cuantos = (v) => armarPedido({ ...COMPRA, segundo_stand: v, stickers: '0' }, SKUS).pedido.items[0].quantity;
  assert.equal(cuantos('si'), 2);
  assert.equal(cuantos('Sí'), 2);
  assert.equal(cuantos('no'), 1);
  assert.equal(cuantos(''), 1);
});

test('embudo B: el sticker solo no lleva stand; con el stand añadido lleva uno', () => {
  const B = { ...COMPRA, segundo_stand: undefined };
  const items = (extra, skus = SKUS) => armarPedido({ ...B, ...extra }, skus).pedido.items.map((i) => [i.sku, i.quantity]);
  // Solo el sticker del frente: no hace falta el SKU del stand.
  assert.deepEqual(items({ stands: 0, stickers: 1 }, { skuSticker: SKUS.skuSticker }), [['TT-STICKY-TAG', 1]]);
  // Sticker + stand añadido + Paquete Mesas (3): 1 stand y 4 stickers en una sola caja.
  assert.deepEqual(items({ stands: '1', stickers: 4 }), [['TT-STAND-SM-WHT', 1], ['TT-STICKY-TAG', 4]]);
  assert.deepEqual(armarPedido({ ...B, stands: 0, stickers: 0 }, SKUS).problemas, ['pedido vacío: ni stands ni stickers']);
  assert.equal(armarPedido({ ...B, stands: 5, stickers: 1 }, SKUS).problemas[0], 'stands: número entero de 0 a 2');
});

test('el letrero de la puerta (la oferta después del pago) va en la misma caja', () => {
  const skus = { ...SKUS, skuLetrero: 'TT-WINDOW' };
  const items = (v) => armarPedido({ ...COMPRA, stickers: 0, letrero: v }, skus).pedido.items.map((i) => [i.sku, i.quantity]);
  assert.deepEqual(items('sí'), [['TT-STAND-SM-WHT', 2], ['TT-WINDOW', 1]]);
  assert.deepEqual(items(1), [['TT-STAND-SM-WHT', 2], ['TT-WINDOW', 1]]);
  assert.deepEqual(items('no'), [['TT-STAND-SM-WHT', 2]]);
  assert.deepEqual(items(undefined), [['TT-STAND-SM-WHT', 2]]);
  assert.deepEqual(armarPedido({ ...COMPRA, stickers: 0, letrero: 'sí' }, SKUS).problemas, ['SKU_LETRERO: falta el SKU del letrero de la puerta']);
  // Un campo vacío de HighLevel puede llegar como texto raro: es que no compró el letrero.
  for (const raro of ['null', 'undefined', '[]', 'tal vez', '{{contact.reviewspr__letrero}}']) assert.deepEqual(items(raro), [['TT-STAND-SM-WHT', 2]], raro);
  assert.equal(armarPedido({ ...COMPRA, letrero: 5 }, skus).problemas[0], 'letrero: número entero de 0 a 2 (llegó «5»)');
});

test('rechaza un pedido incompleto sin llamar a Tap Tag', () => {
  const { problemas } = armarPedido({ ...COMPRA, place_id: '', zip: '10001', stickers: 99 }, {});
  assert.equal(problemas.length, 5);
});

test('/api/pedidos envía a Tap Tag y guarda el pedido; /api/taptag guarda el rastreo y avisa a HighLevel', async () => {
  const { db, DB } = nuevaBase();
  const llamadas = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), init });
    if (String(url).includes('partner-orders')) {
      return new Response(JSON.stringify({ ok: true, hub_order_id: 'hub-1', status: 'created', stage: 'in_production', wholesale_total: 61.37 }), { status: 201 });
    }
    return new Response('ok');
  };
  const env = { DB, TAPTAG_KEY: 'ttp_prueba', PEDIDOS_SECRETO: 'clave-hl', TAPTAG_FIRMA: 'whsec_x', CUENTA_SECRETO: 'cuenta-x', HIGHLEVEL_ENVIO_URL: 'https://hl.example/envio', HIGHLEVEL_ENLACE_URL: 'https://hl.example/enlace', TAPTAG_PRUEBA: '1', SKU_STAND: SKUS.skuStand, SKU_STICKER: SKUS.skuSticker };
  const pendientes = [];
  const ctx = { waitUntil: (p) => pendientes.push(p) };
  try {
    const sinClave = await worker.fetch(new Request('https://reviewspr.com/api/pedidos', { method: 'POST', body: JSON.stringify(COMPRA) }), env, ctx);
    assert.equal(sinClave.status, 401);
    assert.equal(llamadas.length, 0);

    const res = await worker.fetch(new Request('https://reviewspr.com/api/pedidos', {
      method: 'POST', headers: { 'X-ReviewsPR-Clave': 'clave-hl' }, body: JSON.stringify(COMPRA),
    }), env, ctx);
    assert.equal(res.status, 200);
    assert.equal(llamadas[0].init.headers.Authorization, 'Bearer ttp_prueba');
    let fila = db.prepare('SELECT * FROM pedidos').get();
    assert.deepEqual([fila.order_id, fila.email, fila.etapa, fila.costo, fila.slug], ['1042', 'ana@example.com', 'in_production', 61.37, 'cafe-la-plaza']);
    // El stand lleva nuestro enlace, que reenvía a Google; la respuesta trae la cuenta.
    const enviado = JSON.parse(llamadas[0].init.body);
    assert.ok(enviado.items.every((i) => i.review_link === 'https://reviewspr.com/cafe-la-plaza/resena'));
    const respuesta = await res.json();
    assert.match(respuesta.cuenta, /^https:\/\/reviewspr\.com\/cuenta\/cafe-la-plaza\/[0-9a-f]{32}$/);
    assert.equal(db.prepare("SELECT destination FROM links WHERE business = 'cafe-la-plaza' AND use = 'resena'").get().destination,
      'https://search.google.com/local/writereview?placeid=ChIJabc123XYZ_-');
    // En modo prueba el pedido va marcado a Tap Tag y queda marcado en la base.
    assert.equal(enviado.test, true);
    assert.equal(fila.prueba, 1);
    // HighLevel recibe el enlace para el correo «Tu enlace de reseñas está listo».
    await Promise.all(pendientes);
    const enlaceHl = llamadas.filter((l) => l.url === 'https://hl.example/enlace');
    assert.equal(enlaceHl.length, 1);
    assert.deepEqual(JSON.parse(enlaceHl[0].init.body), { pedido: '1042', email: 'ana@example.com', negocio: COMPRA.negocio, enlace: 'https://reviewspr.com/cafe-la-plaza/resena', cuenta: respuesta.cuenta });
    // Reintentar el mismo pedido no crea otro enlace.
    await worker.fetch(new Request('https://reviewspr.com/api/pedidos', { method: 'POST', headers: { 'X-ReviewsPR-Clave': 'clave-hl' }, body: JSON.stringify(COMPRA) }), env, ctx);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM links').get().n, 1);
    // Y no repite el correo del enlace.
    await Promise.all(pendientes);
    assert.equal(llamadas.filter((l) => l.url === 'https://hl.example/enlace').length, 1);

    const cuerpo = JSON.stringify({ id: 'e1', type: 'order.shipped', test: false, data: { order: { order_id: '1042', stage: 'shipped', shipped_at: '2026-12-14T15:01:40Z', tracking: { company: 'USPS', number: '9400', url: 'https://tools.usps.com/x' } } } });
    const t = Math.floor(Date.now() / 1000);
    const firma = `t=${t},v1=${await hmacHex('whsec_x', `${t}.${cuerpo}`)}`;
    const aviso = () => new Request('https://reviewspr.com/api/taptag', { method: 'POST', headers: { 'X-TapTag-Signature': firma, 'X-TapTag-Delivery': 'd1' }, body: cuerpo });
    assert.equal((await worker.fetch(aviso(), env, ctx)).status, 200);
    await Promise.all(pendientes);
    fila = db.prepare('SELECT * FROM pedidos').get();
    assert.deepEqual([fila.etapa, fila.rastreo_numero, fila.enviado], ['shipped', '9400', '2026-12-14T15:01:40Z']);
    const hl = llamadas.filter((l) => l.url === 'https://hl.example/envio');
    assert.equal(hl.length, 1);
    assert.equal(JSON.parse(hl[0].init.body).email, 'ana@example.com');
    assert.equal(JSON.parse(hl[0].init.body).cuenta, respuesta.cuenta);
    assert.equal(JSON.parse(hl[0].init.body).telefono, COMPRA.telefono);

    // La misma entrega repetida no manda otro correo.
    assert.deepEqual(await (await worker.fetch(aviso(), env, ctx)).json(), { ok: true, repetido: true });
    await Promise.all(pendientes);
    assert.equal(llamadas.filter((l) => l.url === 'https://hl.example/envio').length, 1);

    const mala = new Request('https://reviewspr.com/api/taptag', { method: 'POST', headers: { 'X-TapTag-Signature': `t=${t},v1=00` }, body: cuerpo });
    assert.equal((await worker.fetch(mala, env, ctx)).status, 401);
  } finally {
    globalThis.fetch = fetchReal;
  }
});

test('la firma de Tap Tag vence a los 5 minutos', async () => {
  const t = 1_800_000_000;
  const firma = `t=${t},v1=${await hmacHex('s', `${t}.{}`)}`;
  assert.equal(await verificarFirma('{}', firma, 's', t * 1000 + 60_000), true);
  assert.equal(await verificarFirma('{}', firma, 's', t * 1000 + 301_000), false);
});

// ---------- Entregas por USPS vía EasyPost (entregas.js) ----------
import { aplicarEstado, revisarEntregas, firmaEasyPostValida, fechaEntrega } from './entregas.js';

async function hmacV1(secreto, texto) {
  const { createHmac } = await import('node:crypto');
  return 'hmac-sha256-hex=' + createHmac('sha256', secreto.normalize('NFKD')).update(texto).digest('hex');
}

function pedidoEnviado(db, extra = {}) {
  const p = { order_id: '1042', email: 'ana@example.com', negocio: 'Café La Plaza', place_id: 'ChIJabc123XYZ_-', etapa: 'shipped',
    rastreo_numero: '9400111', rastreo_empresa: 'USPS', enviado: '2026-12-14T15:01:40Z', tracker_id: 'trk_1', prueba: 0, ...extra };
  const k = Object.keys(p);
  db.prepare(`INSERT INTO pedidos (${k.join(',')}) VALUES (${k.map(() => '?').join(',')})`).run(...Object.values(p));
}

const ENTREGADO = { id: 'trk_1', object: 'Tracker', status: 'delivered', updated_at: '2026-12-19T20:00:00Z',
  tracking_details: [{ status: 'in_transit', datetime: '2026-12-16T10:00:00Z' }, { status: 'delivered', datetime: '2026-12-19T17:42:00Z' }] };

test('la fecha de entrega es la del escaneo "delivered"', () => {
  assert.equal(fechaEntrega(ENTREGADO), '2026-12-19T17:42:00Z');
  assert.equal(fechaEntrega({ updated_at: '2026-12-20T01:00:00Z' }), '2026-12-20T01:00:00Z');
});

test('al llegar: guarda la fecha, empieza el conteo de la garantía y avisa a HighLevel una sola vez', async () => {
  const { db, DB } = nuevaBase();
  pedidoEnviado(db, { slug: 'cafe-la-plaza', telefono: '+17875550100' });
  const avisos = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url, init) => { avisos.push({ url: String(url), body: JSON.parse(init.body) }); return new Response('ok'); };
  try {
    const env = { DB, HIGHLEVEL_ENTREGA_URL: 'https://hl.example/entrega', CUENTA_SECRETO: 'cuenta-x' };
    assert.equal(await aplicarEstado(env, '1042', { status: 'in_transit' }), false);
    assert.equal(db.prepare('SELECT estado_envio FROM pedidos').get().estado_envio, 'in_transit');
    assert.equal(await aplicarEstado(env, '1042', ENTREGADO), true);
    assert.equal(await aplicarEstado(env, '1042', ENTREGADO), false); // el webhook y la revisión diaria pueden coincidir
    assert.equal(db.prepare('SELECT entregado FROM pedidos').get().entregado, '2026-12-19T17:42:00Z');
    assert.deepEqual({ ...db.prepare('SELECT * FROM places').get() }, { business: 'pedido-1042', place_id: 'ChIJabc123XYZ_-', desde: '2026-12-19T17:42:00Z' });
    assert.equal(avisos.length, 1);
    assert.deepEqual(avisos[0].body, { pedido: '1042', email: 'ana@example.com', negocio: 'Café La Plaza', entregado: '2026-12-19T17:42:00Z',
      cuenta: await urlCuenta('cuenta-x', 'cafe-la-plaza'), telefono: '+17875550100' });
  } finally { globalThis.fetch = fetchReal; }
});

test('dos pedidos del mismo cliente: cada aviso de entrega lleva la cuenta de su propio negocio', async () => {
  const { db, DB } = nuevaBase();
  pedidoEnviado(db, { order_id: 'A', email: 'viejo@example.com', negocio: 'Barra Uno', slug: 'barra-uno', tracker_id: 'trk_a' });
  pedidoEnviado(db, { order_id: 'B', email: 'nuevo@example.com', negocio: 'Barra Dos', slug: 'barra-dos', tracker_id: 'trk_b' });
  const avisos = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url, init) => { avisos.push(JSON.parse(init.body)); return new Response('ok'); };
  try {
    const env = { DB, HIGHLEVEL_ENTREGA_URL: 'https://hl.example/entrega', CUENTA_SECRETO: 'cuenta-x' };
    await aplicarEstado(env, 'A', ENTREGADO);
    await aplicarEstado(env, 'B', ENTREGADO);
    assert.deepEqual(avisos.map((a) => [a.pedido, a.email, a.cuenta]), [
      ['A', 'viejo@example.com', await urlCuenta('cuenta-x', 'barra-uno')],
      ['B', 'nuevo@example.com', await urlCuenta('cuenta-x', 'barra-dos')],
    ]);
  } finally { globalThis.fetch = fetchReal; }
});

test('sin la columna «telefono», el pedido y la entrega salen igual', async () => {
  const { db, DB } = nuevaBase();
  db.exec('ALTER TABLE pedidos DROP COLUMN telefono');
  const llamadas = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ ok: true, stage: 'in_production' }), { status: 201 });
  };
  try {
    const env = { DB, TAPTAG_KEY: 'k', PEDIDOS_SECRETO: 'clave-hl', CUENTA_SECRETO: 'cuenta-x', HIGHLEVEL_ENTREGA_URL: 'https://hl.example/entrega', SKU_STAND: SKUS.skuStand, SKU_STICKER: SKUS.skuSticker };
    const res = await worker.fetch(new Request('https://reviewspr.com/api/pedidos', { method: 'POST', headers: { 'X-ReviewsPR-Clave': 'clave-hl' }, body: JSON.stringify(COMPRA) }), env, { waitUntil() {} });
    assert.equal(res.status, 200);
    assert.equal(await aplicarEstado(env, '1042', ENTREGADO), true);
    const aviso = llamadas.find((l) => l.url === 'https://hl.example/entrega').body;
    assert.equal(aviso.telefono, null);
    assert.match(aviso.cuenta, /cafe-la-plaza/);
  } finally { globalThis.fetch = fetchReal; }
});

test('/api/easypost exige firma y confirma el estado con EasyPost antes de marcar la entrega', async () => {
  const { db, DB } = nuevaBase();
  pedidoEnviado(db);
  const pedidas = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    pedidas.push(String(url));
    if (String(url).endsWith('/trackers/trk_1')) {
      assert.equal(init.headers.Authorization, 'Basic ' + btoa('EZAK_prueba:'));
      return new Response(JSON.stringify(ENTREGADO));
    }
    return new Response('ok');
  };
  try {
    const env = { DB, EASYPOST_KEY: 'EZAK_prueba', EASYPOST_FIRMA: 'secreto-ep', HIGHLEVEL_ENTREGA_URL: 'https://hl.example/entrega' };
    // El cuerpo dice "in_transit", pero manda lo que contesta EasyPost.
    const cuerpo = JSON.stringify({ object: 'Event', description: 'tracker.updated', result: { id: 'trk_1', object: 'Tracker', status: 'in_transit' } });
    const sinFirma = await worker.fetch(new Request('https://reviewspr.com/api/easypost', { method: 'POST', body: cuerpo }), env, {});
    assert.equal(sinFirma.status, 401);
    assert.equal(pedidas.length, 0);

    const res = await worker.fetch(new Request('https://reviewspr.com/api/easypost', {
      method: 'POST', body: cuerpo, headers: { 'X-Hmac-Signature': await hmacV1('secreto-ep', cuerpo) },
    }), env, {});
    assert.deepEqual(await res.json(), { ok: true, estado: 'delivered', entregado: true });
    assert.equal(db.prepare('SELECT entregado FROM pedidos').get().entregado, '2026-12-19T17:42:00Z');
  } finally { globalThis.fetch = fetchReal; }
});

test('la firma v2 de EasyPost incluye hora, método y ruta, y vence', async () => {
  const cuerpo = '{"a":1}';
  const ts = 'Fri, 11 Dec 2026 15:00:00 -0000';
  const ahora = Date.parse(ts) + 60_000;
  const { createHmac } = await import('node:crypto');
  const v2 = 'hmac-sha256-hex=' + createHmac('sha256', 's').update(`${ts}POST/api/easypost${cuerpo}`).digest('hex');
  const req = (h) => new Request('https://reviewspr.com/api/easypost', { method: 'POST', headers: h, body: cuerpo });
  const h = { 'x-hmac-signature-v2': v2.toUpperCase().replace('HMAC-SHA256-HEX=', 'hmac-sha256-hex='), 'x-timestamp': ts, 'x-path': '/api/easypost' };
  assert.equal(await firmaEasyPostValida(req(h), cuerpo, 's', ahora), true);
  assert.equal(await firmaEasyPostValida(req(h), cuerpo, 's', ahora + 600_000), false);
  assert.equal(await firmaEasyPostValida(req(h), cuerpo + ' ', 's', ahora), false);
});

test('la revisión diaria encuentra entregas perdidas y saca del conteo a quien ya pasó la garantía', async () => {
  const { db, DB } = nuevaBase();
  pedidoEnviado(db);
  pedidoEnviado(db, { order_id: 'viejo', tracker_id: 'trk_9', enviado: '2026-10-01T00:00:00Z' }); // más de 30 días: no se pregunta
  db.prepare("INSERT INTO places (business, place_id, desde) VALUES ('pedido-antiguo', 'ChIJx', '2026-11-01T00:00:00Z'), ('cafe', 'ChIJy', '2026-11-01T00:00:00Z')").run();
  const pedidas = [];
  const fetchReal = globalThis.fetch;
  globalThis.fetch = async (url) => { pedidas.push(String(url)); return new Response(JSON.stringify(ENTREGADO)); };
  try {
    const hechos = await revisarEntregas({ DB, EASYPOST_KEY: 'k' }, { hoy: new Date('2026-12-20T10:13:00Z') });
    assert.deepEqual(hechos, { revisados: 1, entregados: 1 });
    assert.deepEqual(pedidas, ['https://api.easypost.com/v2/trackers/trk_1']);
    assert.deepEqual(db.prepare('SELECT business FROM places ORDER BY business').all().map((r) => r.business), ['cafe', 'pedido-1042']);
  } finally { globalThis.fetch = fetchReal; }
});

test('la cuenta del cliente cuenta los usos y cambia el destino solo a páginas de reseñas', async () => {
  const { db, DB } = nuevaBase();
  const env = { DB, CUENTA_SECRETO: 'cuenta-x' };
  db.prepare("INSERT INTO links (business, use, destination) VALUES ('cafe', 'resena', 'https://search.google.com/local/writereview?placeid=ChIJoriginal123')").run();
  db.prepare("INSERT INTO pedidos (order_id, negocio, place_id, etapa, slug) VALUES ('1', 'Café', 'ChIJoriginal123', 'shipped', 'cafe')").run();
  const cuenta = await urlCuenta('cuenta-x', 'cafe');
  const ruta = new URL(cuenta).pathname;
  const pedir = (r, init) => worker.fetch(new Request(`https://reviewspr.com${r}`, init), env, { waitUntil() {} });

  // Usos: un toque hoy, uno hace 10 días, y uno de un bot que no cuenta.
  await visitar(DB, '/cafe/resena');
  await visitar(DB, '/cafe/resena', { ua: 'facebookexternalhit/1.1' });
  db.prepare("INSERT INTO visits (business, use, ts, device, via) VALUES ('cafe', 'resena', strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-10 days'), 'iphone', 'escrito')").run();
  const d = await usos(DB, 'cafe');
  assert.deepEqual([d.total, d.hoy, d.dias7, d.dias30, d.semanas.length], [2, 1, 1, 2, 8]);

  // Firma mala o sin secreto: no entra.
  assert.equal((await pedir('/cuenta/cafe/' + '0'.repeat(32))).status, 404);
  assert.equal((await worker.fetch(new Request(cuenta), { DB }, { waitUntil() {} })).status, 503);

  const pagina = await pedir(ruta);
  assert.equal(pagina.status, 200);
  assert.equal(pagina.headers.get('Cache-Control'), 'no-store');
  const texto = await pagina.text();
  assert.match(texto, /noindex/);
  assert.match(texto, /Usos del stand/);

  // Los números al detalle: mismos permisos que la cuenta, solo los de este negocio, y solo se leen.
  db.prepare("INSERT INTO visits (business, use, city, device, via) VALUES ('otro', 'resena', 'Mayagüez', 'android', 'escrito')").run();
  assert.match(texto, new RegExp(`href="${ruta}/metricas"`));
  const metricas = await pedir(`${ruta}/metricas`);
  assert.equal(metricas.status, 200);
  assert.equal(metricas.headers.get('Cache-Control'), 'no-store');
  const textoMetricas = await metricas.text();
  assert.match(textoMetricas, /Usos de tu stand · últimos 30 días/);
  assert.match(textoMetricas, new RegExp(`href="${ruta}">← Tu cuenta`));
  assert.match(textoMetricas, /"ejemplo":false/);
  assert.match(textoMetricas, /"ciudades":\[\{"nombre":"Ponce","total":1\},\{"nombre":"Desconocida","total":1\}\]/);
  assert.doesNotMatch(textoMetricas, /Mayagüez|Datos de ejemplo|class="pestanas"/);
  assert.equal((await pedir('/cuenta/cafe/' + '0'.repeat(32) + '/metricas')).status, 404);
  assert.equal((await pedir(`${ruta}/otra`)).status, 404);
  assert.equal((await pedir(`${ruta}/metricas`, { method: 'POST', headers: { Origin: 'https://reviewspr.com' } })).status, 405);
  assert.equal((await pedir(`${ruta}/metricas/mas`)).status, 404);

  // Los mismos números en JSON para el portal del cliente en HighLevel: misma firma, otro dominio los puede leer.
  const datos = await pedir(`${ruta}/metricas.json`);
  assert.equal(datos.status, 200);
  assert.match(datos.headers.get('Content-Type'), /^application\/json/);
  assert.equal(datos.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(datos.headers.get('Cache-Control'), 'no-store');
  const j = await datos.json();
  assert.deepEqual([j.negocio, j.hoy, j.dias7, j.dias30, j.total, j.semanas.length, j.dias.length, j.porDia.length, j.horas.length], ['Café', 1, 1, 2, 2, 8, 30, 30, 7]);
  assert.deepEqual(j.pueblos, [{ nombre: 'Ponce', total: 1 }, { nombre: 'Desconocida', total: 1 }]);
  assert.doesNotMatch(JSON.stringify(j), /Mayagüez|rese|estrella/i);
  assert.equal((await pedir('/cuenta/cafe/' + '0'.repeat(32) + '/metricas.json')).status, 404);
  assert.equal((await pedir(`${ruta}/metricas.json`, { method: 'POST', headers: { Origin: 'https://reviewspr.com' } })).status, 405);

  const enviar = (campos, origen = 'https://reviewspr.com') => pedir(ruta, {
    method: 'POST', headers: { Origin: origen, 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(campos),
  });
  const destino = () => db.prepare("SELECT destination FROM links WHERE business = 'cafe' AND use = 'resena'").get().destination;

  // Desde otro sitio, no.
  assert.equal((await enviar({ tipo: 'enlace', url: 'https://g.page/r/abc/review' }, 'https://malo.example')).status, 403);
  // Un sitio que no es de reseñas, no.
  const malo = await enviar({ tipo: 'enlace', url: 'https://malo.example/login' });
  assert.equal(malo.status, 303);
  assert.match(malo.headers.get('Location'), /error=1/);
  assert.match(destino(), /ChIJoriginal123/);
  // Un enlace de Google, sí; y el stand ya lleva ahí.
  assert.match((await enviar({ tipo: 'enlace', url: 'https://g.page/r/abc/review' })).headers.get('Location'), /listo=1/);
  assert.equal(destino(), 'https://g.page/r/abc/review');
  assert.equal((await visitar(DB, '/cafe/resena')).headers.get('Location'), 'https://g.page/r/abc/review');
  // Otro negocio de Google por Place ID, y volver al original.
  await enviar({ tipo: 'google', place_id: 'ChIJotro456789' });
  assert.match(destino(), /placeid=ChIJotro456789$/);
  await enviar({ tipo: 'original' });
  assert.match(destino(), /placeid=ChIJoriginal123$/);
});

test('nombre corto del negocio: sin acentos, sin rutas reservadas y sin repetir', async () => {
  const { db, DB } = nuevaBase();
  assert.equal(nombreCorto('Café Del Pueblo #2'), 'cafe-del-pueblo-2');
  assert.equal(nombreCorto('¡!'), 'negocio');
  assert.equal(await nombreLibre(DB, 'Cuenta'), 'n-cuenta');
  db.prepare("INSERT INTO links (business, use, destination) VALUES ('cafe', 'resena', 'https://g.page/x')").run();
  assert.equal(await nombreLibre(DB, 'Café'), 'cafe-2');
  assert.equal(destinoPermitido('http://g.page/x'), null);
  assert.equal(destinoPermitido('https://evil.com/?q=yelp.com'), null);
  assert.equal(destinoPermitido('https://www.yelp.com/writeareview/biz/abc'), 'https://www.yelp.com/writeareview/biz/abc');
});
