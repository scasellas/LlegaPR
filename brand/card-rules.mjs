// What a ReviewsPR card or voice line may never say (docs/marca/voz.md and mensajes.md): a price,
// a promise of stars, a reward for a review, or an ask aimed only at happy customers.
// `broken()` lists what the renderers stop on: a price and a long dash, which are never right.
// `flagged()` lists what they print for the editor and render anyway: words that read as review
// gating, a promise of stars or a reward. Those are only right on a card that quotes them as what
// not to say, and words can't tell which it is, so a person decides.
// Both are a net for the obvious slips, not the review: the editor reads every card.
//
//   import { broken, flagged } from './card-rules.mjs';
//   broken(meta.card)    // ['"Hoy a $57": shows a price (…)']
//   flagged(meta.card)   // ['"Si te gustó, …": asks only happy customers (…)']

const STOP = [
  [/\$\s?\d|\b\d+\s?(d[oó]lares|pesos)\b/i, 'shows a price (the price is named at checkout, never on a card or in a voice line)'],
  [/[—–]/, 'has a long dash (use a full stop or a colon)'],
];
const FLAG = [
  [
    /si te gust[oó]|si quedaste (contento|contenta|satisfecho|satisfecha)|si te atendimos bien/i,
    'asks only happy customers (everyone gets the same ask)',
  ],
  [
    /d[eé]janos (tus |las |unas )?(5|cinco) estrellas|(5|cinco) estrellas garantizad|rese[ñn]as (positivas|de (5|cinco) estrellas) garantizad|m[aá]s estrellas garantizad/i,
    "promises or steers the stars (the stars are the customer's call)",
  ],
  [
    /(descuento|regalo|premio|sorteo|rifa|caf[eé] gratis|postre gratis) (por|a cambio de) (tu|una|la|cada|dejar|su)|rese[ñn]as? (pagadas?|compradas?)|a cambio de (una|tu|la) rese[ñn]a/i,
    "suggests a reward for a review (never: Google's rules and ours)",
  ],
  [/\b(nfc|place id)\b/i, 'uses a technical word owners don\'t (say "lo tocan o lo escanean")'],
];

/** Every string in a card, a list of cards or a Reel's script. */
function strings(x, out = []) {
  if (typeof x === 'string') out.push(x);
  else if (Array.isArray(x)) x.forEach((v) => strings(v, out));
  else if (x && typeof x === 'object') Object.values(x).forEach((v) => strings(v, out));
  return out;
}
const found = (spec, rules) => {
  const out = [];
  for (const s of strings(spec))
    for (const [re, why] of rules) if (re.test(s)) out.push(`"${s.length > 60 ? `${s.slice(0, 57)}…` : s}": ${why}`);
  return out;
};

/** What stops a render: one line per slip, quoting the words. Empty when it is clean. */
export const broken = (spec) => found(spec, STOP);
/** What the editor must look at: fine only where the card quotes it as what not to say. */
export const flagged = (spec) => found(spec, FLAG);
