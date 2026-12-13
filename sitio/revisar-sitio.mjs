// La revisión del sitio ya construido (npm run check:site): cada artículo está en su página (con su
// dirección canónica y sus datos para Google), en el mapa del sitio con su fecha, en el índice del
// blog y en los enlaces de su pilar; cada publicación de redes está en sus feeds, con su JSON y sus
// archivos en dist/. El sitio genera todo eso de los archivos de content/; esto prueba que lo hizo
// antes de publicar nada. También cuida que ningún título o descripción quede cortado en Google,
// que ninguna página del blog enseñe un precio y que la portada sepa si hay blog.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { cargarArticulos } from './articulos.mjs';
import { estadoBlog } from './construir.mjs';
import { BLOG, PRECIO, SITIO, hoyPR } from './reglas.mjs';
import { CHANNELS, cargarSocial, itemsDe, leerConfig, rutaVista } from './social.mjs';

const RAIZ = resolve(import.meta.dirname, '..');

const texto = (s) =>
  s
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
/** Lo que una página enseña: sin el <head>, los scripts, los estilos ni las etiquetas. */
const visible = (html) =>
  html
    .replace(/<head>[\s\S]*?<\/head>/, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ');
const archivosHtml = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? archivosHtml(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
      )
    : [];

export function revisarSitio({
  contenido = join(RAIZ, 'content'),
  salida = join(RAIZ, 'dist'),
  estado = join(RAIZ, 'blog-estado.js'),
  config = leerConfig(),
  hoy = hoyPR(),
} = {}) {
  const problemas = [];
  let articulos = [];
  let items = [];
  try {
    if (!existsSync(join(salida, 'sitemap.xml'))) throw new Error('dist/ no tiene sitemap.xml: corre `npm run build` primero.');
    articulos = cargarArticulos(join(contenido, 'blog'));
    const social = cargarSocial(join(contenido, 'social'), { articulos, config });
    const leer = (ruta) => (existsSync(join(salida, ruta)) ? readFileSync(join(salida, ruta), 'utf8') : null);
    const pagina = (ruta) => leer(join(ruta, 'index.html'));
    const enlaza = (html, ruta) => html.includes(`href="${ruta}"`);
    const mapa = leer('sitemap.xml');
    const locs = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    // El mapa del sitio: la portada, y el blog solo cuando tiene artículos.
    if (!locs.includes(`${SITIO}/`)) problemas.push('sitemap.xml no lista la portada');
    const esperadas = 1 + (articulos.length ? 1 + articulos.length : 0);
    if (locs.length !== esperadas) problemas.push(`sitemap.xml lista ${locs.length} páginas; tendrían que ser ${esperadas}`);
    if (articulos.length) {
      const masNuevo = articulos.reduce((d, a) => (a.date > d ? a.date : d), '');
      if (!new RegExp(`<loc>${SITIO}${BLOG}</loc>\\s*<lastmod>${masNuevo}</lastmod>`).test(mapa))
        problemas.push(`sitemap.xml no trae ${BLOG} con la fecha del artículo más nuevo (${masNuevo})`);
    }

    // Google corta los títulos pasados ~60 caracteres y las descripciones pasados ~160.
    for (const loc of locs) {
      const ruta = loc.slice(SITIO.length);
      const html = pagina(ruta); // la portada la rinde worker.js: no está en dist/
      if (!html) continue;
      const titulo = texto(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
      const descripcion = texto(html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/)?.[1] ?? '');
      if (titulo.length > 60) problemas.push(`${ruta}: el título tiene ${titulo.length} caracteres (máximo 60): ${titulo}`);
      if (descripcion.length > 160) problemas.push(`${ruta}: la descripción tiene ${descripcion.length} caracteres (máximo 160)`);
    }

    // Regla de la marca: ninguna página del blog enseña un precio.
    for (const f of archivosHtml(join(salida, 'blog'))) {
      const precios = visible(readFileSync(f, 'utf8')).match(PRECIO);
      if (precios) problemas.push(`${f.slice(salida.length).replace(/\\/g, '/')} enseña un precio (${[...new Set(precios)].join(', ')}); en el blog no va ninguno`);
    }

    const indice = pagina(BLOG);
    if (!indice) problemas.push(`no hay página en ${BLOG}`);
    else if (!articulos.length && !indice.includes('<meta name="robots" content="noindex">'))
      problemas.push(`${BLOG} está vacío y no lleva noindex`);
    for (const a of articulos) {
      const mal = (msg) => problemas.push(`${a.key}: ${msg}`);
      const html = pagina(a.path);
      if (!html) {
        mal(`no hay página en ${a.path}`);
        continue;
      }
      if (!html.includes(`<link rel="canonical" href="${SITIO}${a.path}" />`)) mal(`${a.path} tiene mal la dirección canónica`);
      if (!html.includes('"@type":"BlogPosting"')) mal(`${a.path} no trae los datos BlogPosting para Google`);
      if (!html.includes('"@type":"BreadcrumbList"')) mal(`${a.path} no trae los datos BreadcrumbList para Google`);
      if (!html.includes('property="og:title"')) mal(`${a.path} no trae Open Graph`);
      if (a.summary && !html.includes('<aside class="respuesta"')) mal(`${a.path} no enseña la caja de la respuesta corta`);
      if (!/<section class="cierre"[\s\S]*?<a class="boton" href="\/">/.test(html)) mal(`${a.path} no cierra con el botón a la portada`);
      if (!new RegExp(`<loc>${SITIO}${a.path}</loc>\\s*<lastmod>${a.date}</lastmod>`).test(mapa))
        mal(`sitemap.xml no trae ${a.path} con la fecha ${a.date}`);
      if (!indice || !enlaza(indice, a.path)) mal(`el índice ${BLOG} no lista ${a.path}`);
      // El pilar y los demás del grupo se enlazan entre sí.
      const pilar = articulos.find((p) => p.cluster === a.cluster && p.pillar && p !== a);
      if (pilar) {
        if (!enlaza(html, pilar.path)) mal(`${a.path} no enlaza a su pilar ${pilar.path}`);
        const hp = pagina(pilar.path);
        if (!hp || !enlaza(hp, a.path)) mal(`su pilar ${pilar.path} no lo lista`);
      }
    }

    // La portada enseña el enlace «Blog» solo si hay artículos.
    if (estado) {
      const dice = existsSync(estado) ? readFileSync(estado, 'utf8').replace(/\r\n/g, '\n') : '';
      if (dice !== estadoBlog(articulos.length > 0))
        problemas.push(`blog-estado.js no dice HAY_BLOG = ${articulos.length > 0}: corre \`npm run build\` otra vez`);
    }

    // Redes: cada item está en el feed de su red y en el de todas, con su JSON y sus archivos.
    const todo = leer('social/all.xml');
    if (!todo) problemas.push('dist/ no tiene social/all.xml');
    // all.xml trae los 30 items más nuevos entre todas las redes.
    const enTodo = new Set(
      CHANNELS.flatMap((c) => itemsDe(c, social, hoy))
        .sort((x, y) => y.date.localeCompare(x.date) || CHANNELS.indexOf(y.channel) - CHANNELS.indexOf(x.channel))
        .slice(0, 30)
        .map((it) => it.guid),
    );
    for (const c of CHANNELS) {
      const feed = leer(`social/${c}.xml`);
      if (!feed) {
        problemas.push(`dist/ no tiene social/${c}.xml`);
        continue;
      }
      const lista = itemsDe(c, social, hoy);
      items = items.concat(lista);
      const enFeed = (feed.match(/<item>/g) ?? []).length;
      if (enFeed !== lista.length) problemas.push(`social/${c}.xml trae ${enFeed} publicaciones; tendrían que ser ${lista.length}`);
      for (const it of lista) {
        const mal = (msg) => problemas.push(`${it.guid}: ${msg}`);
        const guid = `<guid isPermaLink="false">${it.guid}</guid>`;
        if (!feed.includes(guid)) mal(`no está en social/${c}.xml`);
        if (todo && enTodo.has(it.guid) && !todo.includes(guid)) mal('no está en social/all.xml');
        const json = leer(`social/items/${it.guid}.json`);
        if (!json) {
          mal(`falta social/items/${it.guid}.json`);
          continue;
        }
        const dato = JSON.parse(json);
        if (dato.channel !== c || dato.text !== it.text || dato.publish?.text !== it.text) mal('su JSON no trae el texto de la publicación');
        const urls = [...dato.media.map((m) => m.url), ...(dato.poster ? [dato.poster] : [])];
        const publica = [dato.publish.image_url, dato.publish.video_url, ...dato.publish.images.map((i) => i.image_url), ...dato.publish.photos.map((p) => p.url)].filter(Boolean);
        if (!publica.length) mal('su JSON no trae nada que publicar (publish)');
        for (const url of new Set([...urls, ...publica])) {
          if (!url.startsWith(`${SITIO}/social/`)) {
            mal(`el archivo ${url} no está bajo ${SITIO}/social/`);
            continue;
          }
          const f = join(salida, url.slice(SITIO.length));
          if (!existsSync(f) || !statSync(f).size) mal(`el archivo ${url} no está en dist/ (o está vacío)`);
        }
      }
    }
    for (const p of social) if (!pagina(rutaVista(p))) problemas.push(`${p.key}: falta su vista previa en ${rutaVista(p)}`);
  } catch (e) {
    problemas.push(e instanceof Error ? e.message : String(e));
  }
  return { problemas, articulos: articulos.length, items: items.length };
}
