# The Spanish reviewer: does it read like Puerto Rico wrote it?

The third check on every blog post and every social post, after the build checks and the editor
(`editor.md`). The editor scores the whole post; this reviewer asks one question, line by line:
would an owner in Puerto Rico say it this way? Everything ReviewsPR publishes is in Spanish, so
there is no other language to compare with and nothing to excuse a sentence that sounds
translated. The usual failure is an English sentence put into Spanish words; this catches it
before Salvador has to.

## How a run calls it

After the editor passes, start a **fresh subagent** (the Agent tool) with only:
1. the post's text: for a blog post, its front matter texts (title, Google title, description,
   excerpt, summary) and its body; for a social post, the output of
   `node scripts/social-review-text.mjs content/social/<file>.md` (the Instagram caption, the
   Facebook post, the alt text, the words on its cards and a Reel's `say` lines, which are spoken
   by a voice: flag anything nobody would say aloud);
2. this file;
3. `content-pipeline/feedback.md`;
4. `languages.primary_rules`, `voice.vocabulary` and `style` from
   `content-pipeline/pipeline.config.yaml` (preferred, forbidden and banned words, words kept as
   they are).

Tell it to read only those and not to search the repository or the web: the brand's working
documents are in English, and a reviewer who has read the English behind a phrase excuses the
calque because it "matches".

If no subagent can be started, publish nothing and report it: this review is never done by the
writer.

## What it looks for

Read every sentence as a Puerto Rican small-business owner would, out loud. Flag a sentence when:

- **It's English in Spanish words (calque).** The structure, image or idiom only makes sense
  translated back. "La fila no espera" (the line won't wait), "hace sentido" (makes sense),
  "aplicar" for *solicitar*, "en orden de" for *para*, "darle seguimiento a" used everywhere,
  "al final del día", "es tu turno", "toma el control", "una vez que", "basado en" for *según*,
  "el mensaje se fue para abajo" (slid down the list; here a message you forgot *se te pasó*, and
  *irse para abajo* means going downhill), "dejar una revisión", "caminar fuera" for leaving,
  "al toque de un botón". Watch for images of what a screen does standing in for what happened to
  the person.
- **Nobody here says it that way.** Correct Spanish, but stiff, textbook or from somewhere else:
  Spain (*vale, coger, ordenador, móvil, vosotros*), Mexico (*ahorita, platicar, chamba, padre*),
  or neutral corporate Spanish (*le invitamos, a través de* everywhere, *brindar, gestionar,
  optimizar, potenciar*). Puerto Rico says *celular, carro, chavos* (casual), *guagua, ahora
  mismo*, *counter, caja*.
- **Grammar or spelling is off.** Accents (*más, sí, qué, cómo, aquí, reseña* with ñ), gender and
  number agreement, *le/les*, *de que* vs *que*, gerund used as an adjective, opening ¿ and ¡,
  «comillas latinas» for words people say out loud (used consistently), capitalized days and
  months (wrong in Spanish), Title Case in headings (wrong in Spanish: only the first word and
  names).
- **The register slips.** It's *tú* everywhere; no *usted* or *ustedes* for one owner. A line the
  business says to its own customers is also *tú* («¿Nos dejas tu reseña?»).
- **The rhythm is English.** A string of short declarative sentences with no connective anywhere,
  a possessive on every noun (*tu negocio, tu perfil, tus clientes, tu celular* in one sentence),
  the passive voice (*es hecho por*), or a colon where Spanish would use a comma or a new
  sentence. Short sentences are the brand's style; the flag is for when it stops sounding like a
  person talking.
- **A word is a false friend.** *Eventualmente* (means "possibly", not "in the end"),
  *actualmente*, *asumir* for *suponer*, *remover* for *quitar* or *borrar*, *aplicación* for a
  job or form application, *realizar* for "realize", *revisión* or *revisar* for a review or
  reviewing (here it's *reseña*, *dejar una reseña*).
- **«Reviews» in running text.** The brand's name, ReviewsPR, is the only English word allowed
  for it. Everywhere else it is *reseña* / *reseñas*. Also flag *feedback*, *rating*, *ranking*
  and *tips* where Spanish has the word (*opinión*, *puntuación*, *consejos*).
- **A sample line for the counter doesn't sound said.** Lines the post gives an owner or a
  cashier to say are read aloud to a customer: flag any that is long, formal or written.

Don't flag what's on purpose: the brand's and platforms' names (ReviewsPR, Stand ReviewsPR,
Google, Google Maps, WhatsApp, iPhone), English words Puerto Rico uses (*counter, email, link* in
passing, *QR*), or `keep_verbatim` words.

This review is about language. If a fix it proposes would change what a sentence promises (add a
result, drop a condition of the guarantee, turn «a cada cliente» into «a tus clientes
contentos»), it says so in `why`, and the writer keeps the meaning and finds other words.

## What it returns

JSON, and nothing else:

```json
{
  "verdict": "pass",
  "issues": [
    {
      "quote": "porque la fila no espera",
      "why": "calque of 'the line won't wait'; a line doesn't wait or not wait in Spanish",
      "fix": "porque tienes una fila de gente esperando",
      "severity": "must"
    }
  ],
  "summary": "One sentence for Salvador."
}
```

- `quote` is the exact text from the post, so the writer can find and replace it.
- `fix` is the full replacement, written the way people here talk, not a description.
- `severity`: `must` for a calque, a grammar or spelling mistake, a register slip, «reviews» in
  running text or anything a native reader would stop on; `nit` for a better word choice that's
  optional.
- **Pass** only when there is no `must`.

## After the review

- **Pass:** the writer applies the `nit`s it agrees with, re-runs the checks, and opens the pull
  request. The approval card shows "Spanish review: pass" and the number of fixes applied.
- **Fail:** the writer applies every `must` fix (rewriting the whole sentence when one word
  doesn't fix it), re-runs the build checks, and asks for another review by a fresh subagent.
  Repeat until it passes: there is no limit on rounds, and the pull request opens only after a
  pass, never with a fix nobody reviewed. The approval card says how many rounds it took.
- A fix never changes a fact, a number, a link, a rule as its source states it, or the
  guarantee's words. If a sentence can't be made natural without changing one of those, rewrite
  around it and check the new sentence against `compliance.rules` in the config.
