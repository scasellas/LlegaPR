// ReviewsPR: página para suscribirse al Panel ReviewsPR ($29 al mes) fuera del embudo,
// en reviewspr.com/panel. La enlaza el correo de la primera semana (docs/embudo/correos.html)
// para los dueños que dijeron que no en la compra.
// Reglas de la suscripción: nada marcado de antemano, sin prueba gratis, el precio y
// "cada mes hasta que lo canceles" junto al botón, se cancela con el enlace del recibo,
// y va aparte de la garantía del stand.
// El botón lleva al formulario de pago de HighLevel (PANEL_PEDIDO). Al pagar, HighLevel
// manda al dueño a /panel/registro para conectar sus sitios.

export const PANEL_PEDIDO = '';

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const INCLUYE = [
  'Tus reseñas de Google y de Facebook en una sola página, en español',
  'Un aviso cada vez que llega una nueva',
  'Una respuesta escrita para cada reseña: la apruebas, la cambias o la borras',
  'Cuántas llegan cada mes y cómo va tu promedio',
  'Lo conectas en 5 minutos con tu cuenta de Google y tu página de Facebook',
];

const PREGUNTAS = [
  ['¿Necesito saber de computadoras?', 'No. Entras con tu email, tocas «Conectar con Google» y «Conectar con Facebook», y ya. Funciona en el celular.'],
  ['¿Publican sin preguntarme?', 'Las de 1 a 3 estrellas, nunca. Las de 4 y 5 pueden salir solas si tú lo activas. Viene apagado.'],
  ['¿Y si lo cancelo?', 'Usas el enlace de tu recibo y no se cobra más. Tus reseñas y tus respuestas se quedan en Google y en Facebook: son tuyas.'],
  ['¿Tiene que ver con la garantía del stand?', 'No. La garantía de 14 días del stand sigue igual, tengas el panel o no. El panel no tiene prueba gratis.'],
];

export function paginaSuscribir({ pago = PANEL_PEDIDO } = {}) {
  const demo = !pago;
  const destino = escapar(pago || '#precio');
  const lista = INCLUYE.map((t) => `<li>${t}</li>`).join('');
  const preguntas = PREGUNTAS.map(([p, r]) => `<div><h3>${p}</h3><p>${r}</p></div>`).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Panel ReviewsPR · $29 al mes</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root { --flamboyan: #FF4A1C; --flamboyan-osc: #B8300F; --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF; --gris: #6B635A; --linea: #E4DCCF; --bien: #1F8A4C;
  --texto: "Bricolage Grotesque", system-ui, -apple-system, "Segoe UI", sans-serif; --mono: "DM Mono", ui-monospace, Menlo, monospace; }
* { box-sizing: border-box; min-width: 0; }
html { color-scheme: light; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--texto); overflow-x: clip; }
p, h1, h2, h3 { margin: 0; }
h1, h2, h3 { font-weight: 800; font-stretch: 80%; letter-spacing: -.04em; line-height: .98; text-wrap: balance; }
h1 { font-size: clamp(2.4rem, 6vw, 4.2rem); }
h2 { font-size: clamp(1.8rem, 4vw, 2.6rem); }
h3 { font-size: 1.15rem; letter-spacing: -.02em; line-height: 1.15; }
em { font-style: normal; color: var(--flamboyan); }
.envoltura { max-width: 64rem; margin: 0 auto; padding: 0 clamp(1rem, 4vw, 2.5rem); }
.mono { font: 500 .72rem/1.3 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.25rem 0; flex-wrap: wrap; }
.logo { font-weight: 800; font-size: 1.375rem; letter-spacing: -.03em; color: inherit; text-decoration: none; }
.logo span { color: var(--flamboyan); }
.pastilla { font-weight: 700; font-size: .8125rem; background: #FFF1C2; border: 1px solid #F2D77A; border-radius: 99px; padding: .35rem .8rem; }
.cabeza { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(1.5rem, 5vw, 4rem); align-items: center; padding: clamp(1.5rem, 5vw, 3.5rem) 0; }
.cabeza p { margin-top: 1.1rem; color: #3B342F; font-size: 1.15rem; max-width: 34rem; }
.cabeza .ir { margin-top: 1.5rem; display: inline-block; color: var(--tinta); font-weight: 700; }
.mock { background: var(--papel); border: 1px solid var(--linea); border-radius: 1.25rem; padding: 1.25rem; display: grid; gap: .8rem; box-shadow: 0 24px 50px rgba(20,17,15,.12); }
.mock .quien { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; font-size: .875rem; color: var(--gris); }
.mock .quien b { color: var(--tinta); font-size: 1rem; }
.mock .e { color: #E8A100; letter-spacing: .05em; }
.mock .sitio { font: 500 .65rem/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; padding: .3rem .45rem; border-radius: .35rem; background: var(--sal); }
.mock .cita { font-size: 1.0625rem; line-height: 1.4; }
.mock .resp { border-left: 3px solid var(--flamboyan); background: var(--sal); border-radius: 0 .7rem .7rem 0; padding: .8rem .9rem; font-size: .975rem; line-height: 1.45; }
.mock .resp .mono { display: block; margin-bottom: .35rem; color: var(--gris); }
.mock .acciones { display: flex; gap: .5rem; flex-wrap: wrap; }
.mock .acciones span { font-weight: 700; font-size: .875rem; border-radius: 99px; padding: .5rem 1rem; border: 1.5px solid var(--tinta); }
.mock .acciones span:first-child { background: var(--tinta); color: var(--sal); }
.mock .ejemplo { justify-self: start; font-size: .75rem; font-weight: 700; background: #FFF1C2; border: 1px solid #F2D77A; border-radius: 99px; padding: .25rem .65rem; }
.oferta { background: var(--tinta); color: var(--sal); border-radius: 1.75rem; padding: clamp(1.5rem, 5vw, 3rem); display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(1.5rem, 4vw, 3rem); scroll-margin-top: 1rem; }
.oferta .mono { color: var(--sol); }
.oferta h2 { margin-top: .75rem; }
.oferta h2 em { color: var(--sol); }
.lista { margin: 1.25rem 0 0; padding: 0; list-style: none; display: grid; gap: .65rem; }
.lista li { padding-left: 1.75rem; position: relative; }
.lista li::before { content: "★"; position: absolute; left: 0; color: var(--sol); }
.precio { background: var(--papel); color: var(--tinta); border-radius: 1.25rem; padding: 1.5rem; display: grid; gap: .9rem; align-content: start; }
.precio .cifra { display: flex; align-items: baseline; gap: .5rem; }
.precio .cifra b { font-size: 4.5rem; font-weight: 800; font-stretch: 76%; letter-spacing: -.05em; line-height: 1; }
.precio .cifra span { font-weight: 700; }
.nota { font-size: .875rem; color: var(--gris); }
.nota b { color: var(--tinta); }
.boton { display: flex; flex-direction: column; align-items: center; gap: .1rem; background: var(--flamboyan); color: var(--papel); text-decoration: none; font-weight: 800; padding: 1.05rem 1.5rem; border-radius: 1rem; font-size: 1.125rem; box-shadow: 0 6px 0 var(--flamboyan-osc); text-align: center; }
.boton small { font-weight: 500; font-size: .8125rem; opacity: .92; }
.boton:hover { transform: translateY(2px); box-shadow: 0 4px 0 var(--flamboyan-osc); }
.boton:focus-visible { outline: 3px solid var(--sol); outline-offset: 3px; }
.preguntas { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 2.5rem; padding: clamp(2.5rem, 6vw, 4rem) 0; }
.preguntas p { margin-top: .4rem; color: var(--gris); font-size: .975rem; }
footer { border-top: 1px solid var(--linea); padding: 1.5rem 0 2.5rem; color: var(--gris); font-size: .875rem; display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
@media (max-width: 780px) { .cabeza, .oferta, .preguntas { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .boton:hover { transform: none; } }
</style>
</head>
<body>
<div class="envoltura">
  <header class="top">
    <a class="logo" href="/">Reviews<span>PR</span></a>
    ${demo ? '<span class="pastilla">Demo · el botón todavía no cobra</span>' : ''}
  </header>

  <section class="cabeza">
    <div>
      <span class="mono" style="color:var(--flamboyan)">Panel ReviewsPR</span>
      <h1 style="margin-top:.75rem">Tus reseñas llegan. <em>Que no se queden sin contestar.</em></h1>
      <p>Google, Facebook y un aviso cada vez que entra una nueva, en una sola página. Cada reseña trae su respuesta escrita: la lees, la cambias si quieres y la publicas.</p>
      <a class="ir" href="#precio">$29 al mes · ver qué incluye ↓</a>
    </div>
    <div class="mock" aria-label="Ejemplo de una reseña con su respuesta">
      <span class="ejemplo">Ejemplo</span>
      <div class="quien"><b>Marisol R.</b><span class="e" aria-label="5 de 5 estrellas">★★★★★</span><span class="sitio">Google</span><span>hace 10 minutos</span></div>
      <p class="cita">El mejor café de Ponce. Vuelvo mañana.</p>
      <div class="resp"><span class="mono">Respuesta sugerida</span>¡Gracias, Marisol! Aquí te esperamos mañana con tu cortadito.</div>
      <div class="acciones" aria-hidden="true"><span>Aprobar y publicar</span><span>Editar</span></div>
    </div>
  </section>

  <section class="oferta" id="precio">
    <div>
      <span class="mono">Mensual · se cancela cuando quieras</span>
      <h2>Todo lo que entra, <em>contestado a tiempo.</em></h2>
      <ul class="lista">${lista}</ul>
    </div>
    <div class="precio">
      <div class="cifra"><b>$29</b><span>al mes</span></div>
      <p class="nota"><b>Se cobra hoy y luego cada mes</b>, hasta que lo canceles. Cancelas con el enlace que viene en tu recibo, en dos clics, y no se cobra más.</p>
      <a class="boton" href="${destino}">Quiero el panel por $29 al mes<small>Cada mes hasta que lo canceles</small></a>
      <p class="nota">Después de pagar conectas Google y Facebook. Toma 5 minutos.</p>
    </div>
  </section>

  <section class="preguntas">${preguntas}</section>

  <footer><span>ReviewsPR.com · Que Google lo sepa.</span><span>Hecho por Estable Studio</span></footer>
</div>
</body>
</html>`;
}
