# Adversarial review of the funnel and product (2026-12-11)

Four critics, each with a different job: a skeptical Puerto Rico business owner, a compliance reviewer, an operator checking the money, and an engineer. Then a skeptic for each critic tried to knock down every finding. This list keeps what survived, using the skeptic's severity. Read only: no code was changed.

## Blocks launch

| # | Finding | Evidence | Fix |
|---|---|---|---|
| 1 | **The upsell can ship a second stand.** GHL's "Order Submitted" trigger fires once per purchase, so a buyer who takes the stickers starts a second run with a different order ID. Tap Tag's duplicate check does not catch it. | docs/embudo-ghl.md:74; GHL help confirms it fires once per purchase | Trigger only on the first purchase. Wait until the buyer reaches Gracias, then send one order to Tap Tag with everything they bought. |
| 2 | **Failed orders are marked as sent, and nobody is told.** If the Tap Tag deposit runs out, or an address is invalid or a call times out, the buyer has paid and nothing ships. | pedidos.js:107, 118-121, 141-144; embudo-ghl.md step 5 tags the order no matter what | Alert the owner on any error. In the GHL workflow, check the response and tag the order only if it went through. |
| 3 | **The stand in the ads isn't the stand that ships.** The render and ad 4 show a Spanish stand with ReviewsPR on it. What ships is Tap Tag's default white stand, with its own text. | vitrina.js:139-141, anuncios.html:117 vs docs/embudo-taptag.md:112 | Order one real stand. Use its photo, or make the render match exactly what ships. |
| 4 | **Shipped and delivered notices are sent once and never retried.** If one call to GHL fails, the buyer gets none of the emails after it, and the guarantee clock never starts. | entregas.js:64-80, pedidos.js:183-190 | Record whether each notice went through, and have the daily job retry the ones that failed. |
| 5 | **The guarantee can't be checked when a claim arrives.** The count starts after delivery, so reviews left on delivery day are missed. The record is deleted on day 20, and there is no tool to look up a claim. | entregas.js:26, 73, 138; resenasGoogle.js:55-67 | Take the starting count when the order ships. Save the day-14 result on the order, keep it 60 days, and add a lookup for claims. |
| 6 | **The stand alone loses money in the model's own base case once HighLevel is counted.** The calculator charges $0 for HighLevel when nobody takes the panel: +$85 a month becomes about −$12. | numeros.html:166 | Always count HighLevel. Base the ad stop line on the stand alone. |

## Fix before spending on ads

- **The guarantee says different things in different places.** The ads say "Si no funciona, es gratis" and "te devolvemos todo". The site says "tu dinero" if not a single new review arrives. No page says whether the second stand and the stickers are refunded too. Write one sentence and use it everywhere. (anuncios.html:102, 105, 116; home.js:684-685)
- **The promise and the instructions contradict each other.** The homepage says "sin pedirlas tú / Tú no dices nada". The +3 email says "El stand no habla solo... alguien lo señala y pide la reseña". Sell "the stand plus one sentence at the register". (home.js:98, 668; correos.html:71, 89)
- **Price compared with Amazon and Tap Tag.** Similar stands sell for $17–30. Explain on the page what the extra money buys: we find the business, program it, guarantee it, and help in Spanish.
- **No contact, no real photo, no reviews of our own.** Add a WhatsApp or phone number (answer only people who write first), a real photo, and a Google profile for ReviewsPR.
- **No terms, privacy or returns pages.** Stripe asks for them, and you lose chargebacks without them. Add Spanish pages for Términos y garantía, Devoluciones and Privacidad.
- **The marketing emails have no postal address.** CAN-SPAM requires one; a PO box works. (correos.html, footers)
- **The +15 email offers 2 months of the panel**, which is on hold, in exchange for a video. Change the reward or remove the offer. (correos.html:91)
- **The $15 referral is promised, but nothing tracks it.** Remove it from the +15 email until tracking exists. (correos.html:91)
- **IVU and merchant registration.** Register in SURI, attach the 11.5% tax in GHL, and show "$57 + IVU" next to the button.

## Fix before going live (tech)

- The `/api/negocios` endpoint can be called without an Origin header, so anyone can spend our Google key. Add a per-IP rate limit and a daily cap and budget alert in Google Cloud. (buscarNegocios.js:13)
- The address form has no urbanización, local or suite line, and line 2 is hard-coded empty. (embudo-ghl.md, `"direccion2": ""`)
- The Place ID isn't required: the buyer can pay without picking a business, and changing the text doesn't clear the business already picked. (ghl-buscador.html:64-67)
- The daily job can hit the free plan's limit of 50 calls per run: Workers Paid costs $5/month, or split the work across runs.
- Add tests for the cases above.

## Low

- The thank-you page says "solo escoges a quién" and "10 clientes". It invites hand-picking. Say "a todos los clientes de la semana". (gracias.html:61, 80)
- "Sale mañana" in the Day 0 email doesn't match "próximo día laborable" elsewhere. If an order is late, offer cancel and refund, not just a replacement.
- The business search doesn't show "Powered by Google". Review counts are stored for 30 days, and Google's terms may not allow that.
- No page says "ReviewsPR no está afiliado con Google".
- Sticker returns have no address or process.
- The 7% refund rate is a guess. Model 20% until there are real deliveries.

## Held up partly or rejected by the skeptic

- The Tap Tag price-gap example was for the review card, not the stand.
- The owner's minutes per order were made up.
- Test mode is on by design and is on the launch checklist.
- The hidden price is a recorded decision; what's left of that finding is the IVU note next to the button.
