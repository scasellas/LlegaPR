// Las páginas del blog (/blog/ y /blog/<slug>/) y el mapa del sitio, hechas con los artículos de
// content/blog/. Se ven como la portada: la letra, la barra, el pie y el crédito de Estable salen
// de la página que rinde sticker.js, así que un cambio allá llega al blog sin tocar nada aquí.
// Regla de la marca: en estas páginas no sale ningún precio.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { serie } from './articulos.mjs';
import { BLOG, MARCA, PORTADA, SITIO, escapar } from './reglas.mjs';

const CSS_BLOG = join(import.meta.dirname, 'blog.css');
export const RUTA_CSS = '/blog/blog.css';
const ORG = `${SITIO}/#organizacion`;
const IMAGEN = `${SITIO}/img/share.jpg`;

/** El índice del blog: su título y su descripción (los que enseña Google). */
export const INDICE = {
  titulo: `Blog de ${MARCA}: reseñas de Google para tu negocio`,
  descripcion:
    'Guías cortas para dueños de negocios en Puerto Rico: cómo conseguir más reseñas en Google, cómo contestarlas y qué hacer cuando algo sale mal.',
  h1: 'Reseñas de Google, explicadas para tu negocio',
};
/** El cierre de cada página del blog: lleva a la portada, que es la página de venta. Sin precio. */
const CIERRE = {
  titulo: 'Tus clientes se van contentos. Nadie les pide la reseña.',
  texto:
    'El stand de reseñas va donde cobras: tu cliente acerca el celular y se abre tu página de reseñas en Google. Sin apps y sin mensualidad.',
  boton: 'Ver el stand',
};

const fechaLarga = (iso) =>
  new Intl.DateTimeFormat('es-PR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

/**
 * Lo que el blog toma prestado de la portada, sacado de su HTML: los enlaces de las letras, los
 * iconos, el CSS de la barra y el pie, el pin del logo y el pie entero (con el crédito de Estable).
 * Si la portada cambia de forma y algo no aparece, la construcción se detiene y lo dice.
 */
export function piezasDePortada(html) {
  const saca = (re, que) => {
    const m = re.exec(html);
    if (!m) throw new Error(`La portada (sticker.js) ya no trae ${que}; ajusta sitio/paginas.mjs`);
    return m[0];
  };
  const todos = (re) => [...html.matchAll(re)].map((m) => m[0]);
  const letras = todos(/<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>/g);
  if (!letras.length) throw new Error('La portada (sticker.js) ya no trae los enlaces de las letras; ajusta sitio/paginas.mjs');
  const estilo = saca(/\/\* -{5,} La barra y el pie[\s\S]*?(?=<\/style>)/, 'el CSS de la barra y el pie');
  if (!/\.barra \{/.test(estilo) || !/\.pie \{/.test(estilo))
    throw new Error('El CSS de la barra y el pie de la portada cambió de forma; ajusta sitio/paginas.mjs');
  return {
    letras: letras.join('\n'),
    iconos: [
      saca(/<link rel="icon"[^>]*>/, 'el icono'),
      saca(/<link rel="apple-touch-icon"[^>]*>/, 'el icono de Apple'),
      saca(/<meta name="theme-color"[^>]*>/, 'el color del tema'),
    ].join('\n'),
    estilo,
    pin: saca(/<svg class="pin"[\s\S]*?<\/svg>/, 'el pin del logo'),
    pie: saca(/<footer class="pie">[\s\S]*?<\/footer>/, 'el pie'),
  };
}

/** /blog/blog.css: el CSS de la barra y el pie de la portada, y después el del blog. */
export const cssBlog = (piezas) => `${piezas.estilo.trim()}\n\n${readFileSync(CSS_BLOG, 'utf8')}`;

const jsonLd = (nodos) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos }).replace(/</g, '\\u003c')}</script>`;
const organizacion = () => ({
  '@type': 'Organization',
  '@id': ORG,
  name: MARCA,
  url: `${SITIO}/`,
  logo: `${SITIO}/img/apple-touch-icon.png`,
});
const migasLd = (pasos) => ({
  '@type': 'BreadcrumbList',
  itemListElement: pasos.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITIO + ruta })),
});

function pagina({ ruta, titulo, descripcion, tipo = 'website', indexar = true, ld = [], cuerpo, piezas, actual = '' }) {
  const url = SITIO + ruta;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escapar(titulo)}</title>
<meta name="description" content="${escapar(descripcion)}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${url}" />
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="${MARCA}">
<meta property="og:locale" content="es_PR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escapar(titulo)}">
<meta property="og:description" content="${escapar(descripcion)}">
<meta property="og:image" content="${IMAGEN}">
<meta name="twitter:card" content="summary_large_image">
${piezas.iconos}
${piezas.letras}
<link rel="stylesheet" href="${RUTA_CSS}">
${jsonLd([organizacion(), ...ld])}
</head>
<body>
<header class="barra">
  <a class="skip-link" href="#contenido">Ir al contenido</a>
  <a class="logo" href="${PORTADA}" aria-label="${MARCA}, inicio">${piezas.pin}<span>Reviews<em>PR</em></span></a>
  <nav aria-label="Principal">
    <a href="${BLOG}"${actual === 'blog' ? ' aria-current="page"' : ''}>Blog</a>
    <a href="/#como">Cómo funciona</a>
    <a class="pastilla" href="${PORTADA}">${CIERRE.boton}</a>
  </nav>
</header>

<main id="contenido">
${cuerpo}
</main>

<section class="cierre" aria-labelledby="cierre-t">
  <div class="hoja hoja--ancha">
    <h2 id="cierre-t">${CIERRE.titulo}</h2>
    <p>${CIERRE.texto}</p>
    <a class="boton" href="${PORTADA}">${CIERRE.boton}</a>
  </div>
</section>

${piezas.pie}

<script type="module" src="/esensee-credit.js"></script>
<script type="module">
// El pie: el nombre gigante sube cuando entra en pantalla (igual que en la portada).
const pie = document.querySelector('.pie');
if (pie && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  pie.classList.add('vivo');
  new IntersectionObserver((v, o) => { if (v[0].isIntersecting) { pie.classList.add('visto'); o.disconnect(); } }, { threshold: .15 }).observe(pie);
}
</script>
</body>
</html>
`;
}

const tarjeta = (a, h = 'h2') =>
  `<li><a class="tarjeta" href="${a.path}"><time datetime="${a.date}">${fechaLarga(a.date)} · ${a.minutes} min de lectura</time><${h}>${escapar(a.title)}</${h}><p>${escapar(a.excerpt)}</p><span class="mas">Leer</span></a></li>`;

/** /blog/: todos los artículos, del más nuevo al más viejo. Sin artículos no se indexa (y nada lo enlaza). */
export function paginaIndice(articulos, piezas) {
  const cuerpo = `<div class="hoja hoja--ancha">
  <header class="cabeza">
    <ol class="migas"><li><a href="${PORTADA}">Inicio</a></li><li aria-current="page">Blog</li></ol>
    <h1>${INDICE.h1}</h1>
    <p class="entrada">${escapar(INDICE.descripcion)}</p>
  </header>
  <div class="indice">
    ${articulos.length ? `<ul class="lista">${articulos.map((a) => tarjeta(a)).join('')}</ul>` : '<p class="vacio">Todavía no hay artículos. Vuelve pronto.</p>'}
  </div>
</div>`;
  return pagina({
    ruta: BLOG,
    titulo: INDICE.titulo,
    descripcion: INDICE.descripcion,
    indexar: articulos.length > 0,
    ld: [
      { '@type': 'Blog', '@id': `${SITIO}${BLOG}#blog`, name: INDICE.titulo, url: SITIO + BLOG, inLanguage: 'es-PR', publisher: { '@id': ORG } },
      migasLd([['Inicio', PORTADA], ['Blog', BLOG]]),
    ],
    cuerpo,
    piezas,
    actual: 'blog',
  });
}

/** /blog/<slug>/: un artículo, con sus datos para Google (BlogPosting) y los enlaces a su grupo. */
export function paginaArticulo(a, articulos, piezas) {
  const url = SITIO + a.path;
  const ld = {
    '@type': 'BlogPosting',
    '@id': `${url}#articulo`,
    headline: a.title,
    description: a.description,
    ...(a.summary ? { abstract: a.summary } : {}),
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: 'es-PR',
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: IMAGEN,
    wordCount: a.words,
    author: { '@id': ORG },
    publisher: { '@id': ORG },
    isPartOf: { '@type': 'Blog', '@id': `${SITIO}${BLOG}#blog`, name: INDICE.titulo, url: SITIO + BLOG },
  };
  const respuesta = a.summary
    ? `<aside class="respuesta" aria-label="La respuesta corta"><p class="respuesta__t">La respuesta corta</p><p>${escapar(a.summary)}</p></aside>`
    : '';
  const s = serie(a, articulos);
  const enlaces = s.lista.length
    ? `<section class="serie" aria-labelledby="serie-t"><div class="hoja">
  <h2 id="serie-t">${s.titulo}</h2>
  <ul class="lista">${s.lista.map((x) => tarjeta(x, 'h3')).join('')}</ul>
  <a class="todos" href="${BLOG}">Todos los artículos</a>
</div></section>`
    : '';
  const cuerpo = `<article>
<div class="hoja">
  <header class="cabeza">
    <ol class="migas"><li><a href="${PORTADA}">Inicio</a></li><li><a href="${BLOG}">Blog</a></li></ol>
    <h1>${escapar(a.title)}</h1>
    <p class="entrada">${escapar(a.excerpt)}</p>
    <p class="firma">${piezas.pin}<b>Por ${MARCA}</b><span><time datetime="${a.date}">${fechaLarga(a.date)}</time> · ${a.minutes} min de lectura</span></p>
  </header>
  <div class="prosa">${respuesta}${a.body}</div>
</div>
</article>
${enlaces}`;
  return pagina({
    ruta: a.path,
    titulo: a.seoTitle,
    descripcion: a.description,
    tipo: 'article',
    ld: [ld, migasLd([['Inicio', PORTADA], ['Blog', BLOG], [a.title, a.path]])],
    cuerpo,
    piezas,
  });
}

/**
 * sitemap.xml: la portada, el índice del blog (con la fecha del artículo más nuevo) y cada artículo
 * con su fecha. Sin artículos, solo la portada.
 */
export function mapaDelSitio(articulos) {
  const masNuevo = articulos.reduce((d, a) => (a.date > d ? a.date : d), '');
  const entradas = [[PORTADA], ...(articulos.length ? [[BLOG, masNuevo]] : []), ...articulos.map((a) => [a.path, a.date])];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entradas.map(([ruta, fecha]) => `  <url>\n    <loc>${SITIO}${ruta}</loc>${fecha ? `\n    <lastmod>${fecha}</lastmod>` : ''}\n  </url>`).join('\n')}
</urlset>
`;
}
