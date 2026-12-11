# ReviewsPR brand audit (2026-12-11)

**Result: 21 of 30.** The brand's idea, its voice and its look are strong and consistent. The weak spots are the brand documents, which fell behind four decisions made today, and one line on the live homepage that now promises something the funnel doesn't do.

**What was reviewed**
- Brand context: `.agents/brand-context.md`.
- Brand docs: `docs/marca/` (voice, messages, competitors, logo).
- Homepage: `home.js` and `vitrina.js`.
- Funnel pages: `docs/embudo/` (ads, emails, thank-you page, upsells, map).
- Panel pages: `suscribir.js`, `panel.js`, `registro.js`, `resenas.js`.

**What wasn't reviewed**
- Live social profiles: they aren't in the repo.
- Customer or market perception: there are no customers yet, since the pilot hasn't run.
- Rendered output: everything was judged from the code and copy.

## Scorecard

| Dimension | Score | Status |
|---|---|---|
| Positioning clarity | 4 / 5 | 🟢 Strong |
| Visual identity | 3 / 5 | 🟡 Developing |
| Messaging consistency | 3 / 5 | 🟡 Developing |
| Voice and tone | 4 / 5 | 🟢 Strong |
| Audience alignment | 4 / 5 | 🟢 Strong |
| Competitive differentiation | 3 / 5 | 🟡 Developing |
| **Overall** | **21 / 30** | 🟡 Developing |

## What's working

1. **The brand claims a clear, empty position: honest and local.** No competitor combines Puerto Rican Spanish, plain claims, Google's rules said out loud, and a guarantee instead of inflated numbers (`competencia.md`). The homepage acts on it: it has a "No lo compres si…" section, a section on Google's rules, and a guarantee that says who checks it ("Lo miramos nosotros en tu Google").
2. **The voice sounds like someone, not a template.**
   - It uses local, concrete words: *counter*, *registradora*, *chavos*, "cualquiera de los 78 pueblos".
   - It opens with a real scene: «Todo bien, gracias.» The customer pays, smiles and leaves.
   - With the logo covered, the copy could still be identified as ReviewsPR's.
3. **The look is the same everywhere it appears.** The homepage, the funnel style sheet and the panel signup page all use the same four colors (flamboyán, sol, tinta, sal) and the same fonts (Bricolage Grotesque, DM Mono). The logo has a full set of files with usage rules.
4. **The copy answers the owner's real objections in the owner's words.** Examples: "Me da vergüenza pedir", "No sé de tecnología", "¿Y si me dejan una reseña mala?", "¿Hay mensualidad?".

## What's not working

Ranked by priority.

**1. The homepage now promises fewer emails than buyers will get.**
- *Evidence:* under the order form, `home.js` says «Solo te escribimos sobre tu orden y tu envío. Nada de textos, nada de cadenas de emails.» The 8-email plan (`correos.html`) sends marketing after delivery: the +3 and +7 emails, the panel offer, the $15 referral link and the Estable Studio P.D.
- *Impact:* this breaks the brand's main promise, honesty, at the moment of purchase. A buyer who reads it and then gets the +7 panel pitch has a reason to distrust everything else, guarantee included.

**2. The brand documents still describe the offer as it was before today.** Anyone using them (a copywriter, an ad tool, a later session) will write wrong claims.

| Document | Says | Now |
|---|---|---|
| `mensajes.md` value proposition and proof #4, key message 2 | "Llega programado… **en su propia caja**" | Custom box dropped; Tap Tag's standard packaging |
| `mensajes.md` value proposition, key message 2, proof #8; "vs. Amazon" line | Arrives "en español" / "Hecho en español" | Tap Tag's default Google design; the printed text is probably English (not confirmed) |
| `mensajes.md` key message 1 | "Staff say seven words and point at it" | Las 7 palabras dropped |
| `mensajes.md` value proposition (Spanish) | "va al lado de **tu caja**" | Our own rule: say *counter* or *registradora*, not *caja* |
| `mensajes.md` channels and subjects; `brand-context.md` rules | "Receipt and tracking only" / "No follow-up emails to stand buyers" | 8 emails, two of them marketing |
| `brand-context.md` metrics | Cost per buyer ≤ $17, profit ~$17 | ~$25 per buyer before ads, $30 stop line |

- *Impact:* the brand context is the file every brand skill reads first, so the errors spread.

**3. The homepage headline isn't the brand's headline, and it sounds like the local competitor.**
- *Evidence:* `mensajes.md` sets the brand headline as «Tú eres mejor. Google no lo sabe.», paired with the tagline «Que Google lo sepa.». The homepage hero says «Más reseñas en Google, sin pedirlas tú.», and so does the page title. @nfc_reviewspr, the only local Spanish-language competitor, uses «Más reseñas. Más confianza. Más clientes.», and `mensajes.md` says not to echo it.
- *Impact:* the most-seen line of the brand is its most generic one. The tagline in the footer answers a headline the visitor never read.

**4. The product the customer touches carries Google's look, not ours.**
- *Evidence:* the stand is Tap Tag's default Google design (decided today). The homepage shows it that way, labeled «Ilustración: el diseño final puede variar».
- *Impact:* every customer who taps it sees a generic Google stand, the same one sold on Amazon. Nothing on the counter says ReviewsPR, so the stand can't build the brand or bring in referrals by itself. The trade-off is fair at launch (it keeps cost and work down), but it's a gap.

**5. The homepage's text logo doesn't match the logo files.**
- *Evidence:*
  - The logo files set "PR" in Instrument Serif Italic.
  - The homepage header draws the name as live text, so "PR" comes out as a slanted Bricolage.
  - `home.js` doesn't load Instrument Serif at all.
- *Impact:* small, but it's the first thing on the page, and it means two versions of the logo are in use.

**6. The ad copy has one awkward line.**
- *Evidence:* `anuncios.html` says «se abre tu caja de reseñas de Google». Elsewhere it's always «tu página de reseñas».
- *Impact:* it reads like a translation, and it uses *caja* again.

## Priority recommendations

**Immediate (do now)**

*Done 2026-12-11: all four, below.*
1. **Fix the line under the order form** so it matches the email plan. For example: «Te escribimos sobre tu orden, tu envío y cómo sacarle provecho al stand. Te puedes dar de baja cuando quieras. Nada de textos.» Also check that the +3, +7 and +15 emails carry the unsubscribe link (they're marked as marketing, so they should).
2. **Update `brand-context.md` and `mensajes.md`** for today's four decisions: no custom box, default Google design, no seven words, and the 8 emails. Also update the economics and replace *caja* with *counter*.
3. **Change «tu caja de reseñas» to «tu página de reseñas»** in the ad.
4. **Make the header logo use the real logo**: either the SVG files, or load Instrument Serif Italic for "PR".

**Short-term (next 30–60 days)**
1. **Test the brand headline on the homepage.** Try «Tú eres mejor. Google no lo sabe.» as the H1, with «Más reseñas en Google, sin pedirlas tú.» as the line under it. That keeps the plain benefit and gets rid of the competitor echo.
2. **Ask Tap Tag two things:**
   - Can the standard stand be printed with Spanish text?
   - Can a small ReviewsPR mark go on it?

   If the answer is no to both, consider putting our own small sticker in the package («ReviewsPR · Que Google lo sepa.») for the owner, not on the stand.
3. **Run the pilot and fill the proof bank:** named businesses, towns, before and after review counts, and real counter photos. Until then the brand has no customer proof, and the audience dimension can't score above 4.

**Long-term (strategic)**
1. **A ReviewsPR-branded stand.** Our own design in Spanish, with the logo and the tagline on the product. It costs $31.47 per unit for one to nine stands (vs. $20.97 today), or a factory stand from about 10 clients on (`proveedores-nfc.md`). Decide once the funnel proves out.
2. **Watch @nfc_reviewspr.** The names are close, both local and both about reviews. If they grow, a buyer could mix them up. Claim the handles, and keep the honest and guarantee angles at the front, because they don't have them.

## Related

- `docs/marca/voz.md`, `docs/marca/mensajes.md`, `docs/marca/competencia.md`
- `.agents/brand-context.md`
