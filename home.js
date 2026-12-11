// ReviewsPR: la página principal. Vende el servicio de reseñas.

// Adónde va el botón "Quiero más reseñas": un calendario, un número (tel:+1787...)
// o un correo (mailto:...). PENDIENTE: poner aquí el contacto antes de publicar.
export const CONTACTO = '';

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// La marca: un pin de mapa con el toque (las ondas del chip) adentro. Ver docs/marca/logo/.
const MARCA = (color = 'currentColor', ondas = '#FFC400') =>
  `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="${color}" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="${ondas}"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="${ondas}" stroke-width="2.1" stroke-linecap="round"/></svg>`;

const ICONO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -1 32 32"><path fill="#FF4A1C" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`
)}`;

const ESTRELLAS = '<span class="est" aria-label="5 estrellas">★★★★★</span>';

// Las cuatro pantallas del teléfono de "Cómo funciona". Todo es un ejemplo.
const PANTALLAS = [
  `<div class="p-resena">
    <span class="mono">Reseña en Google</span>
    <strong>Café del Pueblo</strong>
    <div class="est grande" aria-hidden="true"><i>★</i><i>★</i><i>★</i><i>★</i><i>★</i></div>
    <p class="caja">El mejor café de Ponce. Vuelvo mañana.</p>
    <span class="publicar">Publicar</span>
  </div>`,
  `<div class="p-sms">
    <span class="mono">Mensajes · ReviewsPR</span>
    <p class="globo">Nueva reseña de 5 estrellas para Café del Pueblo:</p>
    <p class="globo">«El mejor café de Ponce. Vuelvo mañana.»<br>Marisol R.</p>
    <span class="hora mono">2:14 p. m.</span>
  </div>`,
  `<div class="p-sms">
    <span class="mono">Mensajes · ReviewsPR</span>
    <p class="globo">Respuesta sugerida para Marisol:</p>
    <p class="globo">«¡Gracias, Marisol! Aquí te esperamos mañana con tu cortadito.»</p>
    <span class="aprobada">✓ Aprobada y publicada</span>
  </div>`,
  `<div class="p-reporte">
    <span class="mono">Resumen de noviembre</span>
    <div class="cifras">
      <div><b>212</b><span>escaneos</span></div>
      <div><b>38</b><span>reseñas nuevas</span></div>
      <div><b>4.8</b><span>estrellas</span></div>
    </div>
    <div class="barras" aria-hidden="true"><i style="--h:67%"></i><i style="--h:85%"></i><i style="--h:95%"></i><i style="--h:100%"></i></div>
    <span class="mono pie">Escaneos por semana</span>
  </div>`,
];

const PASOS = [
  ['Pedimos la reseña', 'Un rótulo en el mostrador con un código QR y un mensaje de texto después de la venta. El cliente escanea y cae directo en la caja de reseñas de tu negocio en Google.'],
  ['Te avisamos', 'Recibes un mensaje de texto cada vez que llega una reseña nueva. No tienes que estar pendiente de Google.'],
  ['Contestamos contigo', 'Te enviamos una respuesta ya redactada para cada reseña. Tú la apruebas y se publica.'],
  ['Te contamos cómo va', 'Cada mes, un resumen: cuánta gente escaneó, cuántas reseñas nuevas y cómo van tus estrellas.'],
];

const REGLAS = [
  ['Le pedimos a todos por igual', 'Cada cliente recibe la misma invitación, el contento y el que no. No escondemos las reseñas malas.'],
  ['Sin premios por reseñas', 'Nada de descuentos ni regalos a cambio. Una reseña vale porque es honesta.'],
  ['Textos solo con permiso', 'Solo le escribimos a clientes que dieron su número y aceptaron recibir mensajes. Pueden parar cuando quieran respondiendo STOP.'],
];

const telefono = (contenido, extra = '') => `<div class="telefono ${extra}" aria-hidden="true"><div class="pantallas">${contenido}</div></div>`;

export function paginaPrincipal(aviso = '') {
  const contacto = escapar(CONTACTO || '#contacto');
  const cinta = ['Escanea y reseña', 'Reseñas reales', 'Hecho en Puerto Rico', 'Más estrellas', 'Sin pedirlas tú']
    .map((t, i) => `<span>${i % 2 ? `<em>${t}</em>` : t}</span><span class="sep">★</span>`).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ReviewsPR: más reseñas en Google para tu negocio</title>
<meta name="description" content="Más reseñas en Google, sin tener que pedirlas tú. ReviewsPR le pide una reseña a cada cliente de tu negocio en Puerto Rico y te ayuda a contestar cada una.">
<meta name="theme-color" content="#FF4A1C">
<link rel="canonical" href="https://reviewspr.com/">
<link rel="icon" href="${ICONO}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">
<style>
:root {
  /* Rojo flamboyán de lado a lado, tinta casi negra, y reseñas que llegan cayendo sobre el titular. */
  --flamboyan: #FF4A1C;
  --tinta: #14110F;
  --sal: #F4EFE6;
  --sol: #FFC400;
  --papel: #FFFFFF;
  --gris: #5E574F;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --cursiva: "Instrument Serif", Georgia, serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --borde: clamp(1.25rem, 4vw, 3.5rem);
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
.est { color: var(--sol); letter-spacing: .12em; }
.pin { height: 1.15em; width: auto; flex: none; }

.aviso { background: var(--sol); font-weight: 700; text-align: center; padding: .8rem var(--borde); }

/* Barra */
.barra { position: absolute; inset: 0 0 auto; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.25rem var(--borde); }
.aviso + .barra { position: relative; background: var(--flamboyan); }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.6rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; }
.logo em { font-size: 1.12em; letter-spacing: -.02em; margin-left: .02em; }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); }
.barra nav a { text-decoration: none; font-weight: 600; }
.barra nav a:not(.pastilla):hover { text-decoration: underline; text-underline-offset: 5px; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .6rem 1.1rem; border-radius: 99px; transition: background .2s, color .2s; }
.pastilla:hover { background: var(--papel); color: var(--tinta); }

/* Portada */
.portada { position: relative; background: var(--flamboyan); padding: clamp(6.5rem, 11vw, 9rem) var(--borde) clamp(2.5rem, 5vw, 4.5rem); overflow: clip; }
.portada h1 { font-size: clamp(3.4rem, 10vw, 11.5rem); position: relative; z-index: 1; }
.portada h1 .l { display: block; white-space: nowrap; }
.portada h1 em { color: var(--papel); font-size: 1.04em; }
.bajo { position: relative; z-index: 3; margin-top: clamp(2rem, 4vw, 3.5rem); display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1.5rem 3rem; }
.bajo p { max-width: 30rem; font-size: clamp(1.125rem, 1.6vw, 1.4rem); line-height: 1.35; font-weight: 500; }
.boton { display: inline-flex; align-items: center; gap: .9rem; background: var(--tinta); color: var(--sal); text-decoration: none; font-weight: 700; font-size: clamp(1.1rem, 1.5vw, 1.35rem); padding: 1.1rem 1.2rem 1.1rem 1.7rem; border-radius: 99px; transition: transform .25s cubic-bezier(.2, .8, .2, 1), background .2s, color .2s; }
.boton i { display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; background: var(--sol); color: var(--tinta); font-style: normal; font-size: 1.2rem; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.boton:hover { transform: scale(1.04); }
.boton:hover i { transform: rotate(-45deg); }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }

/* Lo que llega: el rótulo y las reseñas que caen sobre el titular. */
.llegada { position: absolute; z-index: 2; top: clamp(5rem, 8vw, 7.5rem); right: var(--borde); width: min(35vw, 34rem); aspect-ratio: 1 / 1.02; pointer-events: none; }
.llegada > * { position: absolute; left: var(--x); top: var(--y); transform: translate(calc(var(--mx, 0) * var(--f, 0) * 1px), calc(var(--my, 0) * var(--f, 0) * 1px)); transition: transform .5s cubic-bezier(.2, .8, .2, 1); }
.llegada > * > * { rotate: var(--r); animation: caer .9s cubic-bezier(.2, .9, .25, 1.12) var(--d, 0s) backwards; }
@keyframes caer { from { translate: 12vw -110vh; rotate: calc(var(--r) + 50deg); } }
.sello { --x: 58%; --y: -4%; --f: -10; width: 34%; }
.sello svg { display: block; width: 100%; animation: caer .9s cubic-bezier(.2, .9, .25, 1.12) backwards, girar 28s linear infinite; }
@keyframes girar { to { rotate: 360deg; } }
.tarjeta { background: var(--papel); border-radius: 1.1rem; box-shadow: 0 1.6rem 3rem -1.2rem rgba(20, 17, 15, .55); }
.rotulo { --x: 30%; --y: 20%; --r: 4deg; --f: 14; --d: .1s; width: 44%; }
.rotulo .tarjeta { padding: 9% 9% 7%; text-align: center; container-type: inline-size; }
.rotulo strong { display: block; font-weight: 800; font-stretch: 85%; font-size: 9.5cqw; line-height: 1.05; letter-spacing: -.03em; margin-top: .2em; }
.rotulo .est { font-size: 9cqw; }
.rotulo svg.qr { display: block; width: 100%; margin: 7% 0 5%; }
.rotulo small { display: block; font: 500 5cqw/1.3 var(--mono); color: var(--gris); }
.rotulo small b { color: var(--flamboyan); }
.opinion { width: 43%; }
.opinion .tarjeta { padding: 1rem 1.1rem; font-size: clamp(.8rem, 1.05vw, 1rem); line-height: 1.3; }
.opinion p { font-weight: 600; margin: .25rem 0 .5rem; }
.opinion span { font: 400 .72em var(--mono); color: var(--gris); }
.o1 { --x: -2%; --y: -3%; --r: -9deg; --f: 26; --d: .25s; }
.o2 { --x: 59%; --y: 50%; --r: 7deg; --f: 34; --d: .4s; }
.o3 { --x: 0%; --y: 70%; --r: -4deg; --f: 20; --d: .55s; }
.o3 .tarjeta { background: var(--tinta); color: var(--sal); }
.o3 span { color: #B9B1A6; }
.ejemplo { --x: 58%; --y: 97%; --r: 0deg; color: var(--tinta); }

/* Cinta */
.cinta { background: var(--tinta); color: var(--sal); overflow: clip; padding: clamp(1rem, 2vw, 1.6rem) 0; }
.cinta div { display: flex; width: max-content; animation: correr 36s linear infinite; }
.cinta span { font-size: clamp(1.75rem, 4.4vw, 4rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: 1; white-space: nowrap; padding-right: .45em; }
.cinta .sep { color: var(--flamboyan); font-size: clamp(1.4rem, 3.4vw, 3rem); align-self: center; }
@keyframes correr { to { transform: translateX(-50%); } }

/* Secciones */
section { padding: clamp(4.5rem, 10vw, 9.5rem) var(--borde); }
.cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); align-items: end; gap: 1.5rem 3rem; }
.cabeza h2 { font-size: clamp(2.75rem, 8.6vw, 8.5rem); }
.cabeza h2 em { color: var(--flamboyan); }
.cabeza p { font-size: 1.1875rem; line-height: 1.4; font-weight: 500; }
.etiqueta { display: block; margin-bottom: 1.25rem; }

/* Cómo funciona */
.como { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 22rem); gap: 0 clamp(2rem, 8vw, 8rem); margin-top: clamp(3rem, 7vw, 6rem); align-items: start; }
.pasos { list-style: none; padding: 0; }
.pasos li { display: grid; grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0 1rem; padding: clamp(2rem, 6vw, 5.5rem) 0; border-top: 2px solid var(--tinta); opacity: .32; transition: opacity .4s; }
.pasos li.activo { opacity: 1; }
.pasos li > .mono { padding-top: .6rem; color: var(--flamboyan); font-size: .875rem; }
.pasos h3 { font-size: clamp(2rem, 4.6vw, 4.25rem); }
.pasos p { margin-top: 1rem; max-width: 31rem; font-size: 1.1875rem; line-height: 1.45; color: var(--gris); font-weight: 500; }
.pasos li.activo p { color: var(--tinta); }
.pasos .telefono { display: none; }
.pegado { position: sticky; top: max(1.5rem, calc(50vh - 19rem)); }
.telefono { width: 100%; aspect-ratio: 9 / 17; background: var(--tinta); border-radius: 2.6rem; padding: .7rem; box-shadow: 0 2.5rem 4rem -2rem rgba(20, 17, 15, .5); rotate: 2.5deg; }
.pantallas { position: relative; height: 100%; background: var(--sal); border-radius: 2rem; overflow: hidden; display: grid; }
.pantallas::before { content: ""; position: absolute; top: .6rem; left: 50%; translate: -50%; width: 28%; height: 1.2rem; border-radius: 99px; background: var(--tinta); z-index: 2; }
.pantalla { grid-area: 1 / 1; padding: 3.4rem 1.2rem 1.4rem; display: flex; flex-direction: column; opacity: 0; translate: 0 1.5rem; transition: opacity .45s, translate .45s cubic-bezier(.2, .8, .2, 1); }
.telefono:not([data-paso]) .pantalla, [data-paso="1"] .pantalla:nth-child(1), [data-paso="2"] .pantalla:nth-child(2), [data-paso="3"] .pantalla:nth-child(3), [data-paso="4"] .pantalla:nth-child(4) { opacity: 1; translate: 0; }
.pantalla > div { display: flex; flex-direction: column; gap: .75rem; height: 100%; }
.pantalla .mono { color: var(--gris); font-size: .6875rem; }
.p-sms > .mono:first-child { margin-bottom: auto; }
.p-sms .hora { margin-top: 0; }
.p-resena strong { font-size: 1.7rem; font-weight: 800; font-stretch: 82%; letter-spacing: -.03em; line-height: 1; }
.est.grande { font-size: 2.1rem; letter-spacing: .04em; line-height: 1; }
.est.grande i { font-style: normal; display: inline-block; }
[data-paso="1"] .est.grande i, .mini .est.grande i { animation: brotar .5s cubic-bezier(.2, .9, .3, 1.6) backwards; }
.est.grande i:nth-child(2) { animation-delay: .1s; } .est.grande i:nth-child(3) { animation-delay: .2s; } .est.grande i:nth-child(4) { animation-delay: .3s; } .est.grande i:nth-child(5) { animation-delay: .4s; }
@keyframes brotar { from { scale: 0; rotate: -70deg; } }
.caja { background: var(--papel); border: 1.5px solid var(--tinta); border-radius: .8rem; padding: .8rem .9rem 2.2rem; font-weight: 500; line-height: 1.3; }
.publicar { align-self: flex-end; margin-top: auto; background: var(--flamboyan); font-weight: 700; padding: .55rem 1.2rem; border-radius: 99px; }
.globo { background: var(--papel); border-radius: 1.1rem 1.1rem 1.1rem .3rem; padding: .7rem .9rem; font-size: .9375rem; line-height: 1.3; font-weight: 500; max-width: 92%; box-shadow: 0 .3rem .8rem -.4rem rgba(20, 17, 15, .3); }
.hora { align-self: center; margin-top: auto; }
.aprobada { align-self: flex-end; background: var(--tinta); color: var(--sal); font-weight: 700; font-size: .9375rem; padding: .6rem 1rem; border-radius: 1.1rem 1.1rem .3rem 1.1rem; }
.cifras { display: grid; gap: .1rem; }
.cifras div { display: flex; align-items: baseline; gap: .5rem; border-bottom: 1.5px solid var(--tinta); padding: .3rem 0; }
.cifras b { font-size: 2.6rem; font-weight: 800; font-stretch: 80%; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.cifras span { font-weight: 600; font-size: .9375rem; }
.barras { flex: 1; min-height: 3rem; display: flex; align-items: end; gap: .5rem; }
.barras i { flex: 1; height: var(--h); background: var(--flamboyan); border-radius: .35rem .35rem 0 0; }
.barras i:last-child { background: var(--tinta); }
.pie { text-align: center; }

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
.cierre { background: var(--flamboyan); text-align: left; }
.cierre h2 { font-size: clamp(3.2rem, 11.5vw, 12.5rem); }
.cierre h2 em { color: var(--papel); display: block; }
.cierre .acciones { margin-top: clamp(2rem, 4vw, 3.5rem); }
.cierre .acciones p { font-weight: 500; font-size: 1.1875rem; max-width: 22rem; line-height: 1.35; }
footer { background: var(--tinta); color: var(--sal); padding: 2.5rem var(--borde) 0; overflow: clip; }
footer .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: #B9B1A6; }
footer .gigante { display: flex; align-items: center; gap: .08em; margin: 1.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--flamboyan); white-space: nowrap; }
footer .gigante em { color: var(--sal); letter-spacing: -.03em; }
footer .gigante .pin { height: .72em; }

/* Aparecer al hacer scroll, solo donde el navegador lo sabe hacer sin JavaScript. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .sube { animation: subir linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
    @keyframes subir { from { opacity: .001; translate: 0 3.5rem; } }
  }
}

@media (max-width: 56rem) {
  .barra nav a:not(.pastilla) { display: none; }
  .portada h1 { font-size: clamp(2.9rem, 14.6vw, 7.5rem); }
  .llegada { position: relative; top: 0; right: 0; width: min(100%, 26rem); margin: 2.5rem auto 0; }
  .opinion .tarjeta { font-size: .8125rem; padding: .8rem .9rem; }
  .ejemplo { --x: 52%; --y: 99%; }
  .cabeza { grid-template-columns: 1fr; }
  .como { grid-template-columns: 1fr; }
  .pegado { display: none; }
  .pasos li { grid-template-columns: 1fr; opacity: 1; padding: 2.5rem 0 3rem; }
  .pasos p { color: var(--tinta); }
  .pasos .telefono { display: block; grid-column: 1; width: min(78%, 17rem); margin: 2rem auto 0; rotate: 0deg; }
  .pasos li:nth-child(odd) .telefono { rotate: -2deg; } .pasos li:nth-child(even) .telefono { rotate: 2deg; }
  .regla { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
</style>
</head>
<body>
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<header class="barra">
  <a class="logo" href="/" aria-label="ReviewsPR, inicio">${MARCA('#14110F')}<span>Reviews<em>PR</em></span></a>
  <nav>
    <a href="#como-funciona">Cómo funciona</a>
    <a href="#reglas">Nuestras reglas</a>
    <a class="pastilla" href="${contacto}">Quiero más reseñas</a>
  </nav>
</header>

<div class="portada">
  <h1><span class="l">Más reseñas</span> <span class="l">en Google,</span> <em><span class="l">sin tener que</span> <span class="l">pedirlas tú.</span></em></h1>
  <div class="llegada" aria-hidden="true">
    <div class="sello"><svg viewBox="0 0 100 100"><path fill="#FFC400" d="M50 2l9.6 13.5 15.9-4.6 1.2 16.5 15.6 5.5-8.4 14.3 8.4 14.3-15.6 5.5-1.2 16.5-15.9-4.6L50 92.4l-9.6-13.5-15.9 4.6-1.2-16.5L7.7 61.500l8.4-14.3-8.4-14.3 15.600-5.500 1.200-16.500 15.900 4.600z"/></svg></div>
    <div class="rotulo"><div class="tarjeta">
      <div class="est">★★★★★</div>
      <strong>Escanea y déjanos tu reseña</strong>
      ${QR_DE_MUESTRA}
      <small><b>ReviewsPR.com</b>/cafe/resena</small>
    </div></div>
    <div class="opinion o1"><div class="tarjeta"><div class="est">★★★★★</div><p>El mejor café de Ponce. Vuelvo mañana.</p><span>Marisol R. · hoy</span></div></div>
    <div class="opinion o2"><div class="tarjeta"><div class="est">★★★★★</div><p>Rápidos y bien amables. El quesito, brutal.</p><span>Luis A. · ayer</span></div></div>
    <div class="opinion o3"><div class="tarjeta"><div class="est">★★★★★</div><p>Me atendieron como en casa.</p><span>Carmen D. · hace 2 días</span></div></div>
    <div class="ejemplo"><span class="mono">Ejemplo de reseñas</span></div>
  </div>
  <div class="bajo">
    <p>ReviewsPR le pide una reseña a cada cliente de tu negocio y te ayuda a contestar cada una. Tú sigues atendiendo.</p>
    <div class="acciones">
      <span class="mono">Para negocios en Puerto Rico</span>
      <a class="boton" href="${contacto}">Quiero más reseñas <i aria-hidden="true">→</i></a>
    </div>
  </div>
</div>

<div class="cinta" aria-hidden="true"><div>${cinta}${cinta}</div></div>

<main>
  <section id="como-funciona">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Cómo funciona</span>De la caja <em>a Google.</em></h2>
      <p>Las buenas reseñas son la razón por la que la gente escoge un negocio. Nosotros nos encargamos de que lleguen.</p>
    </div>
    <div class="como">
      <ol class="pasos">
        ${PASOS.map(([t, d], i) => `<li data-n="${i + 1}"${i ? '' : ' class="activo"'}>
          <span class="mono">0${i + 1} / 04</span>
          <div><h3>${t}</h3><p>${d}</p></div>
          ${telefono(`<div class="pantalla">${PANTALLAS[i]}</div>`, 'mini')}
        </li>`).join('\n        ')}
      </ol>
      <div class="pegado">
        ${telefono(PANTALLAS.map((p) => `<div class="pantalla">${p}</div>`).join(''), '" data-paso="1')}
        <p class="mono" style="text-align:center;margin-top:1.5rem;color:var(--gris)">Ejemplo</p>
      </div>
    </div>
  </section>

  <section class="reglas oscuro" id="reglas">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Nuestras reglas</span>Reseñas reales, <em>hechas bien.</em></h2>
      <p>Seguimos las reglas de Google y la ley. Así tus reseñas se quedan publicadas.</p>
    </div>
    <dl>
      ${REGLAS.map(([t, d], i) => `<div class="regla"><span class="mono">0${i + 1}</span><dt>${t}</dt><dd>${d}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <section class="quien">
    <span class="mono etiqueta">Para quién</span>
    <p class="lista sube">Restaurantes, <em>cafés,</em> salones, <em>barberías,</em> talleres.</p>
    <p class="nota">Si tu cliente llega al mostrador, ReviewsPR es para tu negocio.</p>
  </section>

  <section class="cierre" id="contacto">
    <h2 class="sube">Que tus clientes <em>hablen por ti.</em></h2>
    <div class="acciones">
      <a class="boton" href="${contacto}">Quiero más reseñas <i aria-hidden="true">→</i></a>
      <p>Cuéntanos de tu negocio y te explicamos cómo empezar.</p>
    </div>
  </section>
</main>

<footer class="oscuro">
  <div class="fila">
    <span>ReviewsPR.com · Servicio de reseñas en Puerto Rico</span>
    <span>Hecho por Estable Studio</span>
  </div>
  <div class="gigante" aria-hidden="true">${MARCA('#FF4A1C')}<span>Reviews<em>PR</em></span></div>
</footer>

<script>
(function () {
  // El teléfono cambia de pantalla con el paso que está en el centro.
  var tel = document.querySelector('.pegado .telefono');
  var pasos = document.querySelectorAll('.pasos li');
  if (tel && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        pasos.forEach(function (p) { p.classList.toggle('activo', p === e.target); });
        tel.dataset.paso = e.target.dataset.n;
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    pasos.forEach(function (p) { io.observe(p); });
  }
  // Las tarjetas de la portada siguen un poco al puntero.
  var portada = document.querySelector('.portada'), llegada = document.querySelector('.llegada');
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    portada.addEventListener('pointermove', function (e) {
      llegada.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
      llegada.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
    });
  }
})();
</script>
</body>
</html>`;
}

// Dibujo decorativo con forma de código QR (no se puede escanear).
const QR_DE_MUESTRA = (() => {
  const n = 21;
  const esquina = (x, y) => (cx, cy) => {
    const dx = cx - x, dy = cy - y;
    if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5);
  };
  const esquinas = [esquina(0, 0), esquina(n - 7, 0), esquina(0, n - 7)];
  let cuadros = '';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let on = null;
      for (const e of esquinas) { const r = e(x, y); if (r !== null) on = r; }
      const borde = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (on === null) on = !borde && ((x * 7 + y * 13 + x * y * 5) % 11) % 2 === 0;
      if (on) cuadros += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg class="qr" viewBox="-1 -1 ${n + 2} ${n + 2}" fill="#14110F" shape-rendering="crispEdges">${cuadros}</svg>`;
})();
