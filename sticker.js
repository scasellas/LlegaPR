// ReviewsPR: la portada (embudo B). La oferta de entrada es el Stand de counter a $37, más el envío
// ($8.95, a costo), que sale solo en el pago. Al pagar se puede añadir un sticker con chip ($19).
// La portada es una página de venta (gancho, problema, cómo funciona, la oferta, la garantía, para quién,
// preguntas, cierre con P.D.). El único precio es el del stand; el envío, el sticker añadido y las
// ofertas después del pago salen solo en el embudo (pago, upsell), no aquí. Ver docs/embudo-ghl.md, «Embudo B».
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
  ['¿Hay mensualidad?', 'No. Pagas el stand y es tuyo. La cuenta para cambiar adónde lleva y ver cuántas veces lo usan viene incluida.'],
  ['¿Qué necesito para que funcione?', 'Un perfil de negocio en Google, el que sale en Maps con tus reseñas. Si no lo tienes, lo creas gratis en Google.'],
  ['¿Funciona con todos los celulares?', 'Los iPhone desde el XR y casi todos los Android lo leen con solo acercarlo. Los demás escanean el QR. Nadie tiene que bajar una app.'],
  ['Google ya me da un QR gratis. ¿Para qué el stand?', 'Ese QR funciona, y si lo imprimes ya estás pidiendo reseñas. El stand le suma el chip para acercar el celular, es una pieza firme que se para sola, llega programado y, desde tu cuenta, cambias adónde lleva y ves cuántas veces lo usan.'],
  ['¿Cuánto tarda en llegar?', 'Sale el próximo día laborable y llega por correo en 1 a 2 semanas, a cualquier pueblo de Puerto Rico.'],
  ['¿Está en español?', 'El diseño dice «Tap or Scan», en inglés. La frase al cobrar la dices tú, en español.'],
  ['¿Y si alguien deja una reseña mala?', 'Se le pide a todos igual, así que tu perfil enseña cómo es tu negocio de verdad. Contesta con calma: la gente también lee cómo contestas.'],
];

// Lo que llega con la orden: cada parte quita un obstáculo entre el cliente contento y la reseña.
const OFERTA = [
  ['El stand de reseñas', 'Chip para acercar el celular y código QR, en una pieza firme que se para sola en el counter.'],
  ['Programado con tu negocio', 'Al pedir escoges tu negocio en la lista de Google. Lo sacas del paquete y ya funciona.'],
  ['Tu cuenta, sin mensualidad', 'Cambia adónde lleva el stand y mira cuántas veces lo usan: hoy, en 7 días y en 30 días.'],
  ['Garantía de 14 días', 'Si no llega ni una reseña nueva, te devolvemos lo que pagaste por el producto.'],
];

const NEGOCIOS = [
  ['Restaurantes, cafeterías y food trucks', 'El cliente paga contento, con el celular en la mano.'],
  ['Barberías, salones y spas', 'Se va mirándose en el espejo. Ese es el momento.'],
  ['Tiendas, colmados y farmacias', 'Todos pasan por la registradora.'],
  ['Talleres, clínicas y oficinas de servicio', 'Donde se cobra o se entrega, ahí va el stand.'],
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
<link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js">
<link rel="modulepreload" href="/assets/moments/picture-develops/moment.js">
<style>
/* el logo: el pin y ReviewsPR, con PR en Instrument Serif */
.nav__logo .pin { width: auto; height: 1.15em; color: var(--ink); }
.nav__logo em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: 0; }
.aviso-demo { color: var(--muted); }
:focus-visible { outline-color: var(--ink); }
.confianza { margin: 0; color: var(--muted); }
.nav__actions { margin-left: auto; }
/* las fotos de las secciones */
.foto { margin: 0; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); }
.foto > img { display: block; width: 100%; height: 100%; object-fit: cover; }
#oferta .develop { height: min(560px, var(--ly-fit, 560px)); }
#garantia .foto, #para-ti .foto { aspect-ratio: 4 / 3; }
#problema .frame { aspect-ratio: auto; }
/* 4 pasos contra 1 toque, en la letra de la marca */
.rows--grande .rows__value { font-family: var(--font-display); font-weight: 800; font-stretch: 82%; letter-spacing: -0.04em; font-size: clamp(2rem, 3.2vw, 3rem); line-height: 1; align-self: center; }
.rows--grande li:first-child .rows__value { color: var(--muted); text-decoration: line-through; text-decoration-thickness: .08em; }
/* la oferta: cada parte con su marca, y el precio debajo */
.precio { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4) var(--s-6); }
.precio__num { font-family: var(--font-display); font-weight: 800; font-stretch: 82%; letter-spacing: -0.04em; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1; }
.pd { max-width: 60ch; color: var(--p-inv-muted); }
@media (min-width: 1024px) { .faq--dos { columns: 2; column-gap: var(--gutter); } .faq--dos .faq__item { break-inside: avoid; } }

</style>
</head>
<body>
<!-- type: product (site-kind other). Página de venta: gancho, problema, cómo funciona, la oferta con
     el precio, la garantía, para quién es, preguntas y cierre con P.D. Un solo botón: Quiero el stand.
     deal: hero photo (data-calm right), moments photo-chapters (#como) y picture-develops (#oferta) -->
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Ir al contenido</a>
    <a class="nav__logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}Reviews<em>PR</em></a>
    <div class="nav__actions">
      <a class="btn btn--primary" href="${destino}">Quiero el stand</a>
    </div>
  </div>
</header>

<main id="top">
  <section class="hero hero--photo" data-enter data-calm="right" aria-labelledby="hero-h">
    <img class="hero__bg" src="/img/hero-registradora.webp" srcset="/img/hero-registradora-800.webp 800w, /img/hero-registradora.webp 2400w" sizes="100vw" alt="El stand de reseñas, blanco con el logo de Google, el chip y el código QR, sobre el counter al lado de la registradora" width="2400" height="1695" style="--ly-pos: 30% 55%; --ly-pos-phone: 32% 50%" fetchpriority="high" data-source="client" data-subject="el stand">
    <div class="wrap"><div class="hero-text">
      <div class="hero__text">
        <h1 id="hero-h">Tus clientes ya están contentos.</h1>
        <p class="hero__lead">Falta que lo digan en Google. El stand de reseñas para tu counter: al pagar, el cliente acerca el celular y se le abre tu página para dejarte la reseña. Sin app, sin buscarte, sin «después lo hago».</p>
        <div class="btn-row"><a class="btn btn--primary" href="${destino}">Quiero el stand${FLECHA}</a></div>
        <p class="t-small confianza">Llega programado con tu negocio · Garantía de 14 días</p>
      </div>
    </div></div>
  </section>

  <section class="section" id="problema" aria-labelledby="problema-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="problema-h">Te dicen «qué bueno todo»… y se van sin dejar la reseña.</h2>
        <p class="t-lead">No es que no quieran. Es que en la casa son cuatro pasos, y para entonces ya se les olvidó. Y cada reseña cuenta: según Google, más reseñas y buenas notas ayudan a que tu negocio salga más arriba cuando alguien busca cerca.</p>
        <ul class="rows rows--grande">
          <li><span class="rows__name">En la casa, más tarde</span><p>Abrir Google, buscar tu negocio, encontrar las reseñas y tocar «Escribir reseña»</p><span class="rows__value">4 pasos</span></li>
          <li><span class="rows__name">En el counter, al pagar</span><p>Acercar el celular al stand</p><span class="rows__value">1 toque</span></li>
        </ul>
      </div>
      <div class="frame frame--split frame--photo span-6 start-7">
        <img class="frame__img" src="/img/stand-dos.webp" srcset="/img/stand-dos-700.webp 700w, /img/stand-dos.webp 900w" sizes="(max-width: 639px) 100vw, 50vw" alt="El stand de reseñas de pie, con el logo de Google, el dibujo del celular y el código QR" width="900" height="1366" loading="lazy" data-source="client" data-subject="el stand de frente">
      </div>
    </div>
  </section>

  <section class="section" id="como" data-moment="photo-chapters" aria-labelledby="como-h">
    <div class="wrap mo-ph">
      <div class="mo-ph__head"><h2 id="como-h">La reseña se pide en el counter, no en la casa</h2><p>Tres pasos, y el único que haces tú es decir una frase.</p></div>
      <ol class="mo-ph__list">
        <li class="mo-ph__ch">
          <figure class="mo-ph__pic"><img src="/img/stand-escritorio.webp" srcset="/img/stand-escritorio-700.webp 700w, /img/stand-escritorio.webp 1200w" sizes="(max-width: 639px) 100vw, 1280px" alt="Dos stands de reseñas sobre un mostrador, al lado de una computadora" width="1200" height="900" loading="lazy"></figure>
          <h3>Lo pones donde cobras</h3>
          <p>De frente al cliente, al lado de la registradora. Llega programado con tu negocio: no configuras nada.</p>
        </li>
        <li class="mo-ph__ch">
          <figure class="mo-ph__pic"><img src="/img/paso-mesa.webp" srcset="/img/paso-mesa-700.webp 700w, /img/paso-mesa.webp 1400w" sizes="(max-width: 639px) 100vw, 1280px" alt="El stand de reseñas sobre una mesa de madera en la terraza de un restaurante" width="1400" height="924" loading="lazy"></figure>
          <h3>Al cobrar, dices una frase</h3>
          <p>«Si te gustó, acerca el celular aquí y déjanos una reseña.» La dices tú o quien esté cobrando.</p>
        </li>
        <li class="mo-ph__ch">
          <figure class="mo-ph__pic"><img src="/img/paso-toque.webp" srcset="/img/paso-toque-700.webp 700w, /img/paso-toque.webp 2000w" sizes="(max-width: 639px) 100vw, 1280px" alt="De cerca: el dibujo del celular sobre el chip, las palabras Tap or Scan y el código QR del stand" width="2000" height="1152" loading="lazy"></figure>
          <h3>El cliente acerca el celular</h3>
          <p>Se abre tu página de reseñas al instante, sin app. Si su celular no tiene chip, escanea el QR.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section" id="oferta" style="--hm: 2" aria-labelledby="oferta-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="oferta-h">Esto es todo lo que te llega</h2>
        <ul class="rows oferta">
          ${OFERTA.map(([n, d]) => `<li><span class="rows__name">${n}</span><p>${d}</p></li>`).join('\n          ')}
        </ul>
        <div class="precio">
          <span class="precio__num">$${PRECIO_STAND}</span>
          <a class="btn btn--primary" href="${destino}">Quiero el stand${FLECHA}</a>
        </div>
        <p class="t-small confianza">Sin mensualidad · Sale el próximo día laborable</p>
      </div>
      <figure class="foto develop span-6 start-7" data-moment="picture-develops"><img src="/img/stand-counter.webp" srcset="/img/stand-counter-700.webp 700w, /img/stand-counter.webp 880w" sizes="(max-width: 639px) 100vw, 50vw" alt="El stand sobre el counter de granito de un restaurante" width="880" height="1086" loading="lazy" data-source="client" data-subject="el stand en un counter"></figure>
    </div>
  </section>

  <section class="section ground-brand" id="garantia" style="--p-accent: #ffc400" aria-labelledby="garantia-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="garantia-h">14 días. Si no llega ni una reseña nueva, te devolvemos lo que pagaste.</h2>
        <p class="t-lead">Si en los 14 días después de que te llegue no llega ni una reseña nueva a tu perfil de Google, te devolvemos lo que pagaste por los productos de esa orden. El envío y el IVU no se devuelven. Lo que te llegó, te lo quedas.</p>
        <ul class="rows">
          <li><span class="rows__name">Contestas el email de tu orden</span><p>Antes de que pasen 30 días desde que te llegó.</p></li>
          <li><span class="rows__name">Miramos tu perfil de Google</span><p>Si en esos 14 días no llegó ni una reseña nueva, te hacemos el reembolso.</p></li>
        </ul>
      </div>
      <figure class="foto span-6 start-7"><img src="/img/stand-esquina.webp" srcset="/img/stand-esquina-700.webp 700w, /img/stand-esquina.webp 960w" sizes="(max-width: 639px) 100vw, 50vw" alt="De cerca: la esquina del stand con los círculos de colores y el símbolo del chip" width="960" height="720" loading="lazy" data-source="client" data-subject="la esquina del stand"></figure>
    </div>
  </section>

  <section class="section" id="para-ti" aria-labelledby="para-ti-h">
    <div class="wrap grid">
      <div class="span-5 stack-5">
        <h2 id="para-ti-h">Es para ti si tus clientes pasan por un counter</h2>
        <ul class="rows">
          ${NEGOCIOS.map(([n, d]) => `<li><span class="rows__name">${n}</span><p>${d}</p></li>`).join('\n          ')}
        </ul>
        <p>No es para ti si tu negocio no tiene perfil en Google, o si tus clientes nunca pasan por donde cobras.</p>
      </div>
      <figure class="foto span-6 start-7"><img src="/img/stand-base.webp" srcset="/img/stand-base-700.webp 700w, /img/stand-base.webp 900w" sizes="(max-width: 639px) 100vw, 50vw" alt="La base doblada del stand, de lado, sobre una mesa" width="900" height="540" loading="lazy" data-source="client" data-subject="la base del stand"></figure>
    </div>
  </section>

  <section class="section" id="preguntas" style="--hm: 2" aria-labelledby="preguntas-h">
    <div class="wrap">
      <div class="section-head"><h2 id="preguntas-h">Preguntas antes de pedir</h2></div>
      <div class="faq faq--dos">
        ${PREGUNTAS.map(([q, a]) => `<div class="faq__item"><h3>${q}</h3><p>${a}</p></div>`).join('\n        ')}
      </div>
    </div>
  </section>
</main>

<footer class="footer closing footer--dark ground-inverse" id="pedir" style="--hm: 2" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta">
      <div class="section-head--split">
        <div class="stack-4"><h2 id="close-h">Pon el stand en tu counter esta semana</h2><p class="t-lead">El stand programado con tu negocio, tu cuenta sin mensualidad y 14 días de garantía, por $${PRECIO_STAND}.</p>
          <p class="pd">P.D. Cada cliente que se va contento sin dejar la reseña es una reseña que no vuelve. Con el stand se la pides cuando está contento: al pagar. Y si en 14 días no llega ni una, te devolvemos lo que pagaste (no el envío ni el IVU).</p></div>
        <div class="btn-row"><a class="btn btn--primary" href="${demo ? '#pedir' : destino}">Quiero el stand${FLECHA}</a>${avisoDemo}</div>
      </div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}Reviews<em>PR</em></a>
          <p class="footer__lede">Stands de reseñas de Google para negocios en Puerto Rico.</p>
        </div>
        <div class="span-4 footer__col"><h3>El stand</h3><ul><li><a href="#como">Cómo funciona</a></li><li><a href="#oferta">Lo que te llega</a></li></ul></div>
        <div class="span-4 footer__col"><h3>Antes de pedir</h3><ul><li><a href="#garantia">Garantía</a></li><li><a href="#preguntas">Preguntas</a></li></ul></div>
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
