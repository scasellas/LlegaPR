// ReviewsPR: página para crear el Panel ReviewsPR después de pagarlo ($29 al mes, aparte del stand;
// se vende después de los stickers y en reviewspr.com/panel).
// Para empezar, el panel real es una subcuenta de HighLevel por cliente; esta página es la versión propia, para más adelante.
// Por ahora es una demostración: no crea cuentas ni conecta nada. Las conexiones reales
// están descritas en resenas.js (Google Business Profile y Meta con la cuenta del dueño;
// Yelp y TripAdvisor solo con lo poco que dejan traer).
import { ESTILOS } from './panel.js';

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const SITIOS = [
  { id: 'google', nombre: 'Google', como: 'boton', texto: 'Entras con la cuenta que administra tu perfil de Google. Solo pedimos permiso para ver tus reseñas y contestarlas.' },
  { id: 'facebook', nombre: 'Facebook', como: 'boton', texto: 'Entras con la cuenta que administra la página de tu negocio.' },
  { id: 'yelp', nombre: 'Yelp', como: 'enlace', texto: 'Yelp no deja traerlas todas: verás tu promedio, el total y las 3 más recientes.', ejemplo: 'yelp.com/biz/cafe-del-pueblo-ponce' },
  { id: 'tripadvisor', nombre: 'TripAdvisor', como: 'enlace', texto: 'Verás tu promedio, el total y las 5 más recientes.', ejemplo: 'tripadvisor.com/Restaurant_Review-…' },
];

export function paginaRegistro({ panel = '/panel/demo/resenas' } = {}) {
  const filas = SITIOS.map((s) => `
      <li class="conexion" data-id="${s.id}">
        <div><b>${s.nombre}</b><p class="sub">${s.texto}</p></div>
        ${s.como === 'boton'
          ? `<button type="button" class="conectar" data-sitio="${s.nombre}">Conectar con ${s.nombre}</button>`
          : `<form class="pegar" data-sitio="${s.nombre}" novalidate><label class="oculto" for="u-${s.id}">Enlace de tu página en ${s.nombre}</label><input id="u-${s.id}" type="url" inputmode="url" placeholder="${s.ejemplo}"><button type="submit">Añadir</button></form>`}
        <span class="listo" hidden>Conectado</span>
      </li>`).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Crea tu panel de reseñas · ReviewsPR</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
${ESTILOS}
.envoltura { max-width: 44rem; gap: 1.25rem; padding-top: clamp(2rem, 6vw, 4rem); }
.cabeza { display: grid; gap: .6rem; justify-items: start; }
.cabeza h1 { font-size: clamp(2rem, 6vw, 3.25rem); line-height: .98; }
.cabeza p { color: var(--gris); font-size: 1.0625rem; max-width: 34rem; }
.paso[hidden] { display: none; }
.paso h2 { font-size: 1.25rem; }
form.datos { display: grid; gap: 1rem; margin-top: 1rem; }
label { display: grid; gap: .35rem; font-weight: 600; font-size: .9375rem; }
label small { font-weight: 400; color: var(--gris); font-size: .8125rem; }
input { font: inherit; font-size: 1rem; padding: .75rem .9rem; border-radius: .7rem; border: 1.5px solid var(--linea); background: var(--papel); color: var(--tinta); min-height: 2.9rem; width: 100%; box-sizing: border-box; }
input:focus-visible { outline: 3px solid var(--flamboyan); outline-offset: 1px; border-color: var(--tinta); }
input[aria-invalid="true"] { border-color: var(--mal); }
.error { color: var(--mal); font-size: .8125rem; font-weight: 600; }
button { font: inherit; font-weight: 700; font-size: .9375rem; border-radius: 99px; padding: .7rem 1.2rem; min-height: 2.9rem; cursor: pointer; border: 1.5px solid var(--tinta); background: var(--papel); color: var(--tinta); transition: transform .15s; }
button:active { transform: scale(.96); }
button.principal { background: var(--flamboyan); border-color: var(--flamboyan); color: var(--tinta); justify-self: start; }
button:focus-visible, a:focus-visible { outline: 3px solid var(--tinta); outline-offset: 2px; }
.conexiones { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; }
.conexion { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .5rem 1.25rem; align-items: center; padding: 1rem 0; border-top: 1px solid var(--linea); }
.conexion:first-child { border-top: 0; padding-top: 0; }
.conexion b { font-size: 1.0625rem; }
.pegar { display: flex; gap: .5rem; grid-column: 1 / -1; }
.pegar input { flex: 1; min-width: 0; }
.listo { font-weight: 700; color: var(--bien); font-size: .9375rem; }
.conexion.hecha .conectar, .conexion.hecha .pegar { display: none; }
.oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.final { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; margin-top: 1.25rem; }
.final a.principal { display: inline-flex; align-items: center; min-height: 2.9rem; padding: 0 1.3rem; border-radius: 99px; background: var(--flamboyan); color: var(--tinta); font-weight: 700; text-decoration: none; }
.final p { color: var(--gris); font-size: .875rem; }
.pie { color: var(--gris); font-size: .8125rem; line-height: 1.5; }
@media (max-width: 34rem) { .conexion { grid-template-columns: 1fr; } .conectar { justify-self: start; } }
@media (prefers-reduced-motion: reduce) { button { transition: none; } }
</style>
</head>
<body>
<main class="envoltura">
  <header class="cabeza">
    <span class="mono">Panel ReviewsPR</span>
    <h1>Todas tus reseñas en un solo lugar.</h1>
    <p>Google, Facebook, Yelp y TripAdvisor en una sola página.</p>
    <span class="pastilla ejemplo">Demo · no crea cuentas ni conecta nada</span>
  </header>

  <section class="tarjeta paso" id="paso1" aria-labelledby="t1">
    <h2 id="t1">1. Tu negocio</h2>
    <form class="datos" id="datos" novalidate>
      <label>Nombre del negocio, como sale en Google<input name="negocio" autocomplete="organization" required placeholder="Café del Pueblo"></label>
      <label>Tu email<small>El mismo con el que pagaste el panel. Ahí te llegan los avisos de reseñas nuevas.</small><input name="email" type="email" autocomplete="email" required placeholder="tu@negocio.com"></label>
      <label>Número de recibo del panel<small>Está en el recibo de tu suscripción de $29 al mes.</small><input name="orden" inputmode="numeric" required placeholder="10482"></label>
      <p class="error" id="error" role="alert" hidden></p>
      <button type="submit" class="principal">Crear mi panel</button>
    </form>
  </section>

  <section class="tarjeta paso" id="paso2" aria-labelledby="t2" hidden>
    <h2 id="t2" tabindex="-1">2. Conecta tus sitios</h2>
    <p class="sub">Conecta los que uses. Los demás los puedes añadir después.</p>
    <ul class="conexiones" id="conexiones">${filas}
    </ul>
    <div class="final">
      <a class="principal" href="${escapar(panel)}">Ver mis reseñas</a>
      <p id="cuenta" aria-live="polite">Todavía no has conectado ninguno.</p>
    </div>
  </section>

  <p class="pie">Le pedimos la reseña a todos tus clientes por igual y nunca damos premios a cambio. Tampoco copiamos reseñas de un sitio a otro: cada una se queda donde la dejaron.</p>
</main>

<script>
(function () {
  var datos = document.getElementById('datos'), error = document.getElementById('error');
  datos.addEventListener('submit', function (e) {
    e.preventDefault();
    var malo = null;
    Array.prototype.forEach.call(datos.elements, function (c) {
      if (c.tagName !== 'INPUT') return;
      var ok = c.value.trim() !== '' && c.checkValidity();
      c.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !malo) malo = c;
    });
    if (malo) {
      error.textContent = malo.name === 'email' && malo.value.trim() ? 'Ese email no parece completo.' : 'Falta llenar este campo.';
      error.hidden = false; malo.focus(); return;
    }
    error.hidden = true;
    document.getElementById('paso1').hidden = true;
    var p2 = document.getElementById('paso2'); p2.hidden = false;
    document.getElementById('t2').focus();
  });

  var cuenta = document.getElementById('cuenta'), n = 0;
  function conectar(li) {
    if (li.classList.contains('hecha')) return;
    li.classList.add('hecha'); li.querySelector('.listo').hidden = false; n++;
    cuenta.textContent = n === 1 ? '1 sitio conectado (ejemplo).' : n + ' sitios conectados (ejemplo).';
  }
  document.getElementById('conexiones').addEventListener('click', function (e) {
    var b = e.target.closest('.conectar'); if (b) conectar(b.closest('.conexion'));
  });
  document.getElementById('conexiones').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = e.target.querySelector('input');
    if (!input.value.trim()) { input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    conectar(e.target.closest('.conexion'));
  });
})();
</script>
</body>
</html>`;
}
