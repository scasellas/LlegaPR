// ReviewsPR: la portada (embudo B). La oferta de entrada es el Stand de counter a $37, más el envío
// ($8.95, a costo), que se cobra en el pago. Al pagar se puede añadir un segundo stand ($29 en vez de $37);
// después del pago, una oferta de un clic: el letrero de puerta ($29). Las cuentas: docs/economia-stand-37.md.
// La portada es una página de venta (gancho, problema, cómo funciona, la oferta, la garantía, para quién,
// preguntas, cierre con P.D.). Precios en la portada: el stand ($37) y el envío ($8.95), los dos a la vista
// desde la primera pantalla (2026-12-19: el 93 % de las visitas de los anuncios se iba sin tocar el botón,
// con el precio escondido más abajo). El segundo stand y las ofertas después del pago salen solo en el
// embudo (pago, upsell), no aquí. Ver docs/embudo-ghl.md, «Embudo B».
//
// Diseño: el kit de la skill design-taste-frontend, servido desde public/assets (wrangler [assets]).
// Las fotos (public/img) son fotos reales del stand. Plan y reparto en docs/sales-page-engine/redisenio.md.

// El enlace «Blog» del pie sale solo cuando el blog tiene artículos (lo decide la construcción).
import { HAY_BLOG } from './blog-estado.js';
// Adónde va el botón: la página de pago del embudo en HighLevel (en vivo desde 2026-12-15).
// Vacío = demo: el botón baja al cierre, que avisa que los pedidos abren pronto.
export const PEDIDO_STICKER = 'https://pedidos.reviewspr.com/';

// El formulario de pedido al pie. Apagado por ahora: los botones bajan al cierre, que avisa que los pedidos
// abren pronto. Para volver a ponerlo: true.
export const CON_FORMULARIO = false;

export const PRECIO_STAND = 37;
export const PRECIO_STICKER_ANADIDO = 19;
// Lo paga el cliente aparte, a costo. Se dice en la portada junto al precio, para que no sorprenda en el pago.
export const ENVIO = '8.95';

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const PIN = `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="currentColor" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`;

const FLECHA = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

const PREGUNTAS = [
  ['¿Hay mensualidad?', 'No. Pagas el stand y es tuyo. La cuenta para ver cuántas veces lo usan viene incluida, sin pagar más.'],
  ['¿Qué necesito para que funcione?', 'Un perfil de negocio en Google, el que sale en Maps. Si no lo tienes, lo creas gratis.'],
  ['¿Funciona con todos los celulares?', 'Los iPhone desde el XR y casi todos los Android: lo acercan y listo. Los demás escanean el QR. Nadie baja una app.'],
  ['¿Cuánto tarda en llegar?', 'Sale el próximo día laborable y llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.'],
  ['¿Está en español?', 'El stand dice «Tap or Scan», en inglés. La frase la dices tú, en español.'],
  ['¿Y si alguien deja una reseña mala?', 'Se le pide a todos igual, así que tu perfil enseña tu negocio de verdad. Contesta con calma: la gente también lee cómo contestas.'],
];

// Comparado con las otras maneras de conseguir un stand o un QR de reseñas. Solo lo que se puede comprobar:
// Amazon y eBay revisados el 2026-12-11 y 2026-12-12 (docs/marca/competencia.md); los programas con mensualidad,
// el 2026-12-12 (NiceJob publica $95 y $135 al mes; Podium, $399+ al mes con contrato anual, según terceros).
// Sin marcas ni precios ajenos en la página: cambian y no los controlamos.
const COLUMNAS = ['ReviewsPR', 'Amazon o eBay', 'El QR gratis de Google', 'Programas con mensualidad'];
const COMPARA = [
  ['Lo que pagas', ['$37. Sin mensualidad', 'Un pago, según el vendedor', 'Nada', 'Cada mes, mientras lo uses']],
  ['Cómo lo pones a funcionar', ['Llega programado: escoges tu negocio al pedir', 'Depende del vendedor: algunos llegan en blanco y los programas tú con una app', 'Lo buscas en tu perfil de Google, lo bajas y lo imprimes', 'Te registras y subes a tus clientes; por lo general piden la reseña por texto o email']],
  ['Lo que ve el cliente en el counter', ['Un stand firme con chip y QR', 'Un stand o una tarjeta con chip y QR', 'Un papel con un QR, sin chip', 'Por lo general, nada: la petición le llega después al celular']],
  ['Cambiar adónde lleva y ver cuántas veces lo usan', ['Desde tu cuenta, sin mensualidad', 'Depende del vendedor', 'No: siempre lleva a tu página y no cuenta los escaneos', 'Sí, en su plataforma']],
  ['Si no llegan reseñas', ['14 días de garantía: te devolvemos lo que pagaste', 'La política de devoluciones de la tienda', 'No pagaste nada', 'Sigues pagando cada mes hasta que canceles']],
];

// Lo que llega con la orden: cada parte quita un obstáculo entre el cliente contento y la reseña.
const OFERTA = [
  ['El stand', 'Chip y código QR en una pieza firme que se para sola en el counter.'],
  ['Programado con tu negocio', 'Lo escoges al pedir. No configuras nada.'],
  ['Tu cuenta gratis', 'Mira cuántas veces usan el stand y cambia adónde lleva. Sin mensualidad.'],
  ['Garantía de 14 días', 'Si no llega ni una reseña nueva, te devolvemos lo que pagaste.'],
];

// La cuenta que viene con el stand (cuenta.js): usos, números al detalle y cambiar adónde lleva.
// Solo lo que ya funciona. Sin conteo de reseñas: eso no se enseña.
const CUENTA = [
  ['Ve cuántas veces lo usan', 'Hoy, en 7 días, en 30 días y desde que lo pusiste. Y las últimas 8 semanas, para ver si va subiendo.'],
  ['Mira cuándo y desde dónde', 'Qué días y a qué hora lo usan más, de qué pueblos y con qué celular. Así sabes cuándo recordarle a tu equipo que pida la reseña.'],
  ['Cambia adónde lleva, sin comprar otro stand', '¿Te mudaste o quieres reseñas en Facebook, Yelp o TripAdvisor? Lo cambias tú en la cuenta y el mismo stand lleva al sitio nuevo.'],
  ['Sin mensualidad', 'Viene con el stand. No pagas más, ni ahora ni después.'],
];

const NEGOCIOS = [
  ['Restaurantes, cafeterías y food trucks', 'Pagan contentos, con el celular en la mano.'],
  ['Barberías, salones y spas', 'Se van mirándose en el espejo. Ese es el momento.'],
  ['Tiendas, colmados y farmacias', 'Todo el mundo pasa por la registradora.'],
  ['Talleres, clínicas y oficinas', 'Donde cobras o entregas, ahí va el stand.'],
];

// Pixel de Meta (el mismo dataset que pedidos.reviewspr.com): manda PageView en la portada, para que
// Meta cuente las visitas que llegan de los anuncios, e InitiateCheckout cuando tocan un botón que va al
// pago (el script al pie). Solo en la portada (indexar), no en los avisos 404.
const PIXEL_ID = '1198455562622207';
const PIXEL_META = `<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');
</script>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1"></noscript>`;

// aviso: una línea encima de la barra (la usa el Worker para «Este enlace no existe o ya terminó.»).
export function paginaSticker({ pedido = PEDIDO_STICKER, indexar = false, formulario = CON_FORMULARIO, aviso = '', blog = HAY_BLOG } = {}) {
  const demo = !pedido;
  const destino = demo ? '#pedir' : escapar(pedido);
  const ancla = formulario ? '#form-pedido' : demo ? '#pedir' : destino;
  const avisoDemo = demo ? '<span class="t-small aviso-demo">Demo: el botón todavía no lleva al pago y no envía nada</span>' : '';
  const titulo = 'Stand de reseñas de Google para tu counter · ReviewsPR';
  const descripcion = 'Un stand con chip y código QR para donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. Llega programado a cualquier pueblo de Puerto Rico.';
  return `<!DOCTYPE html>
<html lang="es" data-type="product" data-radius="soft" data-buttons="arrow" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta property="og:type" content="website">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="Tu cliente acerca el celular al pagar y se abre tu página de reseñas en Google.">
<meta property="og:image" content="/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icono-32.png" type="image/png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta name="theme-color" content="#f4efe6">
<meta name="site-kind" content="other">
<meta name="page-type" content="product">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Figtree:wght@400..600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<style>
:root {
  --p-bg: #f4efe6; --p-surface: #ffffff; --p-ink: #14110f; --p-muted: #5e574f;
  --p-accent: #ff4a1c; --p-accent-ink: #111111; --p-action: #ff4a1c; --p-action-ink: #111111;
  --p-inv-bg: #14110f; --p-inv-surface: #201d1b; --p-inv-ink: #f4efe6; --p-inv-muted: #a8a29b;
  --p-inv-accent: #ff4a1c; --p-inv-accent-ink: #111111; --p-inv-action: #ff4a1c; --p-inv-action-ink: #111111;
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  /* la marca ReviewsPR: Bricolage en 800, estrecha (docs/marca) */
  --display-weight: 800;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --display-stretch: 82%;
}
</style>
<link rel="stylesheet" href="/assets/ui/base.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/picture-develops/moment.js">
<style>
/* el logo: el pin y ReviewsPR, con PR en Instrument Serif */
.nav__logo .pin { width: auto; height: 1.15em; color: var(--ink); }
.nav__logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: 0; }
.aviso-demo { color: var(--muted); }
:focus-visible { outline-color: var(--ink); }
.confianza { margin: 0; color: var(--muted); }
.nav__actions { margin-left: auto; }
/* las fotos de las secciones */
.foto { margin: 0; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); }
.foto > img { display: block; width: 100%; height: 100%; object-fit: cover; }
#oferta .develop { height: min(560px, var(--ly-fit, 560px)); }
#garantia .foto, #para-ti .foto { aspect-ratio: 4 / 3; }
#problema .frame { aspect-ratio: auto; }
/* 4 pasos contra 1 toque, en la letra de la marca */
.rows--grande .rows__value { font-family: var(--font-display); font-weight: 800; font-stretch: 82%; letter-spacing: -0.04em; font-size: clamp(2rem, 3.2vw, 3rem); line-height: 1; align-self: center; }
.rows--grande li:first-child .rows__value { color: var(--muted); text-decoration: line-through; text-decoration-thickness: .08em; }
/* la oferta: cada parte con su marca, y el precio debajo */
.precio { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4) var(--s-6); }
.precio__num { font-family: var(--font-display); font-weight: 800; font-stretch: 82%; letter-spacing: -0.04em; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1; }
/* el precio en la primera pantalla: en el botón, y el envío justo debajo */
.hero-precio { color: var(--ink); font-weight: 500; }
/* En el celular, la barra de abajo («Pedir mi stand por $37») hace de botón fijo. El botón de la barra de
   arriba se esconde ahí: si no, system.js lo ve siempre en pantalla y nunca enseña la de abajo. */
@media (max-width: 639px) { .barra .pastilla { display: none; } }
.pd { max-width: 60ch; color: var(--p-inv-muted); }
/* la comparación: filas en la rejilla, la columna de ReviewsPR en negrita */
.compara { margin-top: var(--s-2); }
.compara__fila { grid-template-columns: repeat(5, minmax(0, 1fr)); padding-block: var(--s-3); border-bottom: 1px solid var(--line); }
.compara__fila > * { grid-column: auto; }
.compara__fila:last-child { border-bottom: 0; }
.compara__cab { padding-block: 0 var(--s-2); font-weight: 600; border-bottom: 0; }
.compara__cab .compara__q { color: var(--muted); font-weight: 500; }
.compara__q { font-weight: 500; }
.compara .compara__yo { font-weight: 600; }
.compara__col { display: none; }
@media (max-width: 639px) {
  .compara__cab { display: none; }
  .compara__fila { grid-template-columns: 8.5rem minmax(0, 1fr); gap: var(--s-2) var(--s-4); }
  .compara__fila > .compara__q { grid-column: 1 / -1; font-size: var(--t-lead); }
  .compara__fila > [role="cell"] { grid-column: 2; }
  .compara__col { display: block; grid-column: 1; font-size: var(--t-small); color: var(--muted); font-weight: 500; }
}
/* la cuenta de ejemplo: una tarjeta como la de cuenta.js, con números marcados de ejemplo */
.cuenta__ceja { margin: 0; font-size: var(--t-small); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #E03C0E; }
.cuenta-demo { margin: 0; display: grid; gap: var(--s-3); align-content: center; }
.cuenta-demo figcaption { color: var(--muted); text-align: center; }
.cuenta-demo__card { display: grid; gap: var(--s-4); padding: var(--s-6); border-radius: var(--r-lg); background: var(--surface); border: 1px solid var(--line); box-shadow: 0 18px 40px -24px rgba(20, 17, 15, .35); max-width: 30rem; width: 100%; justify-self: center; }
.cuenta-demo__cab { display: flex; justify-content: space-between; align-items: baseline; gap: var(--s-4); margin: 0; padding-bottom: var(--s-3); border-bottom: 1px solid var(--line); }
.cuenta-demo__cab span { color: var(--muted); }
.cuenta-demo__nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--s-3); margin: 0; }
.cuenta-demo__nums div { padding: var(--s-3); border-radius: var(--r-sm, 10px); background: var(--bg); }
.cuenta-demo__nums dt { font-size: var(--t-small); color: var(--muted); }
.cuenta-demo__nums dd { margin: 0; font-family: var(--font-display); font-weight: 800; font-stretch: 82%; letter-spacing: -0.04em; font-size: clamp(1.75rem, 3vw, 2.5rem); line-height: 1.1; }
.cuenta-demo__sub { margin: 0; font-size: var(--t-small); color: var(--muted); }
.cuenta-demo__barras { display: flex; align-items: flex-end; gap: 6px; height: 88px; }
.cuenta-demo__barras span { flex: 1; height: calc(var(--h) * 1%); min-height: 4px; border-radius: 4px 4px 0 0; background: #FFC400; }
.cuenta-demo__barras span:last-child { background: #FF4A1C; }
.cuenta-demo__destino { display: flex; justify-content: space-between; align-items: center; gap: var(--s-4); padding-top: var(--s-3); border-top: 1px solid var(--line); font-weight: 600; }
.cuenta-demo__destino small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); }
.cuenta-demo__btn { padding: .5rem 1rem; border-radius: 99px; background: var(--ink); color: var(--bg); font-size: var(--t-small); }
/* los tres pasos: foto, número, título y dos líneas; todos a la vista */
.como { display: grid; gap: var(--s-8); }
.pasos { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--s-8) var(--gutter); }
.paso { display: grid; gap: var(--s-2); align-content: start; }
.paso .foto { aspect-ratio: 4 / 3; margin-bottom: var(--s-2); }
.paso__n { font-size: var(--t-small); font-weight: 600; color: var(--muted); }
.paso h3, .paso p { margin: 0; }
@media (min-width: 900px) { .pasos { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
/* el pedido al pie: el formulario sobre el fondo oscuro */
.pago { align-items: start; row-gap: var(--s-8); }
.pedido { padding: var(--s-6); border-radius: var(--r-lg); background: var(--surface); }
.pedido__cab { display: grid; gap: var(--s-1); margin: 0; padding-bottom: var(--s-4); border-bottom: 1px solid var(--line); }
.pedido__cab span { display: flex; justify-content: space-between; gap: var(--s-4); color: var(--muted); }
.pedido__cab span b { color: var(--ink); }
.pedido__nota { margin: 0; color: var(--muted); }
.pedido__garantia { margin: 0; color: var(--ink); font-weight: 500; }
.pedido .btn--ancho { width: 100%; justify-content: center; }
.despues { margin-top: var(--s-2); }
.despues .rows__name { color: var(--ink); font-weight: 600; }
#form-pedido { scroll-margin-top: calc(var(--nav-h, 72px) + var(--s-4)); }
.buscador { position: relative; }
.buscador__lista { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--s-1); }
.buscador__lista[hidden] { display: none; }
.buscador__lista button { width: 100%; min-height: 44px; padding: var(--s-2) var(--s-3); text-align: left; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--bg); color: var(--ink); font: inherit; cursor: pointer; }
.buscador__lista button:hover, .buscador__lista button:focus-visible { border-color: var(--ink); }
.buscador__lista small { display: block; color: var(--muted); }
.buscador__ok { margin: 0; color: var(--muted); }
.buscador__ok:empty { display: none; }
@media (max-width: 639px) { .pedido { padding: var(--s-4); } }
@media (min-width: 1024px) { .faq--dos { columns: 2; column-gap: var(--gutter); } .faq--dos .faq__item { break-inside: avoid; } }

/* ---------- La barra y el pie, con sus propios colores (aparte del kit) ---------- */
.aviso { margin: 0; padding: .8rem clamp(1.25rem, 4vw, 3.5rem); background: #FFC400; color: #14110F; font-weight: 700; text-align: center; }
.barra, .pie { --b-tinta: #14110F; --b-sal: #F4EFE6; --b-flamboyan: #FF4A1C; --b-flamboyan-tx: #E03C0E; --b-sol: #FFC400; --b-borde: clamp(1.25rem, 4vw, 3.5rem); --b-curva: cubic-bezier(.16, 1, .3, 1);
  font-family: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif; font-variation-settings: "wdth" 100; }
.barra { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .7rem var(--b-borde); color: var(--b-tinta);
  background: rgba(244, 239, 230, .78); -webkit-backdrop-filter: blur(16px) saturate(1.4); backdrop-filter: blur(16px) saturate(1.4); box-shadow: 0 1px 0 rgba(20, 17, 15, .08); }
.barra .logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.55rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; color: inherit; }
.barra .logo .pin { height: 1.15em; width: auto; flex: none; }
.barra .logo em { color: var(--b-flamboyan-tx); }
.barra .logo em, .pie .gigante em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; font-stretch: normal; letter-spacing: -.01em; }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); font-size: 1.0625rem; }
.barra nav a { text-decoration: none; font-weight: 600; color: inherit; }
.barra nav a:not(.pastilla) { position: relative; }
.barra nav a:not(.pastilla)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -.2rem; height: 2px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .16s var(--b-curva); }
.barra nav a:not(.pastilla):hover::after { transform: scaleX(1); transform-origin: left; }
.barra .pastilla { background: var(--b-tinta); color: var(--b-sal); padding: .65rem 1.15rem; border-radius: 99px; transition: background .15s, color .15s, transform .15s var(--b-curva); }
.barra .pastilla:hover { background: var(--b-flamboyan); color: var(--b-tinta); }
.barra .pastilla:active { transform: scale(.96); }
.barra :focus-visible { outline: 3px solid #B8300F; outline-offset: 4px; border-radius: 4px; }
@media (max-width: 64rem) { .barra nav a:not(.pastilla) { display: none; } }
.pie { background: var(--b-tinta); color: var(--b-sal); padding: 2rem var(--b-borde) 0; overflow: clip; font-size: 1.0625rem; line-height: 1.55; }
.pie .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: #8F877C; border-top: 1px solid #3A342E; padding-top: 1.5rem; }
.pie .gigante { display: flex; align-items: center; gap: .08em; margin: 2.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--b-flamboyan); white-space: nowrap; }
.pie .gigante em { color: var(--b-sal); letter-spacing: -.03em; }
.pie .gigante .pin { height: .72em; width: auto; flex: none; }
.pie :focus-visible { outline-color: var(--b-sol); }
.pie esensee-credit a, .pie .fila a { color: inherit; }
/* El nombre sube al llegar al pie (solo con JS y sin movimiento reducido: la clase «vivo» la pone el script). */
.pie.vivo .gigante > * { transform: translateY(105%); transition: transform 1.3s var(--b-curva); }
.pie.vivo .gigante > span { transition-delay: .12s; }
.pie.vivo.visto .gigante > * { transform: none; }

</style>
${indexar ? PIXEL_META : ''}
</head>
<body>
<!-- type: product (site-kind other). Página de venta: gancho, problema, cómo funciona, la oferta con
     el precio, la garantía, para quién es, preguntas y cierre con P.D. Un solo botón: Quiero el stand.
     deal: hero photo (data-calm right), moment picture-develops (#oferta); #como son tres pasos fijos, sin moment -->
<!-- La barra y el pie llevan su propio CSS (.barra, .pie), aparte del kit. -->
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<header class="barra">
  <a class="skip-link" href="#top">Ir al contenido</a>
  <a class="logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}<span>Reviews<em>PR</em></span></a>
  <nav aria-label="Principal">
    <a href="#como">Cómo funciona</a>
    <a href="#cuenta">Tu cuenta</a>
    <a href="#oferta">Qué recibes</a>
    <a href="#garantia">Garantía</a>
    <a href="#preguntas">Preguntas</a>
    <a class="pastilla" href="${ancla}" data-pedido>Quiero el stand</a>
  </nav>
</header>

<main id="top">
  <section class="hero hero--photo" data-enter data-calm="right" aria-labelledby="hero-h">
    <img class="hero__bg" src="/img/hero-registradora.webp" srcset="/img/hero-registradora-800.webp 800w, /img/hero-registradora.webp 2400w" sizes="100vw" alt="El stand de reseñas, blanco con el logo de Google, el chip y el código QR, sobre el counter al lado de la registradora" width="2400" height="1695" style="--ly-pos: 30% 55%; --ly-pos-phone: 32% 50%" fetchpriority="high" data-source="client" data-subject="el stand">
    <div class="wrap"><div class="hero-text">
      <div class="hero__text">
        <h1 id="hero-h">Tus clientes ya están contentos.</h1>
        <p class="hero__lead">Falta que lo digan en Google. Con este stand de reseñas en tu counter, el cliente acerca el celular al pagar y le sale tu página para dejarte la reseña. Sin app. Sin buscarte. Sin «después lo hago».</p>
        <div class="btn-row"><a class="btn btn--primary" href="${ancla}" data-pedido>Quiero el stand por $${PRECIO_STAND}${FLECHA}</a></div>
        <p class="t-small confianza hero-precio">Un solo pago, sin mensualidad · + $${ENVIO} de envío · Llega programado · Garantía de 14 días</p>
      </div>
    </div></div>
  </section>

  <section class="section" id="problema" aria-labelledby="problema-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="problema-h">Te dicen «qué bueno todo». Y se van sin dejar la reseña.</h2>
        <p class="t-lead">No es que no quieran. Es que en la casa son cuatro pasos, y se les olvida. Y cada reseña cuenta: según Google, más reseñas y buenas notas pueden subirte cuando alguien busca un negocio cerca.</p>
        <ul class="rows rows--grande">
          <li><span class="rows__name">En la casa, después</span><p>Abrir Google, buscarte, encontrar las reseñas, tocar «Escribir reseña».</p><span class="rows__value">4 pasos</span></li>
          <li><span class="rows__name">En el counter, al pagar</span><p>Acercar el celular.</p><span class="rows__value">1 toque</span></li>
        </ul>
      </div>
      <div class="frame frame--split frame--photo span-6 start-7">
        <img class="frame__img" src="/img/stand-dos.webp" srcset="/img/stand-dos-700.webp 700w, /img/stand-dos.webp 900w" sizes="(max-width: 639px) 100vw, 50vw" alt="El stand de reseñas de pie, con el logo de Google, el dibujo del celular y el código QR" width="900" height="1366" loading="lazy" data-source="client" data-subject="el stand de frente">
      </div>
    </div>
  </section>

  <!-- Tres pasos a la vista, sin efecto de scroll: en computadora van uno al lado del otro; en el celular, uno debajo del otro. -->
  <section class="section" id="como" aria-labelledby="como-h">
    <div class="wrap como">
      <div class="stack-4"><h2 id="como-h">La reseña se pide en el counter, no en la casa</h2><p class="t-lead">Tres pasos. Tú solo haces uno: decir una frase.</p></div>
      <ol class="pasos">
        <li class="paso">
          <figure class="foto"><img src="/img/stand-escritorio.webp" alt="Dos stands de reseñas sobre un mostrador, al lado de una computadora" width="1200" height="900" loading="lazy"></figure>
          <span class="paso__n">Paso 1 de 3</span>
          <h3>Lo pones donde cobras</h3>
          <p>Al lado de la registradora, de frente al cliente. Llega programado: lo sacas del paquete y funciona.</p>
        </li>
        <li class="paso">
          <figure class="foto"><img src="/img/paso-mesa.webp" srcset="/img/paso-mesa-700.webp 700w, /img/paso-mesa.webp 1400w" sizes="(max-width: 899px) 100vw, 33vw" alt="El stand de reseñas sobre una mesa de madera en la terraza de un restaurante" width="1400" height="924" loading="lazy"></figure>
          <span class="paso__n">Paso 2 de 3</span>
          <h3>Al cobrar, dices una frase</h3>
          <p>«Si te gustó, acerca el celular aquí y déjanos una reseña.» Tú o quien esté cobrando.</p>
        </li>
        <li class="paso">
          <figure class="foto"><img src="/img/paso-toque.webp" srcset="/img/paso-toque-700.webp 700w, /img/paso-toque.webp 2000w" sizes="(max-width: 899px) 100vw, 33vw" alt="De cerca: el dibujo del celular sobre el chip, las palabras Tap or Scan y el código QR del stand" width="2000" height="1152" loading="lazy"></figure>
          <span class="paso__n">Paso 3 de 3</span>
          <h3>El cliente acerca el celular</h3>
          <p>Le sale tu página de reseñas. Sin app. ¿Su celular no tiene chip? Escanea el QR.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section" id="cuenta" aria-labelledby="cuenta-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <p class="cuenta__ceja">Incluida con tu stand</p>
        <h2 id="cuenta-h">Tu cuenta gratis: mira cuántas veces lo usan y cambia adónde lleva</h2>
        <p class="t-lead">Otros stands se venden y ya. El tuyo viene con una cuenta para ti, sin mensualidad. El enlace te llega por email cuando sale tu stand.</p>
        <ul class="rows">
          ${CUENTA.map(([n, d]) => `<li><span class="rows__name">${n}</span><p>${d}</p></li>`).join('\n          ')}
        </ul>
        <p class="t-small confianza">Un uso es cada vez que alguien abre tu enlace con el chip o el QR.</p>
      </div>
      <figure class="cuenta-demo span-6 start-7">
        <div class="cuenta-demo__card" role="img" aria-label="Así se ve tu cuenta: usos de hoy, de 7 días y de 30 días, una gráfica de 8 semanas y el botón para cambiar adónde lleva el stand. Números de ejemplo.">
          <p class="cuenta-demo__cab"><b>Tu cuenta</b><span>Tu negocio</span></p>
          <dl class="cuenta-demo__nums">
            <div><dt>Hoy</dt><dd>6</dd></div>
            <div><dt>7 días</dt><dd>38</dd></div>
            <div><dt>30 días</dt><dd>151</dd></div>
          </dl>
          <p class="cuenta-demo__sub">Usos por semana</p>
          <div class="cuenta-demo__barras"><span style="--h:22"></span><span style="--h:30"></span><span style="--h:28"></span><span style="--h:41"></span><span style="--h:37"></span><span style="--h:45"></span><span style="--h:52"></span><span style="--h:38"></span></div>
          <div class="cuenta-demo__destino"><span><small>Tu stand lleva a</small>Reseñas de Google</span><span class="cuenta-demo__btn">Cambiar</span></div>
        </div>
        <figcaption class="t-small">Números de ejemplo. Los de tu cuenta salen de tu stand.</figcaption>
      </figure>
    </div>
  </section>

  <section class="section" id="oferta" aria-labelledby="oferta-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="oferta-h">Esto es todo lo que te llega</h2>
        <ul class="rows oferta">
          ${OFERTA.map(([n, d]) => `<li><span class="rows__name">${n}</span><p>${d}</p></li>`).join('\n          ')}
        </ul>
        <div class="precio">
          <span class="precio__num">$${PRECIO_STAND}</span>
          <a class="btn btn--primary" href="${ancla}" data-pedido>Quiero el stand${FLECHA}</a>
        </div>
        <p class="t-small confianza">Sin mensualidad · + $${ENVIO} de envío a cualquier pueblo · Sale el próximo día laborable</p>
      </div>
      <figure class="foto develop span-6 start-7" data-moment="picture-develops"><img src="/img/stand-counter.webp" srcset="/img/stand-counter-700.webp 700w, /img/stand-counter.webp 880w" sizes="(max-width: 639px) 100vw, 50vw" alt="El stand sobre el counter de granito de un restaurante" width="880" height="1086" loading="lazy" data-source="client" data-subject="el stand en un counter"></figure>
    </div>
  </section>

  <section class="section" id="compara" aria-labelledby="compara-h">
    <div class="wrap">
      <div class="section-head stack-4"><h2 id="compara-h">Comparado con Amazon, eBay, Google y los programas de reseñas</h2>
        <p class="t-lead">Todos te pueden llevar a la reseña. La diferencia está en quién lo deja listo, cuánto pagas y qué pasa si no funciona.</p></div>
      <div class="compara" role="table" aria-labelledby="compara-h">
        <div class="grid compara__fila compara__cab" role="row"><span class="compara__q" role="columnheader">Qué comparas</span>${COLUMNAS.map((c, i) => `<span class="${i ? '' : ' compara__yo'}" role="columnheader">${c}</span>`).join('')}</div>
        ${COMPARA.map(([q, v]) => `<div class="grid compara__fila" role="row"><span class="compara__q" role="rowheader">${q}</span>${v.map((t, i) => `<span class="compara__col${i ? '' : ' compara__yo'}" aria-hidden="true">${COLUMNAS[i]}</span><span class="${i ? '' : 'compara__yo'}" role="cell">${t}</span>`).join('')}</div>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section ground-brand" id="garantia" style="--p-accent: #ffc400" aria-labelledby="garantia-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="garantia-h">14 días. Si no llega ni una reseña nueva, te devolvemos lo que pagaste.</h2>
        <p class="t-lead">Si en los 14 días después de que te llegue no llega ni una reseña nueva a tu perfil de Google, te devolvemos lo que pagaste por los productos de esa orden. El envío y el IVU no se devuelven. Lo que te llegó, te lo quedas.</p>
        <ul class="rows">
          <li><span class="rows__name">Contestas el email de tu orden</span><p>Dentro de los 30 días después de que te llegó.</p></li>
          <li><span class="rows__name">Miramos tu perfil de Google</span><p>Si en esos 14 días no llegó ni una reseña nueva, te reembolsamos.</p></li>
        </ul>
        <p class="t-small">Una vez por negocio. <a href="/terminos#garantia">Lee las reglas completas de la garantía</a>.</p>
      </div>
      <figure class="foto span-6 start-7"><img src="/img/stand-esquina.webp" srcset="/img/stand-esquina-700.webp 700w, /img/stand-esquina.webp 960w" sizes="(max-width: 639px) 100vw, 50vw" alt="De cerca: la esquina del stand con los círculos de colores y el símbolo del chip" width="960" height="720" loading="lazy" data-source="client" data-subject="la esquina del stand"></figure>
    </div>
  </section>

  <section class="section" id="para-ti" aria-labelledby="para-ti-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="para-ti-h">Es para ti si cobras en un counter</h2>
        <ul class="rows">
          ${NEGOCIOS.map(([n, d]) => `<li><span class="rows__name">${n}</span><p>${d}</p></li>`).join('\n          ')}
        </ul>
        <p>No es para ti si tu negocio no tiene perfil en Google, o si nadie pasa por donde cobras.</p>
      </div>
      <figure class="foto span-6 start-7"><img src="/img/stand-base.webp" srcset="/img/stand-base-700.webp 700w, /img/stand-base.webp 900w" sizes="(max-width: 639px) 100vw, 50vw" alt="La base doblada del stand, de lado, sobre una mesa" width="900" height="540" loading="lazy" data-source="client" data-subject="la base del stand"></figure>
    </div>
  </section>

  <section class="section" id="preguntas" aria-labelledby="preguntas-h">
    <div class="wrap">
      <div class="section-head"><h2 id="preguntas-h">Preguntas antes de pedir</h2></div>
      <div class="faq faq--dos">
        ${PREGUNTAS.map(([q, a]) => `<div class="faq__item"><h3>${q}</h3><p>${a}</p></div>`).join('\n        ')}
      </div>
    </div>
  </section>
</main>

<footer class="footer closing footer--dark ground-inverse" id="pedir" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta">
      <div class="grid pago">
        <div class="span-6 stack-4"><h2 id="close-h">Ponlo en tu counter esta semana</h2><p class="t-lead">El stand programado, tu cuenta para ver los usos (incluida, sin mensualidad) y 14 días de garantía. Por $${PRECIO_STAND}.</p>
          <ol class="rows despues" aria-label="Lo que pasa cuando pides">
            <li><span class="rows__name">Hoy</span><p>Escoges tu negocio y pagas. Te llega el recibo por email.</p></li>
            <li><span class="rows__name">El próximo día laborable</span><p>Sale tu stand, ya programado con tu página de reseñas.</p></li>
            <li><span class="rows__name">En 1 a 2 semanas</span><p>Llega por correo. Lo pones donde cobras y empiezas a pedir la reseña.</p></li>
          </ol>
          <p class="pd">P.D. Cada cliente contento que se va sin dejar la reseña es una reseña perdida. Y si en 14 días no llega ni una, te devolvemos lo que pagaste (no el envío ni el IVU).</p></div>
        <!-- El pedido, paso 1: el negocio (buscado en Google por /api/negocios) y quién pide. «Pedir mi stand» manda
             estos datos en la URL a la página de pago de HighLevel (PEDIDO_STICKER), que trae la dirección y la tarjeta.
             Sin PEDIDO_STICKER es una demo: revisa los campos y no envía nada. -->
        ${formulario ? `<form class="form span-6 pedido" id="form-pedido" ${demo ? 'data-demo' : `action="${destino}"`} method="get" data-fix="Revisa {n} campos." novalidate aria-labelledby="pedido-t">
          <p class="pedido__cab"><b id="pedido-t">Tu pedido</b><span>Stand de reseñas, programado con tu negocio <b>$${PRECIO_STAND}</b></span></p>
          <div class="field field--full buscador"><label for="p-negocio">Tu negocio, como sale en Google</label>
            <input id="p-negocio" name="company_name" type="text" autocomplete="organization" required placeholder="Ej.: Panadería La Esquina, Caguas" aria-describedby="p-negocio-err p-negocio-ok" aria-autocomplete="list" aria-controls="p-lista">
            <input type="hidden" name="reviewspr__google_place_id" id="p-place">
            <ul class="buscador__lista" id="p-lista" role="listbox" aria-label="Negocios en Google" hidden></ul>
            <p class="t-small buscador__ok" id="p-negocio-ok" aria-live="polite"></p>
            <p class="field__error" id="p-negocio-err" hidden>Escribe el nombre de tu negocio.</p></div>
          <div class="field"><label for="p-nombre">Tu nombre y apellido</label>
            <input id="p-nombre" type="text" autocomplete="name" required pattern=".*\\S\\s+\\S.*" aria-describedby="p-nombre-err">
            <input type="hidden" name="first_name" id="p-first"><input type="hidden" name="last_name" id="p-last">
            <p class="field__error" id="p-nombre-err" hidden>Escribe tu nombre y tu apellido.</p></div>
          <div class="field"><label for="p-email">Email</label>
            <input id="p-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="p-email-err">
            <p class="field__error" id="p-email-err" hidden>Escribe un email con @, como tu@negocio.com.</p></div>
          <div class="btn-row"><button class="btn btn--primary btn--ancho" type="submit">Pedir mi stand por $${PRECIO_STAND}${FLECHA}</button>${avisoDemo}</div>
          <p class="t-small pedido__garantia">Garantía de 14 días · Sin mensualidad · Sale el próximo día laborable</p>
          <p class="t-small">Al pedir aceptas los <a href="/terminos">Términos y condiciones</a> y la <a href="/privacidad">Política de privacidad</a>.</p>
          <p class="form__status" role="status" data-form-status></p>
          <p class="t-small pedido__nota">En el siguiente paso pones la dirección y la tarjeta; ahí se suman el envío y el IVU. Te escribimos por email sobre tu orden, nunca por texto.</p>
        </form>` : !demo ? `<div class="span-6 pedido stack-4"><p class="pedido__cab"><b>Tu pedido</b><span>Stand de reseñas, programado con tu negocio <b>$${PRECIO_STAND}</b></span></p><p class="pedido__nota">Escoges tu negocio y pagas en la próxima página. Ahí se suman el envío ($${ENVIO}) y el IVU.</p><a class="btn btn--primary btn--ancho" href="${destino}" data-pedido>Pedir mi stand${FLECHA}</a><p class="t-small pedido__garantia">Garantía de 14 días · Sin mensualidad</p></div>` : `<div class="span-6 pedido stack-4"><p class="pedido__cab"><b>Los pedidos abren pronto</b><span>Stand de reseñas, programado con tu negocio <b>$${PRECIO_STAND}</b></span></p><p class="t-small pedido__garantia">Garantía de 14 días · Sin mensualidad</p></div>`}
      </div>
    </div>
  </div>
</footer>

<footer class="pie">
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <span>&copy; 2026 ReviewsPR. No estamos afiliados con Google; Google es marca de Google LLC.</span>
    <span>${blog ? '<a href="/blog/">Blog</a> · ' : ''}<a href="/terminos">Términos y condiciones</a> · <a href="/privacidad">Privacidad</a></span>
    <!-- El crédito de Estable (public/esensee-credit.js, el mismo de los sitios de clientes). Sin el script queda el enlace. -->
    <esensee-credit lang="es"><a href="https://estable.studio/">Built by Estable Studio</a></esensee-credit>
  </div>
  <div class="gigante" aria-hidden="true">${PIN}<span>Reviews<em>PR</em></span></div>
</footer>

<nav class="actionbar" aria-label="Pedido">
  <a class="btn btn--primary" href="${ancla}" data-pedido>Pedir mi stand por $${PRECIO_STAND}</a>
</nav>

<script type="module" src="/esensee-credit.js"></script>
<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/assets/layout/layout.js"></script>
<script type="module">
// El pedido: buscar el negocio en Google (nuestro /api/negocios; la clave no sale del servidor) y, en la demo,
// no enviar nada. system.js revisa los campos antes; este oyente corre después.
// El pie: el nombre gigante sube cuando entra en pantalla.
const pie = document.querySelector('.pie');
if (pie && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  pie.classList.add('vivo');
  new IntersectionObserver((v, o) => { if (v[0].isIntersecting) { pie.classList.add('visto'); o.disconnect(); } }, { threshold: .15 }).observe(pie);
}
const form = document.getElementById('form-pedido');
if (form) {
const q = document.getElementById('p-negocio'), lista = document.getElementById('p-lista');
const place = document.getElementById('p-place'), ok = document.getElementById('p-negocio-ok');
const sesion = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
let espera, ultima = '';
const cerrar = () => { lista.hidden = true; lista.textContent = ''; };
const escoger = (n) => {
  q.value = n.nombre; place.value = n.placeId; cerrar();
  ok.textContent = 'Tu stand llega programado con ' + n.nombre + (n.lugar ? ', ' + n.lugar : '') + '.';
  try { sessionStorage.setItem('reviewspr_negocio', JSON.stringify({ placeid: n.placeId, nombre: n.nombre })); } catch {}
};
q.addEventListener('input', () => {
  place.value = ''; ok.textContent = '';
  clearTimeout(espera);
  const texto = q.value.trim();
  if (texto.length < 3) { cerrar(); return; }
  espera = setTimeout(async () => {
    ultima = texto;
    try {
      const r = await fetch('/api/negocios?q=' + encodeURIComponent(texto) + '&sesion=' + sesion);
      const d = await r.json();
      if (ultima !== texto) return;
      lista.textContent = '';
      (d.negocios || []).forEach((n) => {
        const li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'option');
        b.append(n.nombre); const sm = document.createElement('small'); sm.textContent = n.lugar; b.append(sm);
        b.addEventListener('click', () => { escoger(n); q.focus(); });
        li.append(b); lista.append(li);
      });
      lista.hidden = !lista.children.length;
    } catch { cerrar(); }
  }, 250);
});
q.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
const nombre = document.getElementById('p-nombre');
const partir = () => {
  const p = nombre.value.trim().split(/\\s+/);
  document.getElementById('p-first').value = p.shift() || '';
  document.getElementById('p-last').value = p.join(' ');
};
nombre.addEventListener('input', partir);
document.querySelectorAll('a[href="#form-pedido"]').forEach((a) => a.addEventListener('click', () => {
  setTimeout(() => q.focus({ preventScroll: true }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600);
}));
form.addEventListener('submit', (e) => {
  partir();
  if (e.defaultPrevented || !form.hasAttribute('data-demo')) return;
  e.preventDefault();
  form.querySelector('[data-form-status]').textContent = 'Demo: no se envió nada. Cuando el pago esté conectado, este botón te lleva a poner la dirección y la tarjeta.';
});
}
// Afiliados: ?am_id= (HighLevel) o ?r= se guarda 30 días y viaja al pago con el pedido.
// Ver docs/economia-stand-37.md. Solo se guarda el código, nada del visitante.
const AFIL = 'reviewspr_afiliado', DIAS30 = 30 * 864e5;
try {
  const u = new URLSearchParams(location.search);
  const codigo = (u.get('am_id') || u.get('r') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  if (codigo) localStorage.setItem(AFIL, JSON.stringify({ codigo, hasta: Date.now() + DIAS30 }));
  const guardado = JSON.parse(localStorage.getItem(AFIL) || 'null');
  if (guardado && guardado.hasta > Date.now()) {
    for (const n of ['am_id', 'r']) {
      const h = document.createElement('input');
      h.type = 'hidden'; h.name = n; h.value = guardado.codigo;
      if (form) form.append(h);
    }
  } else if (guardado) localStorage.removeItem(AFIL);
  const pasar = new URLSearchParams();
  for (const [k, v] of u) if (/^(utm_[a-z]+|fbclid|gclid)$/.test(k)) pasar.set(k, v.slice(0, 200));
  if (guardado && guardado.hasta > Date.now()) { pasar.set('am_id', guardado.codigo); pasar.set('r', guardado.codigo); }
  if ([...pasar].length) for (const a of document.querySelectorAll('a[data-pedido][href^="http"]')) {
    const url = new URL(a.href);
    for (const [k, v] of pasar) url.searchParams.set(k, v);
    a.href = url.href;
  }
} catch {}
// Meta: InitiateCheckout cuando tocan un botón que va a la página de pago, para ver en Ads Manager
// cuántos pasan de la portada al pago. Se espera un momento (máx. 300 ms) para que el evento salga
// antes de cambiar de página. Con Ctrl/Cmd o clic del medio se abre aparte y no se detiene nada.
for (const a of document.querySelectorAll('a[data-pedido][href^="http"]')) {
  a.addEventListener('click', (e) => {
    if (typeof window.fbq !== 'function') return;
    try { window.fbq('track', 'InitiateCheckout', { value: ${PRECIO_STAND}, currency: 'USD', content_name: 'Stand ReviewsPR', num_items: 1 }); } catch { return; }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    e.preventDefault();
    setTimeout(() => { location.href = a.href; }, 300);
  });
}
</script>
</body>
</html>`;
}
