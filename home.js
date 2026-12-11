// ReviewsPR: la página principal. Todo gira alrededor del Stand ReviewsPR, en 3D.

import { VITRINA_CSS, VITRINA_JS, vitrinaHTML } from './vitrina.js';

// Adónde va el botón "Quiero mi stand": la página de orden (el checkout).
// PENDIENTE: poner aquí el enlace antes de publicar. Mientras, el botón baja al final de la página.
export const PEDIDO = '';

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// La marca: un pin de mapa con el toque (las ondas del chip) adentro. Ver docs/marca/logo/.
const MARCA = (color = 'currentColor', ondas = '#FFC400') =>
  `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="${color}" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="${ondas}"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="${ondas}" stroke-width="2.1" stroke-linecap="round"/></svg>`;

const ICONO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -1 32 32"><path fill="#FF4A1C" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`
)}`;

const RECIBES = [
  ['El stand', 'De PVC blanco, 7 × 10 cm, con chip y código QR. Se para solo en el counter.'],
  ['Ya programado', 'Antes de salir lo enlazamos con la página de reseñas de tu negocio en Google. Lo sacas de la caja y funciona.'],
  ['Envío incluido', 'Te llega a tu negocio, en cualquier pueblo de Puerto Rico. Pagas una vez y es tuyo.'],
];

const REGLAS = [
  ['A todos por igual', 'El stand está a la vista de cada cliente. No escogemos a quién se le pide y no escondemos las reseñas malas.'],
  ['Directo a Google', 'El toque abre tu página de reseñas, sin preguntas antes. No filtramos a nadie.'],
  ['Sin premios por reseñas', 'Nada de descuentos ni regalos a cambio. Una reseña vale porque es honesta.'],
];

export function paginaPrincipal(aviso = '') {
  const pedido = escapar(PEDIDO || '#pedir');
  const cinta = ['Que Google lo sepa', 'Acerca el celular y ya', 'Para negocios en Puerto Rico', 'A todos igual', 'Sin app']
    .map((t, i) => `<span>${i % 2 ? `<em>${t}</em>` : t}</span><span class="sep">★</span>`).join('');
  const portada = `<div class="vit-paso activo portada-paso">
          <span class="mono">Stand ReviewsPR · para tu counter</span>
          <h1>Más reseñas en Google, <em>sin pedirlas tú.</em></h1>
          <p>Un stand con chip y QR. Tu cliente acerca el celular y se abre tu página de reseñas, lista para escribir.</p>
          <a class="boton" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a>
          <span class="mono baja" aria-hidden="true">Baja para verlo de cerca ↓</span>
        </div>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Stand ReviewsPR: más reseñas en Google para tu negocio</title>
<meta name="description" content="El Stand ReviewsPR va en tu counter. Tu cliente acerca el celular o escanea el QR y se abre tu página de reseñas en Google. Llega programado, con envío incluido, a cualquier negocio en Puerto Rico.">
<meta name="theme-color" content="#F4EFE6">
<link rel="canonical" href="https://reviewspr.com/">
<link rel="icon" href="${ICONO}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&text=GoogleReviewsPlaseurTpScnab" rel="stylesheet">
<script>document.documentElement.classList.add('js');</script>
<style>
:root {
  --flamboyan: #FF4A1C;
  --tinta: #14110F;
  --sal: #F4EFE6;
  --sol: #FFC400;
  --papel: #FFFFFF;
  --gris: #5E574F;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --cursiva: "Instrument Serif", Georgia, serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --texto: var(--titular);
  --serif: var(--cursiva);
  --borde: clamp(1.25rem, 4vw, 3.5rem);
  --linea: #E4DCCF;
}
* { box-sizing: border-box; }
html { color-scheme: light; scroll-behavior: smooth; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); font-variation-settings: "wdth" 100; overflow-x: clip; }
h1, h2, h3, p, ol, dl, dd { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .92; text-wrap: balance; }
em { font-family: var(--cursiva); font-style: italic; font-weight: 400; letter-spacing: -.015em; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--tinta); outline-offset: 4px; border-radius: 4px; }
.oscuro :focus-visible { outline-color: var(--sol); }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.pin { height: 1.15em; width: auto; flex: none; }

.aviso { background: var(--sol); font-weight: 700; text-align: center; padding: .8rem var(--borde); }

/* Barra */
.barra { position: absolute; inset: 0 0 auto; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.25rem var(--borde); }
.aviso + .barra { position: relative; }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.6rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; }
.logo em { font-size: 1.12em; letter-spacing: -.02em; margin-left: .02em; color: var(--flamboyan); }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); }
.barra nav a { text-decoration: none; font-weight: 600; }
.barra nav a:not(.pastilla):hover { text-decoration: underline; text-underline-offset: 5px; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .6rem 1.1rem; border-radius: 99px; transition: background .2s, color .2s; }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); }

.boton { display: inline-flex; align-items: center; gap: .9rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 700; font-size: clamp(1.1rem, 1.5vw, 1.3rem); padding: 1rem 1.1rem 1rem 1.6rem; border-radius: 99px; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.boton i { display: grid; place-items: center; width: 2.3rem; height: 2.3rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; font-size: 1.15rem; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.boton:hover { transform: scale(1.04); }
.boton:hover i { transform: rotate(-45deg); }
.oscuro .boton i, .flam .boton i { background: var(--sol); color: var(--tinta); }
.flam .boton { background: var(--tinta); color: var(--sal); }

/* La vitrina es la portada */
${VITRINA_CSS}
.vit-paso h1 { font-size: clamp(2.6rem, 5.6vw, 5rem); line-height: .92; letter-spacing: -.045em; margin: .7rem 0 1rem; }
.vit-paso h1 em { display: block; color: var(--flamboyan); }
.portada-paso .boton { margin-top: 1.6rem; }
.vit-textos:has(.portada-paso.activo) .vit-puntos { opacity: 0; }
.vit-puntos { transition: opacity .3s; }
.portada-paso .baja { display: block; margin-top: 1.6rem; color: var(--gris); }
@media (max-width: 820px) {
  .vit-paso h1 { font-size: clamp(2.1rem, 9.6vw, 2.9rem); margin: .4rem 0 .6rem; }
  .vitrina .vit-textos { min-height: 15.5rem; }
  .portada-paso .boton { margin-top: .9rem; font-size: 1rem; padding: .7rem .8rem .7rem 1.2rem; }
  .portada-paso .boton i { width: 1.9rem; height: 1.9rem; }
  .portada-paso .baja { display: none; }
  .vitrina .vit-fijo { padding-top: 5rem; padding-bottom: 1.5rem; }
}

/* Cinta */
.cinta { background: var(--tinta); color: var(--sal); overflow: clip; padding: clamp(1rem, 2vw, 1.6rem) 0; }
.cinta div { display: flex; width: max-content; animation: correr 36s linear infinite; }
.cinta span { font-size: clamp(1.75rem, 4.4vw, 4rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: 1; white-space: nowrap; padding-right: .45em; }
.cinta .sep { color: var(--flamboyan); font-size: clamp(1.4rem, 3.4vw, 3rem); align-self: center; }
@keyframes correr { to { transform: translateX(-50%); } }

/* Secciones */
section.bloque { padding: clamp(4.5rem, 10vw, 9rem) var(--borde); }
.cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); align-items: end; gap: 1.5rem 3rem; }
.cabeza h2 { font-size: clamp(2.75rem, 7.6vw, 7rem); }
.cabeza h2 em { color: var(--flamboyan); }
.cabeza p { font-size: 1.1875rem; line-height: 1.4; font-weight: 500; }
.etiqueta { display: block; margin-bottom: 1.25rem; }

/* Lo que recibes */
.recibes { list-style: none; padding: 0; margin: clamp(2.5rem, 6vw, 5rem) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.recibes li { background: var(--papel); border-radius: 1.5rem; padding: clamp(1.5rem, 3vw, 2.25rem); display: grid; gap: .8rem; align-content: start; }
.recibes .mono { color: var(--flamboyan); }
.recibes h3 { font-size: clamp(1.9rem, 3.4vw, 2.8rem); }
.recibes p { color: var(--gris); font-weight: 500; line-height: 1.45; }

/* Garantía */
.garantia { background: var(--flamboyan); }
.garantia .caja-g { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: clamp(1.5rem, 5vw, 4.5rem); align-items: center; }
.sello { width: clamp(9rem, 20vw, 14rem); aspect-ratio: 1; background: var(--sol); clip-path: polygon(50% 0, 61% 18%, 82% 8%, 82% 30%, 100% 38%, 88% 55%, 100% 72%, 80% 76%, 78% 98%, 60% 88%, 50% 100%, 40% 88%, 22% 98%, 20% 76%, 0 72%, 12% 55%, 0 38%, 18% 30%, 18% 8%, 39% 18%); display: grid; place-items: center; text-align: center; font-weight: 800; font-stretch: 74%; line-height: .85; font-size: clamp(2.6rem, 5.4vw, 3.8rem); letter-spacing: -.05em; rotate: -8deg; }
.sello small { display: block; font: 500 .65rem/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; margin-top: .3rem; }
.garantia h2 { font-size: clamp(2.6rem, 7vw, 6rem); }
.garantia h2 em { color: var(--papel); }
.garantia p { margin-top: 1.2rem; max-width: 38rem; font-size: 1.1875rem; line-height: 1.45; font-weight: 500; }

/* Reglas */
.reglas { background: var(--tinta); color: var(--sal); }
.reglas .cabeza h2 em { color: var(--sol); }
.reglas dl { margin-top: clamp(3rem, 7vw, 6rem); }
.regla { display: grid; grid-template-columns: 4.5rem minmax(0, 1.25fr) minmax(0, 1fr); gap: .75rem 1.5rem; align-items: center; padding: clamp(1.5rem, 3.2vw, 2.75rem) 0; border-top: 1.5px solid #4A433B; transition: padding .35s cubic-bezier(.2, .8, .2, 1), background .25s, color .25s; }
.regla:last-child { border-bottom: 1.5px solid #4A433B; }
.regla .mono { color: var(--sol); font-size: .875rem; }
.regla dt { font-size: clamp(1.75rem, 4.4vw, 4rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .95; }
.regla dd { font-size: 1.125rem; line-height: 1.4; color: #CFC8BC; max-width: 30rem; }
@media (hover: hover) {
  .regla:hover { background: var(--flamboyan); color: var(--tinta); padding-inline: 1.5rem; border-color: transparent; }
  .regla:hover dd, .regla:hover .mono { color: var(--tinta); }
}

/* Para quién */
.quien p.lista { font-size: clamp(2.5rem, 8.2vw, 8rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.04em; line-height: .98; }
.quien p.lista em { color: var(--flamboyan); font-size: 1.05em; }
.quien .nota { margin-top: clamp(2rem, 4vw, 3.5rem); max-width: 34rem; font-size: 1.25rem; line-height: 1.4; font-weight: 500; }

/* Cierre y pie */
.cierre h2 { font-size: clamp(3.2rem, 11vw, 12rem); }
.cierre h2 em { color: var(--flamboyan); display: block; }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; margin-top: clamp(2rem, 4vw, 3.5rem); }
.acciones p { font-weight: 500; font-size: 1.1875rem; max-width: 24rem; line-height: 1.35; }
footer { background: var(--tinta); color: var(--sal); padding: 2.5rem var(--borde) 0; overflow: clip; }
footer .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: #B9B1A6; }
footer .gigante { display: flex; align-items: center; gap: .08em; margin: 1.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--flamboyan); white-space: nowrap; }
footer .gigante em { color: var(--sal); letter-spacing: -.03em; }
footer .gigante .pin { height: .72em; }

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .sube { animation: subir linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
    @keyframes subir { from { opacity: .001; translate: 0 3.5rem; } }
  }
}

@media (max-width: 56rem) {
  .barra nav a:not(.pastilla) { display: none; }
  .cabeza, .recibes, .garantia .caja-g, .regla { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .cinta div { animation: none; }
}
</style>
</head>
<body>
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<header class="barra">
  <a class="logo" href="/" aria-label="ReviewsPR, inicio">${MARCA('#14110F', '#FFC400')}<span>Reviews<em>PR</em></span></a>
  <nav>
    <a href="#recibes">Qué recibes</a>
    <a href="#garantia">Garantía</a>
    <a class="pastilla" href="${pedido}">Quiero mi stand</a>
  </nav>
</header>

<main>
${vitrinaHTML(portada)}

<div class="cinta" aria-hidden="true"><div>${cinta}${cinta}</div></div>

  <section class="bloque" id="recibes">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Qué recibes</span>Un stand, <em>listo.</em></h2>
      <p>Lo pones al lado de la caja. Cada cliente que paga lo tiene de frente.</p>
    </div>
    <ul class="recibes">
      ${RECIBES.map(([t, d], i) => `<li class="sube"><span class="mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ul>
  </section>

  <section class="bloque garantia flam" id="garantia">
    <div class="caja-g sube">
      <div class="sello" aria-hidden="true"><div>14<small>días</small></div></div>
      <div>
        <h2>Si no funciona, <em>es gratis.</em></h2>
        <p>Si en los 14 días después de que te llegue no tienes ni una reseña nueva en Google, te devolvemos tu dinero. Lo miramos nosotros en tu Google. Y te quedas el stand.</p>
      </div>
    </div>
  </section>

  <section class="bloque reglas oscuro" id="reglas">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Nuestras reglas</span>Reseñas reales, <em>hechas bien.</em></h2>
      <p>Seguimos las reglas de Google. Así tus reseñas se quedan publicadas.</p>
    </div>
    <dl>
      ${REGLAS.map(([t, d], i) => `<div class="regla"><span class="mono">0${i + 1}</span><dt>${t}</dt><dd>${d}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="bloque quien">
    <span class="mono etiqueta">Para quién</span>
    <p class="lista sube">Restaurantes, <em>cafés,</em> salones, <em>barberías,</em> talleres.</p>
    <p class="nota">Si tu cliente llega al counter, el stand es para tu negocio.</p>
  </section>

  <section class="bloque cierre" id="pedir">
    <h2 class="sube">Que Google <em>lo sepa.</em></h2>
    <div class="acciones">
      <a class="boton" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a>
      <p>Pago único. Envío incluido. Garantía de 14 días.</p>
    </div>
  </section>
</main>

<footer class="oscuro">
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <span>Hecho por Estable Studio</span>
  </div>
  <div class="gigante" aria-hidden="true">${MARCA('#FF4A1C')}<span>Reviews<em>PR</em></span></div>
</footer>

<script>${VITRINA_JS}</script>
</body>
</html>`;
}
