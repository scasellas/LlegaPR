// ReviewsPR: la página principal. Todo gira alrededor del Stand ReviewsPR, en 3D.

import { VITRINA_CSS, VITRINA_JS, vitrinaHTML } from './vitrina.js';

// Adónde va el botón "Quiero mi stand": la página de orden (el checkout).
// PENDIENTE: poner aquí el enlace antes de publicar. Mientras, el botón baja al final de la página.
export const PEDIDO = '';

export const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// La marca: un pin de mapa con el toque (las ondas del chip) adentro. Ver docs/marca/logo/.
export const MARCA = (color = 'currentColor', ondas = '#FFC400') =>
  `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="${color}" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="${ondas}"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="${ondas}" stroke-width="2.1" stroke-linecap="round"/></svg>`;

export const ICONO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -1 32 32"><path fill="#FF4A1C" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`
)}`;

const RECIBES = [
  ['El stand', 'PVC blanco de 4 mm, 7 × 10 cm, con chip y código QR. Se sostiene solo, donde cobras.'],
  ['Ya programado', 'Antes de salir lo enlazamos con la página de reseñas de tu negocio en Google. Lo sacas de la caja y funciona.'],
  ['Envío incluido', 'Te llega a tu negocio, en cualquier pueblo de Puerto Rico. Pagas una vez y es tuyo.'],
];

const REGLAS = [
  ['A todos por igual', 'El stand está a la vista de cada cliente. No escogemos a quién se le pide y no escondemos las reseñas malas.'],
  ['Directo a Google', 'No hay una pantalla antes que pregunte si te fue bien o mal. Eso se llama filtrar reseñas, y Google no lo permite.'],
  ['Sin premios por reseñas', 'Nada de descuentos ni regalos a cambio. Google tampoco lo permite, y puede borrar las reseñas que lleguen así.'],
];

// Lo que se ve detrás del stand en cada paso de la vitrina.
const FONDOS = ['Reseñas', 'Firme', 'Chip', 'Toca', 'Publica', 'Escanea'];
const RIEL = ['El stand', 'Forma', 'Chip', 'Toque', 'Reseña', 'QR'];

// Ruido fino para que el color no se vea plano.
const GRANO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="r"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#r)"/></svg>')}`;

const linea = (t) => `<span class="linea"><span>${t}</span></span>`;

// Un QR de adorno (no se puede escanear): tres esquinas y puntos fijos, siempre iguales.
const QR_ADORNO = (() => {
  const n = 25, celdas = []; let x = 7;
  const esquina = (i, j) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => i >= a && i < a + 7 && j >= b && j < b + 7);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    x = (x * 1103515245 + 12345) % 2147483648;
    if (!esquina(i, j) && x / 2147483648 < 0.48) celdas.push(`M${i} ${j}h1v1h-1z`);
  }
  const ojo = (a, b) => `M${a} ${b}h7v7h-7zM${a + 1} ${b + 1}v5h5v-5zM${a + 2} ${b + 2}h3v3h-3z`;
  return `<svg viewBox="-1 -1 27 27" aria-hidden="true"><path fill-rule="evenodd" d="${ojo(0, 0)}${ojo(n - 7, 0)}${ojo(0, n - 7)}${celdas.join('')}"/></svg>`;
})();

// Qué recibes, en tarjetas (bento): cada una con su dibujito, todo con CSS y SVG.
const BENTO = (MARCA) => `
    <div class="bento">
      <article class="bt bt-stand sube">
        <div class="bt-txt"><h3>Se sostiene solo, donde cobras.</h3><p>Cabe al lado de la máquina de tarjetas sin estorbar, de frente a quien está pagando.</p></div>
        <ul class="specs" aria-label="Medidas"><li>7 × 10 cm</li><li>PVC blanco · 4 mm</li><li>Chip + QR</li></ul>
        <div class="mini" aria-hidden="true"><div class="mini-cara"><i class="d1"></i><i class="d2"></i><i class="d3"></i><i class="d4"></i><b class="g"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></b><small>Reseñas <span>★★★★★</span></small><div class="mini-qr">${QR_ADORNO}</div><div class="franja"></div></div><div class="mini-base"></div></div>
      </article>
      <article class="bt bt-chip oscuro sube">
        <div class="ondas" aria-hidden="true"><i></i><i></i><i></i><span>${MARCA('#FFC400', '#14110F')}</span></div>
        <div class="bt-txt"><h3>Acercan el celular y se abre.</h3></div>
      </article>
      <article class="bt bt-qr sube">
        <div class="qr-grande" aria-hidden="true">${QR_ADORNO}</div>
        <div class="bt-txt"><h3>¿Sin chip? La cámara.</h3></div>
      </article>
      <article class="bt bt-prog sube">
        <div class="bt-txt"><h3>Lo sacas de la caja y funciona.</h3><p>Antes de salir lo enlazamos con la página de reseñas de tu negocio en Google. No tienes que configurar nada. Solo necesitas tu perfil de negocio en Google.</p></div>
        <div class="enlace" aria-hidden="true"><span class="pildora">${MARCA('#14110F', '#FFC400')} Stand</span><span class="raya"></span><span class="pildora blanca"><b class="g4"><i></i><i></i><i></i><i></i></b>Tu página de reseñas <em>✓</em></span></div>
      </article>
      <article class="bt bt-envio sube">
        
        <p class="grande">Cualquiera de los 78 pueblos.</p>
        <p>${RECIBES[2][1]}</p>
      </article>
      <article class="bt bt-app oscuro sube">
        
        <p class="grande">Ni la tuya, ni la de tu cliente.</p>
        <p>Abre la página de reseñas de Google en el navegador del celular.</p>
      </article>
      <a class="bt bt-gar sube" href="#garantia">
        
        <p class="grande"><b>14</b> días.</p>
        <p>Si no llega ni una reseña nueva, te devolvemos el dinero. <span class="ver">Cómo funciona →</span></p>
      </a>
    </div>`;

export function paginaPrincipal(aviso = '') {
  const pedido = escapar(PEDIDO || '#pedir');
  const cinta = ['Que Google lo sepa', 'Acerca el celular y ya', 'Para negocios en Puerto Rico', 'A todos igual', 'Reseñas reales']
    .map((t, i) => `<span>${i % 2 ? `<em>${t}</em>` : t}</span><span class="sep">${MARCA('#FF4A1C', '#14110F')}</span>`).join('');
  const cinta2 = ['Restaurantes', 'Cafés', 'Salones', 'Barberías', 'Talleres', 'Panaderías']
    .map((t, i) => `<span>${i % 2 ? `<em>${t}</em>` : t}</span><span class="sep">${MARCA('#14110F', '#FFC400')}</span>`).join('');
  const portada = `<div class="vit-paso activo portada-paso">
          <span class="mono">Stand ReviewsPR · para tu counter</span>
          <h1>${linea('Más reseñas')} ${linea('en Google,')} <em>${linea('sin pedirlas tú.')}</em></h1>
          <p>Un stand con chip y QR. Tu cliente acerca el celular y se abre tu página de reseñas. Si en 14 días no llega ni una nueva, te devolvemos el dinero.</p>
          <div class="acciones"><a class="boton" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a><a class="ver-mas" href="#razon"><span class="vm-ver">Ver por qué funciona</span><span class="vm-q">Por qué funciona</span> <span aria-hidden="true">↓</span></a></div>
        </div>`;
  const extra = `
      <div class="stickers" aria-hidden="true">
        <span class="sk sk-1">Chip <i>+</i> QR</span>
        <span class="sk sk-2">Sin app</span>
        <span class="sk sk-3"><b>14</b>días de<br>garantía</span>
      </div>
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
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&text=GoogleRese%C3%B1asD%C3%A9jnoutrcTOE" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js');</script>
<style>
:root {
  --flamboyan: #FF4A1C;
  --flamboyan-osc: #B8300F; --flamboyan-tx: #E03C0E;
  --tinta: #14110F;
  --sal: #F4EFE6;
  --sol: #FFC400;
  --papel: #FFFFFF;
  --gris: #5E574F;
  --linea: #D9D0C2;
  --superficie: #E9E2D6; --linea-osc: #3A342E; --texto-osc: #CFC8BC; --tenue-osc: #B9B1A6; --pie-osc: #8F877C;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --texto: var(--titular);
  --borde: clamp(1.25rem, 4vw, 3.5rem);
  --curva: cubic-bezier(.16, 1, .3, 1);
}
* { box-sizing: border-box; }
html { color-scheme: light; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); font-variation-settings: "wdth" 100; overflow-x: clip; -webkit-font-smoothing: antialiased; }
body::after { content: ""; position: fixed; inset: 0; z-index: 50; pointer-events: none; background: url("${GRANO}"); opacity: .09; mix-blend-mode: multiply; }
h1, h2, h3, p, ol, dl, dd { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .92; text-wrap: pretty; }
em { font-style: normal; }
a { color: inherit; }
::selection { background: var(--sol); color: var(--tinta); }
:focus-visible { outline: 3px solid var(--flamboyan-osc); outline-offset: 4px; border-radius: 4px; }
.oscuro :focus-visible, .frenos :focus-visible, footer :focus-visible { outline-color: var(--sol); }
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
.logo em { color: var(--flamboyan-tx); }
/* "PR" como en docs/marca/logo: Instrument Serif Italic */
.logo em, footer .gigante em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; font-stretch: normal; letter-spacing: -.01em; }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); }
.barra nav a { text-decoration: none; font-weight: 600; }
.barra nav a:not(.pastilla) { position: relative; }
.barra nav a:not(.pastilla)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -.2rem; height: 2px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .16s var(--curva); }
.barra nav a:not(.pastilla):hover::after { transform: scaleX(1); transform-origin: left; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .65rem 1.15rem; border-radius: 99px; transition: background .15s, color .15s, transform .15s var(--curva); }
.boton:active, .pastilla:active { transform: scale(.96); }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); }

/* Botón: con imán (JS) y flecha que gira */
.boton { position: relative; display: inline-flex; align-items: center; gap: .9rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 700; font-size: clamp(1.05rem, 1.4vw, 1.25rem); padding: .95rem 1rem .95rem 1.6rem; min-height: 3.5rem; border-radius: 99px; isolation: isolate; overflow: hidden; transition: transform .15s var(--curva), color .15s; }
.boton::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--tinta); border-radius: inherit; transform: translateY(101%); transition: transform .16s var(--curva); }
.boton:hover { color: var(--sal); }
.boton:hover::before { transform: none; }
.boton i { display: grid; place-items: center; width: 2.3rem; height: 2.3rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; font-size: 1.15rem; transition: transform .16s var(--curva), background .15s, color .15s; }
.boton:hover i { transform: rotate(-45deg); background: var(--sol); color: var(--tinta); }
.oscuro .boton:hover::before { background: var(--sal); }
.oscuro .boton:hover { color: var(--tinta); }

/* ---------- La vitrina es la portada ---------- */
${VITRINA_CSS}
.vitrina { --fondo: var(--sal); --tx-v: var(--tinta); --acento: var(--flamboyan-tx); --acento-mono: var(--flamboyan-osc); background: var(--fondo); color: var(--tx-v); transition: background-color .9s var(--curva), color .9s var(--curva); }
.vitrina[data-paso="2"] { --fondo: var(--tinta); --tx-v: var(--sal); --acento: var(--sol); --acento-mono: var(--sol); }
.vitrina[data-paso="3"] { --fondo: var(--flamboyan); --tx-v: var(--tinta); --acento: var(--papel); --acento-mono: var(--tinta); }
.vitrina[data-paso="4"] { --fondo: var(--sol); --tx-v: var(--tinta); --acento: #B8300F; --acento-mono: var(--tinta); }
@media (min-width: 821px) { .vitrina .vit-fijo { max-width: 84rem; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); } }
.vitrina .vit-textos, .vitrina .vit-escena { z-index: 1; }
.vitrina .vit-paso .mono { color: var(--acento-mono); transition: color .9s; }
.vitrina .vit-paso h2 { font-size: clamp(2.6rem, 5.4vw, 5rem); }
.vitrina .vit-paso h2 em, .vitrina .vit-paso h1 em { color: var(--acento); transition: color .9s; }
.vitrina .vit-paso p { color: inherit; opacity: .78; font-size: clamp(1.05rem, 1.4vw, 1.2rem); line-height: 1.45; }
.vitrina .vit-puntos { display: none; }
.vitrina .vit-nota { color: inherit; opacity: .8; }
.vitrina[data-paso="2"] .vit-sombra { opacity: .25; }
.vit-paso h1 { font-size: clamp(3rem, min(8.4vw, 13vh), 10.5rem); line-height: .86; letter-spacing: -.055em; margin: 1rem 0 1.6rem; }
.vit-paso h1 .linea { display: block; white-space: nowrap; }
.vit-paso h1 em .linea { display: block; }
.vit-paso h1 em { display: block; }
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
.vit-fondo span { grid-area: 1 / 1; font-weight: 800; font-stretch: 82%; font-size: clamp(7rem, 19vw, 20rem); line-height: 1; letter-spacing: -.05em; white-space: nowrap; color: currentColor; opacity: 0; transform: translateY(8%) scale(.96); transition: opacity .9s var(--curva), transform 1.2s var(--curva); }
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
  .portada-paso .acciones { margin-top: 1.1rem; flex-wrap: nowrap; gap: .9rem; }
  .ver-mas { font-size: .95rem; white-space: nowrap; }
  .boton { font-size: 1rem; min-height: 3rem; padding: .7rem .75rem .7rem 1.25rem; }
  .boton i { width: 2rem; height: 2rem; }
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
.cinta span em { color: var(--sol); }
.cinta .sep { display: inline-flex; padding-right: .5em; }
.cinta .sep .pin { height: .8em; }
@keyframes correr { to { transform: translateX(-50%); } }
/* Dos cintas cruzadas, como cinta adhesiva sobre la página */
.cintas { position: relative; overflow: clip; padding: clamp(4rem, 8vw, 7.5rem) 0; }
.cintas .cinta { position: relative; z-index: 1; width: 112%; margin-left: -6%; transform: rotate(-4.2deg); }
.cintas .cinta.atras { position: absolute; z-index: 0; top: 50%; left: -6%; margin: 0; translate: 0 -50%; transform: rotate(3.6deg); background: var(--sol); color: var(--tinta); box-shadow: none; }
.cinta.atras span em { color: var(--flamboyan-osc); }
.cinta.atras div { animation-direction: reverse; }

/* Stickers sobre el stand en la portada */
.stickers { position: absolute; inset: 0; z-index: 3; pointer-events: none; transition: opacity .5s var(--curva), transform .7s var(--curva); }
.vitrina[data-paso]:not([data-paso="0"]) .stickers { opacity: 0; transform: scale(.9); }
.sk { position: absolute; display: inline-flex; align-items: center; gap: .3em; font-weight: 800; font-stretch: 82%; letter-spacing: -.02em; font-size: clamp(1rem, 1.5vw, 1.35rem); line-height: 1; padding: .7em 1.05em; border-radius: 99px; box-shadow: 0 14px 30px -12px rgba(20,17,15,.45), inset 0 0 0 1.5px rgba(20,17,15,.08); animation: flota 5s ease-in-out infinite; }
.sk i { font-style: normal; }
.sk-1 { background: var(--sol); color: var(--tinta); left: 54%; top: 27%; rotate: -9deg; }
.sk-2 { background: var(--tinta); color: var(--sal); left: 86%; top: 15%; rotate: 8deg; animation-delay: -1.7s; }
.sk-3 { background: var(--flamboyan); color: var(--tinta); left: 60%; top: 70%; rotate: -4deg; width: 7.2em; height: 7.2em; border-radius: 50%; flex-direction: column; justify-content: center; text-align: center; font-size: clamp(.8rem, 1vw, .95rem); line-height: 1.05; padding: 0; animation-delay: -3.1s; }
.sk-3 b { font-size: 2.6em; letter-spacing: -.05em; line-height: .85; }
@keyframes flota { 50% { transform: translateY(-10px); } }
@media (max-width: 820px) {
  .sk { font-size: .85rem; }
  .sk-1 { left: 4%; top: 71%; }
  .sk-2 { left: auto; right: 4%; top: 75%; }
  .sk-3 { display: none; }
}

/* Bento: qué recibes */
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: clamp(.75rem, 1.2vw, 1rem); margin-top: clamp(3rem, 6vw, 5rem); }
.bt { position: relative; overflow: clip; border-radius: clamp(1.4rem, 2.2vw, 2rem); padding: clamp(1.4rem, 2.4vw, 2.2rem); background: var(--superficie); color: var(--tinta); display: flex; flex-direction: column; gap: .9rem; text-decoration: none; transition: transform .16s var(--curva); }
.bt .mono { font-size: .75rem; }
.bt h3 { font-size: clamp(1.8rem, 2.9vw, 2.9rem); line-height: .95; letter-spacing: -.035em; }
.bt p { font-size: 1.02rem; line-height: 1.45; font-weight: 500; max-width: 30rem; }
.bt .grande { font-size: clamp(2rem, 3.2vw, 3.2rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.04em; line-height: .95; margin-top: auto; }
.bt.oscuro { background: var(--tinta); color: var(--sal); }
@media (hover: hover) { a.bt:hover { transform: translateY(-3px); } }
.bt-stand { grid-column: span 7; grid-row: span 2; min-height: 34rem; }
.bt-stand h3 em { color: var(--flamboyan-tx); }
.bt-chip, .bt-qr { grid-column: span 5; min-height: 16.5rem; }
.bt-chip h3 em { color: var(--sol); }
.bt-qr { background: var(--sol); }
.bt-qr h3 em { color: var(--flamboyan-osc); }
.bt-prog { grid-column: span 12; background: var(--flamboyan); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 2rem; }
.bt-prog h3 em { color: var(--papel); }
.bt-envio, .bt-app, .bt-gar { grid-column: span 4; min-height: 19rem; }
.bt-envio { background: var(--papel); }
.bt-envio .grande em { color: var(--flamboyan-tx); }
.bt-app .grande em { color: var(--sol); }
.bt-app p:last-child { color: var(--texto-osc); }
.bt-gar { background: transparent; box-shadow: inset 0 0 0 1.5px var(--tinta); }
.bt-gar .grande b { font-size: 1.9em; letter-spacing: -.06em; line-height: .8; color: var(--flamboyan-tx); }
.bt-gar .ver { display: block; margin-top: .6rem; font-weight: 700; text-decoration: underline; text-underline-offset: .2em; }
.specs { list-style: none; padding: 0; margin: auto 0 0; display: flex; flex-wrap: wrap; gap: .45rem; position: relative; z-index: 1; max-width: 60%; }
.specs li { font: 500 .72rem/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; padding: .6rem .85rem; border-radius: 99px; box-shadow: inset 0 0 0 1.5px rgba(20,17,15,.25); }
.bt-txt { display: grid; gap: .8rem; position: relative; z-index: 1; }
.bt-chip .bt-txt, .bt-qr .bt-txt { margin-top: auto; }
/* mini stand */
.mini { position: absolute; right: clamp(1.5rem, 5%, 4rem); bottom: -1rem; width: min(46%, 17rem); perspective: 900px; }
.mini-cara { position: relative; aspect-ratio: 275 / 400; background: #fff; border-radius: 6px 6px 2px 2px; transform: rotateY(-22deg) rotateX(6deg) rotateZ(2deg); transform-origin: 50% 100%; box-shadow: 18px 24px 40px -14px rgba(20,17,15,.35); font-family: "Poppins", var(--texto); overflow: hidden; transition: transform 1s var(--curva); }
@media (hover: hover) { .bt-stand:hover .mini-cara { transform: rotateY(-8deg) rotateX(3deg); } }
.mini-cara i { position: absolute; border-radius: 50%; }
.mini-cara .d1 { width: 22%; aspect-ratio: 1; background: #EA4335; left: 6%; top: 6%; }
.mini-cara .d2 { width: 14%; aspect-ratio: 1; background: #34A853; left: 34%; top: 2%; }
.mini-cara .d3 { width: 30%; aspect-ratio: 1; background: #4285F4; right: 8%; top: 4%; }
.mini-cara .d4 { width: 11%; aspect-ratio: 1; background: #FBBC05; left: 22%; top: 25%; }
.mini-cara .g { position: absolute; left: 0; right: 0; top: 36%; text-align: center; font-weight: 600; font-size: clamp(1.4rem, 2.6vw, 2.3rem); letter-spacing: -.03em; }
.mini-cara .g span:nth-child(1), .mini-cara .g span:nth-child(4) { color: #4285F4; } .mini-cara .g span:nth-child(2), .mini-cara .g span:nth-child(6) { color: #EA4335; } .mini-cara .g span:nth-child(3) { color: #FBBC05; } .mini-cara .g span:nth-child(5) { color: #34A853; }
.mini-cara small { position: absolute; left: 0; right: 0; top: 50%; text-align: center; font-size: clamp(.6rem, .9vw, .8rem); font-weight: 500; color: #5f6368; }
.mini-cara small span { color: #FBBC05; letter-spacing: .05em; }
.mini-qr { position: absolute; right: 10%; bottom: 13%; width: 30%; }
.mini-qr svg, .qr-grande svg { display: block; width: 100%; fill: currentColor; }
.mini-cara .franja { position: absolute; left: 0; right: 0; bottom: 4%; height: 2.5%; background: linear-gradient(90deg, #4285F4 0 25%, #EA4335 0 50%, #FBBC05 0 75%, #34A853 0); }
.mini-base { height: 1.6rem; margin: -.4rem -8% 0; background: linear-gradient(#fff, #E4DCCF); border-radius: 4px; transform: perspective(500px) rotateX(55deg); box-shadow: 0 20px 30px -10px rgba(20,17,15,.3); }
/* ondas del chip */
.ondas { position: absolute; right: 1.5rem; top: 1.5rem; width: 8rem; height: 8rem; display: grid; place-items: center; }
.ondas span { position: relative; z-index: 1; width: 2.6rem; }
.ondas span .pin { width: 100%; height: auto; }
.ondas i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--sol); animation: onda 2.4s ease-out infinite; opacity: 0; }
.ondas i:nth-child(2) { animation-delay: .8s; } .ondas i:nth-child(3) { animation-delay: 1.6s; }
@keyframes onda { 0% { transform: scale(.3); opacity: .9; } 100% { transform: scale(1.25); opacity: 0; } }
.qr-grande { position: absolute; right: 1.4rem; top: 1.4rem; width: 7.5rem; color: var(--tinta); transform: rotate(6deg); transition: transform .8s var(--curva); }
@media (hover: hover) { .bt-qr:hover .qr-grande { transform: rotate(-4deg) scale(1.06); } }
/* stand → página de reseñas */
.enlace { display: flex; align-items: center; gap: .8rem; justify-self: end; }
.pildora { display: inline-flex; align-items: center; gap: .55rem; padding: .8rem 1.1rem; border-radius: 99px; background: var(--tinta); color: var(--sal); font-weight: 700; white-space: nowrap; }
.pildora .pin { height: 1.3rem; }
.pildora.blanca { background: var(--papel); color: var(--tinta); }
.pildora em { font-style: normal; display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 50%; background: #1e8e3e; color: #fff; font-size: .8rem; }
.g4 { display: grid; grid-template-columns: repeat(2, .5rem); gap: 2px; }
.g4 i { width: .5rem; height: .5rem; border-radius: 50%; } .g4 i:nth-child(1) { background: #4285F4; } .g4 i:nth-child(2) { background: #EA4335; } .g4 i:nth-child(3) { background: #FBBC05; } .g4 i:nth-child(4) { background: #34A853; }
.raya { width: clamp(2rem, 6vw, 5rem); height: 2px; background: repeating-linear-gradient(90deg, var(--tinta) 0 6px, transparent 6px 11px); background-size: 22px 2px; animation: raya 1s linear infinite; }
@keyframes raya { to { background-position: 22px 0; } }
@keyframes raya-v { to { background-position: 0 18px; } }
@media (max-width: 900px) {
  .bento { grid-template-columns: minmax(0, 1fr); }
  .bt-stand, .bt-chip, .bt-qr, .bt-prog, .bt-envio, .bt-app, .bt-gar { grid-column: auto; grid-row: auto; }
  .bt-stand .mini { width: 55%; left: 50%; right: auto; translate: -50% 0; }
  .specs { max-width: none; margin: 0; }
  .bt-stand { min-height: 38rem; }
  .bt-prog { grid-template-columns: minmax(0, 1fr); }
  .enlace { justify-self: start; flex-direction: column; align-items: flex-start; gap: .5rem; }
  .raya { width: 2px; height: 1.6rem; margin-left: 1.6rem; background: repeating-linear-gradient(180deg, var(--tinta) 0 5px, transparent 5px 9px); background-size: 2px 18px; animation-name: raya-v; }
  .cintas { padding: 3.4rem 0; }
  .cintas .cinta { transform: rotate(-6deg); }
  .cintas .cinta.atras { transform: rotate(5deg); }
  .bt-chip, .bt-qr, .bt-envio, .bt-app, .bt-gar { min-height: 15rem; }
}

/* Secciones */
section.bloque { position: relative; padding: clamp(5rem, 11vw, 10rem) var(--borde); }
.cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 23rem); align-items: start; gap: 1.5rem 3rem; }
.cabeza h2 { font-size: clamp(3rem, 8.4vw, 8rem); }
.cabeza h2 em { color: var(--flamboyan-tx); }
.cabeza p { font-size: 1.1875rem; line-height: 1.45; font-weight: 500; }
.etiqueta { display: flex; align-items: center; gap: .6rem; margin-bottom: 1.4rem; }
.etiqueta::before { content: ""; width: .55rem; height: .55rem; border-radius: 50%; background: var(--flamboyan); }

/* Aparecer al entrar en pantalla */
.js .js .sube.visto { opacity: 1; transform: none; }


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
.plazo { list-style: none; padding: 0; margin: clamp(3.5rem, 7vw, 6rem) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem clamp(1rem, 3vw, 3rem); position: relative; }
.plazo::before, .plazo::after { content: ""; position: absolute; left: .6rem; right: 0; top: .6rem; height: 2px; background: rgba(20,17,15,.25); }
.plazo::after { background: var(--tinta); transform: scaleX(0); transform-origin: 0 50%; transition: transform 2.2s var(--curva) .3s; }
.plazo.visto::after { transform: scaleX(1); }
.plazo li { position: relative; padding-top: 2.4rem; display: grid; gap: .5rem; align-content: start; }
.plazo li::before { content: ""; position: absolute; left: 0; top: 0; width: 1.2rem; height: 1.2rem; border-radius: 50%; background: var(--flamboyan); box-shadow: inset 0 0 0 2px var(--tinta); transition: background .4s; }
.plazo.visto li::before { background: var(--tinta); }
.plazo.visto li:nth-child(1)::before { transition-delay: .3s; } .plazo.visto li:nth-child(2)::before { transition-delay: 1.2s; }
.plazo.visto li:nth-child(3)::before { background: var(--sol); width: 1.6rem; height: 1.6rem; top: -.2rem; left: -.2rem; transition-delay: 2.1s; }
.plazo .mono { font-size: .75rem; }
.plazo b { font-size: clamp(1.4rem, 2.2vw, 2rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.03em; line-height: 1; }
.garantia .plazo p { margin: 0; font-size: 1rem; max-width: 22rem; }
@media (max-width: 56rem) {
  .plazo { grid-template-columns: minmax(0, 1fr); padding-left: 2.4rem; gap: 2rem; }
  .plazo::before, .plazo::after { left: .55rem; right: auto; top: .6rem; bottom: 0; width: 2px; height: auto; transform-origin: 50% 0; }
  .plazo::after { transform: scaleY(0); } .plazo.visto::after { transform: scaleY(1); }
  .plazo li { padding-top: 0; }
  .plazo li::before { left: -2.4rem; }
  .plazo.visto li:nth-child(3)::before { left: -2.6rem; }
}
.garantia .letra { margin-top: 1rem; display: inline-flex; gap: .5rem; align-items: center; }

/* Reglas */
.reglas { background: var(--tinta); color: var(--sal); }
.reglas .cabeza h2 em { color: var(--sol); }
.reglas .etiqueta::before { background: var(--sol); }
.reglas dl { margin-top: clamp(3rem, 7vw, 6rem); }
.regla { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: .75rem 1.5rem; align-items: center; padding: clamp(1.5rem, 3.2vw, 2.75rem) 0; border-top: 1.5px solid var(--linea-osc); }
.regla:last-child { border-bottom: 1.5px solid var(--linea-osc); }
.regla .mono { color: var(--sol); font-size: .875rem; }
.regla dt { font-size: clamp(1.9rem, 4.6vw, 4.2rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: .95; }
.regla dd { font-size: 1.125rem; line-height: 1.45; color: var(--texto-osc); max-width: 30rem; }

/* Para quién */
.quien { overflow: clip; }
.quien p.lista { font-size: clamp(2.8rem, 9vw, 9rem); font-weight: 800; font-stretch: 80%; letter-spacing: -.045em; line-height: .95; }
.quien p.lista em { color: var(--flamboyan-tx); }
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
.cierre h2 em { color: var(--flamboyan-tx); display: block; margin-top: .06em; }
.cierre .acciones { justify-content: center; margin-top: clamp(2.5rem, 5vw, 4rem); }
.pedido { max-width: 34rem; margin: clamp(2.5rem, 5vw, 4rem) auto 0; text-align: left; background: var(--sal); color: var(--tinta); border-radius: clamp(1.4rem, 2.2vw, 2rem); padding: clamp(1.4rem, 3vw, 2.2rem); display: grid; gap: 1rem; }
.pedido-cab { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.pedido-cab b { font-size: clamp(1.6rem, 2.6vw, 2.2rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; }
.pedido .demo { font: 500 .68rem/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; padding: .5rem .7rem; border-radius: 99px; background: var(--sol); white-space: nowrap; }
.pedido .campo { display: grid; gap: .35rem; font-weight: 700; font-size: .95rem; }
.pedido .campo small { font-weight: 500; color: var(--gris); font-size: .85rem; }
.pedido input[type=text], .pedido input[type=email] { font: inherit; font-weight: 500; padding: .9rem 1rem; border: 1.5px solid #CFC6B8; border-radius: .9rem; background: var(--papel); color: var(--tinta); min-height: 3.2rem; }
.oscuro .pedido :focus-visible { outline-color: var(--flamboyan-osc); }
.pedido input:not([type="checkbox"]):focus-visible { outline: none; border-color: var(--tinta); box-shadow: 0 0 0 4px rgba(255,74,28,.25); }
.pedido .marca-req { display: flex; gap: .65rem; align-items: flex-start; font-weight: 600; font-size: .95rem; line-height: 1.35; }
.pedido .marca-req input { width: 1.25rem; height: 1.25rem; margin-top: .05rem; accent-color: var(--flamboyan); flex: none; }
.pedido .boton.ancho { justify-content: space-between; width: 100%; margin-top: .3rem; }
/* Botón pegado abajo en el celular: aparece cuando el botón del hero sale de pantalla y se va al llegar al formulario. */
.pegado { display: none; }
@media (max-width: 820px) {
  .pegado { display: block; position: fixed; left: 0; right: 0; bottom: 0; z-index: 45; padding: .65rem var(--borde) calc(.65rem + env(safe-area-inset-bottom, 0px)); background: rgba(20,17,15,.88); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); transition: transform .22s var(--curva), visibility 0s; }
  .pegado .boton { justify-content: space-between; width: 100%; }
  .pegado .boton::before { background: var(--sol); }
  .pegado.fuera { transform: translateY(110%); visibility: hidden; transition: transform .22s var(--curva), visibility 0s .22s; }
  .con-pegado .vit-riel { bottom: calc(1.4rem + 4.6rem); }
}
@media (prefers-reduced-motion: reduce) { .pegado, .pegado.fuera { transition: none; } }
.pedido .consent { font-size: .875rem; line-height: 1.45; color: var(--gris); }
.pedido .falta { border-color: var(--flamboyan) !important; }
.pedido-ok { background: var(--tinta); color: var(--sal); border-radius: 1rem; padding: 1rem 1.1rem; display: grid; gap: .3rem; }
.pedido-ok p { color: var(--texto-osc); font-size: .95rem; }
.pedido-ok[hidden] { display: none; }
.oscuro .pedido .boton:hover { color: var(--sal); }
.oscuro .pedido .boton:hover::before { background: var(--tinta); }
.incluye { list-style: none; padding: 0; margin: clamp(2rem, 4vw, 3rem) auto 0; display: grid; gap: .8rem; width: fit-content; text-align: left; }
.incluye li { display: flex; gap: .75rem; align-items: center; font-size: clamp(1.05rem, 1.4vw, 1.25rem); font-weight: 600; }
.incluye li::before { content: "✓"; flex: none; display: grid; place-items: center; width: 1.7rem; height: 1.7rem; border-radius: 50%; background: var(--sol); color: var(--tinta); font-size: .85rem; font-weight: 800; }
.pedido-cab { flex-wrap: wrap; }
@media (min-width: 1000px) {
  .cierre { text-align: left; }
  .cierre-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 31rem); gap: clamp(3rem, 6vw, 7rem); align-items: center; max-width: 84rem; margin: 0 auto; }
  .cierre .etiqueta { justify-content: flex-start; }
  .cierre h2 { font-size: clamp(4rem, 9.5vw, 10rem); }
  .incluye { margin-left: 0; }
  .cierre .pedido { margin: 0; max-width: none; }
  .preguntas-b { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(2rem, 6vw, 7rem); align-items: start; }
  .preguntas-b .cabeza { grid-template-columns: 1fr; position: sticky; top: 7rem; }
  .preguntas-b .cabeza h2 { font-size: clamp(3rem, 6vw, 6.4rem); }
  .preguntas-b .faq { margin-top: 0; }
}
.vm-q { display: none; }
.portada-paso .boton { white-space: nowrap; }
@media (max-width: 380px) { .vm-ver { display: none; } .vm-q { display: inline; } }
.ver-mas { font-weight: 700; color: inherit; text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1.5px; padding: .6rem .2rem; }
/* Preguntas */
.faq { margin-top: clamp(2.5rem, 5vw, 4.5rem); border-top: 1.5px solid var(--tinta); }
.faq details { border-bottom: 1.5px solid var(--tinta); }
.faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; padding: clamp(1.1rem, 2.2vw, 1.6rem) 0; font-size: clamp(1.25rem, 2.2vw, 1.9rem); font-weight: 800; font-stretch: 84%; letter-spacing: -.025em; line-height: 1.1; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: "+"; flex: none; display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-weight: 500; font-size: 1.4rem; transition: transform .16s var(--curva), background .15s; }
.faq details[open] summary::after { transform: rotate(45deg); background: var(--flamboyan); }
.faq details p { max-width: 44rem; padding: 0 0 1.5rem; font-size: 1.1rem; line-height: 1.5; font-weight: 500; color: var(--gris); }
@media (hover: hover) { .faq summary:hover { color: var(--flamboyan); } }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
.cierre .acciones p { color: var(--tenue-osc); }
footer { background: var(--tinta); color: var(--sal); padding: 2rem var(--borde) 0; overflow: clip; }
footer .fila a { color: inherit; }
footer .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: var(--pie-osc); border-top: 1px solid var(--linea-osc); padding-top: 1.5rem; }
footer .gigante { display: flex; align-items: center; gap: .08em; margin: 2.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--flamboyan); white-space: nowrap; }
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
.cursor { position: fixed; left: 0; top: 0; z-index: 60; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; mix-blend-mode: difference; pointer-events: none; opacity: 0; transition: width .35s var(--curva), height .35s var(--curva), margin .35s var(--curva), opacity .3s; }
.cursor.ve { opacity: 1; }
.cursor.sobre { width: 64px; height: 64px; margin: -32px 0 0 -32px; }

@media (max-width: 56rem) {
  .barra nav a:not(.pastilla) { display: none; }
  .cabeza, .garantia .caja-g, .regla { grid-template-columns: 1fr; }
}
.vit-estatico .vit-fijo { padding-top: 7rem; }
.vit-estatico .vit-fondo, .vit-estatico .vit-riel, .vit-estatico .stickers { display: none; }
@media (prefers-reduced-motion: reduce) {
  .cinta div, .sello .giro, .sk, .ondas i, .raya { animation: none; }
  .ondas i:first-child { opacity: .6; transform: scale(.9); }
  .js .sube { opacity: 1; transform: none; }
  .plazo::after { transform: none !important; transition: none; }
}
/* La razón (historia), por qué es buena oferta, excusas resueltas, para quién no es, posdata */
.razon-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(2rem, 6vw, 7rem); align-items: start; }
.razon h2 { font-size: clamp(3rem, 7vw, 7rem); }
.razon h2 em { color: var(--flamboyan-tx); }
.razon-txt { display: grid; gap: 1.2rem; font-size: clamp(1.1rem, 1.5vw, 1.3rem); line-height: 1.5; font-weight: 500; }
.razon-txt .cita { font-weight: 800; font-stretch: 82%; font-size: clamp(2.2rem, 4.2vw, 4rem); line-height: .95; color: var(--flamboyan-tx); letter-spacing: -.01em; }
.pd-caja { max-width: 52rem; margin: 0 auto; display: grid; gap: 1.5rem; justify-items: start; }
.pd-caja p { font-weight: 500; font-size: clamp(1.3rem, 2.2vw, 1.9rem); line-height: 1.3; letter-spacing: -.015em; }
.pd-caja b { font-weight: 800; color: var(--flamboyan-tx); }

.valor h2 em { color: var(--flamboyan-tx); }
.valor-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.5rem 2rem; margin-top: clamp(2.5rem, 5vw, 4rem); }
.vc { display: grid; gap: .8rem; align-content: start; }
.vc .q { font-size: 1rem; font-weight: 700; color: var(--flamboyan-osc); }
.vc h3 { font-size: clamp(1.6rem, 2.3vw, 2.3rem); line-height: .98; letter-spacing: -.035em; }
.vc p { font-size: 1rem; line-height: 1.45; font-weight: 500; }
.frenos { background: var(--tinta); color: var(--sal); }
.frenos .cabeza h2 em { color: var(--sol); }
.frenos .etiqueta::before { background: var(--sol); }
.frenos-lista { list-style: none; padding: 0; margin: clamp(2.5rem, 5vw, 4rem) 0 0; }
.frenos-lista li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .5rem 2rem; align-items: baseline; padding: clamp(1.1rem, 2.2vw, 1.7rem) 0; border-top: 1.5px solid var(--linea-osc); }
.frenos-lista li:last-child { border-bottom: 1.5px solid var(--linea-osc); }
.frenos-lista s { font-size: clamp(1.3rem, 2.4vw, 2.2rem); font-weight: 800; font-stretch: 84%; letter-spacing: -.03em; line-height: 1.05; color: var(--tenue-osc); text-decoration-color: var(--flamboyan); text-decoration-thickness: 2px; }
.frenos-lista span { display: flex; gap: .7rem; align-items: baseline; font-size: clamp(1.05rem, 1.5vw, 1.3rem); font-weight: 600; line-height: 1.35; }
.frenos-lista span::before { content: "✓"; flex: none; display: grid; place-items: center; width: 1.7rem; height: 1.7rem; border-radius: 50%; background: var(--sol); color: var(--tinta); font-size: .85rem; font-weight: 800; translate: 0 .2rem; }
.no-caja { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 1rem 3rem; align-items: start; }
.no-caja .etiqueta { grid-column: 1 / -1; margin: 0; }
.no-caja h2 { font-size: clamp(2.6rem, 6vw, 6rem); }
.no-caja h2 em { color: var(--flamboyan-tx); }
.no-caja ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 1rem; }
.no-caja li { display: flex; gap: .8rem; font-size: clamp(1.05rem, 1.5vw, 1.25rem); font-weight: 600; line-height: 1.4; }
.no-caja li::before { content: "✕"; flex: none; display: grid; place-items: center; width: 1.8rem; height: 1.8rem; border-radius: 50%; background: var(--flamboyan); color: var(--tinta); font-weight: 800; font-size: .9rem; }
@media (max-width: 900px) {
  .razon-grid, .no-caja { grid-template-columns: minmax(0, 1fr); }
  .valor-grid { grid-template-columns: minmax(0, 1fr); }
  .vc { min-height: 0; }
  .frenos-lista li { grid-template-columns: minmax(0, 1fr); }
}
@media (min-width: 901px) and (max-width: 1200px) { .valor-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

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
    <a href="#preguntas">Preguntas</a>
    <a href="/blog">Blog</a>
    <a class="pastilla" href="${pedido}">Quiero mi stand</a>
  </nav>
</header>

<main>
${vitrinaHTML(portada, extra, '1.34 0.2 1.04')}

<div class="cintas" aria-hidden="true"><div class="cinta atras"><div>${cinta2}${cinta2}</div></div><div class="cinta"><div>${cinta}${cinta}</div></div></div>

  <section class="bloque razon" id="razon">
    <div class="razon-grid">
      <div class="sube">
        <h2>No es tu servicio. Es que nadie lo pide.</h2>
      </div>
      <div class="razon-txt sube">
        <p class="cita">«Todo bien, gracias.»</p>
        <p>Conoces la escena. El cliente paga, sonríe, te dice eso y se va. Le encantó. Pero en Google no queda nada.</p>
        <p>Quería ayudarte. Pero nadie se lo pidió en el momento, y cuando llega al carro ya se le olvidó. La reseña se pierde en los diez pasos que hay entre el counter y la puerta.</p>
        <p><b>Por eso el stand va donde pagan.</b> Le pide la reseña a cada cliente ahí mismo, sin que tú tengas que decir nada.</p>
      </div>
    </div>
  </section>

  <section class="bloque valor" id="valor">
    <div class="cabeza sube">
      <h2>Las cuatro preguntas que te vas a hacer.</h2>
      <p>Son las mismas que nos haríamos nosotros si el negocio fuera nuestro.</p>
    </div>
    <div class="valor-grid">
      <article class="vc sube"><p class="q">¿Qué gano?</p><h3>Más reseñas en Google.</h3><p>De tus clientes de verdad, para que la gente que te busca vea lo que piensan los que ya te visitaron.</p></article>
      <article class="vc sube"><p class="q">¿Y si no funciona?</p><h3>Lo ve cada cliente.</h3><p>Está donde pagan, funciona con casi todos los celulares y, si en 14 días no llega ni una reseña nueva, te devolvemos el dinero.</p></article>
      <article class="vc sube"><p class="q">¿Cuánto tarda?</p><h3>Funciona el día que llega.</h3><p>Llega en 1 a 2 semanas, ya programado con tu página de reseñas.</p></article>
      <article class="vc sube"><p class="q">¿Cuánto trabajo es?</p><h3>Ponerlo en el counter.</h3><p>Eso es todo. No hay app que bajar ni mensualidad que pagar.</p></article>
    </div>
  </section>

  <section class="bloque" id="recibes">
    <div class="cabeza sube">
      <h2>Un stand, listo.</h2>
      <p>Lo que llega en el paquete y lo que hace cada parte.</p>
    </div>
    ${BENTO(MARCA)}
  </section>

  <section class="bloque frenos oscuro" id="frenos">
    <div class="cabeza sube">
      <h2>Lo que piensas antes de comprar.</h2>
      <p>Si alguna te suena, la respuesta está al lado.</p>
    </div>
    <ul class="frenos-lista">
      <li class="sube"><s>Me da vergüenza pedir reseñas.</s><span>El stand pide por ti. Tú no dices nada.</span></li>
      <li class="sube"><s>Mis clientes no saben dónde dejarla.</s><span>El toque abre tu página de reseñas, lista para escribir.</span></li>
      <li class="sube"><s>No tengo tiempo para otra cosa.</s><span>Después de ponerlo, no hay nada que hacer.</span></li>
      <li class="sube"><s>No sé de tecnología.</s><span>Llega programado. Lo sacas de la caja y funciona.</span></li>
      <li class="sube"><s>¿Y si Google me borra las reseñas?</s><span>Seguimos sus reglas: a todos igual y sin premios.</span></li>
      <li class="sube"><s>¿Y si no funciona?</s><span>Te devolvemos el dinero y te quedas el stand.</span></li>
    </ul>
  </section>

  <section class="bloque garantia tapa" id="garantia">
    <div class="caja-g">
      <div class="sello sube" aria-hidden="true">
        <svg viewBox="0 0 100 100"><path class="forma" d="M50.00 1.00L55.06 5.08L60.90 2.23L64.93 7.34L71.26 5.85L74.05 11.73L80.55 11.69L81.96 18.04L88.31 19.45L88.27 25.95L94.15 28.74L92.66 35.07L97.77 39.10L94.92 44.94L99.00 50.00L94.92 55.06L97.77 60.90L92.66 64.93L94.15 71.26L88.27 74.05L88.31 80.55L81.96 81.96L80.55 88.31L74.05 88.27L71.26 94.15L64.93 92.66L60.90 97.77L55.06 94.92L50.00 99.00L44.94 94.92L39.10 97.77L35.07 92.66L28.74 94.15L25.95 88.27L19.45 88.31L18.04 81.96L11.69 80.55L11.73 74.05L5.85 71.26L7.34 64.93L2.23 60.90L5.08 55.06L1.00 50.00L5.08 44.94L2.23 39.10L7.34 35.07L5.85 28.74L11.73 25.95L11.69 19.45L18.04 18.04L19.45 11.69L25.95 11.73L28.74 5.85L35.07 7.34L39.10 2.23L44.94 5.08Z"/><g class="giro"><path id="aro" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" fill="none"/><text textLength="224" lengthAdjust="spacing"><textPath href="#aro" textLength="224">Si no funciona, es gratis · Garantía ·</textPath></text></g></svg>
        <b>14<small>días</small></b>
      </div>
      <div class="sube">
        <h2>Si no funciona, es gratis.</h2>
        <p>Si en los 14 días después de que te llegue no tienes ni una reseña nueva en Google, te devolvemos tu dinero. Lo miramos nosotros en tu Google. Y te quedas el stand.</p>
      </div>
    </div>
    <ol class="plazo sube" aria-label="Cómo funciona la garantía">
      <li><span class="mono">Día 1</span><b>Te llega el stand.</b><p>Lo pones en el counter, de frente al cliente.</p></li>
      <li><span class="mono">Días 1 a 14</span><b>Lo usan tus clientes.</b><p>Nosotros miramos las reseñas nuevas en tu perfil de Google.</p></li>
      <li><span class="mono">Día 14</span><b>¿Ni una reseña nueva?</b><p>Te devolvemos tu dinero. El stand se queda contigo.</p></li>
    </ol>
  </section>

  <section class="bloque no-es" id="no-es">
    <div class="no-caja sube">
      <h2>No lo compres si…</h2>
      <ul>
        <li>Tu negocio no tiene perfil en Google. Sin perfil, el stand no tiene adónde llevar a tu cliente.</li>
        <li>Tus clientes nunca pasan por un counter o una registradora: todo lo vendes por internet.</li>
        <li>Quieres escoger a quién se le pide la reseña. Eso va contra las reglas de Google, y no lo hacemos.</li>
      </ul>
    </div>
  </section>

  <section class="bloque reglas tapa" id="reglas">
    <div class="cabeza sube">
      <h2>Las reglas de Google, al pie de la letra.</h2>
      <p>Si las rompes, Google puede borrarte reseñas. Por eso el stand funciona así.</p>
    </div>
    <dl>
      ${REGLAS.map(([t, d], i) => `<div class="regla sube"><dt>${t}</dt><dd>${d}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="bloque quien">
    <p class="lista sube">Restaurantes, cafés, salones, barberías, talleres.</p>
    <p class="nota sube">Si tu cliente llega al counter, el stand es para tu negocio.</p>
  </section>

  <section class="bloque preguntas-b" id="preguntas">
    <div class="cabeza sube">
      <h2>Lo que todos preguntan.</h2>
      <p>Lo práctico: qué necesitas, cuándo llega y qué pasa si no funciona.</p>
    </div>
    <div class="faq sube">
      <details><summary>¿Qué necesito para que funcione?</summary><p>Un perfil de negocio en Google (Google Business Profile), el que sale en Maps con tus reseñas. Si todavía no tienes, Google te deja crearlo gratis. Sin perfil, el stand no tiene adónde llevar a tu cliente.</p></details>
      <details><summary>¿Todos los celulares lo leen?</summary><p>Los iPhone desde el XR y casi todos los Android con NFC lo leen con solo acercarlos, sin app. Los iPhone 7 a X lo leen desde el Centro de control. Y cualquier celular con cámara puede escanear el QR, que abre lo mismo.</p></details>
      <details><summary>¿Necesita baterías, WiFi o enchufe?</summary><p>No. El chip no usa batería: lo activa el celular de tu cliente cuando lo acerca. Y el internet es el del celular, no el tuyo.</p></details>
      <details><summary>¿Cuándo llega?</summary><p>Sale el próximo día laborable y llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.</p></details>
      <details><summary>¿Hay mensualidad?</summary><p>No. Es un solo pago, con envío incluido (más IVU). No hay mensualidad ni nada que renovar.</p></details>
      <details><summary>¿Y si tengo dos registradoras o dos locales?</summary><p>Dos registradoras en el mismo negocio: al ordenar puedes añadir un segundo stand, que llega en el mismo paquete. Dos locales: cada local tiene su propia página en Google, así que cada uno lleva su propio stand.</p></details>
      <details><summary>¿Y si me dejan una reseña mala?</summary><p>Le pides a todos igual, así que ves la foto real. La mayoría de tus clientes están contentos: son los que nunca escriben porque nadie se lo pide. Y si llega una mala, contéstala el mismo día, con calma: das las gracias, dices qué vas a arreglar y no discutes.</p></details>
      <details><summary>¿Cómo pido la garantía?</summary><p>Si en 14 días no llega ni una reseña nueva, nos contestas el email de tu orden y te devolvemos el dinero. El stand te lo quedas.</p></details>
    </div>
  </section>

  <section class="bloque cierre oscuro tapa" id="pedir">
    <div class="cierre-grid">
    <div class="cierre-txt">
    <h2 class="sube">Que Google <em>lo sepa.</em></h2>
    <ul class="incluye sube">
      <li>El stand, programado con tu página de reseñas</li>
      <li>Envío incluido a cualquier pueblo</li>
      <li>Garantía de 14 días</li>
      <li>Pago único: sin mensualidad</li>
    </ul>
    </div>
    <!-- DEMO: aquí va el formulario de HighLevel (GHL). Este no envía nada. -->
    <form class="pedido sube" id="form-pedido" aria-label="Pedir el Stand ReviewsPR (demostración)" novalidate>
      <div class="pedido-cab"><b>Pide tu stand</b><span class="demo">Demo · no envía nada</span></div>
      <label class="campo">Nombre de tu negocio, como sale en Google<input name="negocio" type="text" placeholder="Café del Pueblo" autocomplete="organization" required></label>
      <label class="campo">Tu email<small>Ahí te llegan el recibo y el número de rastreo.</small><input name="email" type="email" placeholder="tu@negocio.com" autocomplete="email" required></label>
      <label class="campo">Dirección para el correo<input name="direccion" type="text" placeholder="Calle, número, pueblo, código postal" autocomplete="street-address" required></label>
      <label class="marca-req"><input name="perfil" type="checkbox" required> Mi negocio tiene perfil en Google (sale en Maps con reseñas).</label>
      <button class="boton ancho" type="submit">Pedir mi stand <i aria-hidden="true">→</i></button>
      <p class="consent">Te escribimos sobre tu orden y tu envío, y después unos pocos correos para sacarle provecho al stand. Te das de baja cuando quieras. Nada de textos.</p>
      <div class="pedido-ok" role="status" hidden><b>Así se ve cuando alguien pide.</b><p>Esto es una demostración: no se envió nada. Cuando conectemos el formulario de HighLevel, aquí sigue el pago.</p></div>
    </form>
    </div>
  </section>
  <section class="bloque pd">
    <div class="pd-caja sube">
      <p><b>P.D.</b> Si bajaste hasta aquí sin pedir, una cosa más: el stand tiene garantía de 14 días. Si no llega ni una reseña nueva, te devolvemos el dinero y te lo quedas. Lo peor que puede pasar es que termines con un stand gratis en tu counter.</p>
      <a class="boton" href="${pedido}">Pedir mi stand <i aria-hidden="true">→</i></a>
    </div>
  </section>
</main>

<div class="pegado fuera" id="pegado"><a class="boton ancho" href="${pedido}">Quiero mi stand <i aria-hidden="true">→</i></a></div>
<footer class="oscuro revela">
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <a href="/blog">Blog</a>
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
  // Botón pegado (celular): fuera mientras se ve el botón del hero o desde el formulario hacia abajo.
  var pegado = document.getElementById('pegado'), heroBtn = document.querySelector('.acciones .boton'), form = document.getElementById('pedir');
  if (pegado && heroBtn && form && 'IntersectionObserver' in window) {
    var verHero = true, pasado = false;
    var pon = function () {
      // En la vitrina el botón del hero sigue en pantalla aunque ya no se vea: solo cuenta en el primer paso.
      var paso = vit && vit.dataset.paso;
      var fuera = (verHero && (!paso || paso === '0')) || pasado;
      pegado.classList.toggle('fuera', fuera);
      document.documentElement.classList.toggle('con-pegado', !fuera);
    };
    new IntersectionObserver(function (e) { verHero = e[0].isIntersecting; pon(); }).observe(heroBtn);
    new IntersectionObserver(function (e) { pasado = e[0].isIntersecting || e[0].boundingClientRect.top < 0; pon(); }).observe(form);
    if (vit && 'MutationObserver' in window) new MutationObserver(pon).observe(vit, { attributes: true, attributeFilter: ['data-paso'] });
  } else if (pegado) pegado.classList.remove('fuera');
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
    var cinta = document.querySelector('.cintas'), tira = cinta && cinta.querySelector('.cinta:not(.atras) > div'), tira2 = cinta && cinta.querySelector('.atras > div'), cx2 = 0;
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
        if (tira2) {
          var mitad2 = tira2.scrollWidth / 2; cx2 += 0.9 + Math.min(14, Math.abs(vel) * 0.35); if (cx2 >= 0) cx2 -= mitad2;
          tira2.style.transform = 'translate3d(' + cx2.toFixed(1) + 'px,0,0)'; tira2.style.setProperty('--sesgo', (-sesgo).toFixed(2) + 'deg');
        }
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
        cur.classList.toggle('sobre', !!(e.target.closest && e.target.closest('a, button, .regla, .bt')));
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
  // Formulario de demostración: revisa los campos y enseña cómo se vería, sin enviar nada.
  var fp = document.getElementById('form-pedido');
  if (fp) fp.addEventListener('submit', function (e) {
    e.preventDefault();
    var malos = [].filter.call(fp.querySelectorAll('input[required]'), function (i) { var ok = i.checkValidity(); i.classList.toggle('falta', !ok); return !ok; });
    if (malos.length) { malos[0].focus(); return; }
    var ok = fp.querySelector('.pedido-ok'); ok.hidden = false; ok.scrollIntoView({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
  });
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
