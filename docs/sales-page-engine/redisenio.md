# Homepage redesign (2026-12-12)

The full redesign and rewrite of `/` (`sticker.js`). It follows the design-taste-frontend skill, adjusted to ReviewsPR's rules.

## Plan

1. **Kind:** product (a physical product, site-kind other). Real photographs only, flat colour and type. No effects.
2. **Deal:**
   - hero: `product` (photograph);
   - nav: `nav-cards`;
   - close: `close-photo`;
   - footer: `footer-dark`;
   - rhythm: `brand-band` (the guarantee in flamboyán);
   - buttons: `arrow`.
   - Moments: `word-highlight` (the counter phrase) and `picture-develops` (the photo of the stand on a counter).
   - Colours: the brand's own (sal #F4EFE6, tinta #14110F, flamboyán #FF4A1C), through `start.mjs brand`.
   - Type: Bricolage Grotesque 800 narrow (the brand) + Figtree.

| Section | Idea | Picture (kind) | Screens |
|---|---|---|---|
| hero | What it is, who it's for, $37 once | the stand by a cash register (whole) | 1 |
| #momento | They say yes and forget: 4 steps vs 1 tap | "Google Reviews" close-up (part) | 1 |
| #como | 3 steps at the counter | chip and QR close-ups (parts, pair) | 1 |
| #frase | The phrase, the same for everyone | type (word-highlight moment) | 1 |
| #programado | Arrives programmed, shipping, design in English | stand on a counter (whole, picture-develops) + base (part) | 1 |
| #cuenta | Change the link, see usage | the account panel (options only, no invented figures) | 1 |
| #comparar | Stand vs Google's free QR | table | 1 |
| #garantia | 14 days, how to claim it | "14" as type, brand ground | 1 |
| #preguntas | "No lo compres si" + 4 questions | — | 1 |
| footer | Close with the button + links | the stand on a terrace table (whole) | 1 |

## Decisions that differ from the skill (and why)

- **No credits line for the photos.** They are the supplier's photos, and we never name the supplier to buyers. Get the supplier's permission to use them (still pending).
- **"Quiero el stand"** is still the main button. The test and the earlier copy use it.
- **The brand's type weight (800)** instead of the skill's 400. It's the ReviewsPR brand.
- **The demo notice next to the button** shows only while there's no checkout link (`PEDIDO_STICKER` empty). It disappears once the link is set.

## Copy: what changed

- **H1:** "Stand de reseñas para tu counter". It names the product, as the skill asks. Headline 1, «Tus clientes ya están contentos; falta que lo digan en Google», is now the first line of the lead.
- **Length:** about 850 words, down from about 1,300. 4 FAQs, down from 12. What the other questions answered now lives in its section: phones in #como, metal counters in #como, language in #programado, account in #cuenta, the free QR in #comparar.
- **Still in place:** the price shown once ($37), the guarantee wording with the shipping and IVU exclusion, and no story or invented proof.

## Files

- `sticker.js`: the page.
- `public/assets/`: a copy of the skill's kit (system, motion, layout, ui, two moments).
- `public/img/`: real photo crops of the stand, the share image and icons.
- `wrangler.toml`: `[assets] directory = "./public"`, so Cloudflare serves those files.
- `scripts/vista-portada.mjs`: writes the page as a static file to `.taste-skill/portada/` for the checks.

## Resultado del gate (diciembre 2026)

- `GATE: PASS` en la ronda 2 de 3. copy-lint: 0 FAIL, 0 WARN (830 palabras). perf: sin FAIL (659 KiB en total, 380 KiB de fotos).
- Tres excepciones en `.taste-skill/waivers.json`:
  - copy-headings en «Te dicen «qué bueno todo» y se van.»: el checker busca sustantivos en inglés; la línea usa las palabras del cliente.
  - no-visual en #preguntas: la receta de preguntas no lleva foto, y otra foto repetiría una ya usada.
  - section-gaps entre el hero y #momento: la foto del hero llega hasta el borde de la pantalla, así que el espacio es solo el padding de arriba de la sección siguiente.
- Cambios de esta ronda: #garantia en amarillo sol con foto de la esquina; la comparación en subgrid de 6 columnas con la foto de la base; las filas con el detalle en `<p>`; el hero sin botón secundario y con el aviso de demo solo en el cierre; en el celular la foto del hero llena lo que queda de la primera pantalla.

## Versión página de venta (Brunson + Hormozi)

Pedido del dueño: que sea una página de venta, sin complicarla, sin «$37, una sola vez» y sin
líneas de «Google no permite…».

- Orden (Brunson): gancho, problema, cómo funciona, la oferta con todo lo que llega, el precio,
  la garantía, para quién es, preguntas, cierre con P.D. Un solo botón («Quiero el stand») repetido
  en el header, el hero, a mitad de página, en la oferta, en el cierre y en la barra del celular.
  Sin menú: solo el logo y el botón.
- Oferta (Hormozi, ecuación de valor): resultado (reseñas en Google), confianza (garantía de 14 días
  y «lo que te llegó, te lo quedas»), rapidez (sale el próximo día laborable, llega programado) y
  esfuerzo (una frase al cobrar, un toque, sin app). Lista de lo que llega sin «valorado en»: no
  inventamos precios de referencia.
- Dato con fuente: «más reseñas y buenas notas ayudan a que tu negocio salga más arriba» viene de
  la ayuda de Google Business Profile, «Tips to improve your local ranking on Google»
  (support.google.com/business/answer/7091), que dice que más reseñas y notas positivas pueden
  ayudar al ranking local.
- El precio ($37) sale en la oferta y en el cierre; el envío y el sticker añadido siguen solo en el
  pago. La prueba ahora pide que todo precio de la portada sea $37.
- Fuera: la tabla de comparación (queda como pregunta), la sección de la cuenta (queda en la oferta),
  las líneas sobre reglas de Google, «una sola vez».
- La garantía mantiene la frase completa con lo que no se devuelve (envío e IVU).
