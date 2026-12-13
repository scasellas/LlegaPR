// Cuenta del cliente: reviewspr.com/cuenta/<negocio>/<firma>
//
// Cada stand (y cada sticker del mismo pedido) se programa con reviewspr.com/<negocio>/resena,
// no con el enlace de Google directo. Así:
//   1. cada vez que alguien lo usa (toca el chip o escanea el código) pasa por aquí y se cuenta;
//   2. el cliente puede cambiar adónde lleva sin tocar el stand.
//
// La cuenta no tiene contraseña: el enlace lleva una firma (HMAC con CUENTA_SECRETO) y quien
// tenga el enlace entra. Se lo mandamos solo al correo del comprador. Por eso el destino
// solo puede ser una página de reseñas conocida (DESTINOS_PERMITIDOS): si el enlace se filtra,
// nadie puede convertir el stand en una trampa que lleve a otro sitio.
//
// Secreto (npx wrangler secret put CUENTA_SECRETO): cualquier texto largo al azar.
// Si se cambia, todos los enlaces de cuenta dejan de servir (los stands siguen funcionando).
import { enlaceResena, hmacHex } from './pedidos.js';
import { datosDesdeD1, paginaPanel } from './panel.js';

// Segunda página de la cuenta: reviewspr.com/cuenta/<negocio>/<firma>/metricas (los números al detalle).
export const SECCION_METRICAS = 'metricas';
// Los mismos números en JSON, para el portal del cliente en HighLevel (Client Apps):
// reviewspr.com/cuenta/<negocio>/<firma>/metricas.json. El portal corre en otro dominio y los pide
// desde el navegador, por eso lleva CORS abierto: no hay cookies ni sesión, la llave es la firma
// del enlace, y quien no la tenga no puede pedir nada.
export const SECCION_DATOS = 'metricas.json';

export const SITIO = 'https://reviewspr.com';
export const USO_RESENA = 'resena';
const PR = '-4 hours'; // Puerto Rico es UTC-4 todo el año.
const NO_EXISTE = 'Este enlace de cuenta no existe. Búscalo en el correo de tu pedido.';

// Rutas del propio sitio: no pueden ser nombre de negocio (lo mismo en scripts/nuevo.js).
export const RESERVADOS = new Set(['api', 'panel', 'sticker', 'stand', 'cuenta', 'robots.txt', 'blog', 'social', 'sitemap.xml']);

// Páginas de reseñas a las que puede llevar un stand. Solo https y solo estos dominios.
export const DESTINOS_PERMITIDOS = new Set([
  'search.google.com', 'www.google.com', 'google.com', 'maps.google.com', 'g.page', 'maps.app.goo.gl', 'g.co',
  'www.facebook.com', 'facebook.com', 'm.facebook.com',
  'www.yelp.com', 'yelp.com', 'm.yelp.com',
  'www.tripadvisor.com', 'tripadvisor.com',
]);

// "Café del Pueblo #2" → "cafe-del-pueblo-2"
export function nombreCorto(texto) {
  const s = String(texto || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 30).replace(/-+$/, '');
  return s || 'negocio';
}

// Nombre corto libre para un pedido nuevo: no reservado, no usado por otro enlace,
// y sin el prefijo "pedido-" (lo usa entregas.js en la tabla places).
export async function nombreLibre(DB, negocio) {
  let base = nombreCorto(negocio);
  if (RESERVADOS.has(base) || base.startsWith('pedido-')) base = `n-${base}`;
  for (let i = 1; i < 500; i++) {
    const candidato = i === 1 ? base : `${base}-${i}`;
    const usado = await DB.prepare('SELECT 1 AS si FROM links WHERE business = ? LIMIT 1').bind(candidato).first();
    if (!usado) return candidato;
  }
  throw new Error(`No hay nombre libre para ${negocio}`);
}

// Crea (o reutiliza, si el pedido se reintenta) el enlace del pedido. Devuelve el nombre corto.
export async function asignarEnlace(DB, { orderId, negocio, placeId }) {
  const previo = await DB.prepare('SELECT slug FROM pedidos WHERE order_id = ?').bind(orderId).first();
  const slug = previo?.slug || (await nombreLibre(DB, negocio));
  await DB.prepare('INSERT OR IGNORE INTO links (business, use, destination) VALUES (?, ?, ?)')
    .bind(slug, USO_RESENA, enlaceResena(placeId)).run();
  return slug;
}

export const enlaceDelStand = (slug) => `${SITIO}/${slug}/${USO_RESENA}`;

export async function firmaCuenta(secreto, slug) {
  return (await hmacHex(secreto, `cuenta:${slug}`)).slice(0, 32);
}

export async function urlCuenta(secreto, slug) {
  return `${SITIO}/cuenta/${slug}/${await firmaCuenta(secreto, slug)}`;
}

// https y dominio permitido. Devuelve la URL limpia o null.
export function destinoPermitido(texto) {
  let u;
  try { u = new URL(String(texto || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  if (!DESTINOS_PERMITIDOS.has(u.hostname.toLowerCase())) return null;
  return u.toString();
}

// GET y POST /cuenta/<slug>/<firma>, y GET /cuenta/<slug>/<firma>/metricas
export async function rutaCuenta(request, env, slug, firma, seccion = '') {
  if (!env.CUENTA_SECRETO) return pagina(sinCuenta('Las cuentas no están activas todavía.'), 503);
  const esperada = await firmaCuenta(env.CUENTA_SECRETO, slug);
  if (!(await igualSeguro(esperada, firma || ''))) return pagina(sinCuenta(NO_EXISTE), 404);
  const link = await env.DB.prepare('SELECT destination FROM links WHERE business = ? AND use = ?').bind(slug, USO_RESENA).first();
  if (!link) return pagina(sinCuenta(NO_EXISTE), 404);
  const aqui = new URL(request.url);
  const base = `/cuenta/${slug}/${esperada}`;

  // Los números al detalle: por día, por hora, pueblos y teléfono. Solo se lee.
  if (seccion) {
    if (seccion !== SECCION_METRICAS && seccion !== SECCION_DATOS) return pagina(sinCuenta(NO_EXISTE), 404);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    const p = await env.DB.prepare('SELECT negocio FROM pedidos WHERE slug = ? ORDER BY creado LIMIT 1').bind(slug).first();
    const datos = await datosDesdeD1(env.DB, slug, p?.negocio || slug);
    if (seccion === SECCION_DATOS) return json(datosDelPortal(await usos(env.DB, slug), datos));
    return pagina(paginaPanel({ ...datos, cuenta: base }));
  }

  if (request.method === 'POST') {
    // Solo desde esta misma página: un formulario de otro sitio no puede cambiar el destino.
    if (request.headers.get('Origin') !== aqui.origin) return pagina(sinCuenta('Abre tu cuenta desde el enlace del correo y vuelve a intentarlo.'), 403);
    const f = await request.formData().catch(() => null);
    let nuevo = null;
    if (f?.get('tipo') === 'google') {
      const placeId = String(f.get('place_id') || '').trim();
      if (/^[A-Za-z0-9_-]{10,}$/.test(placeId)) nuevo = enlaceResena(placeId);
    } else if (f?.get('tipo') === 'enlace') {
      nuevo = destinoPermitido(f.get('url'));
    } else if (f?.get('tipo') === 'original') {
      const p = await env.DB.prepare('SELECT place_id FROM pedidos WHERE slug = ? ORDER BY creado LIMIT 1').bind(slug).first();
      if (p?.place_id) nuevo = enlaceResena(p.place_id);
    }
    if (!nuevo) return redirigir(`${aqui.pathname}?error=1`);
    await env.DB.prepare('UPDATE links SET destination = ? WHERE business = ? AND use = ?').bind(nuevo, slug, USO_RESENA).run();
    return redirigir(`${aqui.pathname}?listo=1`);
  }
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });

  const datos = await usos(env.DB, slug);
  const fila = await env.DB.prepare('SELECT negocio, place_id FROM pedidos WHERE slug = ? ORDER BY creado LIMIT 1').bind(slug).first();
  return pagina(paginaCuenta({
    slug,
    negocio: fila?.negocio || slug,
    destino: link.destination,
    original: fila?.place_id ? enlaceResena(fila.place_id) : null,
    datos,
    metricas: `${base}/${SECCION_METRICAS}`,
    aviso: aqui.searchParams.has('listo') ? 'listo' : aqui.searchParams.has('error') ? 'error' : '',
  }));
}

// Usos del stand: total, hoy, 7 y 30 días, y las últimas 8 semanas (hora de Puerto Rico).
export async function usos(DB, slug, hoy = new Date()) {
  const ahora = hoy.toISOString().replace(/\.\d+Z$/, 'Z');
  const r = await DB.prepare(
    `SELECT COUNT(*) AS total,
            SUM(date(ts, ?) = date(?, ?)) AS hoy,
            SUM(date(ts, ?) > date(?, ?, '-7 days')) AS dias7,
            SUM(date(ts, ?) > date(?, ?, '-30 days')) AS dias30,
            MIN(ts) AS primero
       FROM visits WHERE business = ? AND use = ?`
  ).bind(PR, ahora, PR, PR, ahora, PR, PR, ahora, PR, slug, USO_RESENA).first();
  const semanas = [];
  for (let i = 7; i >= 0; i--) {
    const s = await DB.prepare(
      `SELECT COUNT(*) AS n FROM visits WHERE business = ? AND use = ?
         AND date(ts, ?) > date(?, ?, ?) AND date(ts, ?) <= date(?, ?, ?)`
    ).bind(slug, USO_RESENA, PR, ahora, PR, `-${(i + 1) * 7} days`, PR, ahora, PR, `-${i * 7} days`).first();
    semanas.push({ hace: i, n: s?.n ?? 0 });
  }
  return { total: r?.total ?? 0, hoy: r?.hoy ?? 0, dias7: r?.dias7 ?? 0, dias30: r?.dias30 ?? 0, primero: r?.primero ?? null, semanas };
}

// Lo que ve el portal del cliente: solo usos del stand. Nada de reseñas ni estrellas.
export function datosDelPortal(u, d) {
  return {
    negocio: d.negocio,
    hoy: u.hoy, dias7: u.dias7, dias30: u.dias30, total: u.total, primero: u.primero,
    semanas: u.semanas,
    dias: d.dias, porDia: d.total, anterior: d.anterior,
    pueblos: d.ciudades.slice(0, 8), telefonos: d.dispositivos, horas: d.horas,
  };
}

function json(datos) {
  return new Response(JSON.stringify(datos), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function describirDestino(url) {
  try {
    const u = new URL(url);
    if (u.hostname === 'search.google.com' && u.pathname.includes('writereview')) return 'Reseñas de Google';
    if (/google\.com$|g\.page$|goo\.gl$|g\.co$/.test(u.hostname)) return 'Google';
    if (u.hostname.includes('facebook')) return 'Facebook';
    if (u.hostname.includes('yelp')) return 'Yelp';
    if (u.hostname.includes('tripadvisor')) return 'Tripadvisor';
    return u.hostname;
  } catch { return url; }
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => Number(n || 0).toLocaleString('es-PR');

export function paginaCuenta({ slug, negocio, destino, original, datos, metricas = '', aviso = '' }) {
  const max = Math.max(1, ...datos.semanas.map((s) => s.n));
  const barras = datos.semanas.map((s) => {
    const etiqueta = s.hace === 0 ? 'Esta semana' : s.hace === 1 ? 'Semana pasada' : `Hace ${s.hace} semanas`;
    const corta = s.hace === 0 ? 'Esta' : `−${s.hace}`;
    return `<li title="${etiqueta}: ${num(s.n)} usos"><b>${num(s.n)}</b><span class="barra-v" style="--h:${(s.n / max) * 100}%"></span><small>${corta}</small></li>`;
  }).join('');
  const esOriginal = original && destino === original;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="same-origin">
<title>Tu cuenta · ${esc(negocio)} · ReviewsPR</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<style>
:root {
  --flamboyan: #FF4A1C; --flamboyan-osc: #B8300F; --flamboyan-tx: #D63A0C;
  --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF;
  --gris: #5E574F; --linea: #D9D0C2; --verde: #1F7A3D;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); -webkit-font-smoothing: antialiased; }
h1, h2 { font-weight: 800; font-stretch: 78%; letter-spacing: -.04em; line-height: .95; margin: 0; text-wrap: balance; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--flamboyan-osc); outline-offset: 3px; border-radius: 6px; }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--gris); }
.envoltura { max-width: 52rem; margin: 0 auto; padding: 0 clamp(1.1rem, 4vw, 2rem) 4rem; }
header { display: flex; justify-content: space-between; align-items: center; min-height: 4.5rem; }
.logo { font-weight: 800; font-stretch: 85%; font-size: 1.4rem; letter-spacing: -.04em; text-decoration: none; }
.logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; color: var(--flamboyan-tx); }
h1 { font-size: clamp(2.3rem, 7vw, 3.6rem); margin: 1.5rem 0 .6rem; }
.bajada { color: var(--gris); max-width: 36rem; margin: 0 0 2rem; }
.aviso { border-radius: 14px; padding: .9rem 1.1rem; margin: 0 0 1.5rem; font-weight: 600; }
.aviso.listo { background: #E3F2E7; color: var(--verde); }
.aviso.error { background: #FBE3DC; color: var(--flamboyan-osc); }
.bloque { background: var(--papel); border-radius: 20px; padding: clamp(1.2rem, 4vw, 2rem); margin: 0 0 1.25rem; }
.cifras { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; margin: 1rem 0 1.75rem; }
.cifras div { border-top: 2px solid var(--tinta); padding-top: .6rem; }
.cifras b { display: block; font-size: clamp(2rem, 6vw, 3rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.03em; line-height: 1; font-variant-numeric: tabular-nums; }
.cifras span { font-size: .9rem; color: var(--gris); }
.barras { list-style: none; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: .5rem; align-items: end; height: 11rem; margin: 0; padding: 0; }
.barras li { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; gap: .3rem; }
.barras b { font: 500 .8rem var(--mono); font-variant-numeric: tabular-nums; }
.barra-v { width: 100%; max-width: 2.4rem; height: max(var(--h), 2px); background: var(--flamboyan); border-radius: 4px 4px 0 0; }
.barras li:last-child .barra-v { background: var(--tinta); }
.barras small { font: 500 .7rem var(--mono); color: var(--gris); white-space: nowrap; }
.nota { font-size: .92rem; color: var(--gris); margin: 1rem 0 0; }
.mas { margin: 1.25rem 0 0; }
.mas a { font-weight: 800; color: var(--flamboyan-tx); text-underline-offset: .2em; }
.mas span { color: var(--gris); font-size: .92rem; }
.destino { font: 500 .85rem/1.4 var(--mono); word-break: break-all; background: var(--sal); border-radius: 10px; padding: .7rem .9rem; margin: .5rem 0 1rem; }
form { margin: 1.25rem 0 0; }
label { display: block; font-weight: 700; margin: 0 0 .4rem; }
input[type=text], input[type=url] { width: 100%; min-height: 3.1rem; font: inherit; padding: 0 1rem; border: 2px solid var(--linea); border-radius: 12px; background: var(--papel); }
input:focus { outline: none; border-color: var(--tinta); }
.fila { display: flex; gap: .6rem; flex-wrap: wrap; }
.fila input { flex: 1 1 16rem; }
button { min-height: 3.1rem; font: 800 1rem var(--titular); padding: 0 1.4rem; border: 0; border-radius: 99px; background: var(--flamboyan); color: var(--tinta); cursor: pointer; box-shadow: 0 4px 0 var(--flamboyan-osc); transition: transform .15s, box-shadow .15s; }
button:active { transform: translateY(4px); box-shadow: none; }
button.suave { background: var(--sal); box-shadow: inset 0 0 0 2px var(--linea); }
button[disabled] { opacity: .45; cursor: not-allowed; }
.resultados { list-style: none; margin: .5rem 0 0; padding: 0; }
.resultados button { width: 100%; text-align: left; background: var(--sal); box-shadow: none; border-radius: 12px; margin: 0 0 .4rem; padding: .7rem 1rem; font-weight: 600; min-height: 3.1rem; }
.resultados button[aria-pressed=true] { background: var(--tinta); color: var(--sal); }
.resultados small { display: block; font-weight: 400; opacity: .75; }
.separa { border: 0; border-top: 1px solid var(--linea); margin: 1.75rem 0 0; }
@media (max-width: 34rem) { .cifras { grid-template-columns: repeat(2, minmax(0, 1fr)); } .barras small { font-size: .6rem; } }
</style>
</head>
<body>
<div class="envoltura">
<header><a class="logo" href="${SITIO}/">Reviews<em>PR</em></a><span class="mono">Tu cuenta</span></header>
<main>
<h1>${esc(negocio)}</h1>
<p class="bajada">Aquí ves cuántas veces usaron tu stand y puedes cambiar adónde lleva. Guarda este enlace: es tu entrada.</p>
${aviso === 'listo' ? '<p class="aviso listo" role="status">Listo. Tu stand ya lleva al enlace nuevo. No tienes que tocar el stand.</p>' : ''}
${aviso === 'error' ? '<p class="aviso error" role="alert">No se cambió. Escoge un negocio de la lista o pega un enlace de Google, Facebook, Yelp o Tripadvisor que empiece con https://.</p>' : ''}

<section class="bloque" aria-labelledby="t-usos">
  <h2 id="t-usos">Usos del stand</h2>
  <div class="cifras">
    <div><b>${num(datos.hoy)}</b><span>hoy</span></div>
    <div><b>${num(datos.dias7)}</b><span>últimos 7 días</span></div>
    <div><b>${num(datos.dias30)}</b><span>últimos 30 días</span></div>
    <div><b>${num(datos.total)}</b><span>desde el principio</span></div>
  </div>
  <p class="mono">Por semana · la negra es esta semana</p>
  <ol class="barras" aria-label="Usos por semana, de la más vieja a esta semana">${barras}</ol>
  ${metricas ? `<p class="mas"><a href="${esc(metricas)}">Ver todos mis números</a> <span>por día, por hora y por pueblo</span></p>` : ''}
  <p class="nota">Un uso es cada vez que se abre tu enlace: alguien toca el chip, escanea el código o abre el mensaje que mandaste por WhatsApp. Todo va al mismo enlace, así que no se pueden separar. No cuenta si al final dejaron reseña: eso lo ves en Google. La hora es la de Puerto Rico.</p>
</section>

<section class="bloque" aria-labelledby="t-destino">
  <h2 id="t-destino">Adónde lleva</h2>
  <p class="nota">Ahora mismo: <b>${esc(describirDestino(destino))}</b></p>
  <p class="destino">${esc(destino)}</p>
  <a href="${esc(destino)}" target="_blank" rel="noopener noreferrer">Probar el enlace</a>

  <form method="post" id="f-google">
    <input type="hidden" name="tipo" value="google">
    <input type="hidden" name="place_id" id="place_id">
    <label for="busca">Otro negocio en Google</label>
    <div class="fila"><input type="text" id="busca" autocomplete="off" placeholder="Nombre del negocio y pueblo"></div>
    <ul class="resultados" id="resultados" aria-live="polite"></ul>
    <button type="submit" id="usar" disabled>Usar este negocio</button>
  </form>

  <hr class="separa">
  <form method="post">
    <input type="hidden" name="tipo" value="enlace">
    <label for="url">O pega tu enlace de reseñas</label>
    <div class="fila"><input type="url" id="url" name="url" required placeholder="https://g.page/r/…/review" inputmode="url"><button type="submit">Cambiar</button></div>
    <p class="nota">Sirve un enlace de Google, Facebook, Yelp o Tripadvisor. El stand es para reseñas, por eso no acepta otros sitios.</p>
  </form>
  ${original && !esOriginal ? `<hr class="separa">
  <form method="post"><input type="hidden" name="tipo" value="original"><button type="submit" class="suave">Volver al enlace original</button></form>` : ''}
</section>
<p class="nota">¿Algo no cuadra? Contesta el correo de tu pedido y te ayudamos.</p>
</main>
</div>
<script>
(() => {
  const busca = document.getElementById('busca'), lista = document.getElementById('resultados');
  const campo = document.getElementById('place_id'), usar = document.getElementById('usar');
  const sesion = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2);
  let espera, ultima = '';
  busca.addEventListener('input', () => {
    clearTimeout(espera);
    campo.value = ''; usar.disabled = true;
    const q = busca.value.trim();
    if (q.length < 3) { lista.innerHTML = ''; return; }
    espera = setTimeout(async () => {
      ultima = q;
      try {
        const r = await fetch('/api/negocios?q=' + encodeURIComponent(q) + '&sesion=' + encodeURIComponent(sesion));
        const d = await r.json();
        if (ultima !== q) return;
        lista.innerHTML = '';
        if (!d.negocios || !d.negocios.length) { lista.innerHTML = '<li class="nota">No salió nada. Prueba con el nombre y el pueblo.</li>'; return; }
        for (const n of d.negocios) {
          const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('small');
          b.type = 'button'; b.setAttribute('aria-pressed', 'false');
          b.textContent = n.nombre; s.textContent = n.lugar; b.appendChild(s);
          b.addEventListener('click', () => {
            lista.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
            b.setAttribute('aria-pressed', 'true');
            campo.value = n.placeId; usar.disabled = false;
          });
          li.appendChild(b); lista.appendChild(li);
        }
      } catch { lista.innerHTML = '<li class="nota">No se pudo buscar ahora. Puedes pegar el enlace abajo.</li>'; }
    }, 300);
  });
})();
</script>
</body>
</html>`;
}

function sinCuenta(mensaje) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Tu cuenta · ReviewsPR</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4EFE6;color:#14110F;font:400 1.1rem/1.5 system-ui,sans-serif;padding:1.5rem;text-align:center}a{color:inherit}</style></head>
<body><main><p>${esc(mensaje)}</p><p><a href="${SITIO}/">ReviewsPR</a></p></main></body></html>`;
}

function pagina(cuerpo, status = 200) {
  return new Response(cuerpo, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      // El enlace de la cuenta es la llave: que no viaje en el Referer al abrir el destino.
      // (same-origin y no no-referrer: con no-referrer el navegador manda «Origin: null» al enviar el formulario.)
      'Referrer-Policy': 'same-origin',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function redirigir(a) {
  return new Response(null, { status: 303, headers: { Location: a, 'Cache-Control': 'no-store', 'Referrer-Policy': 'same-origin' } });
}

async function igualSeguro(a, b) {
  const [x, y] = await Promise.all([hmacHex('cmp', a), hmacHex('cmp', b)]);
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return dif === 0;
}
