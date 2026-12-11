// ReviewsPR: página del embudo B (reviewspr.com/sticker). La oferta de entrada es el
// Sticker de Reseñas a $27 con envío incluido; al pagar se puede añadir el stand de counter ($37).
// Es una prueba contra la portada (embudo A, stand a $57). Ver docs/embudo-ghl.md, «Embudo B».

// Adónde va el botón: la página de orden del embudo B en HighLevel.
// PENDIENTE: poner el enlace antes de publicar. Mientras, el botón baja al final y se marca como demo.
export const PEDIDO_STICKER = '';

export const PRECIO_STICKER = 27;
export const PRECIO_STAND_ANADIDO = 37;

const PREGUNTAS = [
  ['¿Qué necesito para que funcione?', 'Un perfil de negocio en Google (Google Business Profile), el que sale en Maps con tus reseñas. Si todavía no tienes, Google te deja crearlo gratis. Sin perfil, el sticker no tiene adónde llevar a tu cliente.'],
  ['¿Todos los celulares lo leen?', 'El sticker se lee acercando el celular: los iPhone desde el XR y casi todos los Android con NFC, sin app. Los celulares más viejos no lo leen. Si quieres que también lo escaneen con la cámara, al pagar puedes añadir el stand de counter, que trae código QR.'],
  ['¿Dónde lo pego?', 'Al lado de donde cobras: junto a la registradora o al lector de tarjetas, de frente al cliente. Pega en superficies lisas. No lo pegues sobre metal: el metal no deja leer el chip.'],
  ['¿Cuándo llega?', 'Sale el próximo día laborable y llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.'],
  ['¿Hay mensualidad?', `No. Son $${PRECIO_STICKER}, una sola vez, con envío incluido (más IVU).`],
  ['¿Y si me dejan una reseña mala?', 'Le pides a todos igual, así que ves la foto real. Contéstala el mismo día, con calma: la gente que lee tus reseñas lee también cómo contestas.'],
  ['¿Cómo pido la garantía?', 'Contestas el email de tu orden antes de que pasen 30 días desde que te llegó. Miramos tu perfil de Google y, si en los 14 días no llegó ni una reseña nueva, te devolvemos todo lo que pagaste en esa orden.'],
];

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const PIN = (color = 'currentColor', ondas = '#FFC400') =>
  `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="${color}" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="${ondas}"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="${ondas}" stroke-width="2.1" stroke-linecap="round"/></svg>`;

export function paginaSticker({ pedido = PEDIDO_STICKER, indexar = false } = {}) {
  const demo = !pedido;
  const destino = demo ? '#pedir' : escapar(pedido);
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sticker de Reseñas ReviewsPR: $${PRECIO_STICKER}, envío incluido</title>
<meta name="description" content="Un sticker con chip para el lado de donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. $${PRECIO_STICKER} con envío incluido a cualquier pueblo de Puerto Rico.">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#F4EFE6">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<style>
:root {
  --flamboyan: #FF4A1C; --flamboyan-osc: #B8300F; --flamboyan-tx: #E03C0E;
  --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF;
  --gris: #5E574F; --linea: #D9D0C2; --texto-osc: #CFC8BC;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --borde: clamp(1.25rem, 4vw, 3.5rem);
  --curva: cubic-bezier(.16, 1, .3, 1);
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); -webkit-font-smoothing: antialiased; }
h1, h2, h3, p, ul, ol, dl, dd { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .95; text-wrap: balance; }
em { font-style: normal; color: var(--flamboyan-tx); }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--flamboyan-osc); outline-offset: 4px; border-radius: 4px; }
.oscuro :focus-visible { outline-color: var(--sol); }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.pin { height: 1.15em; width: auto; flex: none; }
.barra { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem var(--borde); }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.55rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; }
.logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -.01em; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .65rem 1.15rem; border-radius: 99px; text-decoration: none; font-weight: 600; }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); }
.boton { display: inline-flex; align-items: center; gap: .9rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 700; font-size: clamp(1.05rem, 1.4vw, 1.25rem); padding: .55rem .6rem .55rem 1.4rem; border-radius: 99px; transition: background .15s, color .15s, transform .15s var(--curva); }
.boton:hover { background: var(--tinta); color: var(--sal); }
.oscuro .boton:hover { background: var(--sal); color: var(--tinta); }
.boton:active, .pastilla:active { transform: scale(.96); }
.boton i { display: grid; place-items: center; width: 2.3rem; height: 2.3rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; }
.bloque { padding: clamp(3.5rem, 8vw, 6.5rem) var(--borde); }
.cabeza { max-width: 46rem; display: grid; gap: .9rem; margin-bottom: 2.25rem; }
.cabeza h2 { font-size: clamp(2.1rem, 5vw, 3.6rem); }
.cabeza p { color: var(--gris); font-size: 1.15rem; }

/* Portada */
.portada { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: center; padding-top: clamp(2rem, 5vw, 4rem); }
.portada h1 { font-size: clamp(2.8rem, 7.2vw, 6rem); }
.portada .bajada { margin-top: 1.25rem; max-width: 34rem; font-size: clamp(1.1rem, 1.6vw, 1.3rem); color: var(--gris); }
.precio { display: flex; align-items: baseline; gap: .75rem; flex-wrap: wrap; margin: 1.75rem 0 1.5rem; }
.precio b { font-size: clamp(2.6rem, 5vw, 3.6rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.04em; line-height: 1; }
.precio span { color: var(--gris); }
.acciones { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
.demo { font: 500 .72rem/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; background: var(--sol); padding: .35rem .6rem; border-radius: 6px; }

/* Ilustración del sticker en el counter */
.mesa { position: relative; aspect-ratio: 1; max-width: 26rem; justify-self: center; width: 100%; background: var(--sol); border-radius: 2rem; display: grid; place-items: center; }
.sticker { width: 52%; aspect-ratio: 1; border-radius: 50%; background: var(--papel); box-shadow: 0 1px 0 var(--linea), 0 18px 40px -18px rgba(20, 17, 15, .45); display: grid; place-items: center; align-content: center; gap: .4rem; border: 1px solid var(--linea); text-align: center; }
.sticker svg { width: 36%; }
.sticker span { font-weight: 800; font-stretch: 85%; letter-spacing: -.02em; font-size: clamp(.95rem, 1.6vw, 1.15rem); }
.estrellas { color: var(--flamboyan); letter-spacing: .12em; font-size: .9rem; }
.mesa figcaption { position: absolute; left: 1rem; right: 1rem; bottom: .9rem; font-size: .8rem; color: var(--tinta); text-align: center; }

/* Pasos */
.pasos { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; counter-reset: p; }
.pasos li { background: var(--papel); border: 1px solid var(--linea); border-radius: 1.25rem; padding: 1.5rem; display: grid; gap: .6rem; align-content: start; }
.pasos li::before { counter-increment: p; content: "0" counter(p); font: 500 .8rem/1 var(--mono); color: var(--flamboyan-tx); }
.pasos b { font-size: 1.35rem; font-weight: 800; font-stretch: 85%; letter-spacing: -.02em; line-height: 1.05; }
.pasos p { color: var(--gris); }
.frase { margin-top: 1.5rem; padding: 1.25rem 1.5rem; border-left: 4px solid var(--flamboyan); background: var(--papel); border-radius: 0 1rem 1rem 0; max-width: 46rem; }
.frase q { font-weight: 700; font-size: 1.2rem; }

/* Garantía */
.garantia { background: var(--tinta); color: var(--sal); }
.garantia .cabeza p { color: var(--texto-osc); }
.garantia .grande { max-width: 52rem; font-size: clamp(1.4rem, 2.6vw, 2rem); font-weight: 700; line-height: 1.25; letter-spacing: -.015em; }

/* Reglas y no */
.dos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.cuadro { background: var(--papel); border: 1px solid var(--linea); border-radius: 1.25rem; padding: 1.6rem; display: grid; gap: .9rem; align-content: start; }
.cuadro h3 { font-size: 1.6rem; }
.cuadro ul { padding-left: 1.1rem; display: grid; gap: .55rem; color: var(--gris); }

/* Preguntas */
.faq { max-width: 52rem; display: grid; gap: .6rem; }
.faq details { background: var(--papel); border: 1px solid var(--linea); border-radius: 1rem; padding: 1rem 1.25rem; }
.faq summary { cursor: pointer; font-weight: 700; font-size: 1.1rem; list-style: none; display: flex; justify-content: space-between; gap: 1rem; }
.faq summary::after { content: "+"; font-weight: 400; color: var(--flamboyan-tx); transition: transform .2s var(--curva); }
.faq details[open] summary::after { transform: rotate(45deg); }
.faq p { margin-top: .7rem; color: var(--gris); }

/* Cierre */
.cierre { background: var(--flamboyan); }
.cierre .cabeza p { color: var(--tinta); }
.cierre .boton { background: var(--tinta); color: var(--sal); }
.cierre .boton i { background: var(--sol); color: var(--tinta); }
.cierre .boton:hover { background: var(--sal); color: var(--tinta); }
.incluye { list-style: none; padding: 0; display: grid; gap: .5rem; margin-bottom: 2rem; font-weight: 600; font-size: 1.15rem; }
.incluye li::before { content: "✓ "; }
.anadido { margin-top: 1.25rem; max-width: 40rem; font-size: .98rem; }

footer { background: var(--tinta); color: var(--texto-osc); padding: 2rem var(--borde); display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; font-size: .9rem; }

@media (max-width: 860px) {
  .portada, .dos { grid-template-columns: minmax(0, 1fr); }
  .pasos { grid-template-columns: minmax(0, 1fr); }
  .mesa { max-width: 20rem; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
</head>
<body>
<header class="barra">
  <a class="logo" href="/" aria-label="ReviewsPR, inicio">${PIN('#14110F', '#FFC400')}<span>Reviews<em>PR</em></span></a>
  <a class="pastilla" href="${destino}">Quiero el sticker</a>
</header>

<main>
  <section class="bloque portada">
    <div>
      <p class="mono">Sticker de Reseñas ReviewsPR</p>
      <h1 style="margin-top:.9rem">Más reseñas en Google, <em>desde el counter.</em></h1>
      <p class="bajada">Un sticker con chip al lado de donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. Llega programado con tu negocio.</p>
      <div class="precio"><b>$${PRECIO_STICKER}</b><span>una sola vez, envío incluido (más IVU)</span></div>
      <div class="acciones">
        <a class="boton" href="${destino}">Quiero el sticker <i aria-hidden="true">→</i></a>
        ${demo ? '<span class="demo">Demo · el botón todavía no lleva al pago</span>' : ''}
      </div>
    </div>
    <figure class="mesa" style="margin:0">
      <div class="sticker" aria-hidden="true">${PIN('#14110F', '#FF4A1C')}<span>Toca aquí</span><span class="estrellas">★★★★★</span></div>
      <figcaption>Ilustración. El sticker real es blanco, de 3 cm, con el logo de Google.</figcaption>
    </figure>
  </section>

  <section class="bloque" id="como">
    <div class="cabeza">
      <h2>Así funciona.</h2>
      <p>El sticker hace la parte difícil: llevar a tu cliente directo a escribir la reseña. Tú pones la frase.</p>
    </div>
    <ol class="pasos">
      <li><b>Lo pegas donde cobras.</b><p>Junto a la registradora o al lector de tarjetas, de frente al cliente.</p></li>
      <li><b>Lo señalas al cobrar.</b><p>Una frase, a todos por igual. Tú o quien cobre.</p></li>
      <li><b>El cliente acerca el celular.</b><p>Se abre tu página de reseñas en Google. Sin app, sin buscar tu negocio.</p></li>
    </ol>
    <p class="frase">La frase: <q>Si te gustó, acerca el celular aquí y déjanos una reseña.</q></p>
  </section>

  <section class="bloque garantia" id="garantia">
    <div class="cabeza">
      <p class="mono" style="color:var(--sol)">Garantía de 14 días</p>
    </div>
    <p class="grande">Si en los 14 días después de que te llegue no llega ni una reseña nueva a tu perfil de Google, te devolvemos todo lo que pagaste en esa orden. Lo que te llegó, te lo quedas.</p>
  </section>

  <section class="bloque">
    <div class="dos">
      <div class="cuadro">
        <h3>Las reglas de Google.</h3>
        <ul>
          <li>Se le pide a todos igual. No escogemos a quién.</li>
          <li>Nada a cambio de una reseña: ni descuentos ni regalos.</li>
          <li>No escondemos las reseñas malas. Cada cliente va directo a Google.</li>
        </ul>
      </div>
      <div class="cuadro">
        <h3>No lo compres si…</h3>
        <ul>
          <li>Tu negocio no tiene perfil en Google.</li>
          <li>Tus clientes nunca pasan por un counter: todo lo vendes por internet.</li>
          <li>Quieres escoger a quién se le pide la reseña. Va contra las reglas de Google, y no lo hacemos.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="bloque" id="preguntas">
    <div class="cabeza"><h2>Lo que todos preguntan.</h2></div>
    <div class="faq">
      ${PREGUNTAS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
  </section>

  <section class="bloque cierre" id="pedir">
    <div class="cabeza"><h2>Pide tu sticker.</h2></div>
    <ul class="incluye">
      <li>El sticker, programado con tu página de reseñas</li>
      <li>Envío incluido a cualquier pueblo de Puerto Rico</li>
      <li>Garantía de 14 días</li>
      <li>$${PRECIO_STICKER}, una sola vez: sin mensualidad</li>
    </ul>
    <div class="acciones">
      <a class="boton" href="${demo ? '#pedir' : destino}">Quiero el sticker por $${PRECIO_STICKER} <i aria-hidden="true">→</i></a>
      ${demo ? '<span class="demo">Demo · el botón todavía no lleva al pago</span>' : ''}
    </div>
    <p class="anadido">Al pagar puedes añadir el stand de counter por $${PRECIO_STAND_ANADIDO}: se para solo, trae código QR para los celulares sin chip y llega en el mismo paquete, sin envío extra.</p>
  </section>
</main>

<footer>
  <span>ReviewsPR.com · Que Google lo sepa. ReviewsPR no está afiliado con Google. Google es marca de Google LLC.</span>
  <span>Hecho por Estable Studio</span>
</footer>
</body>
</html>`;
}
