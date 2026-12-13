// A Reel's captions and its timing, from the words the voice says and when (brand/voice.mjs gives
// each line as [{ text, start, end }], in seconds). The captions show a few words at a time, the
// way short videos do, with the word being said marked; and a list's rows arrive as the voice
// reaches the sentence that names each one.

/** A word ends a sentence (or opens a quote with a colon): the next one starts a new thought. */
const ENDS = /[.?!:;…]["»”']?$/;
/** A word as a caption shows it: the commas and stops that only matter in a paragraph are dropped. */
const shown = (t) => t.replace(/^["«“]+|["»”]+$/g, '').replace(/[.,;:]+$/, '');
const round = (n) => Math.round(n * 100) / 100;

/** Words a caption never ends on: they belong with what comes next ("el precio", "no leído"). */
const LEAN = new Set(
  'el la los las un una unos unas de del al a en y e o u que se te me le lo les nos tu tus su sus mi mis es son no ni si con por para como sin pero'.split(
    ' ',
  ),
);
const leans = (w) =>
  LEAN.has(
    shown(w.text)
      .toLowerCase()
      .replace(/^[¿¡]+/, ''),
  );

/**
 * The captions for one line: [{ t0, t1, words: [{ text, start, end }] }], a few words each.
 * A chunk never runs across a sentence, and a clause after a comma starts its own when it has two
 * words. Inside those, a chunk is as long as `max` words and `chars` characters allow, without
 * ending on a word that leans on the next one or leaving one word alone at the end of the thought.
 */
export function chunks(words, { max = 4, chars = 20 } = {}) {
  const groups = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    if (ENDS.test(w.text) || (/,$/.test(w.text) && cur.length >= 2)) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  const width = (p) => p.map((w) => shown(w.text)).join(' ').length;
  const parts = [];
  for (const g of groups) {
    for (let i = 0; i < g.length;) {
      let top = 1;
      while (top < max && i + top < g.length && width(g.slice(i, i + top + 1)) <= chars) top++;
      const left = (n) => g.length - (i + n);
      const clean = (n) => left(n) === 0 || !leans(g[i + n - 1]);
      let pick = 0;
      // First choice: two words or more, a clean ending, and not one word left over.
      for (let n = top; n >= 2 && !pick; n--) if (clean(n) && left(n) !== 1) pick = n;
      // Then: a clean ending. Then: whatever fits.
      for (let n = top; n >= 1 && !pick; n--) if (clean(n)) pick = n;
      pick ||= top;
      parts.push(g.slice(i, i + pick));
      i += pick;
    }
  }
  return parts.map((p, i) => {
    const next = parts[i + 1];
    const end = p[p.length - 1].end;
    return {
      t0: round(p[0].start),
      // Up until the next chunk when it follows closely; otherwise a moment after the last word.
      t1: round(next && next[0].start - end < 0.6 ? next[0].start : end + 0.35),
      words: p.map((w) => ({ text: shown(w.text), start: round(w.start), end: round(w.end) })),
    };
  });
}

/** A line's sentences: [{ t: the second it begins, text, words }]. With `clauses`, a comma ends one too. */
export function sentences(words, { clauses = false } = {}) {
  const out = [];
  let fresh = true;
  for (const w of words) {
    if (fresh) out.push({ t: round(w.start), text: w.text, words: [w] });
    else {
      out[out.length - 1].text += ` ${w.text}`;
      out[out.length - 1].words.push(w);
    }
    fresh = ENDS.test(w.text) || (clauses && /,$/.test(w.text));
  }
  return out;
}

/** The second each sentence of a line begins: where the card gets its small punch-in. */
export const starts = (words) => sentences(words).map((s) => s.t);

/** The words that say what a row or a sentence is about: the long ones, without accents. */
const about = (text) =>
  new Set(
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .split(/[^a-zñ0-9]+/)
      .filter((w) => w.length >= 4 && !['para', 'como', 'pero', 'esta', 'este', 'esto', 'cuando', 'donde'].includes(w)),
  );

/** Each row on the sentence (or clause) that shares the most of its words, in order. */
function bySentence(items, sents) {
  const out = [];
  let from = 0;
  items.forEach((item, i) => {
    const want = about(item);
    const last = sents.length - (items.length - i); // a part is left for each row still to come
    let best = from;
    let score = 0;
    for (let j = from; j <= last; j++) {
      const shared = [...about(sents[j].text)].filter((w) => want.has(w)).length;
      if (shared > score) [best, score] = [j, shared];
    }
    const named = sents[best].words.find((w) => [...about(w.text)].some((x) => want.has(x)));
    out.push(round(Math.max(sents[best].t, named ? named.start - 0.6 : sents[best].t)));
    from = best + 1;
  });
  return out;
}

/** Each row a little before the first word the line shares with it, in order; null if a row is never named. */
function byWord(items, words) {
  const out = [];
  let cursor = 0;
  for (const item of items) {
    const want = about(item);
    const at = words.findIndex((w, j) => j >= cursor && [...about(w.text)].some((x) => want.has(x)));
    if (at < 0) return null;
    out.push(round(Math.max(out.length ? out[out.length - 1] + 0.3 : 0, words[at].start - 0.6)));
    cursor = at + 1;
  }
  return out;
}

/**
 * When each row of a list (or message of a chat) lands: with the part of the voice line that
 * names it. `items` are the rows' texts.
 * - A line with a sentence per row or more: each row on the sentence that shares the most of its
 *   words, in order (a row no sentence names takes the next one), as that sentence begins, or a
 *   little before their first shared word when the sentence takes a while to get to it.
 * - A line that lists its rows inside one sentence: each row a little before its own word; failing
 *   that, on the clauses between commas.
 * Null when the line can't be matched to the rows.
 */
export function land(items, words) {
  if (!items.length) return null;
  const sents = sentences(words);
  if (sents.length >= items.length) return bySentence(items, sents);
  const named = byWord(items, words);
  if (named) return named;
  const clauses = sentences(words, { clauses: true });
  return clauses.length >= items.length ? bySentence(items, clauses) : null;
}
