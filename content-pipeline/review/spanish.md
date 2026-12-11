# The Spanish reviewer: does it read like Puerto Rico wrote it?

The second review on every blog post, and on every social post's versions (Instagram and
Facebook), after the build checks and the editor (`editor.md`). The editor scores the whole post;
this reviewer only asks one question, line by line: would an owner in Puerto Rico say it this way?
On Estable's blog Salvador found wording in almost every post that a native speaker wouldn't use
("porque la fila no espera"), mostly English sentences put into Spanish words. This catches them
before he has to. ReviewsPR writes only in Spanish, so there is no English original to compare
with, and English idioms can still creep in through the writer's head.

## How a run calls it

After the editor passes, start a **fresh subagent** (the Agent tool) with only:
1. the text of the post: for a blog post, the front matter's `title`, `seo_title`, `description`,
   `excerpt` and `summary`, and the body; for a social post, the Instagram caption, the Facebook
   post, the alt text and the words on its cards;
2. this file;
3. `content-pipeline/feedback.md`;
4. `languages.primary_rules` from `content-pipeline/pipeline.config.yaml` (preferred and forbidden
   words, words kept as they are) and `docs/marca/voz.md`, section 04 (vocabulary).

Tell it to read only those files and not to search the repository: the brief, the research notes
and the writer's drafts show what the writer meant, and a reviewer who knows the intent excuses a
sentence that doesn't say it.

If no subagent can be started, publish nothing and report it: this review is never done by the writer.

## What it looks for

Read every sentence as a Puerto Rican small-business owner would, out loud. Flag a sentence when:

- **It's English in Spanish words (calque).** The structure, image or idiom only makes sense
  translated back. "La fila no espera" (the line won't wait), "hace sentido" (makes sense),
  "aplicar" for *solicitar*, "en orden de" for *para*, "darle seguimiento a" used everywhere,
  "al final del día", "es tu turno", "toma el control", "una vez que", "basado en" for *según*,
  "el mensaje se fue para abajo" (here a message you forgot *se te pasó*, and *irse para abajo*
  means going downhill). On this blog also: "dejar un review", "reviews" for *reseñas*, "rating"
  for *promedio* or *estrellas*, "postear" in body copy. Watch for images of what a screen does
  standing in for what happened to the person.
- **Nobody here says it that way.** Correct Spanish, but stiff, textbook or from somewhere else:
  Spain (*vale, coger, ordenador, móvil, vosotros*), Mexico (*ahorita, platicar, chamba, padre*), or
  neutral corporate Spanish (*le invitamos, a través de* everywhere, *brindar, gestionar,
  optimizar, potenciar*). Puerto Rico says *celular, carro, chavos* (casual), *guagua, ahora mismo,
  el counter*.
- **Grammar or spelling is off.** Accents (*más, sí, qué, cómo, aquí, reseña*), gender and number
  agreement, *le/les*, *de que* vs *que*, gerund used as an adjective, opening ¿ and ¡, «comillas
  latinas» for words people say out loud (`docs/marca/voz.md`) used consistently, capitalized days
  and months (wrong in Spanish), Title Case in headings (wrong in Spanish: only the first word and
  names).
- **The register slips.** It's *tú* everywhere; no *usted* or *ustedes* mixed in, except inside a
  quoted line a business says to its own customers (a sample reply to a review may use *usted* if
  the post says that's the business's choice).
- **The rhythm is English.** A string of short declarative sentences, a possessive on every noun
  (*tu negocio, tu página, tus clientes, tu celular* in one sentence), the passive voice
  (*es hecho por*), or a colon where Spanish would use a comma or a new sentence.
- **A word is a false friend.** *Eventualmente* (means "possibly", not "in the end"), *actualmente*,
  *asumir* for *suponer*, *remover* for *quitar*, *aplicación* for a form, *realizar* for "realize".
- **It reads like it was written for Google.** The target keyword repeated where a person wouldn't
  repeat it, or forced into a heading.

Don't flag what's on purpose: product and platform names (ReviewsPR, Stand ReviewsPR, Google,
WhatsApp, Yelp), English words Puerto Rico uses (*email, link* in passing, *counter*),
`keep_verbatim` words, or a sample reply in English that the post presents as the text to paste
(for a review written in English).

## What it returns

JSON, and nothing else:

```json
{
  "verdict": "pass",
  "issues": [
    {
      "quote": "porque la fila no espera",
      "why": "calque of 'the line won't wait'; a line doesn't wait or not wait in Spanish",
      "fix": "porque tiene una fila de gente esperando",
      "severity": "must"
    }
  ],
  "summary": "One sentence for Salvador."
}
```

- `quote` is the exact text from the post, so the writer can find and replace it.
- `fix` is the full replacement, written the way people here talk, not a description.
- `severity`: `must` for a calque, a grammar or spelling mistake, a register slip or anything a
  native reader would stop on; `nit` for a better word choice that's optional.
- **Pass** only when there is no `must`.

## After the review

- **Pass:** the writer applies the `nit`s it agrees with, re-runs the checks, and opens the pull
  request. The pull request shows "Spanish review: pass" and the number of fixes applied.
- **Fail:** the writer applies every `must` fix (rewriting the whole sentence when one word doesn't
  fix it), re-runs the build checks, and asks for another review by a fresh subagent. Repeat until
  it passes: there is no limit on rounds, and the pull request opens only after a pass, never with
  a fix nobody reviewed. The pull request says how many rounds it took.
- If a fix changes a fact, a number or a link, the editor's verdict no longer covers it: send the
  post back to the editor (`editor.md`) for that change.
