// LlegaPR: la página principal. Vende el servicio de reseñas.

// Adónde va el botón "Quiero más reseñas": un calendario, un número (tel:+1787...)
// o un correo (mailto:...). PENDIENTE: poner aquí el contacto antes de publicar.
export const CONTACTO = '';

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function paginaPrincipal(aviso = '') {
  const contacto = escapar(CONTACTO || '#contacto');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LlegaPR: más reseñas en Google para tu negocio</title>
<meta name="description" content="LlegaPR le pide una reseña en Google a cada cliente de tu negocio en Puerto Rico y te ayuda a contestar cada una.">
<link rel="canonical" href="https://llegapr.com/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:ital,wght@1,500;1,600&display=swap" rel="stylesheet">
<style>
:root {
  /* Hoja clara con un bloque azul profundo arriba y abajo; ámbar solo en botones. */
  --primario: #2E27B5;
  --profundo: #1A1666;
  --noche: #0D0B2E;
  --ambar: #E8A020;
  --fondo: #F6F5FC;
  --tinta-suave: #4A4770;
  --linea: #DCD9F2;
  --texto: "Figtree", system-ui, -apple-system, "Segoe UI", sans-serif;
  --enfasis: "Fraunces", Georgia, serif;
}
* { box-sizing: border-box; }
html { color-scheme: light; }
body { margin: 0; background: var(--fondo); color: var(--noche); font: 400 1.0625rem/1.6 var(--texto); }
h1, h2, h3 { text-wrap: balance; line-height: 1.12; margin: 0; }
em { font-family: var(--enfasis); font-style: italic; font-weight: 500; }
p { margin: 0; }
a { color: inherit; }
a:focus-visible { outline: 3px solid var(--ambar); outline-offset: 3px; }
.ancho { max-width: 68rem; margin: 0 auto; padding: 0 1.25rem; }

.aviso { background: var(--ambar); color: var(--noche); font-weight: 600; text-align: center; padding: .75rem 1.25rem; }

.arriba { background: var(--profundo); color: #fff; }
.barra { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding-block: 1.25rem; }
.marca { font-weight: 700; font-size: 1.25rem; letter-spacing: -.01em; text-decoration: none; }
.marca span { color: var(--ambar); }
.barra a.enlace { font-weight: 500; text-decoration-thickness: 1px; text-underline-offset: 4px; }

.hero { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); gap: 3rem; align-items: center; padding-block: 3.5rem 4.5rem; }
.hero h1 { font-size: clamp(2.25rem, 5.6vw, 4rem); font-weight: 700; letter-spacing: -.025em; }
.hero h1 em { color: var(--ambar); }
.hero .sub { margin-top: 1.25rem; max-width: 34rem; font-size: 1.1875rem; color: #D5D3F5; }
.acciones { margin-top: 2rem; display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
.boton { display: inline-block; background: var(--ambar); color: var(--noche); font-weight: 700; text-decoration: none; padding: .95rem 1.6rem; border-radius: .6rem; }
.boton:hover { background: #F2B341; }
.nota { font-size: .9375rem; color: #B9B6EA; }

/* El rótulo de mostrador: lo que el cliente ve en la caja. */
.rotulo { justify-self: center; width: min(100%, 17rem); background: #fff; color: var(--noche); border-radius: 1rem; padding: 1.5rem 1.5rem 1.25rem; text-align: center; box-shadow: 0 1.5rem 3rem -1rem rgba(0, 0, 0, .55); transform: rotate(2deg); }
.rotulo .estrellas { color: var(--ambar); font-size: 1.35rem; letter-spacing: .2em; }
.rotulo strong { display: block; margin-top: .25rem; font-size: 1.25rem; line-height: 1.2; }
.rotulo svg { display: block; width: 100%; height: auto; margin: 1rem 0 .75rem; }
.rotulo small { display: block; font-size: .8125rem; color: var(--tinta-suave); }
.rotulo small b { color: var(--primario); }

section { padding-block: 4.5rem; }
section h2 { font-size: clamp(1.75rem, 3.6vw, 2.5rem); font-weight: 700; letter-spacing: -.02em; }
section h2 em { color: var(--primario); }
.entrada { margin-top: .9rem; max-width: 38rem; color: var(--tinta-suave); }

.pasos { list-style: none; margin: 2.75rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2rem; counter-reset: paso; }
.pasos li { counter-increment: paso; border-top: 2px solid var(--primario); padding-top: 1.1rem; }
.pasos li::before { content: counter(paso); font-family: var(--enfasis); font-style: italic; font-size: 2rem; line-height: 1; color: var(--primario); }
.pasos h3 { margin-top: .6rem; font-size: 1.1875rem; font-weight: 700; }
.pasos p { margin-top: .45rem; font-size: 1rem; color: var(--tinta-suave); }

.reglas { background: #fff; border-block: 1px solid var(--linea); }
.reglas dl { margin: 2.5rem 0 0; }
.reglas .regla { display: grid; grid-template-columns: minmax(0, 20rem) minmax(0, 1fr); gap: .5rem 2.5rem; padding-block: 1.4rem; border-top: 1px solid var(--linea); }
.reglas dt { font-weight: 700; font-size: 1.1875rem; }
.reglas dd { margin: 0; color: var(--tinta-suave); max-width: 36rem; }

.cierre { background: var(--noche); color: #fff; }
.cierre h2 em { color: var(--ambar); }
.cierre p { margin-top: .9rem; max-width: 34rem; color: #C9C6EE; }
.cierre .boton { margin-top: 2rem; }

footer { background: var(--noche); color: #A7A4D6; font-size: .9375rem; border-top: 1px solid #2A2757; }
footer .ancho { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem 2rem; padding-block: 1.5rem; }

@media (max-width: 52rem) {
  .hero { grid-template-columns: 1fr; padding-block: 2.5rem 3.5rem; }
  .pasos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .reglas .regla { grid-template-columns: 1fr; }
  section { padding-block: 3.25rem; }
}
@media (max-width: 30rem) {
  .pasos { grid-template-columns: 1fr; }
  .barra a.enlace { display: none; }
}
</style>
</head>
<body>
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<div class="arriba">
  <header class="ancho barra">
    <a class="marca" href="/">Llega<span>PR</span></a>
    <a class="enlace" href="#como-funciona">Cómo funciona</a>
  </header>
  <div class="ancho hero">
    <div>
      <h1>Más reseñas en Google, <em>sin tener que pedirlas tú.</em></h1>
      <p class="sub">LlegaPR le pide una reseña a cada cliente de tu negocio y te ayuda a contestar cada una. Tú sigues atendiendo.</p>
      <div class="acciones">
        <a class="boton" href="${contacto}">Quiero más reseñas</a>
        <span class="nota">Para negocios en Puerto Rico.</span>
      </div>
    </div>
    <div class="rotulo" aria-hidden="true">
      <div class="estrellas">★★★★★</div>
      <strong>Escanea y déjanos tu reseña</strong>
      ${QR_DE_MUESTRA}
      <small><b>LlegaPR.com</b>/cafe/resena</small>
      <small>Escanea y llega.</small>
    </div>
  </div>
</div>

<main>
  <section id="como-funciona">
    <div class="ancho">
      <h2>Cómo <em>funciona</em></h2>
      <p class="entrada">Las buenas reseñas son la razón por la que la gente escoge un negocio. Nosotros nos encargamos de que lleguen.</p>
      <ol class="pasos">
        <li><h3>Pedimos la reseña</h3><p>Un rótulo en el mostrador con un código QR y un mensaje de texto después de la venta. El cliente escanea y cae directo en la caja de reseñas de tu negocio en Google.</p></li>
        <li><h3>Te avisamos</h3><p>Recibes un mensaje de texto cada vez que llega una reseña nueva. No tienes que estar pendiente de Google.</p></li>
        <li><h3>Contestamos contigo</h3><p>Te enviamos una respuesta ya redactada para cada reseña. Tú la apruebas y se publica.</p></li>
        <li><h3>Te contamos cómo va</h3><p>Cada mes, un resumen: cuánta gente escaneó, cuántas reseñas nuevas y cómo van tus estrellas.</p></li>
      </ol>
    </div>
  </section>

  <section class="reglas">
    <div class="ancho">
      <h2>Reseñas reales, <em>hechas bien</em></h2>
      <p class="entrada">Seguimos las reglas de Google y la ley. Así tus reseñas se quedan publicadas.</p>
      <dl>
        <div class="regla"><dt>Le pedimos a todos por igual</dt><dd>Cada cliente recibe la misma invitación, el contento y el que no. No escondemos las reseñas malas.</dd></div>
        <div class="regla"><dt>Sin premios por reseñas</dt><dd>Nada de descuentos ni regalos a cambio. Una reseña vale porque es honesta.</dd></div>
        <div class="regla"><dt>Textos solo con permiso</dt><dd>Solo le escribimos a clientes que dieron su número y aceptaron recibir mensajes. Pueden parar cuando quieran respondiendo STOP.</dd></div>
      </dl>
    </div>
  </section>

  <section class="cierre" id="contacto">
    <div class="ancho">
      <h2>Que tus clientes <em>hablen por ti.</em></h2>
      <p>Cuéntanos de tu negocio y te explicamos cómo empezar.</p>
      <a class="boton" href="${contacto}">Quiero más reseñas</a>
    </div>
  </section>
</main>

<footer>
  <div class="ancho">
    <span>LlegaPR.com · Servicio de reseñas en Puerto Rico</span>
    <span>Hecho por Estable Studio</span>
  </div>
</footer>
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
  return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" fill="#0D0B2E" shape-rendering="crispEdges">${cuadros}</svg>`;
})();
