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
  ['El stand', 'PVC blanco de 4 mm, 7 × 10 cm, con chip y código QR. Se para solo, al lado de la caja.'],
  ['Ya programado', 'Antes de salir lo enlazamos con la página de reseñas de tu negocio en Google. Lo sacas de la caja y funciona.'],
  ['Envío incluido', 'Te llega a tu negocio, en cualquier pueblo de Puerto Rico. Pagas una vez y es tuyo.'],
];

const REGLAS = [
  ['A todos por igual', 'El stand está a la vista de cada cliente. No escogemos a quién se le pide y no escondemos las reseñas malas.'],
  ['Directo a Google', 'El toque abre tu página de reseñas, sin preguntas antes. No filtramos a nadie.'],
  ['Sin premios por reseñas', 'Nada de descuentos ni regalos a cambio. Una reseña vale porque es honesta.'],
];

// Lo que se ve detrás del stand en cada paso de la vitrina.
const FONDOS = ['Reseñas', 'Solo', 'Chip', 'Toca', 'Publica', 'Escanea'];
const RIEL = ['El stand', 'Forma', 'Chip', 'Toque', 'Reseña', 'QR'];

// Ruido fino para que el color no se vea plano.
const GRANO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="r"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#r)"/></svg>')}`;

const linea = (t) => `<span class="linea"><span>${t}</span></span>`;

export function paginaPrincipal(aviso = '') {
  const pedido = escapar(PEDIDO || '#pedir');
  const cinta = ['Que Google lo sepa', 'Acerca el celular y ya', 'Para negocios en Puerto Rico', 'A todos igual', 'Sin app']
    .map((t, i) => `<span>${i % 2 ? `<em>${t}</em>` : t}</span><span class="sep">${MARCA('#FF4A1C', '#14110F')}</span>`).join('');
  const portada = `<div class="vit-paso activo portada-paso">
          <span class="mono">Stand ReviewsPR · para tu counter</span>
          <h1>${linea('Más reseñas')} ${linea('en Google,')} <em>${linea('sin pedirlas tú.')}</em></h1>
          <p>Un stand con chip y QR. Tu cliente acerca el celular y se abre tu página de reseñas, lista para escribir.</p>
          <div class="acciones"><a class="boton" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a></div>
        </div>`;
  const extra = `
      <div class="vit-fondo" aria-hidden="true">${FONDOS.map((t) => `<span>${t}</span>`).join('')}</div>
      <div class="vit-riel" aria-hidden="true">
        <span class="riel-n">${RIEL.map((t, i) => `<b>${String(i).padStart(2, '0')} · ${t}</b>`).join('')}</span>
        <span class="riel-l"><i></i></span>
        <span class="riel-baja">Baja</span>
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
  --linea: #D9D0C2;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --cursiva: "Instrument Serif", Georgia, serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --texto: var(--titular);
  --serif: var(--cursiva);
  --borde: clamp(1.25rem, 4vw, 3.5rem);
  --curva: cubic-bezier(.16, 1, .3, 1);
}
* { box-sizing: border-box; }
html { color-scheme: light; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); font-variation-settings: "wdth" 100; overflow-x: clip; -webkit-font-smoothing: antialiased; }
body::after { content: ""; position: fixed; inset: 0; z-index: 50; pointer-events: none; background: url("${GRANO}"); opacity: .09; mix-blend-mode: multiply; }
h1, h2, h3, p, ol, dl, dd { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .92; text-wrap: balance; }
em { font-family: var(--cursiva); font-style: italic; font-weight: 400; letter-spacing: -.015em; }
a { color: inherit; }
::selection { background: var(--sol); color: var(--tinta); }
:focus-visible { outline: 3px solid var(--flamboyan); outline-offset: 4px; border-radius: 4px; }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.pin { height: 1.15em; width: auto; flex: none; }
.salto { position: absolute; left: -999px; top: .5rem; z-index: 60; background: var(--tinta); color: var(--sal); padding: .6rem 1rem; border-radius: 99px; }
.salto:focus { left: .5rem; }

.aviso { position: relative; z-index: 30; background: var(--sol); font-weight: 700; text-align: center; padding: .8rem var(--borde); margin: 0; }

/* Barra: fija, se vuelve vidrio al bajar */
.barra { position: fixed; inset: 0 0 auto; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem var(--borde); transition: background-color .4s, box-shadow .4s, padding .4s var(--curva); }
.barra.vidrio { background: var(--barra-fondo, rgba(244, 239, 230, .78)); -webkit-backdrop-filter: blur(16px) saturate(1.4); backdrop-filter: blur(16px) saturate(1.4); box-shadow: 0 1px 0 rgba(20, 17, 15, .08); padding-block: .7rem; }
.barra { transition: background-color .6s var(--curva), color .6s var(--curva), box-shadow .4s, padding .4s var(--curva); }
.barra.clara { color: var(--sal); }
.barra.clara .logo .pin path:first-child { fill: var(--sal); }
.barra.clara .pastilla { background: var(--sal); color: var(--tinta); }
.barra.clara .pastilla:hover { background: var(--sol); }
.barra.flam .logo em { color: var(--papel); }
.barra.clara.vidrio, .barra.flam.vidrio { box-shadow: none; }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.55rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; }
.logo em { font-size: 1.12em; letter-spacing: -.02em; margin-left: .02em; color: var(--flamboyan); }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); }
.barra nav a { text-decoration: none; font-weight: 600; }
.barra nav a:not(.pastilla) { position: relative; }
.barra nav a:not(.pastilla)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -.2rem; height: 2px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .5s var(--curva); }
.barra nav a:not(.pastilla):hover::after { transform: scaleX(1); transform-origin: left; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .65rem 1.15rem; border-radius: 99px; transition: background .25s, color .25s; }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); }

/* Botón: con imán (JS) y flecha que gira */
.boton { position: relative; display: inline-flex; align-items: center; gap: .9rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 700; font-size: clamp(1.05rem, 1.4vw, 1.25rem); padding: .95rem 1rem .95rem 1.6rem; min-height: 3.5rem; border-radius: 99px; isolation: isolate; overflow: hidden; transition: transform .6s var(--curva), color .35s; }
.boton::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--tinta); border-radius: inherit; transform: translateY(101%); transition: transform .55s var(--curva); }
.boton:hover { color: var(--sal); }
.boton:hover::before { transform: none; }
.boton i { display: grid; place-items: center; width: 2.3rem; height: 2.3rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; font-size: 1.15rem; transition: transform .55s var(--curva), background .35s, color .35s; }
.boton:hover i { transform: rotate(-45deg); background: var(--sol); color: var(--tinta); }
.oscuro .boton:hover::before { background: var(--sal); }
.oscuro .boton:hover { color: var(--tinta); }

/* ---------- La vitrina es la portada ---------- */
${VITRINA_CSS}
.vitrina { --fondo: var(--sal); --tx-v: var(--tinta); --acento: var(--flamboyan); background: var(--fondo); color: var(--tx-v); transition: background-color .9s var(--curva), color .9s var(--curva); }
.vitrina[data-paso="2"] { --fondo: var(--tinta); --tx-v: var(--sal); --acento: var(--sol); }
.vitrina[data-paso="3"] { --fondo: var(--flamboyan); --tx-v: var(--tinta); --acento: var(--papel); }
.vitrina[data-paso="4"] { --fondo: var(--sol); --tx-v: var(--tinta); --acento: #B8300F; }
@media (min-width: 821px) { .vitrina .vit-fijo { max-width: 84rem; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); } }
.vitrina .vit-textos, .vitrina .vit-escena { z-index: 1; }
.vitrina .vit-paso .mono { color: var(--acento); transition: color .9s; }
.vitrina .vit-paso h2 { font-size: clamp(2.6rem, 5.4vw, 5rem); }
.vitrina .vit-paso h2 em, .vitrina .vit-paso h1 em { color: var(--acento); transition: color .9s; }
.vitrina .vit-paso p { color: inherit; opacity: .78; font-size: clamp(1.05rem, 1.4vw, 1.2rem); line-height: 1.45; }
.vitrina .vit-puntos { display: none; }
.vitrina .vit-nota { color: inherit; opacity: .55; }
.vitrina[data-paso="2"] .vit-sombra { opacity: .25; }
.vit-paso h1 { font-size: clamp(3rem, min(8.4vw, 13vh), 10.5rem); line-height: .86; letter-spacing: -.055em; margin: 1rem 0 1.6rem; }
.vit-paso h1 .linea { display: block; white-space: nowrap; }
.vit-paso h1 em .linea { display: block; }
.vit-paso h1 em { display: block; font-size: 1.06em; letter-spacing: -.025em; line-height: .92; }
@media (min-width: 821px) {
  .portada-paso { width: min(78vw, 66rem); translate: 0 calc(-50% + 7.5rem + 2rem); }
  .portada-paso p { font-size: clamp(1.1rem, 1.35vw, 1.3rem); }
  .vitrina:not([data-paso]) .vit-escena, .vitrina[data-paso="0"] .vit-escena { z-index: 2; }
}
.linea { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .06em; margin-bottom: -.06em; }
.linea > span { display: inline-block; }
.portada-paso .acciones { margin-top: 2rem; }
.portada-paso p { max-width: 27rem; }

/* La palabra gigante detrás del stand */
.vit-fondo { position: absolute; inset: 0; z-index: 0; display: grid; place-items: center; padding-left: 44%; pointer-events: none; }
.vit-fondo span { grid-area: 1 / 1; font-family: var(--cursiva); font-style: italic; font-size: clamp(7rem, 19vw, 20rem); line-height: 1; letter-spacing: -.03em; white-space: nowrap; color: currentColor; opacity: 0; transform: translateY(8%) scale(.96); transition: opacity .9s var(--curva), transform 1.2s var(--curva); }
.vitrina:not([data-paso]) .vit-fondo span:nth-child(1), .vitrina[data-paso="0"] .vit-fondo span:nth-child(1), .vitrina[data-paso="1"] .vit-fondo span:nth-child(2), .vitrina[data-paso="2"] .vit-fondo span:nth-child(3), .vitrina[data-paso="3"] .vit-fondo span:nth-child(4), .vitrina[data-paso="4"] .vit-fondo span:nth-child(5), .vitrina[data-paso="5"] .vit-fondo span:nth-child(6) { opacity: .075; transform: none; }
.vitrina[data-paso="2"] .vit-fondo span:nth-child(3) { opacity: .11; }

/* El riel: en qué paso vas */
.vit-riel { position: absolute; left: clamp(1rem, 4vw, 2.5rem); bottom: 1.4rem; z-index: 2; display: flex; align-items: center; gap: 1rem; font: 500 .7rem/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
.riel-n { display: grid; min-width: 7.5rem; }
.riel-n b { grid-area: 1 / 1; font-weight: inherit; opacity: 0; transform: translateY(.6rem); transition: opacity .5s, transform .6s var(--curva); }
.vitrina:not([data-paso]) .riel-n b:nth-child(1), .vitrina[data-paso="0"] .riel-n b:nth-child(1), .vitrina[data-paso="1"] .riel-n b:nth-child(2), .vitrina[data-paso="2"] .riel-n b:nth-child(3), .vitrina[data-paso="3"] .riel-n b:nth-child(4), .vitrina[data-paso="4"] .riel-n b:nth-child(5), .vitrina[data-paso="5"] .riel-n b:nth-child(6) { opacity: 1; transform: none; }
.riel-l { width: clamp(5rem, 12vw, 10rem); height: 2px; background: currentColor; opacity: .9; position: relative; overflow: hidden; }
.riel-l::before { content: ""; position: absolute; inset: 0; background: currentColor; opacity: .2; }
.riel-l i { position: absolute; inset: 0; background: var(--acento); transform-origin: left; transform: scaleX(var(--p, 0)); }
.vitrina[data-paso="3"] .riel-l i, .vitrina[data-paso="4"] .riel-l i { background: var(--tinta); }
.riel-l { background: none; }
.riel-baja { opacity: .6; transition: opacity .5s; }
.vitrina[data-paso]:not([data-paso="0"]) .riel-baja { opacity: 0; }
.vit-riel { transition: opacity .6s var(--curva); }
.vitrina:not([data-paso]) .vit-riel, .vitrina[data-paso="0"] .vit-riel { opacity: 0; }

/* Entrada al cargar */
@media (prefers-reduced-motion: no-preference) {
  .js .portada-paso .mono, .js .portada-paso p, .js .portada-paso .acciones { animation: aparece 1s var(--curva) .55s backwards; }
  .js .portada-paso p { animation-delay: .7s; } .js .portada-paso .acciones { animation-delay: .85s; }
  .js .portada-paso .linea > span { animation: subeLinea 1.1s var(--curva) backwards; }
  .js .portada-paso .linea:nth-of-type(2) > span { animation-delay: .08s; }
  .js .portada-paso em .linea > span { animation-delay: .16s; }
  .js .vit-escena { animation: entraStand 1.6s var(--curva) .25s backwards; }
  .js .barra { animation: aparece 1s var(--curva) .9s backwards; }
}
@keyframes subeLinea { from { transform: translateY(105%); } }
@keyframes aparece { from { opacity: 0; transform: translateY(1rem); } }
@keyframes entraStand { from { opacity: 0; transform: translateY(14vh) scale(.9); } }

@media (max-width: 820px) {
  .vit-paso h1 { font-size: clamp(2.6rem, 13.4vw, 4rem); margin: .55rem 0 .8rem; }
  .vitrina .vit-paso h2 { font-size: clamp(2rem, 9vw, 2.6rem); }
  .vitrina .vit-paso p { font-size: 1rem; }
  .vitrina .vit-textos { min-height: 21rem; }
  .portada-paso p { font-size: .95rem; }
  .vitrina .vit-fijo { padding-top: 5.2rem; padding-bottom: 3rem; }
  .portada-paso .acciones { margin-top: 1.1rem; }
  .portada-paso .boton { font-size: 1rem; min-height: 3rem; padding: .7rem .75rem .7rem 1.25rem; }
  .portada-paso .boton i { width: 2rem; height: 2rem; }
  .vit-fondo { padding: 52% 0 0; }
  .vit-fondo span { font-size: 30vw; }
  .vit-riel { bottom: 1rem; }
  .riel-baja, .vitrina .vit-nota { display: none; }
}

/* Cinta */
.cinta { background: var(--tinta); color: var(--sal); overflow: clip; padding: clamp(1.1rem, 2.2vw, 1.8rem) 0; }
.cinta div { display: flex; align-items: center; width: max-content; animation: correr 42s linear infinite; }
.cinta:hover div { animation-play-state: paused; }
.cinta span { font-size: clamp(1.9rem, 4.6vw, 4.4rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: 1; white-space: nowrap; padding-right: .5em; }
.cinta span em { color: var(--sol); font-size: 1.05em; }
.cinta .sep { display: inline-flex; padding-right: .5em; }
.cinta .sep .pin { height: .8em; }
@keyframes correr { to { transform: translateX(-50%); } }

/* Secciones */
section.bloque { position: relative; padding: clamp(5rem, 11vw, 10rem) var(--borde); }
.cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 23rem); align-items: end; gap: 1.5rem 3rem; }
.cabeza h2 { font-size: clamp(3rem, 8.4vw, 8rem); }
.cabeza h2 em { color: var(--flamboyan); }
.cabeza p { font-size: 1.1875rem; line-height: 1.45; font-weight: 500; }
.etiqueta { display: flex; align-items: center; gap: .6rem; margin-bottom: 1.4rem; }
.etiqueta::before { content: ""; width: .55rem; height: .55rem; border-radius: 50%; background: var(--flamboyan); }

/* Aparecer al entrar en pantalla */
.js .sube { opacity: 0; transform: translateY(2.75rem); transition: opacity 1s var(--curva), transform 1.2s var(--curva); }
.js .sube.visto { opacity: 1; transform: none; }

/* Qué recibes: filas editoriales */
.filas { list-style: none; padding: 0; margin: clamp(3rem, 7vw, 6rem) 0 0; border-top: 1.5px solid var(--tinta); }
.filas li { display: grid; grid-template-columns: minmax(4rem, .5fr) minmax(0, 1.3fr) minmax(0, 1fr); gap: 1rem 2rem; align-items: baseline; padding: clamp(1.6rem, 3.4vw, 2.8rem) 0; border-bottom: 1.5px solid var(--tinta); transition: padding .6s var(--curva); }
.filas .num { font-family: var(--cursiva); font-style: italic; font-size: clamp(2.4rem, 4.6vw, 4.2rem); line-height: .8; color: var(--flamboyan); }
.filas h3 { font-size: clamp(2.2rem, 5.2vw, 4.8rem); transition: transform .6s var(--curva); }
.filas p { font-size: 1.125rem; line-height: 1.45; color: var(--gris); font-weight: 500; max-width: 26rem; }
@media (hover: hover) { .filas li:hover h3 { transform: translateX(.6rem); } }

/* Garantía */
.garantia { background: var(--flamboyan); overflow: clip; }
.garantia .caja-g { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: clamp(1.5rem, 6vw, 6rem); align-items: center; }
.sello { width: clamp(10rem, 21vw, 16rem); aspect-ratio: 1; position: relative; display: grid; place-items: center; }
.sello svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.sello .forma { fill: var(--sol); }
.sello .giro { animation: rueda 22s linear infinite; transform-origin: 50% 50%; }
.sello text { font: 500 6.6px var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--tinta); }
.sello b { position: relative; font-weight: 800; font-stretch: 74%; font-size: clamp(2.8rem, 5.6vw, 4.4rem); letter-spacing: -.05em; line-height: .8; text-align: center; }
.sello b small { display: block; font: 500 .7rem/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; margin-top: .45rem; }
@keyframes rueda { to { transform: rotate(360deg); } }
.garantia h2 { font-size: clamp(3rem, 8vw, 7.6rem); }
.garantia h2 em { color: var(--papel); }
.garantia .etiqueta::before { background: var(--tinta); }
.garantia p { margin-top: 1.4rem; max-width: 38rem; font-size: clamp(1.1rem, 1.5vw, 1.3rem); line-height: 1.45; font-weight: 500; }
.garantia .letra { margin-top: 1rem; display: inline-flex; gap: .5rem; align-items: center; }

/* Reglas */
.reglas { background: var(--tinta); color: var(--sal); }
.reglas .cabeza h2 em { color: var(--sol); }
.reglas .etiqueta::before { background: var(--sol); }
.reglas dl { margin-top: clamp(3rem, 7vw, 6rem); }
.regla { display: grid; grid-template-columns: 4.5rem minmax(0, 1.25fr) minmax(0, 1fr); gap: .75rem 1.5rem; align-items: center; padding: clamp(1.5rem, 3.2vw, 2.75rem) 0; border-top: 1.5px solid #3A342E; transition: padding .5s var(--curva), background .3s, color .3s; }
.regla:last-child { border-bottom: 1.5px solid #3A342E; }
.regla .mono { color: var(--sol); font-size: .875rem; }
.regla dt { font-size: clamp(1.9rem, 4.6vw, 4.2rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .95; }
.regla dd { font-size: 1.125rem; line-height: 1.45; color: #CFC8BC; max-width: 30rem; }
@media (hover: hover) {
  .regla:hover { background: var(--flamboyan); color: var(--tinta); padding-inline: 1.5rem; border-color: transparent; }
  .regla:hover dd, .regla:hover .mono { color: var(--tinta); }
}

/* Para quién */
.quien { overflow: clip; }
.quien p.lista { font-size: clamp(2.8rem, 9vw, 9rem); font-weight: 800; font-stretch: 80%; letter-spacing: -.045em; line-height: .95; }
.quien p.lista em { color: var(--flamboyan); font-size: 1.06em; }
.quien .nota { margin-top: clamp(2rem, 4vw, 3.5rem); max-width: 34rem; font-size: 1.25rem; line-height: 1.45; font-weight: 500; }
@media (min-width: 1100px) {
  /* la nota se acomoda al lado de «talleres.», que es la línea corta */
  .quien { display: grid; grid-template-columns: 1fr; }
  .quien p.lista { grid-area: 2 / 1; }
  .quien .nota { grid-area: 2 / 1; justify-self: end; align-self: end; margin: 0 0 .6em; max-width: 22rem; padding-left: 1.1rem; border-left: 2px solid var(--flamboyan); }
}

/* Cierre y pie: todo oscuro */
.cierre { background: var(--tinta); color: var(--sal); text-align: center; padding-bottom: clamp(4rem, 8vw, 7rem) !important; }
.cierre .etiqueta { justify-content: center; }
.cierre .etiqueta::before { background: var(--sol); }
.cierre h2 { font-size: clamp(3.6rem, 13vw, 14rem); line-height: .86; }
.cierre h2 em { color: var(--flamboyan); display: block; font-size: 1.05em; }
.cierre .acciones { justify-content: center; margin-top: clamp(2.5rem, 5vw, 4rem); }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
.cierre .acciones p { color: #B9B1A6; }
footer { background: var(--tinta); color: var(--sal); padding: 2rem var(--borde) 0; overflow: clip; }
footer .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: #8F877C; border-top: 1px solid #3A342E; padding-top: 1.5rem; }
footer .gigante { display: flex; align-items: center; gap: .08em; margin: 1.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--flamboyan); white-space: nowrap; }
footer .gigante em { color: var(--sal); letter-spacing: -.03em; }
footer .gigante .pin { height: .72em; }

/* Detalles en movimiento (solo con JS y sin movimiento reducido: la clase «vivo» la pone el script) */
.vivo .cinta div { animation: none; will-change: transform; }
.vivo .cinta span { display: inline-block; transform: skewX(var(--sesgo, 0deg)); }
.vivo .tapa { clip-path: inset(var(--ti, 0%) var(--tl, 0%) 0 var(--tl, 0%) round var(--tr, 0px)); }
.pal { display: inline-block; overflow: clip; vertical-align: top; padding: 0 .1em .14em 0; margin: 0 -.1em -.14em 0; }
.pal > span { display: inline-block; transform: translateY(108%) rotate(4deg); transform-origin: 0 100%; transition: transform 1.1s var(--curva); transition-delay: calc(var(--i, 0) * 55ms + 120ms); }
.visto .pal > span, .visto.partido .pal > span { transform: none; }
.vivo footer .gigante > * { transform: translateY(105%); transition: transform 1.3s var(--curva); }
.vivo footer .gigante > span { transition-delay: .12s; }
.vivo footer.visto .gigante > * { transform: none; }
.filas li { position: relative; }
.filas li::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1.5px; height: 1.5px; background: var(--flamboyan); transform: scaleX(0); transform-origin: 0 50%; transition: transform .8s var(--curva); }
.filas .num { display: inline-block; transition: transform .6s var(--curva); }
@media (hover: hover) {
  .filas li:hover::after { transform: scaleX(1); }
  .filas li:hover .num { transform: rotate(-8deg) scale(1.08); }
}
.cursor { position: fixed; left: 0; top: 0; z-index: 60; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; mix-blend-mode: difference; pointer-events: none; opacity: 0; transition: width .35s var(--curva), height .35s var(--curva), margin .35s var(--curva), opacity .3s; }
.cursor.ve { opacity: 1; }
.cursor.sobre { width: 64px; height: 64px; margin: -32px 0 0 -32px; }

@media (max-width: 56rem) {
  .barra nav a:not(.pastilla) { display: none; }
  .cabeza, .garantia .caja-g, .regla { grid-template-columns: 1fr; }
  .filas li { grid-template-columns: 3.2rem minmax(0, 1fr); }
  .filas p { grid-column: 2; }
}
.vit-estatico .vit-fijo { padding-top: 7rem; }
.vit-estatico .vit-fondo, .vit-estatico .vit-riel { display: none; }
@media (prefers-reduced-motion: reduce) {
  .cinta div, .sello .giro { animation: none; }
  .js .sube { opacity: 1; transform: none; }
}
</style>
</head>
<body>
<a class="salto" href="#recibes">Saltar al contenido</a>
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<header class="barra">
  <a class="logo" href="/" aria-label="ReviewsPR, inicio">${MARCA('#14110F', '#FFC400')}<span>Reviews<em>PR</em></span></a>
  <nav aria-label="Principal">
    <a href="#recibes">Qué recibes</a>
    <a href="#garantia">Garantía</a>
    <a href="#reglas">Reglas</a>
    <a class="pastilla" href="${pedido}">Quiero mi stand</a>
  </nav>
</header>

<main>
${vitrinaHTML(portada, extra, '1.34 0.2 1.04')}

<div class="cinta" aria-hidden="true"><div>${cinta}${cinta}</div></div>

  <section class="bloque" id="recibes">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Qué recibes</span>Un stand, <em>listo.</em></h2>
      <p>Lo pones al lado de la caja. Cada cliente que paga lo tiene de frente.</p>
    </div>
    <ol class="filas">
      ${RECIBES.map(([t, d], i) => `<li class="sube"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ol>
  </section>

  <section class="bloque garantia tapa" id="garantia">
    <div class="caja-g">
      <div class="sello sube" aria-hidden="true">
        <svg viewBox="0 0 100 100"><path class="forma" d="M50.00 1.00L55.06 5.08L60.90 2.23L64.93 7.34L71.26 5.85L74.05 11.73L80.55 11.69L81.96 18.04L88.31 19.45L88.27 25.95L94.15 28.74L92.66 35.07L97.77 39.10L94.92 44.94L99.00 50.00L94.92 55.06L97.77 60.90L92.66 64.93L94.15 71.26L88.27 74.05L88.31 80.55L81.96 81.96L80.55 88.31L74.05 88.27L71.26 94.15L64.93 92.66L60.90 97.77L55.06 94.92L50.00 99.00L44.94 94.92L39.10 97.77L35.07 92.66L28.74 94.15L25.95 88.27L19.45 88.31L18.04 81.96L11.69 80.55L11.73 74.05L5.85 71.26L7.34 64.93L2.23 60.90L5.08 55.06L1.00 50.00L5.08 44.94L2.23 39.10L7.34 35.07L5.85 28.74L11.73 25.95L11.69 19.45L18.04 18.04L19.45 11.69L25.95 11.73L28.74 5.85L35.07 7.34L39.10 2.23L44.94 5.08Z"/><g class="giro"><path id="aro" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" fill="none"/><text textLength="224" lengthAdjust="spacing"><textPath href="#aro" textLength="224">Si no funciona, es gratis · Garantía ·</textPath></text></g></svg>
        <b>14<small>días</small></b>
      </div>
      <div class="sube">
        <span class="mono etiqueta">Garantía</span>
        <h2>Si no funciona, <em>es gratis.</em></h2>
        <p>Si en los 14 días después de que te llegue no tienes ni una reseña nueva en Google, te devolvemos tu dinero. Lo miramos nosotros en tu Google. Y te quedas el stand.</p>
      </div>
    </div>
  </section>

  <section class="bloque reglas tapa" id="reglas">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Nuestras reglas</span>Reseñas reales, <em>hechas bien.</em></h2>
      <p>Seguimos las reglas de Google. Así tus reseñas se quedan publicadas.</p>
    </div>
    <dl>
      ${REGLAS.map(([t, d], i) => `<div class="regla sube"><span class="mono">0${i + 1}</span><dt>${t}</dt><dd>${d}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="bloque quien">
    <span class="mono etiqueta">Para quién</span>
    <p class="lista sube">Restaurantes, <em>cafés,</em> salones, <em>barberías,</em> talleres.</p>
    <p class="nota sube">Si tu cliente llega al counter, el stand es para tu negocio.</p>
  </section>

  <section class="bloque cierre oscuro tapa" id="pedir">
    <span class="mono etiqueta">Stand ReviewsPR</span>
    <h2 class="sube">Que Google <em>lo sepa.</em></h2>
    <div class="acciones sube">
      <a class="boton" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a>
      <p>Pago único · Envío incluido · Garantía de 14 días</p>
    </div>
  </section>
</main>

<footer class="oscuro revela">
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <span>Hecho por Estable Studio</span>
  </div>
  <div class="gigante" aria-hidden="true">${MARCA('#FF4A1C')}<span>Reviews<em>PR</em></span></div>
</footer>

<script>${VITRINA_JS}</script>
<script>
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // La barra se vuelve vidrio al bajar.
  var barra = document.querySelector('.barra');
  // y toma el color de lo que tiene debajo (en la vitrina, el del paso).
  var vit = document.getElementById('vitrina'), aviso = document.querySelector('.aviso');
  var TONOS = { 2: [20, 17, 15], 3: [255, 74, 28], 4: [255, 196, 0] };
  var pend = false;
  var tono = function () {
    pend = false;
    barra.classList.toggle('vidrio', scrollY > 30);
    if (aviso) barra.style.top = Math.max(0, aviso.offsetHeight - scrollY) + 'px';
    var y = barra.offsetHeight + 2, el = document.elementFromPoint(innerWidth / 2, y), rgb = null;
    if (el && vit && vit.contains(el)) rgb = TONOS[vit.dataset.paso] || [244, 239, 230];
    for (var n = el; !rgb && n && n !== document.documentElement; n = n.parentElement) {
      var m = getComputedStyle(n).backgroundColor.match(/[\\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) rgb = [+m[0], +m[1], +m[2]];
    }
    rgb = rgb || [244, 239, 230];
    barra.style.setProperty('--barra-fondo', 'rgba(' + rgb.join(',') + ',.8)');
    var luz = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
    barra.classList.toggle('clara', luz < 0.35);
    barra.classList.toggle('flam', rgb[0] > 240 && rgb[1] < 120);
  };
  var pide = function () { if (!pend) { pend = true; requestAnimationFrame(tono); } };
  addEventListener('scroll', pide, { passive: true }); tono();
  if (vit && 'MutationObserver' in window) new MutationObserver(pide).observe(vit, { attributes: true, attributeFilter: ['data-paso'] });
  if (!quieto) {
    document.documentElement.classList.add('vivo');
    // Titulares palabra por palabra: cada palabra sube desde su propia máscara.
    document.querySelectorAll('.bloque h2, .quien p.lista').forEach(function (h) {
      var i = 0;
      var parte = function (n) {
        Array.prototype.slice.call(n.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var f = document.createDocumentFragment();
            c.textContent.split(/(\\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
              var a = document.createElement('span'), b = document.createElement('span');
              a.className = 'pal'; b.textContent = w; b.style.setProperty('--i', i++); a.appendChild(b); f.appendChild(a);
            });
            n.replaceChild(f, c);
          } else if (c.nodeType === 1 && !c.classList.contains('etiqueta')) parte(c);
        });
      };
      parte(h); h.classList.add('partido');
      if (!h.closest('.sube') && !h.classList.contains('sube')) h.classList.add('sube');
    });
    // La cinta corre sola y se acelera y se inclina con la velocidad del scroll.
    var cinta = document.querySelector('.cinta'), tira = cinta && cinta.firstElementChild;
    var cx = 0, ultY = scrollY, vel = 0, sesgo = 0, vista = true;
    if (cinta && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { vista = es[0].isIntersecting; }).observe(cinta);
    // Las secciones de color se abren como una tarjeta que llena la pantalla.
    var tapas = document.querySelectorAll('.tapa');
    var ciclo = function () {
      var dy = scrollY - ultY; ultY = scrollY;
      vel += (dy - vel) * 0.12;
      if (tira && vista) {
        cx -= 1.1 + Math.min(18, Math.abs(vel) * 0.45);
        var mitad = tira.scrollWidth / 2; if (-cx >= mitad) cx += mitad;
        sesgo += (Math.max(-10, Math.min(10, -vel * 0.35)) - sesgo) * 0.15;
        tira.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,0,0)';
        tira.style.setProperty('--sesgo', sesgo.toFixed(2) + 'deg');
      }
      tapas.forEach(function (t) {
        var r = t.getBoundingClientRect();
        if (r.top > innerHeight || r.bottom < 0) return;
        var k = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * 0.75)));
        var e = 1 - k; e = e * e * (3 - 2 * e);
        t.style.setProperty('--tl', (e * 5).toFixed(2) + '%');
        t.style.setProperty('--ti', (e * 4).toFixed(2) + '%');
        t.style.setProperty('--tr', (e * 48).toFixed(1) + 'px');
      });
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
    // Cursor: un punto que invierte el color y crece sobre lo que se puede tocar.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var cur = document.createElement('div'); cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true'); document.body.appendChild(cur);
      var mx = -100, my = -100, kx = -100, ky = -100;
      addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY; cur.classList.add('ve');
        cur.classList.toggle('sobre', !!(e.target.closest && e.target.closest('a, button, .regla, .filas li')));
      }, { passive: true });
      document.addEventListener('pointerleave', function () { cur.classList.remove('ve'); });
      (function sigue() { kx += (mx - kx) * 0.22; ky += (my - ky) * 0.22; cur.style.transform = 'translate3d(' + kx.toFixed(1) + 'px,' + ky.toFixed(1) + 'px,0)'; requestAnimationFrame(sigue); })();
    }
  }
  // Lo que sube al entrar en pantalla.
  var subes = document.querySelectorAll('.sube, .revela');
  if (!quieto && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    subes.forEach(function (s) { io.observe(s); });
  } else subes.forEach(function (s) { s.classList.add('visto'); });
  // Botones con imán.
  if (!quieto && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.boton').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }
  // Los enlaces internos bajan suave (respetando movimiento reducido).
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var d = document.querySelector(a.getAttribute('href'));
      if (!d) return; e.preventDefault();
      d.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
      if (d.id) history.replaceState(null, '', '#' + d.id);
    });
  });
})();
</script>
</body>
</html>`;
}
