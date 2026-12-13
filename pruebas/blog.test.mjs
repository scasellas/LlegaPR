// El blog: la revisión de los artículos (sitio/articulos.mjs), las páginas y el mapa del sitio que
// hace la construcción (sitio/construir.mjs) y lo que cambia en el Worker. Todo corre contra los
// ejemplos de pruebas/fixtures/content; nada toca content/ ni dist/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cargarArticulos, serie } from '../sitio/articulos.mjs';
import { construir, estadoBlog } from '../sitio/construir.mjs';
import { revisarSitio } from '../sitio/revisar-sitio.mjs';
import { SECCIONES_PORTADA, pareceIngles } from '../sitio/reglas.mjs';
import { paginaSticker } from '../sticker.js';
import { RESERVADOS } from '../cuenta.js';
import { crearEnlace } from '../scripts/nuevo.js';
import worker from '../worker.js';
import { EJEMPLOS, HOY, cambiar, copia, problemas } from './ayuda.mjs';

const BLOG = join(EJEMPLOS, 'blog');
const PILAR = '/blog/como-conseguir-mas-resenas-en-google/';
const MALA = '/blog/como-contestar-una-resena-mala-en-google/';
const LETRERO = '/blog/donde-poner-el-letrero-para-pedir-resenas/';
const temporal = (t, prefijo = 'reviewspr-dist-') => {
  const dir = mkdtempSync(join(tmpdir(), prefijo));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
};
const revisarBlog = (dir) => problemas(() => cargarArticulos(join(dir, 'blog')));

test('los artículos de ejemplo pasan la revisión, del más nuevo al más viejo', () => {
  const articulos = cargarArticulos(BLOG);
  assert.deepEqual(articulos.map((a) => a.path), [LETRERO, MALA, PILAR]);
  const pilar = articulos.at(-1);
  assert.equal(pilar.pillar, true);
  assert.equal(pilar.seoTitle, 'Cómo conseguir más reseñas en Google | ReviewsPR');
  assert.ok(pilar.minutes >= 2);
  // El Markdown: secciones, la caja de consejo (una cita con su título en negrita) y la tabla en su caja.
  assert.match(pilar.body, /<h2>Pide la reseña en el momento en que pagan<\/h2>/);
  assert.match(pilar.body, /<blockquote>\s*<p><strong>Una frase que funciona<\/strong>/);
  assert.match(pilar.body, /<div class="tabla" role="region" tabindex="0" aria-label="Tabla"><table>/);
  // El pilar lista todo su grupo; los demás apuntan al pilar y a sus hermanos.
  assert.deepEqual(serie(pilar, articulos), { titulo: 'Todo en esta guía', lista: [articulos[0], articulos[1]] });
  assert.deepEqual(serie(articulos[0], articulos), { titulo: 'Sigue leyendo', lista: [pilar, articulos[1]] });
});

test('la construcción hace el blog, el mapa del sitio y el enlace del pie', (t) => {
  const salida = temporal(t);
  const estado = join(salida, '..', `estado-${Date.now()}.js`);
  t.after(() => rmSync(estado, { force: true }));
  const { hayBlog } = construir({ contenido: EJEMPLOS, salida, estado, config: null, hoy: HOY });
  assert.equal(hayBlog, true);
  const leer = (ruta) => readFileSync(join(salida, ruta), 'utf8');

  // Una copia de public/ (el kit y las páginas fijas siguen ahí).
  assert.ok(existsSync(join(salida, 'assets/system.css')));
  assert.ok(existsSync(join(salida, 'terminos.html')));

  const mala = leer(`${MALA.slice(1)}index.html`);
  assert.match(mala, /<html lang="es">/);
  assert.match(mala, /<title>Cómo contestar una reseña mala en Google \| ReviewsPR<\/title>/);
  assert.ok(mala.includes(`<link rel="canonical" href="https://reviewspr.com${MALA}" />`));
  assert.match(mala, /<meta property="og:type" content="article">/);
  assert.ok(mala.includes(`<meta property="og:url" content="https://reviewspr.com${MALA}">`));
  assert.match(mala, /<meta property="og:image" content="https:\/\/reviewspr\.com\/img\/share\.jpg">/);
  // Los datos para Google.
  const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(mala)[1])['@graph'];
  const post = ld.find((n) => n['@type'] === 'BlogPosting');
  assert.equal(post.headline, 'Cómo contestar una reseña mala en Google sin empeorarla');
  assert.equal(post.datePublished, '2026-12-03');
  assert.equal(post.inLanguage, 'es-PR');
  assert.equal(post.mainEntityOfPage['@id'], `https://reviewspr.com${MALA}`);
  assert.match(post.abstract, /^Contesta en uno o dos días/);
  assert.ok(ld.some((n) => n['@type'] === 'BreadcrumbList'));
  assert.ok(ld.some((n) => n['@type'] === 'Organization' && n.name === 'ReviewsPR'));
  // Se ve como la portada: las mismas letras, la barra, el pie y el crédito de Estable.
  assert.match(mala, /fonts\.googleapis\.com\/css2\?family=Bricolage\+Grotesque/);
  assert.match(mala, /<header class="barra">/);
  assert.match(mala, /<footer class="pie">/);
  assert.match(mala, /<esensee-credit lang="es"><a href="https:\/\/estable\.studio\/">Built by Estable Studio<\/a><\/esensee-credit>/);
  const css = leer('blog/blog.css');
  assert.match(css, /\.barra \{/);
  assert.match(css, /\.pie \{/);
  assert.match(css, /\.prosa blockquote/);
  // La respuesta corta, el pilar y un hermano, y el cierre que lleva a la portada.
  assert.match(mala, /<aside class="respuesta" aria-label="La respuesta corta">/);
  assert.match(mala, /<h2 id="serie-t">Sigue leyendo<\/h2>/);
  assert.ok(mala.includes(`href="${PILAR}"`) && mala.includes(`href="${LETRERO}"`));
  assert.match(mala, /<section class="cierre"[\s\S]*?<a class="boton" href="\/">Ver el stand<\/a>/);
  // Regla de la marca: ningún precio en ninguna página del blog.
  for (const ruta of ['blog/index.html', `${MALA.slice(1)}index.html`, `${PILAR.slice(1)}index.html`, `${LETRERO.slice(1)}index.html`])
    assert.doesNotMatch(leer(ruta), /\$\s?\d/, ruta);

  const pilar = leer(`${PILAR.slice(1)}index.html`);
  assert.match(pilar, /<h2 id="serie-t">Todo en esta guía<\/h2>/);
  assert.ok(pilar.includes(`href="${MALA}"`) && pilar.includes(`href="${LETRERO}"`));

  // El índice, del más nuevo al más viejo.
  const indice = leer('blog/index.html');
  assert.doesNotMatch(indice, /noindex/);
  const orden = [...indice.matchAll(/<a class="tarjeta" href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(orden, [LETRERO, MALA, PILAR]);
  assert.match(indice, /5 de diciembre de 2026 · \d+ min de lectura/);

  // El mapa del sitio: la portada, el índice con la fecha del más nuevo y cada artículo con la suya.
  assert.equal(
    leer('sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://reviewspr.com/</loc>
  </url>
  <url>
    <loc>https://reviewspr.com/blog/</loc>
    <lastmod>2026-12-05</lastmod>
  </url>
  <url>
    <loc>https://reviewspr.com${LETRERO}</loc>
    <lastmod>2026-12-05</lastmod>
  </url>
  <url>
    <loc>https://reviewspr.com${MALA}</loc>
    <lastmod>2026-12-03</lastmod>
  </url>
  <url>
    <loc>https://reviewspr.com${PILAR}</loc>
    <lastmod>2026-12-01</lastmod>
  </url>
</urlset>
`,
  );

  // La portada se entera: blog-estado.js dice que hay blog, y con eso el pie lleva el enlace.
  assert.equal(readFileSync(estado, 'utf8'), estadoBlog(true));
  assert.match(mala, /<footer class="pie">[\s\S]*<a href="\/blog\/">Blog<\/a>/);

  // npm run check:site no encuentra nada que decir.
  assert.deepEqual(revisarSitio({ contenido: EJEMPLOS, salida, estado, config: null, hoy: HOY }), { problemas: [], articulos: 3, items: 4 });
  // Y sí lo dice cuando falta algo.
  rmSync(join(salida, LETRERO.slice(1)), { recursive: true });
  writeFileSync(join(salida, 'blog/index.html'), indice.replace('Reseñas de Google, explicadas', 'Desde $37: reseñas de Google, explicadas'));
  const { problemas: faltas } = revisarSitio({ contenido: EJEMPLOS, salida, estado, config: null, hoy: HOY });
  assert.ok(faltas.some((p) => p.includes(`no hay página en ${LETRERO}`)), faltas.join('\n'));
  assert.ok(faltas.some((p) => p.includes('/blog/index.html enseña un precio ($37)')), faltas.join('\n'));
});

test('sin artículos la construcción pasa y nada enlaza al blog', (t) => {
  const contenido = temporal(t, 'reviewspr-vacio-');
  const salida = temporal(t);
  const estado = join(contenido, 'blog-estado.js');
  writeFileSync(estado, estadoBlog(true));
  const { hayBlog, articulos, social } = construir({ contenido, salida, estado, config: null, hoy: HOY });
  assert.equal(hayBlog, false);
  assert.equal(articulos.length + social.length, 0);
  const leer = (ruta) => readFileSync(join(salida, ruta), 'utf8');
  assert.deepEqual([...leer('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), ['https://reviewspr.com/']);
  // El índice vacío existe, pero no se indexa ni lo enlaza su propio pie.
  const indice = leer('blog/index.html');
  assert.match(indice, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(indice, /<footer class="pie">[\s\S]*<a href="\/blog\/">Blog<\/a>/);
  // Los feeds existen, vacíos y bien formados.
  for (const feed of ['all', 'instagram', 'facebook']) {
    const xml = leer(`social/${feed}.xml`);
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<rss version="2\.0"[^>]*>\n  <channel>\n[\s\S]*  <\/channel>\n<\/rss>\n$/);
    assert.doesNotMatch(xml, /<item>/);
  }
  assert.ok(!existsSync(join(salida, 'social/items')));
  assert.equal(readFileSync(estado, 'utf8'), estadoBlog(false));
  assert.deepEqual(revisarSitio({ contenido, salida, estado, config: null, hoy: HOY }).problemas, []);
});

test('la portada enseña el enlace «Blog» solo cuando hay artículos', () => {
  const enlace = /<footer class="pie">[\s\S]*<a href="\/blog\/">Blog<\/a> · <a href="\/terminos">/;
  assert.match(paginaSticker({ blog: true }), enlace);
  assert.doesNotMatch(paginaSticker({ blog: false }), /href="\/blog\/"/);
  // Sin decirle nada, la portada lee blog-estado.js, que la construcción pone al día antes de publicar
  // (por eso aquí no se compara con content/: en un pull request con el primer artículo todavía dice false).
  // Las secciones a las que un artículo puede enlazar existen en la portada.
  for (const s of SECCIONES_PORTADA) assert.ok(paginaSticker().includes(`id="${s.slice(1)}"`), s);
});

test('la revisión detiene un artículo que rompe una regla', (t) => {
  const con = (archivo, de, a) => {
    const dir = copia();
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    cambiar(dir, `blog/${archivo}`, de, a);
    return revisarBlog(dir);
  };
  const letrero = 'donde-poner-el-letrero-para-pedir-resenas.md';
  const mala = 'como-contestar-una-resena-mala-en-google.md';

  // Regla de la marca: ningún precio.
  assert.match(con(letrero, 'Compraste un letrero', 'Compraste por $37 un letrero'), /menciona el precio \$37: en el blog no va ningún precio/);
  assert.match(con(letrero, 'El letrero de reseñas funciona', 'Por $ 8.95 el letrero funciona'), /menciona el precio \$ 8\.95/);
  // Solo español.
  assert.match(con(letrero, 'es:\n  slug:', 'en:\n  slug: where-to-put-the-sign\nes:\n  slug:'), /en: ReviewsPR escribe solo en español; quita el bloque en:/);
  assert.match(con(letrero, '\n## Donde cobras', '\n<!-- en -->\n\n## Where you charge'), /<!-- en -->: ReviewsPR escribe solo en español/);
  assert.match(
    con(letrero, 'title: "Dónde poner el letrero para pedir reseñas en tu negocio"', 'title: "Where to put the sign that asks for your reviews"'),
    /es\.title parece estar en inglés/,
  );
  // El formato.
  assert.match(con(letrero, '## Donde cobras', '<h2>Donde cobras</h2>'), /el artículo trae HTML; usa solo Markdown/);
  assert.match(con(letrero, '## Donde cobras', '# Donde cobras'), /el artículo trae un título "# "/);
  assert.match(con(letrero, 'cluster: resenas-de-google', 'cluster: Reseñas de Google'), /cluster: el grupo del tema/);
  assert.match(con(letrero, 'date: 2026-12-05', 'date: 5 de diciembre'), /date va como YYYY-MM-DD/);
  assert.match(con(letrero, '  seo_title: "Dónde poner el letrero para pedir reseñas | ReviewsPR"\n', ''), /es\.seo_title tiene 6\d caracteres \(máximo 60\)/);
  assert.match(con(letrero, '  excerpt: "Un letrero', '  resumen: "Un letrero'), /es\.excerpt falta/);
  assert.match(con(letrero, 'Antes de pensar que no sirve', 'Antes de pensar — que no sirve'), /usa "—"/);
  assert.match(con(letrero, 'Es el mejor lugar.', 'Es una solución revolucionaria.'), /usa "revolucionaria"/);
  // Nada sale dos veces, y los enlaces llegan a páginas que existen.
  assert.match(con(letrero, 'date: 2026-12-05', 'date: 2026-12-03'), /ya sale el 2026-12-03; un artículo al día/);
  // Los de una tanda (batch) se publican juntos a mano y no cuentan para el uno al día.
  assert.equal(con(letrero, 'date: 2026-12-05', 'date: 2026-12-03\nbatch: guias-2026-12'), '');
  assert.match(con(letrero, 'cluster: resenas-de-google', 'cluster: resenas-de-google\npillar: true'), /el grupo "resenas-de-google" ya tiene pilar/);
  assert.match(con(letrero, 'slug: donde-poner-el-letrero-para-pedir-resenas', 'slug: como-contestar-una-resena-mala-en-google'), /la dirección \/blog\/como-contestar-una-resena-mala-en-google\/ ya la usa/);
  assert.match(con(letrero, '(/blog/como-conseguir-mas-resenas-en-google/)', '(/blog/no-existe/)'), /el enlace \/blog\/no-existe\/ va a una página que no existe/);
  assert.match(con(mala, '(https://support.google.com', '(http://support.google.com'), /tiene que usar https/);
  assert.match(con(letrero, '(/blog/como-conseguir-mas-resenas-en-google/)', '(/#precios)'), /apunta a una sección que la portada no tiene/);
  // Un artículo corto no pasa.
  const corto = copia();
  t.after(() => rmSync(corto, { recursive: true, force: true }));
  const f = join(corto, 'blog', letrero);
  writeFileSync(f, `${readFileSync(f, 'utf8').split('<!-- es -->')[0]}<!-- es -->\n\nUn letrero no hace nada detrás de una nevera.\n`);
  assert.match(revisarBlog(corto), /el artículo tiene \d+ palabras \(mínimo 250\)/);
});

test('reconoce el inglés sin tropezar con palabras sueltas', () => {
  assert.equal(pareceIngles('How to get more Google reviews for your business'), true);
  assert.equal(pareceIngles('Pon el stand en tu counter y pide el review'), false);
  assert.equal(pareceIngles('Google Business Profile'), false);
  assert.equal(pareceIngles('Cómo conseguir más reseñas en Google para tu negocio'), false);
});

test('blog, social y sitemap.xml no pueden ser el nombre de un negocio, y el Worker no los busca', async () => {
  for (const nombre of ['blog', 'social', 'sitemap.xml']) {
    assert.ok(RESERVADOS.has(nombre), nombre);
    if (nombre !== 'sitemap.xml') assert.throws(() => crearEnlace({ business: nombre, destination: 'https://example.com/' }), /está reservado/);
  }
  // Una ruta de /blog/ o /social/ que no es un archivo de dist/: 404 simple, sin tocar la base de datos.
  const env = { DB: { prepare() { throw new Error('no debe buscar un negocio'); } } };
  for (const ruta of ['/blog/no-existe/', '/blog/a/b/c', '/social/items/nada.json', '/social/x', '/sitemap.xml']) {
    const res = await worker.fetch(new Request(`https://reviewspr.com${ruta}`), env, { waitUntil() {} });
    assert.equal(res.status, 404, ruta);
    assert.match(res.headers.get('Content-Type'), /^text\/plain/);
    assert.equal(await res.text(), 'No existe.\n');
  }
});
