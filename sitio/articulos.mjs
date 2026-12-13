// Los artículos del blog: un archivo Markdown por artículo en content/blog/, solo en español.
// El formato está en content/blog/README.md. Cada artículo se revisa aquí al construir el sitio;
// uno que rompe una regla detiene la construcción, así que nunca sale a medias.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { marked } from 'marked';
import {
  BLOG,
  FECHA,
  MARCA,
  NOMBRE_CORTO,
  PAGINAS_FIJAS,
  PORTADA,
  PROHIBIDO,
  SECCIONES_PORTADA,
  fechaDe,
  pareceIngles,
  partir,
  preciosDe,
} from './reglas.mjs';

export const DIR_BLOG = resolve(import.meta.dirname, '../content/blog');

/** Los límites de un artículo. Google corta los títulos pasados ~60 caracteres y las descripciones pasados ~160. */
export const LIMITES = { title: 90, seoTitle: 60, description: 160, excerpt: 240, summary: 420, minWords: 250 };

const palabrasDe = (md) =>
  md
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_`[\]|]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
const enlacesDe = (md) => [...md.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((x) => x[1]);
const igual = (s) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim();

/** El Markdown del artículo como HTML. Una tabla ancha se desliza de lado en el celular en vez de estirar la página. */
export function aHtml(md) {
  return marked
    .parse(md, { async: false, gfm: true })
    .replace(/<table>/g, '<div class="tabla" role="region" tabindex="0" aria-label="Tabla"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

/**
 * Todos los artículos, del más nuevo al más viejo. `dir` es content/blog/ (las pruebas pasan una
 * carpeta de ejemplos). Lanza un error con todos los problemas juntos si alguno rompe una regla.
 */
export function cargarArticulos(dir = DIR_BLOG) {
  const archivos = existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.md') && f !== 'README.md')
        .sort()
    : [];
  const errores = [];
  const articulos = [];

  for (const archivo of archivos) {
    const err = (msg) => errores.push(`content/blog/${archivo}: ${msg}`);
    const key = archivo.replace(/\.md$/, '');
    if (!NOMBRE_CORTO.test(key)) err('el nombre del archivo va en minúsculas-con-guiones');
    const partes = partir(readFileSync(join(dir, archivo), 'utf8'));
    if (!partes) {
      err('tiene que empezar con sus datos entre líneas ---');
      continue;
    }
    const { datos, resto } = partes;

    const date = fechaDe(datos.date);
    if (!FECHA.test(date) || Number.isNaN(Date.parse(date))) err(`date va como YYYY-MM-DD (dice "${date}")`);
    const cluster = String(datos.cluster ?? '').trim();
    if (!NOMBRE_CORTO.test(cluster)) err('cluster: el grupo del tema, en minúsculas-con-guiones (ej.: resenas-de-google)');
    const pillar = datos.pillar === true;
    if (datos.pillar !== undefined && typeof datos.pillar !== 'boolean') err('pillar: va true o false');
    const batch = String(datos.batch ?? '').trim();
    if (batch && !NOMBRE_CORTO.test(batch)) err('batch: el nombre de la tanda, en minúsculas-con-guiones');

    // Solo español: ni bloque `en:` ni sección <!-- en -->.
    if (datos.en !== undefined) err(`en: ${MARCA} escribe solo en español; quita el bloque en:`);
    const trozos = resto.split(/^<!--\s*(en|es)\s*-->\s*$/m);
    const cuerpos = {};
    for (let i = 1; i < trozos.length; i += 2) cuerpos[trozos[i]] = trozos[i + 1].trim();
    if (cuerpos.en !== undefined) err(`<!-- en -->: ${MARCA} escribe solo en español; quita la versión en inglés`);
    const md = cuerpos.es ?? '';

    const es = datos.es && typeof datos.es === 'object' ? datos.es : {};
    if (!datos.es) err('es: falta el bloque es: (slug, title, description, excerpt)');
    const pide = (campo, max) => {
      const v = String(es[campo] ?? '').trim();
      if (!v) err(`es.${campo} falta`);
      else if (max && v.length > max) err(`es.${campo} tiene ${v.length} caracteres (máximo ${max})`);
      return v;
    };
    const slug = pide('slug');
    if (slug && !NOMBRE_CORTO.test(slug)) err('es.slug va en minúsculas-con-guiones');
    const title = pide('title', LIMITES.title);
    const seoTitle = String(es.seo_title ?? '').trim() || `${title} | ${MARCA}`;
    if (seoTitle.length > LIMITES.seoTitle)
      err(`es.seo_title tiene ${seoTitle.length} caracteres (máximo ${LIMITES.seoTitle}); acórtalo, o da uno si falta`);
    const description = pide('description', LIMITES.description);
    const excerpt = pide('excerpt', LIMITES.excerpt);
    const summary = String(es.summary ?? '').trim();
    if (summary.length > LIMITES.summary)
      err(`es.summary tiene ${summary.length} caracteres (máximo ${LIMITES.summary}); déjalo en 2 o 3 oraciones`);
    if (/[<>*_`[\]]/.test(summary)) err('es.summary es texto simple: sin Markdown, HTML ni enlaces');

    const words = palabrasDe(md);
    if (!md) err('falta el artículo bajo <!-- es -->');
    else if (words < LIMITES.minWords) err(`el artículo tiene ${words} palabras (mínimo ${LIMITES.minWords})`);
    if (/<[a-z][^>]*>/i.test(md)) err('el artículo trae HTML; usa solo Markdown');
    if (/^# /m.test(md)) err('el artículo trae un título "# "; el único es el title, las secciones empiezan con "## "');

    const texto = [title, seoTitle, description, excerpt, summary, md].join('\n');
    for (const re of PROHIBIDO) {
      const hallado = re.exec(texto);
      if (hallado) err(`usa "${hallado[0]}" (estilo de la casa: sin rayas — ni –, sin palabras huecas; docs/marca/voz.md)`);
    }
    for (const p of new Set(preciosDe(texto)))
      err(`menciona el precio ${p}: en el blog no va ningún precio (regla de la marca: los precios salen solo en el pago)`);
    for (const [campo, valor] of [['es.title', title], ['es.description', description], ['es.excerpt', excerpt], ['es.summary', summary], ['el artículo', md]])
      if (valor && pareceIngles(valor)) err(`${campo} parece estar en inglés; ${MARCA} escribe solo en español`);

    articulos.push({
      key,
      slug,
      path: `${BLOG}${slug}/`,
      date,
      cluster,
      pillar,
      batch,
      title,
      seoTitle,
      description,
      excerpt,
      summary,
      words,
      minutes: Math.max(1, Math.ceil(words / 200)),
      body: aHtml(md),
      md,
    });
  }

  // Un pilar por grupo.
  const pilares = new Map();
  for (const a of articulos.filter((x) => x.pillar)) {
    if (pilares.has(a.cluster))
      errores.push(`content/blog/${a.key}.md: el grupo "${a.cluster}" ya tiene pilar (${pilares.get(a.cluster)}.md)`);
    pilares.set(a.cluster, a.key);
  }
  // Nada sale dos veces: un artículo al día (los de una misma tanda no cuentan), ni dos con el mismo título.
  const porFecha = new Map();
  const titulos = new Map();
  for (const a of articulos) {
    if (!a.batch) {
      if (porFecha.has(a.date))
        errores.push(`content/blog/${a.key}.md: ${porFecha.get(a.date)}.md ya sale el ${a.date}; un artículo al día`);
      porFecha.set(a.date, a.key);
    }
    const t = igual(a.title);
    if (t && titulos.has(t)) errores.push(`content/blog/${a.key}.md: mismo título que ${titulos.get(t)}.md`);
    titulos.set(t, a.key);
  }
  // Los enlaces dentro de un artículo llegan a páginas que existen. Ninguna dirección se repite.
  const conocidas = new Set([BLOG, ...PAGINAS_FIJAS, ...articulos.map((a) => a.path)]);
  const tomadas = new Map();
  for (const a of articulos) {
    const donde = `content/blog/${a.key}.md`;
    if (a.slug) {
      if (tomadas.has(a.path)) errores.push(`${donde}: la dirección ${a.path} ya la usa ${tomadas.get(a.path)}.md`);
      tomadas.set(a.path, a.key);
    }
    for (const url of enlacesDe(a.md)) {
      if (/^(https:|mailto:)/.test(url)) continue;
      if (/^http:/.test(url)) {
        errores.push(`${donde}: el enlace ${url} tiene que usar https`);
        continue;
      }
      const [base, ancla] = url.split('#');
      if (base === PORTADA) {
        if (ancla && !SECCIONES_PORTADA.includes(`#${ancla}`))
          errores.push(`${donde}: el enlace ${url} apunta a una sección que la portada no tiene (${SECCIONES_PORTADA.join(' ')})`);
      } else if (!conocidas.has(base)) {
        errores.push(`${donde}: el enlace ${url} va a una página que no existe (las direcciones del blog terminan en /)`);
      }
    }
  }

  if (errores.length) throw new Error(`Los artículos del blog no pasan la revisión:\n  - ${errores.join('\n  - ')}`);
  // Del más nuevo al más viejo; los del mismo día: el pilar primero y luego por nombre, para un orden fijo.
  return articulos
    .map(({ md: _md, ...a }) => a)
    .sort((a, b) => b.date.localeCompare(a.date) || Number(b.pillar) - Number(a.pillar) || a.key.localeCompare(b.key));
}

/**
 * Los enlaces entre un artículo y su grupo: el pilar lista todos los del grupo; los demás apuntan
 * al pilar y a sus tres hermanos más nuevos. Se generan, así que publicar un artículo nunca obliga
 * a editar uno viejo.
 */
export function serie(articulo, articulos) {
  const grupo = articulos.filter((a) => a.cluster === articulo.cluster && a.key !== articulo.key);
  if (!grupo.length) return { titulo: '', lista: [] };
  const pilar = grupo.find((a) => a.pillar);
  return articulo.pillar
    ? { titulo: 'Todo en esta guía', lista: grupo }
    : { titulo: 'Sigue leyendo', lista: [...(pilar ? [pilar] : []), ...grupo.filter((a) => !a.pillar).slice(0, 3)] };
}
