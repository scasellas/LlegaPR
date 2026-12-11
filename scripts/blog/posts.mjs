// Posts del blog: un archivo Markdown por post en content/blog/ (formato en content/blog/README.md).
// Cada post se revisa aquí; uno que rompe una regla detiene el build, así que nunca sale a medias.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';
import {
  BANNED, CITATION_DOMAINS, DATE, HOME_SECTIONS, LIMITS, PREGUNTAS, PRICE, SLUG, BLOG, postPath,
} from './rules.mjs';

export const BLOG_DIR = new URL('../../content/blog/', import.meta.url);

function split(src) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(src.replace(/\r\n/g, '\n'));
  if (!m) return null;
  return { meta: parseYaml(m[1]) ?? {}, body: m[2].trim() };
}

const wordCount = (md) =>
  md.replace(/\]\([^)]*\)/g, ']').replace(/[#>*_`[\]|]/g, ' ').split(/\s+/).filter(Boolean).length;
const linksOf = (md) => [...md.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((x) => x[1]);
const texto = (html) =>
  html.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Markdown a HTML: tablas anchas con su propia barra; enlaces de afuera en pestaña nueva; tip box. */
function render(md) {
  return marked.parse(md, { async: false, gfm: true })
    .replace(/<table>/g, '<div class="tabla" role="region" tabindex="0" aria-label="Tabla"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<a href="(https:[^"]+)"/g, '<a href="$1" rel="noopener"')
    .replace(/<blockquote>\n<p><strong>([^<]+)<\/strong>\n?/g, '<blockquote class="consejo">\n<p><strong>$1</strong><br>');
}

/** La sección «Preguntas» (la última): cada ### es una pregunta, para los datos FAQ de Google. */
function preguntas(md) {
  const i = md.search(new RegExp(`^## ${PREGUNTAS}\\s*$`, 'm'));
  if (i < 0) return [];
  return md.slice(i).split(/^### /m).slice(1).map((bloque) => {
    const [q, ...resto] = bloque.split('\n');
    return { q: q.trim(), a: texto(marked.parse(resto.join('\n').trim(), { async: false })) };
  });
}

/**
 * Todos los posts, del más nuevo al más viejo. Lanza un error con la lista completa de problemas.
 * `hoy` (YYYY-MM-DD) solo sirve para las pruebas.
 */
export function loadPosts(dir = BLOG_DIR) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').sort();
  const errors = [];
  const posts = [];

  for (const file of files) {
    const err = (msg) => errors.push(`content/blog/${file}: ${msg}`);
    const key = file.replace(/\.md$/, '');
    if (!SLUG.test(key)) err('the file name must be lowercase-words-with-dashes');
    const parsed = split(readFileSync(new URL(file, dir), 'utf8'));
    if (!parsed) { err('must start with front matter between --- lines'); continue; }
    const { meta, body } = parsed;

    const date = meta.date instanceof Date ? meta.date.toISOString().slice(0, 10) : String(meta.date ?? '');
    if (!DATE.test(date) || Number.isNaN(Date.parse(date))) err(`date must be YYYY-MM-DD (got "${date}")`);
    const cluster = String(meta.cluster ?? '').trim();
    if (!SLUG.test(cluster)) err('cluster: give the topic group as lowercase-words-with-dashes');
    if (meta.pillar !== undefined && typeof meta.pillar !== 'boolean') err('pillar: must be true or false');
    const pillar = meta.pillar === true;
    const batch = String(meta.batch ?? '').trim();
    if (batch && !SLUG.test(batch)) err('batch: lowercase-words-with-dashes');

    const need = (field, max) => {
      const v = String(meta[field] ?? '').trim();
      if (!v) err(`${field} is missing`);
      else if (max && v.length > max) err(`${field} is ${v.length} characters (max ${max})`);
      return v;
    };
    const slug = need('slug');
    if (slug && !SLUG.test(slug)) err('slug must be lowercase-words-with-dashes, no accents');
    const title = need('title', LIMITS.title);
    const seoTitle = String(meta.seo_title ?? '').trim() || `${title} | ReviewsPR`;
    if (seoTitle.length > LIMITS.seoTitle)
      err(`seo_title is ${seoTitle.length} characters (max ${LIMITS.seoTitle}); shorten it or the title`);
    const description = need('description', LIMITS.description);
    const excerpt = need('excerpt', LIMITS.excerpt);
    const summary = need('summary', LIMITS.summary);
    if (/[<>*_`[\]]/.test(summary)) err('summary is plain text: no Markdown, HTML or links');

    const words = wordCount(body);
    if (!body) err('the body is missing');
    else if (words < LIMITS.minWords) err(`the body is ${words} words (min ${LIMITS.minWords})`);
    if (/<[a-z!][^>]*>/i.test(body)) err('the body has HTML in it; use Markdown only');
    if (/^# /m.test(body)) err('the body has a "# " heading; the title is the only one, start sections at "## "');
    const faq = preguntas(body);
    if (body.includes(`## ${PREGUNTAS}`)) {
      const despues = body.slice(body.search(new RegExp(`^## ${PREGUNTAS}`, 'm')) + 3);
      if (/^## /m.test(despues)) err(`"## ${PREGUNTAS}" must be the last section`);
      if (faq.length < 3 || faq.length > 5) err(`"## ${PREGUNTAS}" has ${faq.length} questions (3 to 5, each a ### heading)`);
    }

    const text = [title, seoTitle, description, excerpt, summary, body].join('\n');
    for (const re of BANNED) {
      const hit = re.exec(text);
      if (hit) err(`uses "${hit[0]}" (house style: no — or – dashes, no brochure words, Puerto Rican Spanish)`);
    }
    const precio = text.match(new RegExp(`.{0,30}${PRICE.source}.{0,10}`));
    if (precio) err(`mentions a price ("${precio[0].trim()}"): ReviewsPR shows its price only at checkout`);

    posts.push({
      key, slug, path: postPath(slug), date, cluster, pillar, batch, title, seoTitle, description, excerpt,
      summary, words, minutes: Math.max(1, Math.ceil(words / 200)), html: render(body), faq, md: body,
    });
  }

  // Los enlaces de un post llegan a páginas que existen; las fuentes de afuera, a dominios permitidos.
  const known = new Set([BLOG, ...posts.map((p) => p.path)]);
  const taken = new Map();
  const pillars = new Map();
  const byDate = new Map();
  const titles = new Map();
  for (const p of posts) {
    const where = `content/blog/${p.key}.md`;
    if (taken.has(p.path)) errors.push(`${where}: the address ${p.path} is already used by ${taken.get(p.path)}.md`);
    taken.set(p.path, p.key);
    if (p.pillar) {
      if (pillars.has(p.cluster)) errors.push(`${where}: cluster "${p.cluster}" already has a pillar (${pillars.get(p.cluster)}.md)`);
      pillars.set(p.cluster, p.key);
    }
    if (!p.batch) {
      if (byDate.has(p.date)) errors.push(`${where}: ${byDate.get(p.date)}.md is already published on ${p.date}; one post a day`);
      byDate.set(p.date, p.key);
    }
    const t = p.title.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim();
    if (titles.has(t)) errors.push(`${where}: same title as ${titles.get(t)}.md`);
    titles.set(t, p.key);

    for (const url of linksOf(p.md)) {
      if (url.startsWith('mailto:')) continue;
      if (/^https?:/.test(url)) {
        let host = '';
        try { host = new URL(url).hostname; } catch { /* abajo */ }
        if (!url.startsWith('https:')) errors.push(`${where}: link ${url} must use https`);
        else if (!CITATION_DOMAINS.includes(host))
          errors.push(`${where}: link ${url} cites ${host || 'a bad address'}, not one of ${CITATION_DOMAINS.join(', ')}`);
        continue;
      }
      const [base, hash] = url.split('#');
      if (base === '/' || (base === '' && hash)) {
        if (hash && !HOME_SECTIONS.includes(`#${hash}`))
          errors.push(`${where}: link ${url} points to a home section that doesn't exist (${HOME_SECTIONS.join(' ')})`);
      } else if (!known.has(base)) {
        errors.push(`${where}: link ${url} goes to a page that doesn't exist (posts are at /blog/<slug>, no slash at the end)`);
      }
    }
  }

  if (errors.length) throw new Error(`Blog post checks failed:\n  - ${errors.join('\n  - ')}`);
  return posts
    .map(({ md: _md, ...post }) => post)
    .sort((a, b) => b.date.localeCompare(a.date) || Number(b.pillar) - Number(a.pillar) || a.key.localeCompare(b.key));
}
