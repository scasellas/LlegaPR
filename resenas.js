// ReviewsPR: panel de reseñas de un negocio, con las reseñas de todos sus sitios en un lugar.
// Por ahora solo con datos de ejemplo. De dónde saldrían las reales (siempre por la vía oficial, nunca copiando páginas):
//   Google:      API de Google Business Profile, con la cuenta del dueño. Trae todas y deja contestar. Google tiene que aprobar el acceso.
//   Facebook:    API de Meta (Graph), con la página del dueño. Trae todas y deja contestar. Meta revisa la app.
//   Yelp:        Yelp Fusion API. Solo da el promedio, el total y 3 reseñas cortadas; las demás se ven en Yelp. No se pueden contestar desde aquí.
//   TripAdvisor: Content API. Solo el promedio, el total y 5 reseñas; tampoco se contestan desde aquí.
// Yelp y TripAdvisor piden mostrar su nombre con enlace y no guardar las reseñas más de lo que dicen sus términos (revisar antes de lanzar).
import { ESTILOS, GLOBO_JS, pestanas } from './panel.js';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// Un café de Ponce que empezó con ReviewsPR en septiembre. Todo es inventado.
export function resenasDeEjemplo() {
  const nuevas = [3, 4, 2, 5, 3, 4, 3, 4, 21, 33, 38, 14];
  const estrellas = [4.48, 4.49, 4.49, 4.5, 4.5, 4.51, 4.51, 4.52, 4.58, 4.63, 4.67, 4.68];
  return {
    negocio: 'Café del Pueblo',
    ejemplo: true,
    enlacesPanel: { resenas: '/panel/demo/resenas', escaneos: '/panel/demo' },
    inicio: 8, // índice del mes en que empezó ReviewsPR (septiembre)
    meses: MESES.map((m, i) => ({ mes: `${m} 2026`, corto: m, nuevas: nuevas[i], estrellas: estrellas[i], enCurso: i === 11 })),
    distribucion: { 5: 279, 4: 46, 3: 13, 2: 6, 1: 8 },
    // completo: el sitio deja ver todas las reseñas y contestarlas desde aquí.
    sitios: [
      { nombre: 'Google', total: 268, estrellas: 4.7, completo: true },
      { nombre: 'Facebook', total: 44, estrellas: 4.6, completo: true },
      { nombre: 'Yelp', total: 23, estrellas: 4.0, completo: false, url: 'https://www.yelp.com/', visibles: 3 },
      { nombre: 'TripAdvisor', total: 17, estrellas: 4.5, completo: false, url: 'https://www.tripadvisor.com/', visibles: 5 },
    ],
    horasRespuesta: 2,
    pendientes: [
      {
        id: 'p1', autor: 'Javier M.', estrellas: 2, fuente: 'Google', cuando: 'hace 3 horas',
        texto: 'El café bueno, pero esperé 20 minutos un sábado y nadie me dijo nada.',
        borrador: 'Javier, gracias por decírnoslo y perdona la espera. Los sábados se nos llena y debimos avisarte. Ya reforzamos el turno de la mañana. Esperamos verte pronto.',
      },
      {
        id: 'p2', autor: 'Ana L.', estrellas: 3, fuente: 'Facebook', cuando: 'ayer',
        texto: 'Rico todo, pero el aire acondicionado estaba apagado y hacía mucho calor.',
        borrador: 'Ana, ¡gracias por la visita y por el aviso! El aire tuvo una avería esa tarde y ya quedó arreglado. Te esperamos con algo bien frío.',
      },
    ],
    recientes: [
      { autor: 'Marisol R.', estrellas: 5, fuente: 'Google', cuando: 'hoy', texto: 'El mejor café de Ponce. Vuelvo mañana.', respuesta: '¡Gracias, Marisol! Aquí te esperamos mañana con tu cortadito.', estado: 'auto' },
      { autor: 'Luis A.', estrellas: 5, fuente: 'Google', cuando: 'ayer', texto: 'Rápidos y bien amables. El quesito, brutal.', respuesta: '¡Gracias, Luis! Se lo diremos a la cocina: el quesito es la estrella de la casa.', estado: 'auto' },
      { autor: 'Carmen D.', estrellas: 4, fuente: 'Facebook', cuando: 'hace 2 días', texto: 'Me atendieron como en casa. Le falta un poco de estacionamiento.', respuesta: 'Gracias, Carmen. Nos alegra que te sintieras en casa. El estacionamiento es pequeño, pero detrás de la plaza casi siempre hay espacio.', estado: 'auto' },
      { autor: 'Gabriel T.', estrellas: 4, fuente: 'Yelp', cuando: 'hace 3 días', texto: 'Buen café y buen precio. El sitio es pequeño y a la hora del almuerzo cuesta encontrar mesa, pero vale la pena esperar…' },
      { autor: 'Rebecca W.', estrellas: 5, fuente: 'TripAdvisor', cuando: 'hace 4 días', texto: 'Paramos de camino a la playa y fue lo mejor del día. Pedimos el quesito y dos cortaditos…' },
      { autor: 'Pedro S.', estrellas: 1, fuente: 'Google', cuando: 'hace 5 días', texto: 'Me cobraron dos veces el desayuno.', respuesta: 'Pedro, lo sentimos mucho. Ya devolvimos el cargo doble; debe verse en tu tarjeta en 3 a 5 días. Gracias por avisarnos.', estado: 'editada' },
      { autor: 'José R.', estrellas: 5, fuente: 'Google', cuando: 'hace 6 días', texto: 'Café colao perfecto y el pan sobao recién hecho.', respuesta: '¡Gracias, José! El pan sale del horno a las 6:30. Te esperamos.', estado: 'auto' },
    ],
  };
}

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function paginaResenas(datos) {
  const json = JSON.stringify(datos).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Reseñas de ${escapar(datos.negocio)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
${ESTILOS}
:root { --estrella: #FFB400; --vacia: #E6DFD4; }
.estrellas { color: var(--estrella); letter-spacing: .06em; white-space: nowrap; }
.estrellas .no { color: var(--vacia); }
.cifra.atencion { border: 2px solid var(--flamboyan); }
.cifra.atencion .valor { color: var(--flamboyan); }
.cifra a { color: var(--tinta); font-weight: 700; text-underline-offset: 3px; }
.cifra .valor .estrellas { font-size: .42em; letter-spacing: .04em; vertical-align: .35em; margin-left: .2em; }

.pendientes { display: grid; gap: .9rem; }
.pendiente { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1rem 1.5rem; padding: 1.1rem; border-radius: .9rem; background: #FFF7F3; border: 1px solid #FFD9CB; transition: opacity .3s, transform .3s; }
.pendiente.fuera { opacity: 0; transform: translateY(-.5rem); }
.quien { display: flex; align-items: center; flex-wrap: wrap; gap: .35rem .6rem; font-size: .8125rem; color: var(--gris); }
.quien b { color: var(--tinta); font-size: .9375rem; }
.fuente { font: 500 .625rem/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; padding: .3rem .45rem; border-radius: .35rem; background: var(--sal); color: var(--tinta); }
.cita { margin-top: .5rem; font-size: 1rem; line-height: 1.4; }
.borrador label { display: flex; align-items: center; gap: .4rem; }
.borrador textarea { display: block; width: 100%; margin-top: .45rem; min-height: 5.5rem; field-sizing: content; resize: vertical; font: inherit; font-size: .9375rem; line-height: 1.4; color: var(--tinta); background: var(--papel); border: 1.5px solid var(--linea); border-radius: .7rem; padding: .7rem .8rem; }
.borrador textarea:focus { outline: none; border-color: var(--tinta); }
.borrador textarea[readonly] { background: transparent; border-style: dashed; }
.botones { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .7rem; }
button { font: inherit; font-weight: 700; font-size: .875rem; border-radius: 99px; padding: .55rem 1.1rem; cursor: pointer; border: 1.5px solid var(--tinta); background: var(--papel); color: var(--tinta); }
button.principal { background: var(--tinta); color: var(--sal); }
button:hover { transform: translateY(-1px); }
.ia { font: 500 .625rem/1 var(--mono); letter-spacing: .08em; padding: .3rem .45rem; border-radius: .35rem; background: var(--tinta); color: var(--sal); }
.vacio { color: var(--gris); font-size: .9375rem; padding: .5rem 0; }
.sitios { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem 1.5rem; }
.sitio { display: grid; gap: .3rem; align-content: start; }
.sitio .grande { font-size: 1.75rem; font-weight: 800; font-stretch: 85%; letter-spacing: -.02em; line-height: 1.1; }
.sitio .grande .estrellas { font-size: .55em; vertical-align: .25em; }
.estado-sitio { font-size: .8125rem; line-height: 1.4; color: var(--gris); margin-top: .2rem; }
.estado-sitio.bien { color: var(--bien); }
.estado-sitio a, .afuera a { color: var(--tinta); font-weight: 700; text-underline-offset: 3px; }
.afuera { font-size: .8125rem; color: var(--gris); }

.chips { display: flex; gap: .4rem; flex-wrap: wrap; }
.chips button { font-weight: 600; font-size: .8125rem; padding: .35rem .8rem; border-color: var(--linea); }
.chips button[aria-pressed="true"] { background: var(--tinta); color: var(--sal); border-color: var(--tinta); }
.feed { display: grid; }
.resena { padding: 1rem 0; border-top: 1px solid var(--linea); display: grid; gap: .55rem; }
.resena:first-child { border-top: 0; padding-top: .25rem; }
.respuesta { margin-left: 1rem; padding: .7rem .85rem; border-left: 3px solid var(--flamboyan); background: var(--sal); border-radius: 0 .6rem .6rem 0; font-size: .9375rem; line-height: 1.4; }
.respuesta .mono { display: flex; align-items: center; gap: .4rem; margin-bottom: .3rem; }
.estado { font: 500 .625rem/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; padding: .3rem .45rem; border-radius: .35rem; }
.estado.auto { background: #E3F2E8; color: #1F6B3E; }
.estado.tuya { background: #FFE9C2; color: #7A4A00; }
.nueva { animation: llegar .6s cubic-bezier(.2, .8, .2, 1); }
@keyframes llegar { from { background: #FFE9DF; } }

.aviso { position: fixed; left: 50%; bottom: 1.5rem; translate: -50% 1rem; background: var(--tinta); color: var(--sal); padding: .7rem 1.1rem; border-radius: 99px; font-weight: 600; font-size: .875rem; opacity: 0; transition: opacity .2s, translate .2s; pointer-events: none; z-index: 20; }
.aviso.visible { opacity: 1; translate: -50% 0; }
.lista .item .e { color: var(--estrella); }
.regla { margin-top: 1rem; padding-top: .9rem; border-top: 1px solid var(--linea); font-size: .8125rem; color: var(--gris); line-height: 1.45; }
.regla b { color: var(--tinta); }

@media (max-width: 56rem) {
  .pendiente { grid-template-columns: 1fr; }
  .sitios { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
</style>
</head>
<body>
<div class="envoltura">
  <header class="cabeza">
    <div>
      ${pestanas('resenas', datos.enlacesPanel)}
      <span class="mono">Todas tus reseñas: Google, Facebook, Yelp y TripAdvisor</span>
      <h1>${escapar(datos.negocio)}</h1>
    </div>
    ${datos.ejemplo ? '<span class="pastilla ejemplo">Datos de ejemplo</span>' : ''}
  </header>

  <div class="cifras" id="cifras"></div>

  <div class="tarjeta">
    <div class="titulo"><div><h2>Tus sitios</h2><p class="sub">Dónde te reseñan y qué podemos traer de cada uno</p></div></div>
    <div class="sitios" id="sitios"></div>
  </div>

  <div class="tarjeta" id="bloque-pendientes">
    <div class="titulo"><div><h2>Esperan tu OK</h2><p class="sub">Reseñas de 1 a 3 estrellas. La IA escribió la respuesta; revísala, cámbiala si quieres y publícala.</p></div></div>
    <div class="pendientes" id="pendientes"></div>
  </div>

  <div class="fila">
    <div class="tarjeta">
      <div class="titulo"><div><h2>Reseñas nuevas por mes</h2><p class="sub">Todos tus sitios, 2026</p></div></div>
      <div class="grafica" id="meses"></div>
    </div>
    <div class="tarjeta">
      <div class="titulo"><div><h2>Estrellas en Google</h2><p class="sub">El promedio que ve la gente, al final de cada mes</p></div></div>
      <div class="grafica" id="promedio"></div>
    </div>
  </div>

  <div class="fila">
    <div class="tarjeta">
      <div class="titulo">
        <div><h2>Últimas reseñas</h2><p class="sub">De todos tus sitios, con la respuesta que se publicó</p></div>
        <div class="chips" id="chips" role="group" aria-label="Filtrar por sitio">
          <button type="button" aria-pressed="true" data-f="">Todas</button>
          ${datos.sitios.map((x) => `<button type="button" aria-pressed="false" data-f="${escapar(x.nombre)}">${escapar(x.nombre)}</button>`).join('\n          ')}
        </div>
      </div>
      <div class="feed" id="feed"></div>
    </div>
    <div class="tarjeta">
      <div class="titulo"><div><h2>Cómo te califican</h2><p class="sub">Todas tus reseñas</p></div></div>
      <div class="lista" id="distribucion"></div>
      <div class="titulo" style="margin:1.6rem 0 1rem"><div><h2>Dónde las dejan</h2></div></div>
      <div class="lista" id="fuentes"></div>
      <p class="regla"><b>Cómo contesta la IA:</b> las reseñas de 4 y 5 estrellas se contestan solas. Las de 1 a 3 esperan tu OK, para que nada salga sin que lo veas.</p>
    </div>
  </div>
  <p class="pie">Le pedimos la reseña a todos tus clientes por igual. Nunca damos premios a cambio de reseñas.</p>
</div>
<div class="globo" id="globo" role="status"></div>
<div class="aviso" id="aviso" role="status"></div>

<script>
(function () {
  var D = ${json};
  var NS = 'http://www.w3.org/2000/svg';
  var fmt = new Intl.NumberFormat('es-PR');
  var fmt1 = new Intl.NumberFormat('es-PR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var fmt2 = new Intl.NumberFormat('es-PR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function estrellas(n) { return '<span class="estrellas" role="img" aria-label="' + n + ' de 5 estrellas">' + '★★★★★'.slice(0, n) + '<span class="no">' + '★★★★★'.slice(n) + '</span></span>'; }
${GLOBO_JS}
  var aviso = document.getElementById('aviso'), avisoT;
  function avisar(t) { aviso.textContent = t; aviso.classList.add('visible'); clearTimeout(avisoT); avisoT = setTimeout(function () { aviso.classList.remove('visible'); }, 2600); }

  var dist = D.distribucion, total = 0, suma = 0;
  for (var k = 1; k <= 5; k++) { total += dist[k]; suma += k * dist[k]; }
  // La cifra grande es la de Google, que es la que ve la gente al buscarte.
  var promedio = D.meses[D.meses.length - 1].estrellas;
  var antes = D.meses.slice(0, D.inicio), despues = D.meses.slice(D.inicio).filter(function (m) { return !m.enCurso; });
  var ritmoAntes = Math.round(antes.reduce(function (a, m) { return a + m.nuevas; }, 0) / antes.length);
  var ultimoMes = despues[despues.length - 1];
  var subida = promedio - D.meses[D.inicio - 1].estrellas;

  function cifras() {
    var pend = D.pendientes.length;
    document.getElementById('cifras').innerHTML = [
      '<div class="tarjeta cifra"><span class="mono">Estrellas en Google</span><div class="valor num">' + fmt1.format(promedio) + estrellas(Math.round(promedio)) + '</div><p class="nota"><span class="delta sube">▲ ' + fmt1.format(subida) + '</span> desde que empezaste con ReviewsPR</p></div>',
      '<div class="tarjeta cifra"><span class="mono">Reseñas nuevas en ' + ultimoMes.mes.split(' ')[0] + '</span><div class="valor num">' + ultimoMes.nuevas + '</div><p class="nota">Antes de ReviewsPR llegaban unas ' + ritmoAntes + ' al mes</p></div>',
      '<div class="tarjeta cifra"><span class="mono">Reseñas en total</span><div class="valor num">' + fmt.format(total) + '</div><p class="nota">Las de Google y Facebook, contestadas en ' + D.horasRespuesta + ' horas en promedio</p></div>',
      '<div class="tarjeta cifra' + (pend ? ' atencion' : '') + '"><span class="mono">Esperan tu OK</span><div class="valor num">' + pend + '</div><p class="nota">' + (pend ? '<a href="#bloque-pendientes">Revisar respuestas</a>' : 'Estás al día') + '</p></div>',
    ].join('');
  }

  // Pendientes: aprobar, editar o publicar.
  function pendientes() {
    var caja = document.getElementById('pendientes');
    if (!D.pendientes.length) { caja.innerHTML = '<p class="vacio">No hay nada esperando. Todas tus reseñas están contestadas.</p>'; return; }
    caja.innerHTML = D.pendientes.map(function (p) {
      return '<article class="pendiente" data-id="' + p.id + '">' +
        '<div><div class="quien"><b>' + esc(p.autor) + '</b>' + estrellas(p.estrellas) + '<span class="fuente">' + p.fuente + '</span><span>' + esc(p.cuando) + '</span></div>' +
        '<p class="cita">' + esc(p.texto) + '</p></div>' +
        '<div class="borrador"><label class="mono" for="r-' + p.id + '"><span class="ia">IA</span> Respuesta sugerida</label>' +
        '<textarea id="r-' + p.id + '" readonly>' + esc(p.borrador) + '</textarea>' +
        '<div class="botones"><button type="button" class="principal" data-accion="publicar">Aprobar y publicar</button><button type="button" data-accion="editar">Editar</button></div></div>' +
        '</article>';
    }).join('');
    // Sin field-sizing, la caja crece a mano para que se lea toda la respuesta.
    caja.querySelectorAll('textarea').forEach(function (t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px'; });
  }
  document.getElementById('pendientes').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var card = b.closest('.pendiente'), id = card.dataset.id, ta = card.querySelector('textarea');
    if (b.dataset.accion === 'editar') {
      ta.readOnly = false; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
      b.remove(); card.querySelector('.principal').textContent = 'Publicar';
      return;
    }
    var p = D.pendientes.filter(function (x) { return x.id === id; })[0];
    var editada = ta.value.trim() !== p.borrador;
    D.pendientes = D.pendientes.filter(function (x) { return x.id !== id; });
    D.recientes.unshift({ autor: p.autor, estrellas: p.estrellas, fuente: p.fuente, cuando: p.cuando, texto: p.texto, respuesta: ta.value.trim(), estado: editada ? 'editada' : 'aprobada', nueva: true });
    card.classList.add('fuera');
    setTimeout(function () { pendientes(); feed(); cifras(); }, 300);
    avisar('Respuesta publicada en ' + p.fuente + ' (ejemplo)');
  });

  // Últimas reseñas.
  var filtro = '';
  function sitio(n) { return D.sitios.filter(function (x) { return x.nombre === n; })[0] || {}; }
  var ESTADO = { auto: ['auto', 'Se publicó sola'], aprobada: ['tuya', 'Aprobada por ti'], editada: ['tuya', 'Editada por ti'] };
  function feed() {
    var filas = D.recientes.filter(function (r) { return !filtro || r.fuente === filtro; });
    document.getElementById('feed').innerHTML = filas.map(function (r) {
      var st = ESTADO[r.estado];
      var html = '<article class="resena' + (r.nueva ? ' nueva' : '') + '"><div class="quien"><b>' + esc(r.autor) + '</b>' + estrellas(r.estrellas) + '<span class="fuente">' + r.fuente + '</span><span>' + esc(r.cuando) + '</span></div>' +
        '<p class="cita">' + esc(r.texto) + '</p>' +
        (r.respuesta
          ? '<div class="respuesta"><span class="mono">Tu respuesta <span class="estado ' + st[0] + '">' + st[1] + '</span></span>' + esc(r.respuesta) + '</div>'
          : '<p class="afuera">' + esc(r.fuente) + ' no deja contestar desde aquí. <a href="' + esc(sitio(r.fuente).url || '#') + '" target="_blank" rel="noopener">Contestar en ' + esc(r.fuente) + '</a></p>') +
        '</article>';
      r.nueva = false;
      return html;
    }).join('') || '<p class="vacio">No hay reseñas de ' + esc(filtro) + ' todavía.</p>';
  }
  document.getElementById('chips').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filtro = b.dataset.f;
    this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    feed();
  });

  // Listas de barras.
  function lista(id, filas) {
    var max = Math.max.apply(null, filas.map(function (f) { return f[1]; }));
    document.getElementById(id).innerHTML = filas.map(function (f) {
      return '<div class="item" data-globo="<b>' + f[2] + '</b><br>' + fmt.format(f[1]) + ' reseñas · ' + Math.round(f[1] / total * 100) + '%"><span>' + f[0] + '</span><div class="barra"><i style="width:' + (f[1] / max * 100) + '%"></i></div><b class="num">' + fmt.format(f[1]) + '</b></div>';
    }).join('');
  }
  lista('distribucion', [5, 4, 3, 2, 1].map(function (n) { return [n + ' <span class="e">★</span>', dist[n], n + (n === 1 ? ' estrella' : ' estrellas')]; }));
  lista('fuentes', D.sitios.map(function (x) { return [x.nombre, x.total, x.nombre]; }));

  // Tus sitios: promedio, total y qué se puede ver desde aquí.
  document.getElementById('sitios').innerHTML = D.sitios.map(function (x) {
    var estado = x.completo
      ? '<p class="estado-sitio bien">Conectado: ves todas y las contestas aquí</p>'
      : '<p class="estado-sitio">' + esc(x.nombre) + ' solo deja traer las ' + x.visibles + ' más recientes. <a href="' + esc(x.url) + '" target="_blank" rel="noopener">Ver todas en ' + esc(x.nombre) + '</a></p>';
    return '<div class="sitio"><b>' + esc(x.nombre) + '</b><div class="num grande">' + fmt1.format(x.estrellas) + ' ' + estrellas(Math.round(x.estrellas)) + '</div><p class="sub">' + fmt.format(x.total) + ' reseñas</p>' + estado + '</div>';
  }).join('');

  // Columnas: reseñas nuevas por mes, con la marca de cuándo empezó ReviewsPR.
  (function () {
    var caja = document.getElementById('meses');
    var W = Math.max(280, caja.clientWidth), H = W < 520 ? 210 : 250, m = { t: 30, r: 8, b: 26, l: 30 };
    var max = Math.max.apply(null, D.meses.map(function (x) { return x.nuevas; }));
    var tope = Math.ceil(max / 10) * 10;
    var banda = (W - m.l - m.r) / D.meses.length, ancho = Math.min(24, banda * 0.62);
    var y = function (v) { return H - m.b - v / tope * (H - m.t - m.b); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Reseñas nuevas por mes en 2026' }, caja);
    var defs = el('defs', {}, svg), pat = el('pattern', { id: 'raya', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('rect', { width: 6, height: 6, fill: '#FFD2C3' }, pat); el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: '#FF4A1C', 'stroke-width': 2 }, pat);
    for (var k = 0; k <= 2; k++) {
      var v = tope / 2 * k;
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: 'rejilla' }, svg);
      el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'eje' }, svg).textContent = fmt.format(v);
    }
    var xi = m.l + D.inicio * banda;
    el('line', { x1: xi, x2: xi, y1: 14, y2: H - m.b, stroke: '#14110F', 'stroke-width': 1, 'stroke-dasharray': '0' , opacity: .35 }, svg);
    el('text', { x: xi + 6, y: 18, class: 'eje', style: 'fill:#14110F' }, svg).textContent = 'Empezó ReviewsPR';
    D.meses.forEach(function (x, i) {
      var cx = m.l + i * banda + banda / 2, h = H - m.b - y(x.nuevas), top = y(x.nuevas), r = Math.min(4, h);
      var d = 'M' + (cx - ancho / 2) + ' ' + (H - m.b) + 'V' + (top + r) + 'Q' + (cx - ancho / 2) + ' ' + top + ' ' + (cx - ancho / 2 + r) + ' ' + top + 'H' + (cx + ancho / 2 - r) + 'Q' + (cx + ancho / 2) + ' ' + top + ' ' + (cx + ancho / 2) + ' ' + (top + r) + 'V' + (H - m.b) + 'Z';
      el('path', { d: d, fill: x.enCurso ? 'url(#raya)' : i < D.inicio ? '#D4CABC' : '#FF4A1C' }, svg);
      el('text', { x: cx, y: H - 7, 'text-anchor': 'middle', class: 'eje' }, svg).textContent = x.corto;
      if (x === ultimoMes) el('text', { x: cx, y: top - 6, 'text-anchor': 'middle', class: 'eje', style: 'fill:#14110F;font-weight:500' }, svg).textContent = x.nuevas;
      var hit = el('rect', { x: m.l + i * banda, y: m.t - 10, width: banda, height: H - m.t - m.b + 10, fill: 'transparent' }, svg);
      hit.setAttribute('data-globo', '<span class="mono">' + x.mes + (x.enCurso ? ' · en curso' : '') + '</span><b>' + x.nuevas + ' reseñas nuevas</b>');
    });
  })();

  // Línea: promedio de estrellas al final de cada mes.
  (function () {
    var caja = document.getElementById('promedio');
    var W = Math.max(260, caja.clientWidth), H = W < 520 ? 210 : 250, m = { t: 20, r: 34, b: 26, l: 30 };
    var lo = 4.4, hi = 4.8, n = D.meses.length;
    var x = function (i) { return m.l + i * (W - m.l - m.r) / (n - 1); };
    var y = function (v) { return H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Promedio de estrellas en Google por mes' }, caja);
    [4.4, 4.6, 4.8].forEach(function (v) {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: 'rejilla' }, svg);
      el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'eje' }, svg).textContent = fmt1.format(v);
    });
    [0, 4, 8, 11].forEach(function (i) { el('text', { x: x(i), y: H - 7, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', class: 'eje' }, svg).textContent = D.meses[i].corto; });
    var pts = D.meses.map(function (mm, i) { return x(i).toFixed(1) + ' ' + y(mm.estrellas).toFixed(1); });
    el('path', { d: 'M' + pts.join('L') + 'L' + x(n - 1) + ' ' + y(lo) + 'L' + x(0) + ' ' + y(lo) + 'Z', fill: '#FF4A1C', 'fill-opacity': .1 }, svg);
    el('path', { d: 'M' + pts.join('L'), fill: 'none', stroke: '#FF4A1C', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
    var u = D.meses[n - 1];
    el('circle', { cx: x(n - 1), cy: y(u.estrellas), r: 4.5, fill: '#FF4A1C', stroke: '#fff', 'stroke-width': 2 }, svg);
    el('text', { x: x(n - 1) + 8, y: y(u.estrellas) + 4, class: 'eje', style: 'fill:#14110F;font-weight:500' }, svg).textContent = fmt1.format(u.estrellas);
    var cruz = el('line', { y1: m.t, y2: H - m.b, stroke: '#14110F', opacity: 0 }, svg);
    var punto = el('circle', { r: 4.5, fill: '#FF4A1C', stroke: '#fff', 'stroke-width': 2, opacity: 0 }, svg);
    var zona = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, svg);
    zona.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
      var i = Math.max(0, Math.min(n - 1, Math.round((px - m.l) / (W - m.l - m.r) * (n - 1))));
      cruz.setAttribute('x1', x(i)); cruz.setAttribute('x2', x(i)); cruz.setAttribute('opacity', .25);
      punto.setAttribute('cx', x(i)); punto.setAttribute('cy', y(D.meses[i].estrellas)); punto.setAttribute('opacity', 1);
      mostrar('<span class="mono">' + D.meses[i].mes + '</span><b>' + fmt2.format(D.meses[i].estrellas) + ' estrellas</b>', e.clientX, e.clientY);
    });
    zona.addEventListener('pointerleave', function () { cruz.setAttribute('opacity', 0); punto.setAttribute('opacity', 0); ocultar(); });
  })();

  cifras(); pendientes(); feed();
})();
</script>
</body>
</html>`;
}
