// ReviewsPR: la portada (embudo B). La oferta de entrada es el Stand de counter a $37, más el envío
// ($8.95, a costo), que sale solo en el pago. Al pagar se puede añadir un sticker con chip ($19).
// La portada muestra el precio una sola vez, arriba. El envío, el sticker añadido y las ofertas
// después del pago salen solo en el embudo (pago, upsell), no aquí. Ver docs/embudo-ghl.md, «Embudo B».
//
// Diseño: el kit de la skill design-taste-frontend, servido desde public/assets (wrangler [assets]).
// Las fotos (public/img) son fotos reales del stand. Plan y reparto en docs/sales-page-engine/redisenio.md.

// Adónde va el botón: la página de orden del embudo B en HighLevel.
// PENDIENTE: poner el enlace antes de publicar. Mientras, el botón baja al cierre y se marca como demo.
export const PEDIDO_STICKER = '';

export const PRECIO_STAND = 37;
export const PRECIO_STICKER_ANADIDO = 19;
// Lo paga el cliente aparte, a costo. Sale solo en la página de pago.
export const ENVIO = '8.95';

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const PIN = `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="currentColor" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`;

const FLECHA = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

const PREGUNTAS = [
  ['¿Hay mensualidad?', 'No. Pagas una sola vez y el stand es tuyo. La cuenta para cambiar el enlace y ver los usos va incluida.'],
  ['¿Qué necesito para que funcione?', 'Un perfil de negocio en Google, el que sale en Maps con tus reseñas. Si no tienes, Google te deja crearlo gratis.'],
  ['¿Y si me dejan una reseña mala?', 'Se le pide a todos igual, así que tu perfil enseña cómo es tu negocio. Contesta el mismo día y con calma: la gente lee también cómo contestas.'],
  ['¿Puedo dar algo a cambio de la reseña?', 'No. Google no permite descuentos ni regalos por reseñas. El stand tampoco esconde las malas: cada cliente va directo a tu página en Google.'],
];

const COMPARA = [
  ['Abre tu página de reseñas', 'Sí', 'Sí'],
  ['Chip para acercar el celular', 'No', 'Sí'],
  ['Cómo se aguanta', 'Papel que imprimes y pegas', 'Pieza firme, de pie'],
  ['Cómo llega', 'Lo bajas e imprimes tú', 'Programado con tu negocio'],
  ['Cambiar adónde lleva', 'Imprimes otro', 'Desde tu cuenta'],
  ['Ver cuántas veces lo usan', 'No', 'Sí, en tu cuenta'],
  ['Costo', 'Gratis', 'Un solo pago'],
];

export function paginaSticker({ pedido = PEDIDO_STICKER, indexar = false } = {}) {
  const demo = !pedido;
  const destino = demo ? '#pedir' : escapar(pedido);
  const avisoDemo = demo ? '<span class="t-small aviso-demo">Demo: el botón todavía no lleva al pago</span>' : '';
  const titulo = 'Stand de reseñas de Google para tu counter · ReviewsPR';
  const descripcion = 'Un stand con chip y código QR para donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. Llega programado a cualquier pueblo de Puerto Rico.';
  return `<!DOCTYPE html>
<html lang="es" data-type="product" data-radius="soft" data-buttons="arrow" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta property="og:type" content="website">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="Tu cliente acerca el celular al pagar y se abre tu página de reseñas en Google.">
<meta property="og:image" content="/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icono-32.png" type="image/png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta name="theme-color" content="#f4efe6">
<meta name="site-kind" content="other">
<meta name="page-type" content="product">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Figtree:wght@400..600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<style>
:root {
  --p-bg: #f4efe6; --p-surface: #ffffff; --p-ink: #14110f; --p-muted: #5e574f;
  --p-accent: #ff4a1c; --p-accent-ink: #111111; --p-action: #ff4a1c; --p-action-ink: #111111;
  --p-inv-bg: #14110f; --p-inv-surface: #201d1b; --p-inv-ink: #f4efe6; --p-inv-muted: #a8a29b;
  --p-inv-accent: #ff4a1c; --p-inv-accent-ink: #111111; --p-inv-action: #ff4a1c; --p-inv-action-ink: #111111;
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  /* la marca ReviewsPR: Bricolage en 800, estrecha (docs/marca) */
  --display-weight: 800;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --display-stretch: 82%;
}
</style>
<link rel="stylesheet" href="/assets/ui/base.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/word-highlight/moment.js">
<link rel="modulepreload" href="/assets/moments/picture-develops/moment.js">
<style>
/* el logo: el pin y ReviewsPR, con PR en Instrument Serif */
.nav__logo .pin { width: auto; height: 1.15em; color: var(--ink); }
.nav__logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: 0; }
.menu-card .panel { --p-h: 200px; }
.aviso-demo { color: var(--muted); }
:focus-visible { outline-color: var(--ink); }
/* las fotos de las secciones */
.foto { margin: 0; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); }
.foto > img { display: block; width: 100%; height: 100%; object-fit: cover; }
#como .foto { aspect-ratio: 16 / 9; }
#programado .develop { height: min(560px, var(--ly-fit, 560px)); }
#comparar .foto { aspect-ratio: 3 / 2; }
#garantia .foto { aspect-ratio: 4 / 3; }
/* la cuenta: la parte de la cuenta que cambia el enlace */
.cuenta-ui { background: var(--p-surface); border-radius: var(--r-lg); padding: var(--s-6); display: grid; gap: var(--s-4); align-content: start; }
.cuenta-ui__t { font-weight: 600; }
.cuenta-ui ul { list-style: none; margin: 0; padding: 0; display: grid; }
.cuenta-ui li { display: flex; align-items: center; gap: var(--s-3); padding: var(--s-3) 0; border-bottom: 1px solid var(--line); }
.cuenta-ui li i { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--line-strong); flex: none; }
.cuenta-ui li.si i { border: 6px solid var(--p-accent); }
/* la comparación */
#comparar .wrap > .grid { margin-top: var(--s-6); align-items: start; }
.cmp { display: grid; grid-column: 1 / span 6; grid-template-columns: subgrid; }
.cmp [role="row"] { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; min-height: 48px; border-bottom: 1px solid var(--line); }
.cmp [role="row"].cmp__cab { font-weight: 600; border-bottom: 0; align-items: start; min-height: 0; padding-bottom: var(--s-3); }
.cmp [role="row"] > * { grid-column: span 2; }
.cmp .si { font-weight: 600; }
@media (max-width: 639px) {
  .cmp { grid-column: 1 / -1; grid-template-columns: none; }
  .cmp [role="row"] { grid-template-columns: 1.4fr 1fr 1fr; column-gap: var(--s-3); }
  .cmp [role="row"] > * { grid-column: auto; }
  /* el hero cabe en la primera pantalla: la foto llena lo que queda */
  .hero--product .hero__stage { aspect-ratio: auto; flex: 1 1 auto; min-height: 280px; }
}
@media (max-width: 639px) {
  .cuenta-ui { padding: var(--s-5); }
}
</style>
</head>
<body>
<!-- type: product (site-kind other)
     deal: hero product (photograph), nav nav-cards, close close-photo, footer footer-dark, rhythm brand-band,
     buttons arrow, mark: the client's own logo (the pin), grounds none
     moments: word-highlight (#frase), picture-develops (#programado) -->
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Ir al contenido</a>
    <a class="nav__logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}Reviews<em>PR</em></a>
    <nav class="nav__links" aria-label="Secciones">
      <div class="nav__item">
        <a class="nav__link" href="#como">El stand <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
            <a class="menu-card span-4" href="#como">
              <div class="panel"><img class="frame__img" src="/img/menu-toque.webp" alt="El dibujo del celular y el código QR del stand" width="400" height="320" loading="lazy"></div>
              <span class="t-card">Cómo se usa</span>
              <span class="t-small muted">Un toque al pagar y se abre Google</span>
            </a>
            <a class="menu-card span-4" href="#cuenta">
              <div class="panel"><img class="frame__img" src="/img/menu-cuenta.webp" alt="La parte de abajo del stand, con el chip y el QR" width="400" height="320" loading="lazy"></div>
              <span class="t-card">Tu cuenta</span>
              <span class="t-small muted">Cambias el enlace y ves los usos</span>
            </a>
            <a class="menu-card span-4" href="#garantia">
              <div class="panel"><img class="frame__img" src="/img/menu-garantia.webp" alt="La esquina de arriba del stand, con los círculos de colores" width="400" height="320" loading="lazy"></div>
              <span class="t-card">Garantía de 14 días</span>
              <span class="t-small muted">Si no llega ni una reseña nueva</span>
            </a>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="#comparar">Comparación</a></div>
      <div class="nav__item"><a class="nav__link" href="#preguntas">Preguntas</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="${destino}">Quiero el stand</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>

<main id="top">
  <section class="hero hero--product" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Stand de reseñas para tu counter</h1>
          <p class="hero__lead">Tus clientes ya están contentos; falta que lo digan en Google. Acercan el celular o escanean el QR y se abre tu página de reseñas. $${PRECIO_STAND}, una sola vez.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="${destino}">Quiero el stand${FLECHA}</a></div>
      </div>
      <div class="hero__stage">
        <img src="/img/stand-registradora.webp" alt="El stand de reseñas, blanco con el logo de Google, el chip y el código QR, junto a la registradora de una cafetería" width="2000" height="1060" style="--ly-pos: 30% 62%" fetchpriority="high" data-source="client" data-subject="el stand">
      </div>
    </div></div>
  </section>

  <section class="section" id="momento" aria-labelledby="momento-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="momento-h">Te dicen «qué bueno todo» y se van.</h2>
        <p class="t-lead">Dicen que sí a la reseña. Pero en la casa son cuatro pasos, y para entonces ya se les olvidó.</p>
        <ul class="rows">
          <li><span class="rows__name">En la casa, más tarde</span><p>Abrir Google, buscar tu negocio, encontrar las reseñas y tocar «Escribir reseña»</p><span class="rows__value">4 pasos</span></li>
          <li><span class="rows__name">En el counter, al pagar</span><p>Acercar el celular al stand</p><span class="rows__value">1 toque</span></li>
        </ul>
      </div>
      <div class="frame frame--split frame--photo span-6 start-7">
        <img class="frame__img" src="/img/stand-google.webp" alt="De cerca: Google Reviews y cinco estrellas en el stand, con la frase Please leave us a review" width="1200" height="900" loading="lazy" data-source="client" data-subject="el stand de cerca">
      </div>
    </div>
  </section>

  <section class="section" id="como" aria-labelledby="como-h">
    <div class="wrap">
      <div class="section-head"><h2 id="como-h">El stand en tu counter, en 3 pasos</h2></div>
      <ol class="grid pasos" style="list-style:none;padding:0;margin:0 0 var(--s-7)">
        <li class="span-4 stack-2"><span class="step-num">1</span><h3 class="t-card">Ponlo al lado de la registradora</h3><p>De frente al cliente. Si el counter es de metal, pruébalo antes de fijarlo: el metal tapa la señal del chip.</p></li>
        <li class="span-4 stack-2"><span class="step-num">2</span><h3 class="t-card">Dilo al cobrar</h3><p>Una frase, igual para todos los clientes. La dices tú o quien esté cobrando.</p></li>
        <li class="span-4 stack-2"><span class="step-num">3</span><h3 class="t-card">El cliente acerca el celular</h3><p>Se abre tu página de reseñas, sin app. Lo leen los iPhone desde el XR y casi todos los Android; los demás escanean el QR.</p></li>
      </ol>
      <div class="grid">
        <figure class="foto span-6"><img src="/img/stand-toque.webp" alt="El dibujo de una mano con un celular sobre el chip, y las palabras Tap or Scan" width="960" height="720" loading="lazy" data-source="client" data-subject="el chip del stand"></figure>
        <figure class="foto span-6"><img src="/img/stand-qr.webp" alt="El código QR impreso en la esquina de abajo del stand" width="960" height="720" loading="lazy" data-source="client" data-subject="el QR del stand"></figure>
      </div>
    </div>
  </section>

  <section class="section statement" id="frase" data-moment="word-highlight" aria-labelledby="frase-h">
    <div class="wrap">
      <h2 class="t-label" id="frase-h">La frase para decir al cobrar</h2>
      <p class="mo-wh__text">«Si te gustó, acerca el celular aquí y déjanos una reseña.» A todos igual, al que vino contento y al que no, y sin nada a cambio: así lo pide <strong>Google</strong>.</p>
    </div>
  </section>

  <section class="section" id="programado" aria-labelledby="programado-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="programado-h">Llega programado con tu negocio</h2>
        <p class="t-lead">Al pedir escoges tu negocio en la lista de Google, y el stand sale programado con tu página de reseñas.</p>
        <ul class="rows">
          <li><span class="rows__name">Sale el próximo día laborable</span><p>Llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.</p></li>
          <li><span class="rows__name">Lo sacas del paquete y lo pones</span><p>Pruébalo con tu celular: se abre tu página de reseñas.</p></li>
          <li><span class="rows__name">El diseño está en inglés</span><p>Dice «Tap or Scan». Por eso la frase va en español, dicha por ti.</p></li>
        </ul>
      </div>
      <figure class="foto develop span-6 start-7" data-moment="picture-develops"><img src="/img/stand-counter.webp" alt="El stand sobre el counter de granito de un restaurante" width="880" height="1086" loading="lazy" data-source="client" data-subject="el stand en un counter"></figure>
    </div>
  </section>

  <section class="section" id="cuenta" aria-labelledby="cuenta-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="cuenta-h">Una cuenta para cambiar el enlace y ver los usos</h2>
        <p class="t-lead">Con tu pedido te llega el enlace de tu cuenta. Va incluida y no tiene mensualidad.</p>
        <ul class="rows">
          <li><span class="rows__name">Cambia adónde lleva</span><p>Otro negocio de Google, o tu página de reseñas en Facebook, Yelp o Tripadvisor. El stand no se toca.</p></li>
          <li><span class="rows__name">Mira cuántas veces lo usan</span><p>Hoy, en 7 días y en 30 días. Cuenta usos, no reseñas: las reseñas las ves en Google.</p></li>
        </ul>
      </div>
      <div class="cuenta-ui span-6 start-7" role="img" aria-label="Así se ve tu cuenta: adónde lleva el stand y cuántas veces lo usaron">
        <span class="cuenta-ui__t">Adónde lleva tu stand</span>
        <ul>
          <li class="si"><i></i>Tu negocio en Google</li>
          <li><i></i>Otro negocio de Google</li>
          <li><i></i>Tu página en Facebook, Yelp o Tripadvisor</li>
        </ul>
        <span class="cuenta-ui__t">Usos del stand</span>
        <ul><li>Hoy</li><li>Últimos 7 días</li><li>Últimos 30 días</li></ul>
      </div>
    </div>
  </section>

  <section class="section" id="comparar" aria-labelledby="comparar-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="comparar-h">El stand y el QR gratis de Google</h2>
        <p class="t-lead">El QR que da Google funciona: si lo imprimes y lo pegas en el counter, ya estás pidiendo reseñas. Esto es lo que cambia.</p>
      </div>
      <div class="grid">
        <div class="cmp" role="table" aria-label="El QR de Google impreso y el stand ReviewsPR">
          <div class="cmp__cab" role="row"><span role="columnheader">Qué cambia</span><span role="columnheader">QR impreso</span><span role="columnheader">El stand</span></div>
          ${COMPARA.map(([q, a, b]) => `<div role="row"><span role="rowheader">${q}</span><span role="cell">${a}</span><span class="si" role="cell">${b}</span></div>`).join('\n          ')}
        </div>
        <figure class="foto span-6 start-7"><img src="/img/stand-base.webp" alt="La base doblada del stand, de lado, sobre una mesa" width="900" height="540" loading="lazy" data-source="client" data-subject="la base del stand"></figure>
      </div>
    </div>
  </section>

  <section class="section ground-brand" id="garantia" style="--p-accent: #ffc400" aria-labelledby="garantia-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="garantia-h">Garantía de 14 días</h2>
        <p class="t-lead">Si en los 14 días después de que te llegue no llega ni una reseña nueva a tu perfil de Google, te devolvemos lo que pagaste por los productos de esa orden. El envío y el IVU no se devuelven. Lo que te llegó, te lo quedas.</p>
        <ul class="rows">
          <li><span class="rows__name">Contestas el email de tu orden</span><p>Antes de que pasen 30 días desde que te llegó.</p></li>
          <li><span class="rows__name">Miramos tu perfil de Google</span><p>Si en esos 14 días no llegó ni una reseña nueva, te hacemos el reembolso.</p></li>
        </ul>
      </div>
      <figure class="foto span-6 start-7"><img src="/img/stand-esquina.webp" alt="De cerca: la esquina del stand con los círculos de colores y el símbolo del chip" width="960" height="720" loading="lazy" data-source="client" data-subject="la esquina del stand"></figure>
    </div>
  </section>

  <section class="section" id="preguntas" aria-labelledby="preguntas-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="preguntas-h">Preguntas antes de pedir</h2>
        <div class="no stack-2">
          <h3 class="t-card">No lo compres si…</h3>
          <ul class="rows">
            <li><span class="rows__name">Tu negocio no tiene perfil en Google</span></li>
            <li><span class="rows__name">Tus clientes nunca pasan por un counter</span></li>
            <li><span class="rows__name">Quieres escoger a quién se le pide la reseña</span><p>Va contra las reglas de Google.</p></li>
          </ul>
        </div>
      </div>
      <div class="faq span-6 start-7">
        ${PREGUNTAS.map(([q, a]) => `<div class="faq__item"><h3>${q}</h3><p>${a}</p></div>`).join('\n        ')}
      </div>
    </div>
  </section>
</main>

<footer class="footer closing footer--dark ground-inverse" id="pedir" style="--hm: 2" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--photo">
      <div class="section-head--split">
        <div><h2 id="close-h">Pide tu stand programado</h2><p class="t-lead">Llega por correo a cualquier pueblo de Puerto Rico, con tu cuenta y 14 días de garantía.</p></div>
        <div class="btn-row"><a class="btn btn--primary" href="${demo ? '#pedir' : destino}">Quiero el stand${FLECHA}</a>${avisoDemo}</div>
      </div>
      <div class="close__media"><img src="/img/stand-mesa.webp" alt="El stand sobre una mesa de madera en una terraza" width="1200" height="792" data-source="client" data-subject="el stand en una mesa"></div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}Reviews<em>PR</em></a>
          <p class="footer__lede">Stands de reseñas de Google para negocios en Puerto Rico.</p>
        </div>
        <div class="span-4 footer__col"><h3>El stand</h3><ul><li><a href="#como">Cómo se usa</a></li><li><a href="#programado">Cómo llega</a></li><li><a href="#cuenta">Tu cuenta</a></li></ul></div>
        <div class="span-4 footer__col"><h3>Antes de pedir</h3><ul><li><a href="#comparar">Comparación</a></li><li><a href="#garantia">Garantía</a></li><li><a href="#preguntas">Preguntas</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 ReviewsPR. No estamos afiliados con Google; Google es marca de Google LLC.</span>
      </div>
    </div>
  </div>
</footer>

<nav class="actionbar" aria-label="Pedido">
  <a class="btn btn--primary" href="${demo ? '#pedir' : destino}">Quiero el stand</a>
</nav>

<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/assets/layout/layout.js"></script>
</body>
</html>`;
}
