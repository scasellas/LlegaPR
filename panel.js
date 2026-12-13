// ReviewsPR: panel de escaneos de un negocio. Tres puertas:
//   - reviewspr.com/cuenta/<negocio>/<firma>/metricas: los números reales de cada cliente,
//     detrás del enlace firmado de su cuenta (ver cuenta.js). Ahí se llaman «usos».
//   - dentro de HighLevel, como enlace del menú;
//   - reviewspr.com/panel/demo, con datos de ejemplo.

const DIAS = 30;
const PR = '-4 hours'; // Puerto Rico es UTC-4 todo el año.

export const NOMBRES_DE_USO = {
  '': 'Enlace principal',
  resena: 'Reseña en Google',
  mapa: 'Cómo llegar',
  wa: 'WhatsApp',
};
const nombreDeUso = (u) => NOMBRES_DE_USO[u] ?? (/^bb\d+$/.test(u) ? `Valla ${u.slice(2)}` : u);

// Fechas YYYY-MM-DD de los últimos `dias` días en Puerto Rico, la última es hoy.
function fechas(hoy, dias) {
  const out = [];
  const base = new Date(hoy.getTime() - 4 * 3600e3);
  for (let i = dias - 1; i >= 0; i--) out.push(new Date(base.getTime() - i * 86400e3).toISOString().slice(0, 10));
  return out;
}

// Lee los números de un negocio de la base D1 (o de SQLite en las pruebas).
export async function datosDesdeD1(DB, business, nombre, hoy = new Date()) {
  const dias = fechas(hoy, DIAS);
  const desde = new Date(`${dias[0]}T04:00:00Z`).toISOString().replace(/\.\d+Z$/, 'Z');
  const antes = new Date(Date.parse(desde) - DIAS * 86400e3).toISOString().replace(/\.\d+Z$/, 'Z');
  const q = (sql, ...a) => DB.prepare(sql).bind(business, ...a).all().then((r) => r.results);

  const [porDia, porEnlace, ciudades, dispositivos, horas, [anterior]] = await Promise.all([
    q(`SELECT date(ts, '${PR}') AS fecha, COUNT(*) AS total, SUM(via IN ('qr', 'nfc')) AS qr FROM visits WHERE business = ? AND ts >= ? GROUP BY fecha`, desde),
    q(`SELECT use, date(ts, '${PR}') AS fecha, COUNT(*) AS total FROM visits WHERE business = ? AND ts >= ? GROUP BY use, fecha`, desde),
    q(`SELECT COALESCE(city, 'Desconocida') AS nombre, COUNT(*) AS total FROM visits WHERE business = ? AND ts >= ? GROUP BY nombre ORDER BY total DESC`, desde),
    q(`SELECT device AS nombre, COUNT(*) AS total FROM visits WHERE business = ? AND ts >= ? GROUP BY nombre ORDER BY total DESC`, desde),
    q(`SELECT CAST(strftime('%w', ts, '${PR}') AS INTEGER) AS dia, CAST(strftime('%H', ts, '${PR}') AS INTEGER) AS hora, COUNT(*) AS total FROM visits WHERE business = ? AND ts >= ? GROUP BY dia, hora`, desde),
    q(`SELECT COUNT(*) AS total FROM visits WHERE business = ? AND ts >= ? AND ts < ?`, antes, desde),
  ]);

  const enlaces = {};
  for (const r of porEnlace) (enlaces[r.use] ??= {})[r.fecha] = r.total;
  const matriz = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const r of horas) matriz[r.dia][r.hora] = r.total;
  const delDia = Object.fromEntries(porDia.map((r) => [r.fecha, r]));

  return {
    negocio: nombre,
    business,
    ejemplo: false,
    dias,
    total: dias.map((d) => delDia[d]?.total ?? 0),
    qr: dias.map((d) => delDia[d]?.qr ?? 0),
    anterior: anterior.total,
    enlaces: Object.entries(enlaces).map(([use, porFecha]) => ({ use, nombre: nombreDeUso(use), serie: dias.map((d) => porFecha[d] ?? 0) })),
    ciudades,
    dispositivos,
    horas: matriz,
  };
}

// Números de ejemplo de un café de Ponce. Siempre los mismos.
export function datosDeEjemplo(hoy = new Date()) {
  let s = 7;
  const azar = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const dias = fechas(hoy, DIAS);
  const pesos = { resena: 0.62, mapa: 0.17, wa: 0.09, bb1: 0.12 };
  const enlaces = Object.fromEntries(Object.keys(pesos).map((u) => [u, []]));
  const total = [], qr = [];
  dias.forEach((d, i) => {
    const sem = new Date(`${d}T12:00:00Z`).getUTCDay();
    const n = Math.round((sem === 0 ? 11 : sem === 6 ? 14 : sem === 1 ? 5 : 8) * (0.75 + i / DIAS * 0.5) * (0.7 + azar() * 0.6));
    total.push(n);
    let resto = n;
    for (const [u, p] of Object.entries(pesos)) {
      const k = u === 'bb1' ? resto : Math.min(resto, Math.round(n * p * (0.7 + azar() * 0.6)));
      enlaces[u].push(k); resto -= k;
    }
    qr.push(n - enlaces.bb1[i] - Math.round(enlaces.resena[i] * 0.08));
  });
  const suma = total.reduce((a, b) => a + b, 0);
  const horas = Array.from({ length: 7 }, (_, dia) => Array.from({ length: 24 }, (_, h) => {
    const manana = Math.exp(-((h - 9.5) ** 2) / 3), almuerzo = Math.exp(-((h - 12.5) ** 2) / 2), tarde = Math.exp(-((h - 16) ** 2) / 4) * 0.5;
    const finde = dia === 0 || dia === 6 ? 1.5 : dia === 1 ? 0.6 : 1;
    return h < 6 || h > 21 ? 0 : Math.round((manana + almuerzo * 0.9 + tarde) * finde * 5.2 * (0.8 + azar() * 0.4));
  }));
  const reparte = (pares) => pares.map(([nombre, p]) => ({ nombre, total: Math.round(suma * p) }));
  return {
    negocio: 'Café del Pueblo',
    business: 'cafe',
    ejemplo: true,
    enlacesPanel: { resenas: '/panel/demo/resenas', escaneos: '/panel/demo' },
    dias,
    total,
    qr,
    anterior: Math.round(suma * 0.81),
    enlaces: Object.entries(enlaces).map(([use, serie]) => ({ use, nombre: nombreDeUso(use), serie })),
    ciudades: reparte([['Ponce', 0.58], ['Juana Díaz', 0.14], ['Coamo', 0.08], ['Peñuelas', 0.07], ['Yauco', 0.05], ['San Juan', 0.04], ['Otras', 0.04]]),
    dispositivos: reparte([['iphone', 0.57], ['android', 0.39], ['computadora', 0.04]]),
    horas,
  };
}

// Estilos, globo de ayuda y pestañas que comparten Escaneos y Reseñas.
export const ESTILOS = `:root {
  /* Hoja clara que vive dentro de HighLevel: tarjetas blancas sobre sal, un solo acento flamboyán. */
  --flamboyan: #FF4A1C;
  --tinta: #14110F;
  --sal: #F4EFE6;
  --papel: #FFFFFF;
  --gris: #6B635A;
  --linea: #ECE6DC;
  --resto: #D4CABC;
  --bien: #1F8A4C;
  --mal: #C0392B;
  --texto: "Bricolage Grotesque", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
}
* { box-sizing: border-box; }
html { color-scheme: light; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 .9375rem/1.45 var(--texto); }
h1, h2, p { margin: 0; }
.mono { font: 500 .6875rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--gris); }
.num { font-variant-numeric: tabular-nums; }
.envoltura { max-width: 72rem; margin: 0 auto; padding: 1.5rem clamp(1rem, 3vw, 2rem) 3rem; display: grid; gap: 1rem; }

.cabeza { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: .75rem 1.5rem; padding-bottom: .5rem; }
.cabeza h1 { font-size: clamp(1.6rem, 3vw, 2.25rem); font-weight: 800; font-stretch: 85%; letter-spacing: -.03em; line-height: 1; margin-top: .35rem; }
.pastilla { display: inline-flex; align-items: center; gap: .4rem; padding: .35rem .75rem; border-radius: 99px; background: var(--papel); border: 1px solid var(--linea); font-weight: 600; font-size: .8125rem; }
.pastilla.ejemplo { background: #FFF1C2; border-color: #F2D77A; }

.tarjeta { background: var(--papel); border-radius: 1rem; padding: 1.25rem; border: 1px solid var(--linea); min-width: 0; }
.tarjeta h2 { font-size: 1.0625rem; font-weight: 700; letter-spacing: -.01em; }
.tarjeta .sub { color: var(--gris); font-size: .8125rem; margin-top: .15rem; }
.titulo { display: flex; justify-content: space-between; align-items: start; gap: 1rem; margin-bottom: 1rem; }

.cifras { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
.cifra .valor { font-size: 2.4rem; font-weight: 800; font-stretch: 85%; letter-spacing: -.04em; line-height: 1; margin-top: .6rem; }
.cifra .valor small { font-size: .5em; font-weight: 700; letter-spacing: -.01em; }
.cifra .nota { margin-top: .55rem; font-size: .8125rem; color: var(--gris); display: flex; align-items: center; gap: .35rem; flex-wrap: wrap; }
.delta { font-weight: 700; }
.delta.sube { color: var(--bien); } .delta.baja { color: var(--mal); }
.partes { display: flex; gap: 2px; height: .5rem; margin-top: .8rem; }
.partes i { border-radius: 99px; }

.fila { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 1rem; }
.grafica { position: relative; }
.grafica svg { display: block; width: 100%; height: auto; overflow: visible; }
.eje { font: 400 11px var(--mono); fill: var(--gris); }
.rejilla { stroke: var(--linea); stroke-width: 1; }

table { width: 100%; border-collapse: collapse; }
th { text-align: left; font: 500 .6875rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--gris); padding: 0 .75rem .6rem 0; }
td { padding: .7rem .75rem .7rem 0; border-top: 1px solid var(--linea); vertical-align: middle; }
td:last-child, th:last-child { padding-right: 0; text-align: right; }
.enlace b { display: block; font-weight: 700; }
.enlace span { font: 400 .75rem var(--mono); color: var(--gris); }
.cuota { display: flex; align-items: center; gap: .6rem; min-width: 7rem; }
.cuota .barra { flex: 1; height: .5rem; background: var(--sal); border-radius: 99px; overflow: hidden; }
.cuota .barra i { display: block; height: 100%; background: var(--flamboyan); border-radius: 0 99px 99px 0; }
.cuota span { width: 2.6rem; text-align: right; color: var(--gris); font-size: .8125rem; }
td .chispa { display: block; width: 6.5rem; height: 1.6rem; margin-left: auto; }
td.total { font-weight: 700; font-size: 1.0625rem; }

.lista { display: grid; gap: .65rem; }
.lista .item { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr) 2.75rem; align-items: center; gap: .75rem; font-size: .875rem; }
.lista .item .barra { height: .75rem; }
.lista .item .barra i { display: block; height: 100%; background: var(--flamboyan); border-radius: 0 4px 4px 0; min-width: 2px; }
.lista .item.otro .barra i { background: var(--resto); }
.lista .item b { text-align: right; font-weight: 600; }

.calor { display: grid; grid-template-columns: 2.25rem repeat(24, minmax(0, 1fr)); gap: 2px; }
.calor .c { aspect-ratio: 1; border-radius: 3px; background: var(--sal); }
.calor .d { font: 500 .6875rem var(--mono); color: var(--gris); align-self: center; }
.calor .h { font: 400 .625rem var(--mono); color: var(--gris); text-align: left; grid-row: 8; white-space: nowrap; }
.escala { display: flex; align-items: center; gap: .4rem; font-size: .75rem; color: var(--gris); margin-top: .9rem; }
.escala i { width: 1rem; height: .75rem; border-radius: 3px; }

.globo { position: fixed; z-index: 10; pointer-events: none; background: var(--tinta); color: var(--sal); border-radius: .6rem; padding: .55rem .7rem; font-size: .8125rem; line-height: 1.35; box-shadow: 0 .6rem 1.4rem -.6rem rgba(20,17,15,.5); opacity: 0; transition: opacity .12s; max-width: 15rem; }
.globo b { font-weight: 700; }
.globo .mono { color: #B9B1A6; display: block; margin-bottom: .2rem; }
.globo.visible { opacity: 1; }
[data-globo] { cursor: default; }
.pie { color: var(--gris); font-size: .8125rem; text-align: center; padding-top: .5rem; }
.pie b { color: var(--tinta); }

@media (max-width: 56rem) {
  .cifras { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fila { grid-template-columns: 1fr; }
}
@media (max-width: 30rem) {
  .cifra .valor { font-size: 2rem; }
  td .chispa, .chispa-th, td.chispa-td { display: none; }
  .cuota { min-width: 0; }
  .cuota .barra { display: none; }
  .enlace span { font-size: .625rem; }
  .largo { display: none; }
  .calor { grid-template-columns: 1.75rem repeat(24, minmax(0, 1fr)); gap: 1px; }
}
.pestanas { display: flex; width: max-content; gap: .25rem; padding: .25rem; background: var(--papel); border: 1px solid var(--linea); border-radius: 99px; margin-bottom: .9rem; }
.pestanas a { text-decoration: none; font-weight: 600; font-size: .875rem; padding: .4rem 1rem; border-radius: 99px; color: var(--gris); }
.pestanas a[aria-current] { background: var(--tinta); color: var(--sal); }
.pestanas a:not([aria-current]):hover { color: var(--tinta); }
.volver { display: inline-block; margin-bottom: .9rem; font-weight: 600; font-size: .875rem; color: var(--gris); text-decoration: none; padding: .4rem 1rem; background: var(--papel); border: 1px solid var(--linea); border-radius: 99px; }
.volver:hover { color: var(--tinta); }
:focus-visible { outline: 3px solid var(--flamboyan); outline-offset: 2px; }
`;

export const GLOBO_JS = `  // Globo de ayuda al pasar el puntero.
  var globo = document.getElementById('globo');
  function mostrar(html, x, y) {
    globo.innerHTML = html; globo.classList.add('visible');
    var w = globo.offsetWidth, h = globo.offsetHeight;
    globo.style.left = Math.min(innerWidth - w - 8, Math.max(8, x + 14)) + 'px';
    globo.style.top = Math.max(8, y - h - 14) + 'px';
  }
  function ocultar() { globo.classList.remove('visible'); }
  document.addEventListener('pointerover', function (e) { var t = e.target.closest('[data-globo]'); if (t) mostrar(t.dataset.globo, e.clientX, e.clientY); });
  document.addEventListener('pointermove', function (e) { var t = e.target.closest('[data-globo]'); if (t) mostrar(t.dataset.globo, e.clientX, e.clientY); });
  document.addEventListener('pointerout', function (e) { if (e.target.closest('[data-globo]')) ocultar(); });
`;

export function pestanas(actual, enlaces = { resenas: 'resenas', escaneos: '.' }) {
  return `<nav class="pestanas" aria-label="Secciones">${[['resenas', 'Reseñas'], ['escaneos', 'Escaneos']]
    .map(([k, t]) => `<a href="${enlaces[k]}"${k === actual ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
}

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// `datos.cuenta` (la ruta de la cuenta del cliente) cambia la página a la versión del cliente:
// habla de «usos», no separa escaneado de escrito (el stand lleva un solo enlace) y vuelve a su cuenta.
export function paginaPanel(datos) {
  const cuenta = datos.cuenta || '';
  const U = cuenta ? 'Usos' : 'Visitas', u = U.toLowerCase();
  const json = JSON.stringify({ ...datos, cuenta: Boolean(cuenta), u, U }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${cuenta ? 'Tus números' : 'Escaneos'} · ${escapar(datos.negocio)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
${ESTILOS}
</style>
</head>
<body>
<div class="envoltura">
  <header class="cabeza">
    <div>
      ${cuenta ? `<a class="volver" href="${escapar(cuenta)}">← Tu cuenta</a><br>` : pestanas('escaneos', datos.enlacesPanel)}
      <span class="mono">${cuenta ? 'Usos de tu stand' : 'Escaneos'} · últimos 30 días</span>
      <h1>${escapar(datos.negocio)}</h1>
    </div>
    ${datos.ejemplo ? '<span class="pastilla ejemplo">Datos de ejemplo</span>' : ''}
  </header>
  <div class="cifras" id="cifras"></div>
  <div class="fila">
    <div class="tarjeta">
      <div class="titulo"><div><h2>${U} por día</h2><p class="sub">${cuenta ? 'Cada vez que alguien toca el chip, escanea el código o abre tu enlace' : 'Escaneos del QR o toques de la postal, más visitas escribiendo el enlace'}</p></div></div>
      <div class="grafica" id="dias"></div>
    </div>
    <div class="tarjeta">
      <div class="titulo"><div><h2>${cuenta ? 'Pueblos' : 'Ciudades'}</h2><p class="sub">${cuenta ? 'Dónde está el celular cuando lo usan. Es aproximado: sale de la conexión.' : 'Desde dónde abren tus enlaces'}</p></div></div>
      <div class="lista" id="ciudades"></div>
    </div>
  </div>
  <div class="tarjeta">
    <div class="titulo"><div><h2>Tus enlaces</h2><p class="sub">${cuenta ? 'El stand y todo lo que venga en el mismo pedido usan el mismo enlace' : 'Cada rótulo, tarjeta o anuncio tiene su propio enlace'}</p></div></div>
    <div style="overflow-x:auto"><table id="enlaces"></table></div>
  </div>
  <div class="fila">
    <div class="tarjeta">
      <div class="titulo"><div><h2>${cuenta ? 'Cuándo lo usan' : 'Cuándo escanean'}</h2><p class="sub">${U} por día de la semana y hora, en hora de Puerto Rico</p></div></div>
      <div class="calor" id="calor"></div>
      <div class="escala" id="escala"></div>
    </div>
    <div class="tarjeta">
      <div class="titulo"><div><h2>Teléfono</h2><p class="sub">Con qué abren tus enlaces</p></div></div>
      <div class="lista" id="dispositivos"></div>
    </div>
  </div>
  <p class="pie">${cuenta
    ? 'Un uso no es una reseña: cuenta cada vez que se abre tu enlace. Las reseñas y las estrellas las ves en Google. · ReviewsPR no guarda nombres ni direcciones IP de quien usa el stand.'
    : 'Las reseñas, las estrellas y las respuestas están en <b>Reseñas</b>, en el menú. · ReviewsPR no guarda nombres ni direcciones IP de quien escanea.'}</p>
</div>
<div class="globo" id="globo" role="status"></div>

<script>
(function () {
  var D = ${json};
  var NS = 'http://www.w3.org/2000/svg';
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var SEMANA = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var SEMANA_LARGA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var DISP = { iphone: 'iPhone', android: 'Android', computadora: 'Computadora', otro: 'Otro' };
  var fmt = new Intl.NumberFormat('es-PR');
  var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  var fecha = function (d, larga) { var p = d.split('-'); var f = new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); return (larga ? SEMANA_LARGA[f.getUTCDay()] + ' ' : '') + (+p[2]) + ' ' + MESES[p[1] - 1]; };
  var hora = function (h) { return (h % 12 || 12) + (h < 12 ? ' a. m.' : ' p. m.'); };
  var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

${GLOBO_JS}

  // Cifras de arriba.
  var total = sum(D.total), qr = sum(D.qr);
  var cambio = D.anterior ? Math.round((total - D.anterior) / D.anterior * 100) : null;
  var mejor = { v: -1 };
  D.horas.forEach(function (fila, d) { fila.forEach(function (v, h) { if (v > mejor.v) mejor = { v: v, d: d, h: h }; }); });
  var ciudad = D.ciudades[0];
  var diaPico = D.total.indexOf(Math.max.apply(null, D.total));
  var hoy = D.total[D.total.length - 1], dias7 = sum(D.total.slice(-7));
  document.getElementById('cifras').innerHTML = [
    '<div class="tarjeta cifra"><span class="mono">' + D.U + '</span><div class="valor num">' + fmt.format(total) + '</div><p class="nota">' +
      (cambio === null ? 'Primer mes con datos' : '<span class="delta ' + (cambio >= 0 ? 'sube">▲ ' : 'baja">▼ ') + Math.abs(cambio) + '%</span> vs. los 30 días anteriores') + '</p></div>',
    D.cuenta ? '<div class="tarjeta cifra"><span class="mono">Hoy</span><div class="valor num">' + fmt.format(hoy) + '</div><p class="nota">' + fmt.format(dias7) + ' en los últimos 7 días</p></div>' :
    '<div class="tarjeta cifra"><span class="mono">Escaneadas o tocadas</span><div class="valor num">' + pct(qr, total) + '<small>%</small></div>' +
      '<div class="partes" aria-hidden="true"><i style="flex:' + qr + ';background:var(--flamboyan)"></i><i style="flex:' + (total - qr) + ';background:var(--resto)"></i></div>' +
      '<p class="nota">' + fmt.format(qr) + ' con el QR o la postal · ' + fmt.format(total - qr) + ' escribiendo</p></div>',
    '<div class="tarjeta cifra"><span class="mono">Hora más activa</span><div class="valor">' + (mejor.v > 0 ? SEMANA[mejor.d] + ' <small>' + hora(mejor.h) + '</small>' : '–') + '</div><p class="nota">El día con más ' + D.u + ' fue el ' + (total ? fecha(D.dias[diaPico], true) : '–') + '</p></div>',
    '<div class="tarjeta cifra"><span class="mono">' + (D.cuenta ? 'Pueblo principal' : 'Ciudad principal') + '</span><div class="valor">' + (ciudad ? esc(ciudad.nombre) : '–') + '</div><p class="nota">' + (ciudad ? pct(ciudad.total, total) + (D.cuenta ? '% de los usos' : '% de las visitas') : 'Sin ' + D.u + ' todavía') + '</p></div>',
  ].join('');

  // Visitas por día: área y línea, con cruz y globo.
  (function () {
    // Se dibuja al ancho real de la tarjeta para que el texto de los ejes no se encoja.
    var caja = document.getElementById('dias');
    var W = Math.max(280, caja.clientWidth), H = W < 520 ? 200 : 250, m = { t: 12, r: 12, b: 26, l: 34 };
    var max = Math.max(4, Math.max.apply(null, D.total));
    var paso = Math.pow(10, Math.floor(Math.log10(max / 3))); var tope = Math.ceil(max / 3 / paso) * paso;
    var techo = tope * 3;
    var x = function (i) { return m.l + i * (W - m.l - m.r) / (D.dias.length - 1); };
    var y = function (v) { return H - m.b - v / techo * (H - m.t - m.b); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': D.U + ' por día, últimos 30 días' }, caja);
    for (var k = 0; k <= 3; k++) {
      el('line', { x1: m.l, x2: W - m.r, y1: y(k * tope), y2: y(k * tope), class: 'rejilla' }, svg);
      el('text', { x: m.l - 8, y: y(k * tope) + 4, 'text-anchor': 'end', class: 'eje' }, svg).textContent = fmt.format(k * tope);
    }
    D.dias.forEach(function (d, i) {
      if ((D.dias.length - 1 - i) % 7 === 0) el('text', { x: x(i), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === D.dias.length - 1 ? 'end' : 'middle', class: 'eje' }, svg).textContent = fecha(d);
    });
    var linea = D.total.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join('');
    el('path', { d: linea + 'L' + x(D.total.length - 1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z', fill: '#FF4A1C', 'fill-opacity': .1 }, svg);
    el('path', { d: linea, fill: 'none', stroke: '#FF4A1C', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
    var ultimo = D.total.length - 1;
    el('circle', { cx: x(ultimo), cy: y(D.total[ultimo]), r: 4.5, fill: '#FF4A1C', stroke: '#fff', 'stroke-width': 2 }, svg);
    var cruz = el('line', { y1: m.t, y2: H - m.b, stroke: '#14110F', 'stroke-width': 1, opacity: 0 }, svg);
    var punto = el('circle', { r: 4.5, fill: '#FF4A1C', stroke: '#fff', 'stroke-width': 2, opacity: 0 }, svg);
    var zona = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, svg);
    zona.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width * W;
      var i = Math.max(0, Math.min(ultimo, Math.round((px - m.l) / (W - m.l - m.r) * ultimo)));
      cruz.setAttribute('x1', x(i)); cruz.setAttribute('x2', x(i)); cruz.setAttribute('opacity', .25);
      punto.setAttribute('cx', x(i)); punto.setAttribute('cy', y(D.total[i])); punto.setAttribute('opacity', 1);
      mostrar('<span class="mono">' + fecha(D.dias[i], true) + '</span><b>' + fmt.format(D.total[i]) + ' ' + D.u + '</b>' + (D.cuenta ? '' : '<br>' + fmt.format(D.qr[i]) + ' con el QR o la postal'), e.clientX, e.clientY);
    });
    zona.addEventListener('pointerleave', function () { cruz.setAttribute('opacity', 0); punto.setAttribute('opacity', 0); ocultar(); });
  })();

  // Listas de barras: ciudades y teléfonos.
  function lista(id, filas, nombre) {
    var max = Math.max.apply(null, filas.map(function (f) { return f.total; }).concat([1]));
    document.getElementById(id).innerHTML = filas.map(function (f) {
      var n = nombre(f.nombre);
      return '<div class="item' + (/^(Otras|Otro|Desconocida)$/.test(n) ? ' otro' : '') + '" data-globo="<b>' + esc(n) + '</b><br>' + fmt.format(f.total) + ' ' + D.u + ' · ' + pct(f.total, total) + '%">' +
        '<span>' + esc(n) + '</span><div class="barra"><i style="width:' + (f.total / max * 100) + '%"></i></div><b class="num">' + fmt.format(f.total) + '</b></div>';
    }).join('') || '<p class="sub">Sin ' + D.u + ' todavía.</p>';
  }
  lista('ciudades', D.ciudades.slice(0, 7), function (n) { return n; });
  lista('dispositivos', D.dispositivos, function (n) { return DISP[n] || n; });

  // Tabla de enlaces con una mini gráfica por fila.
  var filas = D.enlaces.map(function (e) { return { e: e, t: sum(e.serie) }; }).sort(function (a, b) { return b.t - a.t; });
  document.getElementById('enlaces').innerHTML = '<thead><tr><th>Enlace</th><th>Parte<span class="largo"> del total</span></th><th class="chispa-th">Últimos 30 días</th><th>' + D.U + '</th></tr></thead><tbody>' +
    filas.map(function (f) {
      var s = f.e.serie, mx = Math.max.apply(null, s.concat([1]));
      var pts = s.map(function (v, i) { return (i / (s.length - 1) * 100).toFixed(1) + ',' + (24 - v / mx * 21).toFixed(1); }).join(' ');
      var ruta = 'ReviewsPR.com/' + D.business + (f.e.use ? '/' + f.e.use : '');
      return '<tr><td class="enlace"><b>' + esc(f.e.nombre) + '</b><span>' + esc(ruta) + '</span></td>' +
        '<td><div class="cuota"><div class="barra"><i style="width:' + pct(f.t, total) + '%"></i></div><span class="num">' + pct(f.t, total) + '%</span></div></td>' +
        '<td class="chispa-td"><svg class="chispa" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="#FF4A1C" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg></td>' +
        '<td class="total num">' + fmt.format(f.t) + '</td></tr>';
    }).join('') + '</tbody>';

  // Mapa de calor: lunes primero.
  var RAMPA = ['#F4EFE6', '#FDD9CC', '#FFAE93', '#FF7A53', '#FF4A1C', '#B8300D'];
  var maxH = Math.max(1, mejor.v);
  var color = function (v) { return v === 0 ? RAMPA[0] : RAMPA[Math.min(5, 1 + Math.floor(v / maxH * 4.999))]; };
  var calor = '', orden = [1, 2, 3, 4, 5, 6, 0];
  orden.forEach(function (d) {
    calor += '<span class="d">' + SEMANA[d] + '</span>';
    for (var h = 0; h < 24; h++) {
      var v = D.horas[d][h];
      calor += '<span class="c" style="background:' + color(v) + '" data-globo="<span class=&quot;mono&quot;>' + SEMANA_LARGA[d] + ' · ' + hora(h) + '</span><b>' + fmt.format(v) + ' ' + D.u + '</b>"></span>';
    }
  });
  calor += '<span class="h" style="grid-column:1"></span>';
  for (var h = 0; h < 24; h += 6) calor += '<span class="h" style="grid-column:' + (h + 2) + ' / span 6">' + hora(h) + '</span>';
  document.getElementById('calor').innerHTML = calor;
  document.getElementById('escala').innerHTML = 'Menos ' + RAMPA.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + ' Más';
})();
</script>
</body>
</html>`;
}
