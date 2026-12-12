import { FOTO_STAND, FOTO_STAND_CERCA } from './sticker-foto.js';
// ReviewsPR: la portada (embudo B). La oferta de entrada es el Stand de counter a $37, más el envío
// ($8.95, lo que cobra Tap Tag a Puerto Rico); al pagar se puede añadir un sticker con chip ($19).
// La portada muestra el precio una sola vez, arriba. El envío, el sticker añadido y las ofertas
// después del pago salen solo en el embudo (pago, upsell), no aquí. Ver docs/embudo-ghl.md, «Embudo B».

// Adónde va el botón: la página de orden del embudo B en HighLevel.
// PENDIENTE: poner el enlace antes de publicar. Mientras, el botón baja al final y se marca como demo.
export const PEDIDO_STICKER = '';

export const PRECIO_STAND = 37;
export const PRECIO_STICKER_ANADIDO = 19;
// Lo paga el cliente aparte, a costo: lo que Tap Tag cobra por un pedido a Puerto Rico.
export const ENVIO = '8.95';

const PREGUNTAS = [
  ['¿Hay mensualidad?', 'No. Pagas una sola vez y el stand es tuyo. La cuenta para cambiar el enlace y ver los usos va incluida.'],
  ['¿Todos los celulares lo leen?', 'Con el chip, acercando el celular: los iPhone desde el XR y casi todos los Android con NFC, sin app. Los que no lo leen escanean el código QR con la cámara. Entre los dos, llegas a casi todos.'],
  ['¿Y si me dejan una reseña mala?', 'Le pides a todos igual, así que tu perfil enseña cómo es tu negocio de verdad. Contesta el mismo día, con calma: la gente que lee tus reseñas lee también cómo contestas.'],
  ['¿Y si no me llega ninguna reseña?', 'Contestas el email de tu orden antes de que pasen 30 días desde que te llegó. Miramos tu perfil de Google y, si en los 14 días no llegó ni una reseña nueva, te devolvemos lo que pagaste por los productos de esa orden. El envío y el IVU no se devuelven.'],
  ['¿Qué necesito para que funcione?', 'Un perfil de negocio en Google (Google Business Profile), el que sale en Maps con tus reseñas. Si todavía no tienes, Google te deja crearlo gratis. Sin perfil, el stand no tiene adónde llevar a tu cliente.'],
  ['¿Tengo que configurar algo?', 'No. Al pedir escoges tu negocio de la lista de Google, y el stand llega programado con tu página de reseñas. Lo sacas del paquete, lo pones y lo pruebas con tu celular.'],
  ['Google ya me da un código QR gratis. ¿Para qué el stand?', 'Ese QR funciona: si lo imprimes y lo pegas en el counter, ya estás pidiendo reseñas. Lo que el stand añade es el chip, para el que prefiere acercar el celular; una pieza firme hecha para el counter, que llega programada; y tu cuenta, donde ves cuántas veces lo usan y cambias el enlace sin tocar el stand.'],
  ['¿En qué idioma está?', 'El diseño dice «Google Reviews · Please leave us a review · Tap or Scan», en inglés. Por eso lo señalas al cobrar con una frase en español.'],
  ['¿Dónde lo pongo?', 'Al lado de donde cobras: junto a la registradora o al lector de tarjetas, de frente al cliente. El metal puede tapar la señal del chip: si tu counter es de metal, pruébalo con tu celular antes de dejarlo fijo.'],
  ['¿Cuándo llega?', 'Sale el próximo día laborable y llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.'],
  ['¿Y si cambio de negocio o de enlace?', 'Lo cambias tú, sin tocar el stand. Con tu pedido te llega el enlace de tu cuenta: ahí escoges otro negocio de Google o pegas tu enlace de reseñas de Facebook, Yelp o Tripadvisor, y desde ese momento el stand lleva ahí. El chip y el QR abren reviewspr.com, que pasa a tu cliente a esa página al instante.'],
  ['¿Puedo ver cuántas veces lo usan?', 'Sí. En tu cuenta ves cuántas veces tocaron el chip o escanearon el código: hoy, en la semana, en el mes y por semana. Cuenta usos, no reseñas: las reseñas nuevas las ves en Google.'],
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
<title>Stand de Reseñas ReviewsPR: tus clientes contentos, en Google</title>
<meta name="description" content="Un stand con chip y código QR para el lado de donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. Llega programado a cualquier pueblo de Puerto Rico.">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#F4EFE6">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<style>
:root {
  --flamboyan: #FF4A1C; --flamboyan-osc: #B8300F; --flamboyan-tx: #D63A0C;
  --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF;
  --gris: #5E574F; --linea: #D9D0C2; --texto-osc: #CFC8BC; --madera: #E9B300;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
  --borde: clamp(1.25rem, 4vw, 3.5rem);
  --curva: cubic-bezier(.16, 1, .3, 1);
}
* { box-sizing: border-box; min-width: 0; }
html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--titular); -webkit-font-smoothing: antialiased; overflow-x: clip; }
h1, h2, h3, p, ul, ol, dl, dd, figure { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 78%; letter-spacing: -.045em; line-height: .9; text-wrap: balance; }
em { font-style: normal; color: var(--flamboyan-tx); }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--flamboyan-osc); outline-offset: 4px; border-radius: 6px; }
.oscuro :focus-visible, .cierre :focus-visible { outline-color: var(--tinta); }
.oscuro :focus-visible { outline-color: var(--sol); }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.pin { height: 1.15em; width: auto; flex: none; }
.envoltura { max-width: 82rem; margin: 0 auto; padding: 0 var(--borde); }

/* Barra */
.barra { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--sal) 88%, transparent); backdrop-filter: blur(10px); }
.barra .envoltura { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 4.25rem; }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.55rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; min-height: 44px; }
.logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -.01em; }
.navega { display: flex; align-items: center; gap: clamp(.75rem, 2vw, 1.75rem); font-weight: 600; font-size: .98rem; }
.navega a:not(.pastilla) { text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size .3s var(--curva); padding: .6rem 0; }
.navega a:not(.pastilla):hover { background-size: 100% 2px; }
.pastilla { display: inline-flex; align-items: center; min-height: 44px; background: var(--tinta); color: var(--sal); padding: 0 1.2rem; border-radius: 99px; text-decoration: none; font-weight: 700; transition: background .2s, color .2s, transform .15s var(--curva); }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); transform: translateY(-1px); }

/* Botón */
.boton { display: inline-flex; align-items: center; gap: .9rem; min-height: 3.6rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 800; font-size: clamp(1.05rem, 1.4vw, 1.25rem); letter-spacing: -.01em; padding: .55rem .6rem .55rem 1.5rem; border-radius: 99px; box-shadow: 0 5px 0 var(--flamboyan-osc); transition: background .2s, color .2s, transform .15s var(--curva), box-shadow .15s var(--curva); }
.boton i { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; transition: transform .3s var(--curva); }
.boton:hover { transform: translateY(2px); box-shadow: 0 3px 0 var(--flamboyan-osc); }
.boton:hover i { transform: translateX(3px) rotate(-8deg); }
.boton:active, .pastilla:active { transform: translateY(5px) scale(.98); box-shadow: 0 0 0 var(--flamboyan-osc); }
.demo { display: inline-block; font: 500 .7rem/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; background: var(--sol); padding: .4rem .65rem; border-radius: 6px; }

section { padding: clamp(4.5rem, 10vw, 8rem) 0; }
.problema { padding-bottom: 0; }
.titulo { font-size: clamp(2.6rem, 6.4vw, 5.6rem); }
.bajada { color: var(--gris); font-size: clamp(1.1rem, 1.5vw, 1.3rem); max-width: 34rem; }

/* Portada */
.portada { padding: clamp(1.5rem, 4vw, 3rem) 0 clamp(3rem, 6vw, 5rem); }
.portada .envoltura { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: clamp(2rem, 5vw, 5rem); align-items: center; min-height: min(calc(100svh - 7.5rem), 52rem); }
.portada h1 { font-size: clamp(2.9rem, 5.6vw, 5.4rem); margin-top: 1rem; }
.portada h1 span { display: block; }
.portada .bajada { margin-top: 1.6rem; }
.precio { display: flex; align-items: baseline; gap: .8rem; flex-wrap: wrap; margin: 2rem 0 1.6rem; }
.precio b { font-size: clamp(3rem, 5.4vw, 4.4rem); font-weight: 800; font-stretch: 76%; letter-spacing: -.05em; line-height: .9; }
.precio span { color: var(--gris); max-width: 14rem; line-height: 1.35; }
.acciones { display: flex; align-items: center; gap: 1rem 1.25rem; flex-wrap: wrap; }
.sello-chico { display: inline-flex; align-items: center; gap: .6rem; font-weight: 600; font-size: .95rem; }
.sello-chico b { display: grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 50%; background: var(--tinta); color: var(--sol); font-weight: 800; font-size: .95rem; font-stretch: 78%; transform: rotate(-8deg); }

@keyframes sube { from { opacity: 0; transform: translateY(.45em); } }
.entra > * { animation: sube .9s var(--curva) both; }
.entra > :nth-child(2) { animation-delay: .06s; } .entra > :nth-child(3) { animation-delay: .14s; }
.entra > :nth-child(4) { animation-delay: .2s; } .entra > :nth-child(5) { animation-delay: .26s; }
.portada h1 span { animation: sube 1s var(--curva) both; }
.portada h1 span:nth-child(2) { animation-delay: .08s; } .portada h1 span:nth-child(3) { animation-delay: .16s; }

/* Foto del stand */
.foto { position: relative; width: 100%; max-width: 34rem; justify-self: end; aspect-ratio: 4 / 5; max-height: calc(100svh - 9rem); border-radius: clamp(1.5rem, 3vw, 2.5rem); overflow: hidden; background: #2A2521; animation: sube 1s var(--curva) .1s both; }
.foto img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .8s var(--curva); }
.foto:hover img { transform: scale(1.025); }
.foto .marca-ilus { position: absolute; top: 1rem; left: 1rem; font: 500 .7rem/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; background: rgba(255,255,255,.85); padding: .4rem .6rem; border-radius: .5rem; }

/* Tres datos */
.datos { border-block: 1px solid var(--linea); padding: 0; }
.datos ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.datos li { padding: clamp(1.5rem, 3vw, 2.25rem) clamp(1rem, 2vw, 1.75rem) clamp(1.5rem, 3vw, 2.25rem) 0; display: grid; gap: .35rem; }
.datos li + li { border-left: 1px solid var(--linea); padding-left: clamp(1rem, 2.5vw, 2.25rem); }
.datos b { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.04em; line-height: 1; }
.datos span { color: var(--gris); }

/* Pasos */
.pasos-cab { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1.5rem 3rem; align-items: end; margin-bottom: clamp(2.5rem, 5vw, 4rem); }
.pasos { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1rem, 2vw, 1.5rem); }
.pasos li { display: grid; gap: 1.1rem; align-content: start; }
.dibujo { aspect-ratio: 5 / 4; border-radius: 1.5rem; display: grid; place-items: center; position: relative; overflow: hidden; transition: transform .4s var(--curva); }
.pasos li:hover .dibujo { transform: translateY(-2px); }
.pasos li:nth-child(1) .dibujo { background: var(--papel); border: 1px solid var(--linea); }
.pasos li:nth-child(2) .dibujo { background: var(--tinta); }
.pasos li:nth-child(3) .dibujo { background: var(--flamboyan); }
.pasos .n { font: 800 1rem/1 var(--titular); display: inline-grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--tinta); color: var(--sol); }
.pasos h3 { font-size: clamp(1.5rem, 2.2vw, 1.9rem); display: flex; gap: .7rem; align-items: center; }
.pasos p { color: var(--gris); max-width: 24rem; }
.d-foto { width: 100%; height: 100%; object-fit: cover; }
.d-sticker { width: 34%; aspect-ratio: 1; border-radius: 50%; background: var(--papel); box-shadow: 0 0 0 1px var(--linea), 0 14px 24px -14px rgba(20,17,15,.5); display: grid; place-items: center; }

.d-mano { position: absolute; right: 16%; bottom: 14%; width: 22%; aspect-ratio: 1; border: 3px dashed var(--flamboyan); border-radius: 50%; }
.d-globo { max-width: 78%; background: var(--sal); color: var(--tinta); font: 700 clamp(1rem, 1.6vw, 1.25rem)/1.2 var(--titular); letter-spacing: -.01em; padding: 1rem 1.2rem; border-radius: 1.2rem 1.2rem 1.2rem .25rem; }
.d-tel { width: 30%; aspect-ratio: 9 / 17; background: var(--tinta); border-radius: 14% / 8%; padding: 4%; transform: rotate(-6deg); box-shadow: 0 18px 30px -16px rgba(20,17,15,.6); }
.d-tel div { height: 100%; border-radius: 10% / 6%; background: var(--papel); display: grid; place-items: center; align-content: center; gap: 8%; }
.estr { display: flex; }
.estr i { aspect-ratio: 1; clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.d-tel .estr { gap: 3%; justify-content: center; } .d-tel .estr i { width: 16%; background: var(--sol); }
.d-tel b { font: 800 clamp(.6rem, 1vw, .8rem)/1.1 var(--titular); text-align: center; padding: 0 8%; }

/* La frase */
.frase { background: var(--papel); }
.frase .mono { color: var(--flamboyan-tx); }
.frase q { display: block; margin-top: 1.5rem; font: 800 clamp(2.4rem, 6.6vw, 6.4rem)/.95 var(--titular); font-stretch: 78%; letter-spacing: -.045em; quotes: "«" "»"; text-wrap: balance; max-width: 21ch; }
.frase q .p { color: #C9C0B3; transition: color .5s ease; }
.frase.vista q .p { color: var(--tinta); }
.frase.vista q .p.ac { color: var(--flamboyan-tx); }
.frase .nota { margin-top: 2rem; color: var(--gris); max-width: 38rem; font-size: 1.1rem; }

/* Garantía */
.garantia { background: var(--tinta); color: var(--sal); }
.garantia .envoltura { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: clamp(2rem, 6vw, 6rem); align-items: center; }
.garantia .dias { font: 800 clamp(9rem, 26vw, 22rem)/.78 var(--titular); font-stretch: 75%; letter-spacing: -.07em; color: var(--sol); }
.garantia .dias small { display: block; font-size: .16em; letter-spacing: -.02em; line-height: 1; color: var(--sal); margin-top: .5em; }
.garantia .grande { font-size: clamp(1.45rem, 2.6vw, 2.15rem); font-weight: 700; line-height: 1.2; letter-spacing: -.02em; max-width: 34rem; }
.garantia .como { margin-top: 1.5rem; color: var(--texto-osc); max-width: 32rem; }

/* Reglas y no */
.reglas .envoltura { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0; }
.reglas .col { padding-right: clamp(1.5rem, 4vw, 4rem); }
.reglas .col + .col { border-left: 1px solid var(--linea); padding: 0 0 0 clamp(1.5rem, 4vw, 4rem); }
.reglas h2 { font-size: clamp(2.2rem, 4.2vw, 3.6rem); }
.reglas ul { list-style: none; padding: 0; margin-top: 2rem; display: grid; }
.reglas li { display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: .75rem; padding: 1rem 0; border-top: 1px solid var(--linea); font-size: 1.1rem; }
.reglas li::before { content: "✓"; font-weight: 800; color: #1F8A4C; }
.reglas .no li::before { content: "✕"; color: var(--flamboyan-tx); }

/* Preguntas */
.preguntas .envoltura { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(2rem, 5vw, 5rem); align-items: start; }
.preguntas .cab { position: sticky; top: 6rem; display: grid; gap: 1rem; }
.faq { border-top: 2px solid var(--tinta); }
.faq details { border-bottom: 1px solid var(--linea); }
.faq summary { cursor: pointer; font-weight: 700; font-size: clamp(1.1rem, 1.6vw, 1.3rem); letter-spacing: -.01em; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.2rem 0; min-height: 44px; transition: color .2s; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary:hover { color: var(--flamboyan-tx); }
.faq summary::after { content: ""; flex: none; width: 2rem; height: 2rem; border-radius: 50%; background: var(--papel) center / 12px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M6 1v10M1 6h10' stroke='%2314110F' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); border: 1px solid var(--linea); transition: transform .3s var(--curva), background-color .2s; }
.faq details[open] summary::after { transform: rotate(45deg); background-color: var(--sol); }
.faq p { padding: 0 3rem 1.4rem 0; color: var(--gris); font-size: 1.05rem; }

/* Cierre */
.cierre { background: var(--flamboyan); overflow: hidden; }
.cierre .envoltura { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
.cierre .titulo { font-size: clamp(3rem, 7.4vw, 6.6rem); }
.pd { margin-top: 1.75rem; max-width: 34rem; font-size: 1.05rem; }
.incluye { list-style: none; padding: 0; display: grid; gap: .1rem; margin: 2rem 0; font-weight: 700; font-size: 1.15rem; }
.incluye li { display: flex; gap: .75rem; align-items: baseline; padding: .55rem 0; border-bottom: 1px solid rgba(20,17,15,.18); }
.incluye li::before { content: "✓"; }
.cierre .boton { background: var(--tinta); color: var(--sal); box-shadow: 0 5px 0 #000; }
.cierre .boton:hover { box-shadow: 0 3px 0 #000; }
.cierre .boton i { background: var(--sol); color: var(--tinta); }
.disco { justify-self: center; width: min(100%, 26rem); aspect-ratio: 1; border-radius: 50%; background: var(--papel); display: grid; place-items: center; align-content: center; gap: .3rem; box-shadow: 0 30px 60px -30px rgba(20,17,15,.55); transform: rotate(-8deg); transition: transform .6s var(--curva); }
.disco:hover { transform: rotate(-4deg) scale(1.02); }
.disco b { font: 800 clamp(5rem, 12vw, 9rem)/.85 var(--titular); font-stretch: 74%; letter-spacing: -.06em; }
.disco span { font-weight: 700; text-align: center; max-width: 12rem; line-height: 1.2; }

footer { background: var(--tinta); color: var(--texto-osc); padding: 2rem 0; font-size: .9rem; }
footer .envoltura { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }

/* Barra de pedido en el celular */
.fija { display: none; }
@media (max-width: 760px) {
  .fija { display: flex; position: fixed; left: .75rem; right: .75rem; bottom: .75rem; z-index: 30; align-items: center; justify-content: space-between; gap: 1rem; background: var(--tinta); color: var(--sal); border-radius: 99px; padding: .45rem .45rem .45rem 1.25rem; box-shadow: 0 0 0 1px rgba(244,239,230,.22), 0 12px 30px -10px rgba(20,17,15,.6); transform: translateY(150%); transition: transform .4s var(--curva); }
  .fija.ver { transform: none; }
  .fija b { font-size: 1.3rem; font-stretch: 80%; letter-spacing: -.03em; }
  .fija a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 1.25rem; border-radius: 99px; background: var(--flamboyan); color: var(--tinta); font-weight: 800; text-decoration: none; }
  footer { padding-bottom: 6rem; }
  .navega a:not(.pastilla) { display: none; }
}
@media (max-width: 900px) {
  .portada .envoltura, .cierre .envoltura, .preguntas .envoltura, .reglas .envoltura, .pasos-cab, .garantia .envoltura { grid-template-columns: minmax(0, 1fr); }
  .portada .envoltura { min-height: 0; }
  .foto { justify-self: stretch; max-width: 30rem; margin-inline: auto; max-height: none; }
  .pasos { grid-template-columns: minmax(0, 1fr); }
  .dibujo { aspect-ratio: 16 / 9; }
  .reglas .col + .col { border-left: 0; padding: 3rem 0 0; }
  .reglas .col { padding: 0; }
  .preguntas .cab { position: static; }
  .datos ul { grid-template-columns: minmax(0, 1fr); }
  .datos li + li { border-left: 0; border-top: 1px solid var(--linea); padding-left: 0; }
  .disco { width: min(80%, 20rem); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .frase q .p { color: var(--tinta); } .frase q .p.ac { color: var(--flamboyan-tx); }
}
</style>
</head>
<body>
<header class="barra">
  <div class="envoltura">
    <a class="logo" href="/" aria-label="ReviewsPR, inicio">${PIN('#14110F', '#FFC400')}<span>Reviews<em>PR</em></span></a>
    <nav class="navega" aria-label="Secciones">
      <a href="#como">Cómo funciona</a>
      <a href="#garantia">Garantía</a>
      <a href="#preguntas">Preguntas</a>
      <a class="pastilla" href="${destino}">Quiero el stand</a>
    </nav>
  </div>
</header>

<main>
  <section class="portada" aria-labelledby="h-portada">
    <div class="envoltura">
      <div class="entra">
        <p class="mono">La reseña al cobrar</p>
        <h1 id="h-portada"><span>Tus clientes</span><span>ya están contentos.</span><span><em>Falta que lo digan en Google.</em></span></h1>
        <p class="bajada">Un stand con chip y código QR al lado de donde cobras. Tu cliente lo toca con el celular o escanea, y ya está escribiendo tu reseña en Google. Llega programado con tu negocio.</p>
        <div class="precio"><b>$${PRECIO_STAND}</b><span>una sola vez, sin mensualidad</span></div>
        <div class="acciones">
          <a class="boton" href="${destino}">Quiero el stand <i aria-hidden="true">→</i></a>
          ${demo ? '<span class="demo">Demo · el botón todavía no lleva al pago</span>' : '<span class="sello-chico"><b>14</b>días de garantía</span>'}
        </div>
      </div>
      <figure class="foto">
        <img src="${FOTO_STAND}" alt="El stand de counter, blanco con el logo de Google, chip y código QR, junto a la registradora de una cafetería." width="900" height="1125" fetchpriority="high">
        <span class="marca-ilus">Foto del stand real</span>
      </figure>
    </div>
  </section>

  <section class="datos" aria-label="Lo básico">
    <div class="envoltura">
      <ul>
        <li><b>Llega programado</b><span>Con tu página de reseñas. No configuras nada.</span></li>
        <li><b>Un solo pago</b><span>Sin mensualidad. Cambiar el enlace y ver los usos va incluido.</span></li>
        <li><b>Garantía de 14 días</b><span>Si no llega ni una reseña nueva, te devolvemos lo que pagaste por el stand (no el envío ni el IVU).</span></li>
      </ul>
    </div>
  </section>

  <section class="problema" aria-labelledby="h-problema">
    <div class="envoltura">
      <div class="pasos-cab">
        <h2 class="titulo" id="h-problema">Te dicen «¡qué bueno todo!» y se van.</h2>
        <div>
          <p class="bajada">Les pides la reseña y te dicen que sí. Pero en la casa tienen que abrir Google, buscar tu negocio, encontrar las reseñas y tocar «Escribir reseña». Cuatro pasos, horas después, cuando el momento ya pasó. Ahí se queda en «después lo hago».</p>
          <p class="bajada" style="margin-top:1rem">Y mientras, el que busca dónde comer o dónde recortarse compara estrellas, y ve las del negocio de al lado.</p>
        </div>
      </div>
    </div>
  </section>
  <section id="como" aria-labelledby="h-como">
    <div class="envoltura">
      <div class="pasos-cab">
        <h2 class="titulo" id="h-como">La reseña al cobrar.</h2>
        <p class="bajada">En el counter, tu cliente todavía está ahí y todavía está contento. Con el stand, los cuatro pasos se vuelven uno: un toque. Sirve en cafeterías, barberías, salones, colmados, talleres y en cualquier negocio donde la gente pasa por el counter.</p>
      </div>
      <ol class="pasos">
        <li><div class="dibujo" aria-hidden="true"><img class="d-foto" src="${FOTO_STAND_CERCA}" alt="" width="640" height="640" loading="lazy"></div><h3><span class="n">1</span>Lo pones donde cobras.</h3><p>Junto a la registradora o al lector de tarjetas, de frente al cliente.</p></li>
        <li><div class="dibujo" aria-hidden="true"><div class="d-globo">«Si te gustó, acerca el celular aquí o escanea el código.»</div></div><h3><span class="n">2</span>Lo señalas al cobrar.</h3><p>Una frase, a todos por igual. Tú o quien cobre.</p></li>
        <li><div class="dibujo" aria-hidden="true"><div class="d-tel"><div><div class="estr"><i></i><i></i><i></i><i></i><i></i></div><b>Escribe una reseña</b></div></div></div><h3><span class="n">3</span>El cliente acerca el celular.</h3><p>O escanea el QR. Se abre tu página de reseñas en Google, sin app y sin buscar tu negocio.</p></li>
      </ol>
    </div>
  </section>

  <section class="reglas beneficios" aria-label="Lo que cambia">
    <div class="envoltura">
      <div class="col">
        <h2>Lo que cambia en tu counter.</h2>
        <ul>
          <li>La reseña se escribe en el counter, no «después».</li>
          <li>Sin app y sin buscar tu negocio: chip o código QR.</li>
          <li>Si cambias de local o de página, cambias el enlace desde tu cuenta, sin tocar el stand.</li>
          <li>Ves cuántas veces lo usan: hoy, en la semana y en el mes.</li>
        </ul>
      </div>
      <div class="col">
        <h2>Y funciona aunque…</h2>
        <ul>
          <li>…no tengas tiempo de explicar nada: es una frase al cobrar.</li>
          <li>…tus clientes no sepan qué es NFC: el que no lo usa, escanea el código QR.</li>
          <li>…no seas de tecnología: llega programado, lo sacas del paquete y lo pones.</li>
        </ul>
      </div>
    </div>
  </section>
  <section class="frase" id="frase" aria-labelledby="h-frase">
    <div class="envoltura">
      <h2 class="mono" id="h-frase">La frase que dices al cobrar</h2>
      <q>${'Si te gustó, |acerca |el |celular |aquí |y |déjanos |una |reseña.'.split('|').map((w, i) => `<span class="p${i >= 1 && i <= 4 ? ' ac' : ''}">${w}</span>`).join('')}</q>
      <p class="nota">A todos, igual: al que vino contento y al que no. Así lo pide Google, y así tu perfil se ve como de verdad es.</p>
    </div>
  </section>

  <section class="garantia oscuro" id="garantia" aria-labelledby="h-garantia">
    <div class="envoltura">
      <p class="dias" aria-hidden="true">14<small>días</small></p>
      <div>
        <h2 class="mono" id="h-garantia" style="color:var(--sol);margin-bottom:1.25rem">Garantía de 14 días</h2>
        <p class="grande">Si en los 14 días después de que te llegue no llega ni una reseña nueva a tu perfil de Google, te devolvemos lo que pagaste por los productos de esa orden. El envío y el IVU no se devuelven. Lo que te llegó, te lo quedas.</p>
        <p class="como">Para pedirla, contestas el email de tu orden antes de que pasen 30 días desde que te llegó.</p>
      </div>
    </div>
  </section>

  <section class="reglas" aria-label="Reglas">
    <div class="envoltura">
      <div class="col">
        <h2>Las reglas de Google.</h2>
        <ul>
          <li>Se le pide a todos igual. No escogemos a quién.</li>
          <li>Nada a cambio de una reseña: ni descuentos ni regalos.</li>
          <li>No escondemos las reseñas malas. Cada cliente va directo a Google.</li>
        </ul>
      </div>
      <div class="col no">
        <h2>No lo compres si…</h2>
        <ul>
          <li>Tu negocio no tiene perfil en Google.</li>
          <li>Tus clientes nunca pasan por un counter: todo lo vendes por internet.</li>
          <li>Quieres escoger a quién se le pide la reseña. Va contra las reglas de Google, y no lo hacemos.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="preguntas" id="preguntas" aria-labelledby="h-preg">
    <div class="envoltura">
      <div class="cab"><h2 class="titulo" id="h-preg">Lo que todos preguntan.</h2></div>
      <div class="faq">
        ${PREGUNTAS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="cierre" id="pedir" aria-labelledby="h-pedir">
    <div class="envoltura">
      <div>
        <h2 class="titulo" id="h-pedir">Pide tu stand.</h2>
        <ul class="incluye">
          <li>El stand, con chip y QR programados con tu página de reseñas</li>
          <li>Llega por correo a cualquier pueblo de Puerto Rico</li>
          <li>Tu cuenta: cambias el enlace cuando quieras y ves cuántas veces lo usan</li>
          <li>Garantía de 14 días</li>
          <li>Una sola vez: sin mensualidad</li>
        </ul>
        <div class="acciones">
          <a class="boton" href="${demo ? '#pedir' : destino}">Quiero el stand <i aria-hidden="true">→</i></a>
          ${demo ? '<span class="demo">Demo · el botón todavía no lleva al pago</span>' : ''}
        </div>
        <p class="pd"><b>P.D.</b> Lo peor que puede pasar: en 14 días no llega ni una reseña nueva, te devolvemos lo que pagaste por el stand (no el envío ni el IVU) y el stand te lo quedas.</p>
      </div>
      <div class="disco" aria-hidden="true"><b>14</b><span>días de garantía</span></div>
    </div>
  </section>
</main>

<div class="fija" id="fija"><b>Stand ReviewsPR</b><a href="${demo ? '#pedir' : destino}">Quiero el stand</a></div>

<footer>
  <div class="envoltura">
    <span>ReviewsPR.com · Que Google lo sepa. ReviewsPR no está afiliado con Google. Google es marca de Google LLC.</span>
    <span>Hecho por Estable Studio</span>
  </div>
</footer>
<script>
{
  const frase = document.getElementById('frase');
  const fija = document.getElementById('fija');
  const portada = document.querySelector('.portada');
  const cierre = document.getElementById('pedir');
  if ('IntersectionObserver' in window) {
    const vf = new IntersectionObserver((e) => { if (e[0].isIntersecting) { frase.classList.add('vista'); vf.disconnect(); } }, { threshold: .35 });
    vf.observe(frase);
    let fueraPortada = false, enCierre = false;
    const pon = () => fija.classList.toggle('ver', fueraPortada && !enCierre);
    new IntersectionObserver((e) => { fueraPortada = !e[0].isIntersecting; pon(); }).observe(portada);
    new IntersectionObserver((e) => { enCierre = e[0].isIntersecting; pon(); }).observe(cierre);
  } else { frase.classList.add('vista'); }
}
</script>
</body>
</html>`;
}
