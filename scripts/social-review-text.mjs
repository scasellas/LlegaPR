// node scripts/social-review-text.mjs <archivo de la publicación> [--source]
// Imprime una publicación de redes como texto simple para quien la revisa: el texto de cada red,
// el texto alternativo y, por cada tarjeta, lámina o tiempo del Reel, lo que sale en pantalla y lo
// que dice la voz. Con --source añade el artículo del blog del que sale, para quien coteja lo que
// se afirma contra él.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const archivo = args.find((a) => !a.startsWith('--'));
if (!archivo) throw new Error('Da el archivo: node scripts/social-review-text.mjs content/social/<publicación>.md [--source]');
const fuente = readFileSync(resolve(raiz, archivo), 'utf8').replace(/\r\n/g, '\n');
const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(fuente);
if (!m) throw new Error(`${archivo}: no trae sus datos entre líneas ---`);
const meta = parse(m[1]);

const out = [];
const versiones = m[2].split(/^<!--\s*([a-z]+)\s+([a-z]{2})\s*-->\s*$/m);
for (let i = 1; i < versiones.length; i += 3) out.push(`## Caption (${versiones[i]})\n`, versiones[i + 2].trim(), '');
if (meta.alt?.es) out.push('## Alt text\n', meta.alt.es, '');

/** Lo que enseña una tarjeta, línea por línea. */
function tarjeta(c) {
  const lineas = [];
  if (c.title) lineas.push(`On screen (headline): ${c.title}${c.title_em ? ` / ${c.title_em}` : ''}`);
  if (c.body) lineas.push(`On screen (line under it): ${c.body}`);
  if (c.badge) lineas.push(`On screen (badge): ${c.badge.text}`);
  const d = c.device ?? {};
  for (const x of d.messages ?? [])
    lineas.push(
      x.day
        ? `On screen (day label in the chat): ${x.day}`
        : `On screen (chat message, ${x.from === 'me' ? 'from the business' : 'from a customer'}, ${x.time ?? ''}): ${x.text}`,
    );
  for (const x of d.mails ?? [])
    lineas.push(`On screen (email from ${x.name} <${x.address}>): ${x.subject}${x.flag ? ` [${x.flag.text}]` : ''}`);
  for (const x of d.rows ?? []) lineas.push(`On screen (line of the device): ${x.label}: ${x.value}`);
  for (const k of ['caller', 'line', 'says', 'title', 'text', 'button', 'name', 'category', 'status', 'hours', 'heading', 'sub'])
    if (typeof d[k] === 'string') lineas.push(`On screen (${d.type}, ${k}): ${d[k]}`);
  if (c.sign) lineas.push(`On screen (sign): ${c.sign.text}${c.sign.sub ? ` / ${c.sign.sub}` : ''}`);
  for (const r of c.rows ?? []) lineas.push(`On screen (list row): ${r.text}`);
  if (c.bubble) lineas.push(`On screen (the words to say): ${c.bubble}`);
  if (c.note) lineas.push(`On screen (note): ${c.note}`);
  if (c.button) lineas.push(`On screen (button): ${c.button}`);
  if (c.say) lineas.push(`Spoken by the voice: ${c.say}`);
  return lineas;
}
const tiempos = meta.reel?.beats;
if (tiempos) {
  const palabras = tiempos.reduce((n, b) => n + String(b.say ?? '').split(/\s+/).filter(Boolean).length, 0);
  out.push(`## The Reel, beat by beat (${tiempos.length} beats, ${palabras} words spoken)\n`);
  tiempos.forEach((b, i) => out.push(`### Beat ${i + 1} (${b.layout})`, ...tarjeta(b), ''));
} else if (meta.cards) {
  out.push(`## The carousel, slide by slide (${meta.cards.length} slides)\n`);
  meta.cards.forEach((c, i) => out.push(`### Slide ${i + 1} (${c.layout})`, ...tarjeta(c), ''));
} else if (meta.card) out.push('## The card\n', ...tarjeta(meta.card), '');

if (args.includes('--source')) {
  // El artículo del blog al que enlaza esta publicación.
  const slug = /\/blog\/([^/]+)\/?$/.exec(meta.link?.es ?? '')?.[1];
  const dir = join(raiz, 'content/blog');
  const post =
    slug &&
    readdirSync(dir).find(
      (f) => f.endsWith('.md') && f !== 'README.md' && new RegExp(`^\\s+slug: ${slug}\\s*$`, 'm').test(readFileSync(join(dir, f), 'utf8')),
    );
  if (!post) throw new Error(`${archivo}: no hay artículo del blog con la dirección ${meta.link?.es}`);
  const texto = readFileSync(join(dir, post), 'utf8').replace(/\r\n/g, '\n');
  const datos = parse(/^---\n([\s\S]*?)\n---\n/.exec(texto)[1]);
  out.push(
    '---\n',
    '## Source: the blog post (as published)\n',
    `Title: ${datos.es.title}`,
    `Summary: ${datos.es.summary ?? datos.es.excerpt}`,
    '',
    texto.split(/^<!--\s*es\s*-->\s*$/m)[1].trim(),
    '',
  );
}
console.log(out.join('\n'));
