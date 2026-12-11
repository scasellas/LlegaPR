// ReviewsPR: el blog. /blog (la lista), /blog/<slug> (cada post), /sitemap.xml, /robots.txt y /llms.txt.
// Los posts vienen de content/blog/*.md, revisados y convertidos por scripts/build.mjs en generado/.
// Imita el blog de Estable Studio (mismo dueño): respuesta corta arriba, preguntas al final, datos
// estructurados para Google (Article, BreadcrumbList, FAQPage) y enlaces entre posts del mismo tema.
import { POSTS } from './generado/contenido.js';
import { ICONO, MARCA, PEDIDO, escapar } from './home.js';

export const SITIO = 'https://reviewspr.com';
const NOMBRE = 'ReviewsPR';
const FUENTES = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&display=swap';
const FUENTE_PR = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap';

const ORGANIZACION = {
  '@type': 'Organization',
  '@id': `${SITIO}/#organization`,
  name: NOMBRE,
  url: `${SITIO}/`,
  description: 'Stands con chip y código QR para que los clientes dejen reseñas en Google. Para negocios en Puerto Rico.',
  areaServed: { '@type': 'State', name: 'Puerto Rico' },
  sameAs: ['https://www.instagram.com/reviewspr', 'https://www.facebook.com/reviewspr'],
};

const fecha = (iso) =>
  new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
const jsonLd = (datos) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': datos }).replace(/</g, '\\u003c')}</script>`;

/** El post de un slug, o null. */
export const buscarPost = (slug) => POSTS.find((p) => p.slug === slug) ?? null;

function pagina({ titulo, descripcion, ruta, tipo = 'website', datos = [], cuerpo }) {
  const url = `${SITIO}${ruta}`;
  const pedido = escapar(PEDIDO || '/#pedir');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapar(titulo)}</title>
<meta name="description" content="${escapar(descripcion)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#F4EFE6">
<link rel="icon" href="${ICONO}">
<link rel="alternate" type="application/rss+xml" title="Blog de ReviewsPR" href="${SITIO}/blog/rss.xml">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="${NOMBRE}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escapar(titulo)}">
<meta property="og:description" content="${escapar(descripcion)}">
<meta property="og:locale" content="es_PR">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FUENTES}" rel="stylesheet">
<link href="${FUENTE_PR}" rel="stylesheet">
${jsonLd([ORGANIZACION, ...datos])}
<style>${CSS}</style>
</head>
<body>
<a class="salto" href="#contenido">Saltar al contenido</a>
<header class="barra">
  <a class="logo" href="/" aria-label="ReviewsPR, inicio">${MARCA('#14110F', '#FFC400')}<span>Reviews<em>PR</em></span></a>
  <nav aria-label="Principal">
    <a href="/">El stand</a>
    <a href="/blog"${ruta.startsWith('/blog') ? ' aria-current="page"' : ''}>Blog</a>
    <a class="pastilla" href="${pedido}">Quiero mi stand</a>
  </nav>
</header>
<main id="contenido">
${cuerpo}
</main>
<footer>
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <span><a href="/">El stand</a> · <a href="/blog">Blog</a></span>
    <span>Hecho por Estable Studio</span>
  </div>
  <div class="gigante" aria-hidden="true">${MARCA('#FF4A1C')}<span>Reviews<em>PR</em></span></div>
</footer>
</body>
</html>`;
}

const tarjeta = (p, h = 'h2') => `<a class="tarjeta" href="${p.path}">
      <time datetime="${p.date}">${fecha(p.date)} · ${p.minutes} min de lectura</time>
      <${h}>${escapar(p.title)}</${h}>
      <p>${escapar(p.excerpt)}</p>
      <span class="mas">Leer la guía <i aria-hidden="true">→</i></span>
    </a>`;

const banda = `<section class="banda">
  <div>
    <h2>Que cada cliente <em>vea dónde dejar la reseña.</em></h2>
    <p>El Stand ReviewsPR va en tu counter. Tu cliente acerca el celular o escanea, y se abre tu página de reseñas en Google. Llega programado con tu negocio. Si en 14 días no llega ni una reseña nueva, te devolvemos el dinero.</p>
  </div>
  <a class="boton" href="/">Ver el stand <i aria-hidden="true">→</i></a>
</section>`;

/** /blog: todos los posts, del más nuevo al más viejo. */
export function paginaBlog() {
  const lista = POSTS.length
    ? `<div class="tarjetas">${POSTS.map((p) => tarjeta(p)).join('')}</div>`
    : '<p class="vacio">Pronto, las primeras guías.</p>';
  return pagina({
    titulo: 'Blog de ReviewsPR: guías de reseñas en Google para negocios',
    descripcion: 'Guías cortas para negocios en Puerto Rico: cómo pedir reseñas en Google, cómo contestarlas y qué permiten Google y la ley.',
    ruta: '/blog',
    datos: [
      {
        '@type': 'Blog',
        '@id': `${SITIO}/blog#blog`,
        name: 'Blog de ReviewsPR',
        url: `${SITIO}/blog`,
        inLanguage: 'es',
        publisher: { '@id': `${SITIO}/#organization` },
        blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITIO}${p.path}`, datePublished: p.date })),
      },
      migas([['Inicio', '/'], ['Blog', '/blog']]),
    ],
    cuerpo: `<section class="portada">
  <nav class="migas mono" aria-label="Ruta"><a href="/">Inicio</a> / <span>Blog</span></nav>
  <h1>Reseñas en Google, <em>explicadas claro.</em></h1>
  <p class="entrada">Guías cortas para negocios en Puerto Rico: cómo pedir reseñas, cómo contestarlas y qué dicen las reglas de Google. Para leer entre cliente y cliente.</p>
</section>
<section class="seccion">${lista}</section>
${banda}`,
  });
}

function migas(pasos) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITIO}${ruta}` })),
  };
}

/** Posts del mismo tema: el pilar enseña todos; los demás, el pilar y hasta tres hermanos. */
function relacionados(post) {
  const grupo = POSTS.filter((p) => p.cluster === post.cluster && p.key !== post.key);
  if (post.pillar) return { titulo: 'Todo en esta guía', lista: grupo };
  const pilar = grupo.find((p) => p.pillar);
  const hermanos = grupo.filter((p) => !p.pillar).slice(0, pilar ? 2 : 3);
  let lista = [pilar, ...hermanos].filter(Boolean);
  // Un tema con un solo post: lo más nuevo del blog, para que nunca quede sin salida.
  if (!lista.length) lista = POSTS.filter((p) => p.key !== post.key).slice(0, 3);
  return { titulo: 'Sigue leyendo', lista };
}

/** /blog/<slug>: un post. */
export function paginaPost(post) {
  const { titulo, lista } = relacionados(post);
  const datos = [
    {
      '@type': 'BlogPosting',
      '@id': `${SITIO}${post.path}#article`,
      headline: post.title,
      description: post.description,
      abstract: post.summary,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'es',
      url: `${SITIO}${post.path}`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITIO}${post.path}` },
      wordCount: post.words,
      author: { '@id': `${SITIO}/#organization` },
      publisher: { '@id': `${SITIO}/#organization` },
      isPartOf: { '@id': `${SITIO}/blog#blog`, '@type': 'Blog', name: 'Blog de ReviewsPR', url: `${SITIO}/blog` },
    },
    migas([['Inicio', '/'], ['Blog', '/blog'], [post.title, post.path]]),
  ];
  if (post.faq.length)
    datos.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  return pagina({
    titulo: post.seoTitle,
    descripcion: post.description,
    ruta: post.path,
    tipo: 'article',
    datos,
    cuerpo: `<article>
<header class="portada">
  <nav class="migas mono" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/blog">Blog</a> / <span>${escapar(post.title)}</span></nav>
  <h1>${escapar(post.title)}</h1>
  <p class="entrada">${escapar(post.excerpt)}</p>
  <p class="firma">${MARCA('#14110F', '#FFC400')}<span><b>Por ReviewsPR</b><small><time datetime="${post.date}">${fecha(post.date)}</time> · ${post.minutes} min de lectura</small></span></p>
</header>
<div class="texto">
  <aside class="respuesta" aria-label="La respuesta corta"><p class="mono">La respuesta corta</p><p>${escapar(post.summary)}</p></aside>
  ${post.html}
</div>
</article>
${lista.length ? `<section class="seccion"><h2 class="sub">${titulo}</h2><div class="tarjetas">${lista.map((p) => tarjeta(p, 'h3')).join('')}</div></section>` : ''}
${banda}`,
  });
}

/** /sitemap.xml: la página principal, el blog y cada post con su fecha. */
export function sitemap() {
  const urls = [
    ['/', null],
    ['/blog', POSTS[0]?.date ?? null],
    ...POSTS.map((p) => [p.path, p.date]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([ruta, d]) => `  <url><loc>${SITIO}${ruta}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
}

/** /robots.txt: los buscadores ven la página principal y el blog; los enlaces cortos y el panel, no. */
export const ROBOTS = `User-agent: *
Allow: /$
Allow: /blog
Allow: /llms.txt
Disallow: /

Sitemap: ${SITIO}/sitemap.xml
`;

/** /llms.txt: qué es ReviewsPR y qué dice cada guía, para asistentes de IA. */
export function llms() {
  return `# ReviewsPR

> Stands con chip y código QR para el counter: el cliente acerca el celular o escanea y se abre la página de reseñas en Google del negocio. Para negocios en Puerto Rico. Llega programado, con envío incluido y 14 días de garantía.

- [El Stand ReviewsPR](${SITIO}/): qué es, cómo funciona, garantía y reglas.

## Blog

${POSTS.map((p) => `- [${p.title}](${SITIO}${p.path}): ${p.summary}`).join('\n')}
`;
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** /blog/rss.xml: los posts del blog, para lectores de feeds. */
export function rssBlog() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog de ReviewsPR</title>
    <link>${SITIO}/blog</link>
    <description>Guías de reseñas en Google para negocios en Puerto Rico.</description>
    <language>es-PR</language>
${POSTS.slice(0, 20).map((p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${SITIO}${p.path}</link>
      <guid>${SITIO}${p.path}</guid>
      <pubDate>${new Date(`${p.date}T10:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(p.excerpt)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`;
}

const CSS = `
:root { --flamboyan: #FF4A1C; --flamboyan-tx: #E03C0E; --flamboyan-osc: #B8300F; --tinta: #14110F; --sal: #F4EFE6; --sol: #FFC400; --papel: #FFFFFF; --gris: #5E574F; --linea: #D9D0C2; --pie-osc: #8F877C; --linea-osc: #3A342E;
  --titular: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif; --mono: "DM Mono", ui-monospace, Menlo, monospace; --borde: clamp(1.25rem, 4vw, 3.5rem); --curva: cubic-bezier(.16, 1, .3, 1); }
* { box-sizing: border-box; }
body { margin: 0; background: var(--sal); color: var(--tinta); font: 400 1.0625rem/1.6 var(--titular); -webkit-font-smoothing: antialiased; }
h1, h2, h3 { font-weight: 800; font-stretch: 82%; letter-spacing: -.03em; line-height: 1; text-wrap: balance; }
em { font-style: normal; color: var(--flamboyan-tx); }
a { color: inherit; }
::selection { background: var(--sol); }
:focus-visible { outline: 3px solid var(--flamboyan-osc); outline-offset: 4px; border-radius: 4px; }
footer :focus-visible, .banda :focus-visible { outline-color: var(--sol); }
.mono { font: 500 .75rem/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.pin { height: 1.15em; width: auto; flex: none; }
.salto { position: absolute; left: -999px; top: .5rem; z-index: 60; background: var(--tinta); color: var(--sal); padding: .6rem 1rem; border-radius: 99px; }
.salto:focus { left: .5rem; }
.barra { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem var(--borde); background: rgba(244, 239, 230, .86); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 1px 0 rgba(20, 17, 15, .08); }
.logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.45rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; }
.logo em, footer .gigante em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; font-stretch: normal; letter-spacing: -.01em; }
.barra nav { display: flex; align-items: center; gap: clamp(.9rem, 2.5vw, 2rem); }
.barra nav a { text-decoration: none; font-weight: 600; }
.barra nav a[aria-current] { text-decoration: underline; text-underline-offset: .3em; text-decoration-thickness: 2px; }
.pastilla { background: var(--tinta); color: var(--sal); padding: .6rem 1.1rem; border-radius: 99px; transition: background .15s, color .15s; }
.pastilla:hover { background: var(--flamboyan); color: var(--tinta); }
@media (max-width: 560px) { .barra nav a:first-child { display: none; } .pastilla { padding: .55rem .9rem; } }

.portada { max-width: 52rem; margin: 0 auto; padding: clamp(2.5rem, 7vw, 5rem) var(--borde) 1.5rem; }
.migas { color: var(--gris); margin: 0 0 1.25rem; }
.migas a { text-decoration: none; } .migas a:hover { text-decoration: underline; }
.portada h1 { font-size: clamp(2.3rem, 6.2vw, 4.4rem); margin: 0 0 1.1rem; }
.entrada { font-size: clamp(1.1rem, 1.8vw, 1.3rem); color: var(--gris); max-width: 42rem; margin: 0; }
.firma { display: flex; align-items: center; gap: .7rem; margin: 1.75rem 0 0; }
.firma .pin { height: 2rem; }
.firma b, .firma small { display: block; } .firma small { color: var(--gris); font-size: .9rem; }

.texto { max-width: 52rem; margin: 0 auto; padding: 1rem var(--borde) 3rem; }
.texto > * { max-width: 42rem; }
.texto h2 { font-size: clamp(1.6rem, 3.4vw, 2.2rem); margin: 2.75rem 0 .9rem; }
.texto h3 { font-size: 1.3rem; margin: 2rem 0 .6rem; letter-spacing: -.02em; }
.texto p, .texto ul, .texto ol { margin: 0 0 1.1rem; }
.texto li { margin: 0 0 .45rem; }
.texto a { color: var(--flamboyan-osc); text-underline-offset: .18em; }
.texto strong { font-weight: 700; }
.respuesta { background: var(--papel); border: 1px solid var(--linea); border-left: 6px solid var(--flamboyan); border-radius: 14px; padding: 1.1rem 1.3rem; margin: 0 0 2rem; }
.respuesta .mono { color: var(--flamboyan-osc); margin: 0 0 .4rem; }
.respuesta p:last-child { margin: 0; font-size: 1.08rem; }
blockquote { margin: 1.75rem 0; padding: 1.1rem 1.3rem; background: var(--tinta); color: var(--sal); border-radius: 14px; }
blockquote p { margin: 0 0 .6rem; } blockquote p:last-child { margin: 0; }
blockquote strong { color: var(--sol); }
blockquote a { color: var(--sol) !important; }
.tabla { overflow-x: auto; margin: 0 0 1.4rem; max-width: 100% !important; }
table { border-collapse: collapse; width: 100%; font-size: .97rem; background: var(--papel); }
th, td { text-align: left; padding: .65rem .8rem; border-bottom: 1px solid var(--linea); vertical-align: top; }
th { font-weight: 700; background: var(--sal); }
code { font-family: var(--mono); font-size: .92em; background: var(--papel); padding: .1em .35em; border-radius: 6px; }

.seccion { max-width: 76rem; margin: 0 auto; padding: 1.5rem var(--borde) 3.5rem; }
.sub { font-size: clamp(1.6rem, 3.4vw, 2.2rem); margin: 0 0 1.25rem; }
.tarjetas { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 21rem), 1fr)); gap: 1rem; }
.tarjeta { display: flex; flex-direction: column; gap: .7rem; background: var(--papel); border: 1px solid var(--linea); border-radius: 18px; padding: 1.4rem; text-decoration: none; transition: transform .2s var(--curva), box-shadow .2s, border-color .2s; }
.tarjeta:hover { transform: translateY(-3px); border-color: var(--tinta); box-shadow: 0 10px 30px -18px rgba(20, 17, 15, .5); }
.tarjeta time { font: 500 .75rem/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--gris); }
.tarjeta h2, .tarjeta h3 { font-size: 1.45rem; margin: 0; }
.tarjeta p { margin: 0; color: var(--gris); }
.tarjeta .mas { margin-top: auto; font-weight: 700; color: var(--flamboyan-osc); }
.vacio { color: var(--gris); }

.banda { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem; max-width: 76rem; margin: 0 auto 4rem; padding: clamp(1.75rem, 4vw, 2.75rem); background: var(--tinta); color: var(--sal); border-radius: 24px; width: calc(100% - 2 * var(--borde)); }
.banda h2 { font-size: clamp(1.7rem, 3.6vw, 2.5rem); margin: 0 0 .6rem; }
.banda em { color: var(--sol); }
.banda p { margin: 0; max-width: 40rem; color: #CFC8BC; }
.boton { display: inline-flex; align-items: center; gap: .8rem; background: var(--flamboyan); color: var(--tinta); text-decoration: none; font-weight: 700; padding: .5rem .55rem .5rem 1.3rem; border-radius: 99px; transition: background .15s; }
.boton i { display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--tinta); color: var(--sal); font-style: normal; }
.boton:hover { background: var(--sol); }

footer { background: var(--tinta); color: var(--sal); padding: 2rem var(--borde) 0; overflow: clip; }
footer .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: var(--pie-osc); border-top: 1px solid var(--linea-osc); padding-top: 1.5rem; }
footer .fila a { color: var(--sal); }
footer .gigante { display: flex; align-items: center; gap: .08em; margin: 2.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--flamboyan); white-space: nowrap; }
footer .gigante em { color: var(--sal); }
footer .gigante .pin { height: .72em; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`;
