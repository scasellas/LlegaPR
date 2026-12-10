# Idea: a product-only funnel fulfilled by Tap Tag (checked 2026-12-10)

The idea: a Russell Brunson style funnel that sells only the review product. Tap Tag prints, programs and ships it, so we never touch fulfillment. The front end would be "free, just pay shipping".

Sources: Tap Tag's white label page and its Partner FAQ (November 2026), both read on 2026-12-10.

## 1. Can Tap Tag do it? Yes, operationally

| Need | Tap Tag |
|---|---|
| One unit per customer, shipped to them | Yes. Blind-shipped the next business day in plain packaging, with no Tap Tag name anywhere. |
| Programmed with each business's link | Yes. We send the link with each order, by API or Shopify webhook. **Send our link** (`llegapr.com/<negocio>/resena?nfc`), not their "Google review finder", so we keep the tap count and the buyer stays on our system. Links must be under about 130 characters, which ours are. |
| Our own checkout and funnel | Yes. Stripe payments go straight to us, then the API creates the Tap Tag order. Their order form is optional. |
| Bumps and the upsell in the same box | Yes, if we send the Tap Tag order **after** the upsell page. One order means one $8 shipping charge. |
| Our own emails | Yes. Webhooks report each step (received, in production, shipped with tracking). Tap Tag never emails our customers. |
| Testing before money | Test mode is free. Going live needs a $200 deposit, which is refundable. |

**Two things to confirm with Tap Tag before anything else:**
1. **Shipping to Puerto Rico.** Their price is $8 "in the US" and $38 "to any other country". Puerto Rico uses domestic USPS, but if their form treats it as another country, every order costs $30 more and the idea is dead.
2. **Review Card price.** The partner list you pasted says $13.97. Their November 2026 FAQ says $17.47 (retail $24.95). The numbers below use $13.97; with $17.47, each card order loses $3.50 more.

## 2. The math: free + shipping loses money with Tap Tag

Free + shipping works when the product costs a dollar or two and the shipping charge covers it. Tap Tag has no volume price for one unit per order, so every free order costs the full single-unit price plus $8.

Per order, charging $9.95 for shipping. Stripe takes 2.9% + $0.30.

| Free product | Tap Tag cost + $8 shipping | We collect (net) | **Per order, before ads** |
|---|---|---|---|
| Review Sticky Tag (quarter-size sticker) | $19.87 | $9.36 | **−$10.51** |
| Review Card | $21.97 | $9.36 | **−$12.61** |
| Standup Sign, small (counter stand) | $28.97 | $9.36 | **−$19.61** |

The bumps and upsell can't cover that. Physical add-ons from Tap Tag make $5–15 each because their retail prices are low and well known. Only digital add-ons, like Las 50 Respuestas at $9, are nearly pure margin. A realistic mix of bump and upsell takers brings back about $7–9 per buyer, so we still lose about $3–12 per buyer before paying for the ad. In Brunson's model, the backend has to recover the ad cost. Here the only backend that could is the service, and this funnel is meant to be product-only.

## 3. Three ways it can work

| | A. Free + shipping, Tap Tag | **B. Priced product, Tap Tag, shipping included** | C. Free + shipping, our postcard |
|---|---|---|---|
| Front-end offer | "Gratis, solo pagas el envío ($9.95)" | **"Stand de reseñas con chip: $37, envío gratis"** (or the card for $29) | "Gratis, solo pagas el envío ($7.95)" |
| Per order, before ads | −$12 to −$20 | **About +$6 to +$7** (stand: $37 − $1.37 − $28.97) | **About +$5** (postcard about $2.45 mailed) |
| Fulfillment by us | None | **None** | We print, stick the chip and mail it (or pay a local mail house) |
| Hook strength | Strongest ("gratis") | Good, if the story does its job | Strongest |
| Works product-only? | No | **Yes** | Yes |

**Recommendation: B, if no fulfillment is the priority.** A $37 counter stand (Standup Sign, small, Google design) with free shipping makes a little money on every order, ships itself, and leaves the bumps and upsell to pay for the ads. **C if the free hook matters more** than handling the mail.

The real competition is Amazon, where review stands and cards sell for $15–30. So the funnel can't sell "an NFC stand". It has to sell what the stand fixes, in Spanish, with the 7 words. That's the Purple Ocean, and it's why Hook, Story, Offer fits.

## 4. Hook, Story, Offer (draft, option B)

### Hook (ads and headline): the gap they already feel
- "El de al lado tiene 212 reseñas. Tú tienes 23. Y tu comida es mejor."
- "Tus clientes contentos no te dejan reseña. No es que no quieran: es que nadie se la pide."
- "7 palabras al cobrar + un stand que se toca con el teléfono = reseñas todos los días."

### Story (Brunson's epiphany bridge): one short story, in the owner's voice
1. **Backstory.** A good business with few reviews; the place next door, with worse food, gets the customers who search on Google.
2. **The wall.** They tried asking out loud. Staff forget, and customers say "sí, ahorita" and never do it, because finding your Google page takes 6 steps.
3. **The epiphany.** People don't refuse. They just don't want to search. If one touch of the phone opens the review box, they write the review while they're still at the counter.
4. **The new way.** A stand at the register with a chip and a QR, plus 7 words for staff to say when they charge: "Si te gustó, déjanos una reseña aquí." Nothing to install, no app.
5. **The result.** We have no real numbers yet. Use the 2 pilot businesses' numbers here, and until then tell the story without inventing figures.

### Offer (the stack)
| Piece | Price |
|---|---|
| **Stand Llega**: counter stand with a chip and QR, already programmed with your Google review page | $37, free shipping |
| Las 7 palabras (card for staff) + how to place it (one page) | included |
| Weekly email: how many people tapped or scanned it | included (the ascension hook, if we ever want one) |
| **Bump 1: Las 50 Respuestas Salvavidas** (digital) | +$9 |
| **Bump 2: Sticky tag for the door or the second register** (Review Sticky Tag, same box) | +$19 (costs $11.87) |
| **Upsell: Paquete Local**, 10 sticky tags for every table (10+ in one order gets 50% off: $8.48 each) | $127 (costs $84.80, about $38 profit) |
| **Guarantee**: if no new review arrives in 14 days, we refund the $37 and they keep the stand | |

Rules still apply: no review gating, no incentives for reviews, the same ask for every customer, no invented totals or fake scarcity, and no texts (email only).

## 5. Before building anything
1. Ask Tap Tag: is Puerto Rico $8 or $38? Which Review Card price is current? Can one API order mix products (stand + sticky tags)?
2. Order one Standup Sign to yourself through test mode, then live: check how it looks, the print, the tap, and the delivery time to Puerto Rico.
3. Choose A, B or C. Then rewrite the funnel pages (`docs/embudo/`) around it.
