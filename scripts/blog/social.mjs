// Posts de redes: un archivo por día en content/social/ (formato en content/social/README.md), con su
// versión para Instagram y para Facebook, en español. Las imágenes están en public/social/ y el Worker
// las sirve en reviewspr.com/social/<archivo>. Se revisan aquí; uno que rompe una regla detiene el build.
// Portado de site/content/social.ts de Estable Studio (mismo dueño), sin LinkedIn ni inglés.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import { BANNED, HOME_SECTIONS, PRICE, SITE } from './rules.mjs';

export const SOCIAL_DIR = new URL('../../content/social/', import.meta.url);
export const SOCIAL_IMAGES = new URL('../../public/social/', import.meta.url);

export const KINDS = ['blog', 'tip', 'myth'];
export const CHANNELS = ['instagram', 'facebook'];

/** Lo que acepta cada canal. Instagram enseña ~125 caracteres antes de «más»; Facebook, ~140.
 *  `links`: si el texto puede llevar direcciones (en Instagram no se pueden tocar: «link en la bio»). */
export const RULES = {
  instagram: { min: 150, max: 2200, hook: 125, hashtags: [3, 8], links: false },
  facebook: { min: 150, max: 2200, hook: 140, hashtags: [0, 3], links: true },
};
const SIZES = [[1080, 1350], [1080, 1080]];

const NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(-[a-z0-9]+)*)$/;
const SECTION = /^<!--\s*([a-z]+)\s+(es|en)\s*-->\s*$/m;
const IMAGE_NAME = /^[a-z0-9-]+\.(png|jpg)$/;
const MARKDOWN = /(\*\*|__|^#{1,6} |\]\(|^> )/m;
/** Cebos de interacción que las mismas plataformas castigan. */
const BAIT = [/\b(comenta|escribe) ["“']?(sí|si|yo|abajo)/i, /\betiqueta a\b/i, /\bcomparte si\b/i];
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim();

/** Tipo y tamaño de una imagen, leídos de su encabezado (PNG: IHDR; JPEG: el marco SOF). */
export function imageInfo(file) {
  const b = readFileSync(file);
  if (b.length >= 24 && b.toString('ascii', 1, 4) === 'PNG') return { type: 'png', size: [b.readUInt32BE(16), b.readUInt32BE(20)] };
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let p = 2;
  while (p + 9 <= b.length && b[p] === 0xff) {
    const marker = b[p + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
      return { type: 'jpeg', size: [b.readUInt16BE(p + 7), b.readUInt16BE(p + 5)] };
    p += 2 + b.readUInt16BE(p + 2);
  }
  return null;
}

/**
 * Todos los posts de redes, del más nuevo al más viejo. `posts` son los del blog (para revisar los
 * enlaces). Cada medio lleva su tamaño en bytes, que el feed necesita.
 */
export function loadSocial(posts, dir = SOCIAL_DIR, imagesDir = SOCIAL_IMAGES) {
  if (!existsSync(dir)) return [];
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').sort();
  const paths = new Set(['/', '/blog', ...posts.map((p) => p.path)]);
  const errors = [];
  const out = [];
  const days = new Map();

  for (const file of files) {
    const err = (msg) => errors.push(`content/social/${file}: ${msg}`);
    const key = file.replace(/\.md$/, '');
    const name = NAME.exec(key);
    if (!name) { err('the file name must be YYYY-MM-DD-words-with-dashes.md'); continue; }
    const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(new URL(file, dir), 'utf8').replace(/\r\n/g, '\n'));
    if (!m) { err('must start with front matter between --- lines'); continue; }
    const meta = parseYaml(m[1]) ?? {};

    const date = meta.date instanceof Date ? meta.date.toISOString().slice(0, 10) : String(meta.date ?? '');
    if (date !== name[1]) err(`date (${date || 'missing'}) must match the date in the file name (${name[1]})`);
    if (days.has(date)) err(`${days.get(date)}.md is already posting on ${date}; one post a day`);
    days.set(date, key);
    const kind = meta.kind;
    if (!KINDS.includes(kind)) err(`kind must be one of ${KINDS.join(', ')}`);

    const parts = m[2].split(SECTION);
    const versions = [];
    for (let i = 1; i < parts.length; i += 3) versions.push({ channel: parts[i], lang: parts[i + 1], text: parts[i + 2].trim() });
    if (!versions.length) err('no versions: add <!-- instagram es --> and <!-- facebook es --> sections');
    for (const v of versions) {
      if (!CHANNELS.includes(v.channel)) err(`<!-- ${v.channel} ${v.lang} -->: ReviewsPR posts only to ${CHANNELS.join(', ')}`);
      else if (v.lang !== 'es') err(`<!-- ${v.channel} ${v.lang} -->: ReviewsPR writes in Spanish; use <!-- ${v.channel} es -->`);
    }
    for (const c of CHANNELS) if (versions.filter((v) => v.channel === c).length > 1) err(`two ${c} versions; one per channel`);

    const media = {};
    const checkImage = (field, image) => {
      if (!image) return '';
      const f = new URL(image, imagesDir);
      if (!IMAGE_NAME.test(image)) err(`${field}: an image file name in public/social/ (lowercase-dashes.jpg)`);
      else if (!existsSync(f)) err(`${field} ${image} is not in public/social/`);
      else {
        const info = imageInfo(f);
        const named = image.endsWith('.jpg') ? 'jpeg' : 'png';
        if (!info) err(`${field} ${image} is not a PNG or a JPEG`);
        else if (info.type !== named) err(`${field} ${image} is a ${info.type.toUpperCase()} file; render it again under that name`);
        else if (!SIZES.some(([w, h]) => w === info.size[0] && h === info.size[1]))
          err(`${field} ${image} is ${info.size.join(' × ')}; use ${SIZES.map((s) => s.join(' × ')).join(' or ')}`);
        // Instagram solo acepta JPEG por su API.
        if (named !== 'jpeg') err(`${field} ${image}: Instagram takes JPEG only; render it as ${image.replace(/\.png$/, '.jpg')}`);
        const bytes = statSync(f).size;
        if (bytes > 5_000_000) err(`${field} ${image} is over 5 MB`);
        media[image] = bytes;
      }
      return image;
    };

    const image = checkImage('image', String(meta.image ?? ''));
    let slides;
    if (meta.slides !== undefined) {
      const list = Array.isArray(meta.slides) ? meta.slides.map(String) : [];
      if (list.length < 2 || list.length > 10) err('slides: a carousel has 2 to 10 images');
      list.forEach((f, i) => checkImage(`slides.${i + 1}`, f));
      const sizes = list.filter((f) => media[f] !== undefined).map((f) => imageInfo(new URL(f, imagesDir)).size.join('x'));
      if (new Set(sizes).size > 1) err('slides: every slide must be the same size');
      slides = list;
    }
    if (!image && !slides) err('image (the 4:5 photo, 1080 × 1350 JPEG) or slides (a carousel) is required');
    if (image && slides) err('a post is a photo (image) or a carousel (slides), not both');

    const alt = String(meta.alt?.es ?? meta.alt ?? '').trim();
    if (!alt) err('alt.es: describe the image in Spanish for screen readers');
    else if (alt.length > 250) err('alt.es is over 250 characters');

    const link = String(meta.link?.es ?? meta.link ?? '').trim();
    if (link && !link.startsWith(`${SITE}/`)) err(`link: ${link} must be a full reviewspr.com address`);
    if (kind === 'blog' && !link.includes('/blog/')) err("a blog share needs link.es: the blog post's address");
    if (link && !paths.has(link.slice(SITE.length))) err(`link: ${link} is not a page on the site`);

    for (const v of versions) {
      if (!CHANNELS.includes(v.channel)) continue;
      const where = `${v.channel} ${v.lang}`;
      const r = RULES[v.channel];
      const text = v.text;
      if (text.length > r.max) err(`${where}: ${text.length} characters (max ${r.max})`);
      if (text.length < r.min) err(`${where}: ${text.length} characters (min ${r.min}); say something useful`);
      const hook = text.split('\n')[0];
      if (hook.length > r.hook) err(`${where}: the first line is ${hook.length} characters; ${v.channel} shows about ${r.hook} before "más"`);
      if (MARKDOWN.test(text)) err(`${where}: no Markdown (it shows as-is); plain text, full addresses`);
      const tags = text.match(/(^|\s)#[\p{L}\d_]+/gu) ?? [];
      if (tags.length < r.hashtags[0] || tags.length > r.hashtags[1]) err(`${where}: use ${r.hashtags[0]} to ${r.hashtags[1]} hashtags (found ${tags.length})`);
      for (const re of [...BANNED, ...BAIT]) {
        const hit = re.exec(text);
        if (hit) err(`${where}: uses "${hit[0]}" (no — or – dashes, brochure words or engagement bait)`);
      }
      if (PRICE.test(text)) err(`${where}: mentions a price; ReviewsPR shows its price only at checkout`);
      const urls = [...text.matchAll(/https?:\/\/[^\s)]+/g)].map((x) => x[0].replace(/[.,;:!?]+$/, ''));
      if (!r.links) {
        if (urls.length) err(`${where}: Instagram captions can't hold links; say "link en la bio"`);
        if (link && !/\b(link|enlace)\b.{0,12}\b(bio|perfil)\b/i.test(text)) err(`${where}: point people to the link in the profile ("link en la bio")`);
        continue;
      }
      for (const raw of new Set(urls)) {
        const url = raw === SITE ? `${SITE}/` : raw;
        if (!url.startsWith(`${SITE}/`)) { err(`${where}: link ${url}: link only to reviewspr.com pages`); continue; }
        const [path, hash] = url.slice(SITE.length).split('#');
        if (!paths.has(path)) err(`${where}: link ${url} is not a page on the site`);
        if (hash && path === '/' && !HOME_SECTIONS.includes(`#${hash}`)) err(`${where}: link ${url}: the home page has no #${hash}`);
      }
      if (kind === 'blog' && link && !text.includes(link)) err(`${where}: link to the blog post (${link})`);
    }

    // Lo que va escrito en las imágenes es tan público como el texto: las mismas reglas.
    const drawn = [];
    const collect = (v) => {
      if (typeof v === 'string') drawn.push(v);
      else if (Array.isArray(v)) v.forEach(collect);
      else if (v && typeof v === 'object') Object.values(v).forEach(collect);
    };
    [meta.card, meta.cards].forEach(collect);
    for (const text of drawn) {
      for (const re of [...BANNED, ...BAIT]) {
        const hit = re.exec(text);
        if (hit) err(`on a card ("${text.slice(0, 40)}"): uses "${hit[0]}"`);
      }
      if (PRICE.test(text)) err(`on a card ("${text.slice(0, 40)}"): mentions a price`);
    }

    // Nada se publica dos veces: un post del blog se comparte una vez, y nadie abre igual que otro.
    for (const v of versions) {
      const dupe = out.find((p) => p.versions.some((o) => o.channel === v.channel && norm(o.text.split('\n')[0]) === norm(v.text.split('\n')[0])));
      if (dupe) err(`${v.channel}: opens with the same line as ${dupe.key}.md`);
    }
    if (kind === 'blog' && link) {
      const shared = out.find((p) => p.kind === 'blog' && p.link === link);
      if (shared) err(`that blog post was already shared in ${shared.key}.md`);
    }

    out.push({ key, date, kind, image: image || undefined, slides, alt, link: link || undefined, versions, media });
  }

  if (errors.length) throw new Error(`Social post checks failed:\n  - ${errors.join('\n  - ')}`);
  return out.sort((a, b) => b.date.localeCompare(a.date));
}
