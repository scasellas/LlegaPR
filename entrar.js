// ReviewsPR: la puerta del panel, en reviewspr.com/panel/entrar.
// El panel no es nuestro: cada suscriptor tiene su propia subcuenta de HighLevel,
// recortada a «Reseñas», en español y con el logo de ReviewsPR. HighLevel ya junta
// las reseñas de Google y Facebook y deja contestarlas. Esta página solo lleva a entrar.
// PANEL_ENTRAR es la dirección de entrada de HighLevel con nuestra marca (p. ej.
// https://app.reviewspr.com). Mientras esté vacía, la página dice que es una demo.

export const PANEL_ENTRAR = '';

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const AYUDA = [
  ['¿Primera vez?', 'Cuando te suscribes te llega un correo con tu usuario y el enlace para crear tu contraseña. Si no lo ves, búscalo en Promociones o en Spam.'],
  ['¿Se te olvidó la contraseña?', 'En la pantalla de entrar está el enlace para recuperarla. Te llega un correo para crear una nueva.'],
  ['¿En el celular?', 'Baja la app LeadConnector (App Store o Google Play) y entra con el mismo correo y contraseña. Ahí te llegan los avisos de reseñas nuevas.'],
  ['¿Todavía no tienes el panel?', 'Mira lo que incluye: <a href="/panel">Panel ReviewsPR, $29 al mes</a>.'],
];

export function paginaEntrar({ entrar = PANEL_ENTRAR } = {}) {
  const demo = !entrar;
  const ayuda = AYUDA.map(([p, r]) => `<div><h2>${p}</h2><p>${r}</p></div>`).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Entrar a tu panel · ReviewsPR</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root { --flamboyan: #FF4A1C; --flamboyan-osc: #B8300F; --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF; --gris: #6B635A; --linea: #E4DCCF;
  --texto: "Bricolage Grotesque", system-ui, -apple-system, "Segoe UI", sans-serif; --mono: "DM Mono", ui-monospace, Menlo, monospace; }
* { box-sizing: border-box; min-width: 0; }
html { color-scheme: light; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.55 var(--texto); overflow-x: clip; }
p, h1, h2 { margin: 0; }
h1, h2 { font-weight: 800; font-stretch: 80%; letter-spacing: -.04em; line-height: .98; text-wrap: balance; }
h1 { font-size: clamp(2.4rem, 7vw, 3.8rem); }
h2 { font-size: 1.15rem; letter-spacing: -.02em; line-height: 1.15; }
em { font-style: normal; color: var(--flamboyan); }
a { color: var(--tinta); font-weight: 700; text-underline-offset: 3px; }
.envoltura { max-width: 44rem; margin: 0 auto; padding: 0 clamp(1rem, 4vw, 2.5rem); }
.mono { font: 500 .72rem/1.3 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--flamboyan); }
.top { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.25rem 0; flex-wrap: wrap; }
.logo { font-weight: 800; font-size: 1.375rem; letter-spacing: -.03em; text-decoration: none; }
.logo span { color: var(--flamboyan); }
.pastilla { font-weight: 700; font-size: .8125rem; background: #FFF1C2; border: 1px solid #F2D77A; border-radius: 99px; padding: .35rem .8rem; }
.puerta { background: var(--papel); border: 1px solid var(--linea); border-radius: 1.5rem; padding: clamp(1.5rem, 5vw, 2.75rem); margin: clamp(1rem, 4vw, 2.5rem) 0; display: grid; gap: 1rem; }
.puerta p { color: #3B342F; font-size: 1.125rem; max-width: 32rem; }
.boton { display: flex; justify-content: center; align-items: center; margin-top: .5rem; background: var(--flamboyan); color: var(--papel); text-decoration: none; font-weight: 800; padding: 1.05rem 1.5rem; border-radius: 1rem; font-size: 1.125rem; box-shadow: 0 6px 0 var(--flamboyan-osc); text-align: center; }
.boton:hover { transform: translateY(2px); box-shadow: 0 4px 0 var(--flamboyan-osc); }
.boton:focus-visible { outline: 3px solid var(--sol); outline-offset: 3px; }
.boton[aria-disabled="true"] { background: #D4CABC; color: var(--tinta); box-shadow: none; transform: none; cursor: not-allowed; }
.nota { font-size: .875rem; color: var(--gris); }
.ayuda { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 2.5rem; padding: 1rem 0 clamp(2.5rem, 6vw, 4rem); }
.ayuda p { margin-top: .4rem; color: var(--gris); font-size: .975rem; }
footer { border-top: 1px solid var(--linea); padding: 1.5rem 0 2.5rem; color: var(--gris); font-size: .875rem; display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
@media (max-width: 640px) { .ayuda { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .boton:hover { transform: none; } }
</style>
</head>
<body>
<div class="envoltura">
  <header class="top">
    <a class="logo" href="/">Reviews<span>PR</span></a>
    ${demo ? '<span class="pastilla">Demo · el panel todavía no está abierto</span>' : ''}
  </header>

  <section class="puerta">
    <span class="mono">Panel ReviewsPR</span>
    <h1>Entra a <em>tu panel.</em></h1>
    <p>Tus reseñas de Google y Facebook en un solo sitio, con la respuesta sugerida lista para revisar y publicar.</p>
    ${demo
      ? '<a class="boton" role="link" aria-disabled="true">Entrar</a><p class="nota">Cuando el panel abra, este botón te lleva a entrar con tu correo y contraseña.</p>'
      : `<a class="boton" href="${escapar(entrar)}">Entrar</a><p class="nota">Entras con el correo con que te suscribiste.</p>`}
  </section>

  <section class="ayuda">${ayuda}</section>

  <footer><span>ReviewsPR.com · Que Google lo sepa.</span><span>Hecho por Estable Studio</span></footer>
</div>
</body>
</html>`;
}
