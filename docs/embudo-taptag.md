# The product funnel: Stand ReviewsPR, fulfilled by Tap Tag (decided 2026-12-10)

## Profit check (2026-12-10): $37 loses money; $47 is the floor; price set at $57

This check used the stack of 2026-12-10, since replaced (see "Order bumps and upsell" below for the current stack and its per-buyer figure, now $25.11 at $57 without the custom box). Per buyer, at that stack's target take rates (sticker bump 25%, 50 Respuestas 30%, upsell 10%, downsell 10% of the rest) and 7% guarantee refunds. Tap Tag partner prices from the pasted table (1–9 tier for single units, 10–99 for the 10-sticker upsell), $8 shipping per order, Stripe 2.9% + 30¢. Script: the numbers below come from a small Python model.

| Offer | Margin per buyer before ads | After ads at $20 / $35 / $50 per buyer |
|---|---|---|
| $37 stand | $13.21 | −$6.79 / −$21.79 / −$36.79 |
| $47 stand (first choice, before the box) | **$22.22** | $2.22 / −$12.78 / −$27.78 |
| $67 stand + door sticker | $26.72 | $6.72 / −$8.28 / −$23.28 |
| $47 stand, Puerto Rico charged $38 shipping | −$7.78 | dead |
| $47 stand, 15% refunds | $18.46 | |
| $47 stand, nobody takes an extra | $13.08 | |

Stand alone, no extras, no refunds: $37 leaves $6.66 an order; $47 leaves $16.37.

~~**Custom box added (2026-12-10): +$8 per order**~~ **Dropped 2026-12-11: stands ship in Tap Tag's standard packaging.** The original note: (Tap Tag's custom packaging, price as given by the owner; not yet seen on Tap Tag's pages). It comes off every order:

| Price | Margin per buyer, with the box | After ads at $20 |
|---|---|---|
| $47 (fallback) | $14.22 | −$5.78 |
| $49 | $16.02 | −$3.98 |
| $55 | $21.42 | +$1.42 |
| **$57 (chosen)** | **$23.23** | +$3.23 |

At $57 (the price since the market research below) the ads must find a buyer for **$17 or less** with the current stack (see below). At $47 it would be $14.

What this means:
- **The ads must find a buyer for $22 or less** at $47 without the custom box, **$14 or less with it** (see below); at $57 with the box, **$23 or less**. That is the break-even line. Run 100 sales; if cost per buyer is above $22, stop and fix the offer or the price.
- **Fixed cost:** HighLevel $97/month (about $3.23 a buyer at 30 buyers a month, $0.97 at 100).
- **Puerto Rico shipping: confirmed $8.95 per order (2026-12-11),** not the $38 international rate. The biggest risk is gone; it costs about $1 a buyer more than the $8 we assumed.
- **IVU (11.5%)** goes on top of the price at checkout ("$57 + IVU"), so it doesn't eat the margin. Confirm with the accountant how it applies.
- **The real lever is cost, not price.** Tap Tag one-at-a-time costs $28.97 delivered. Shipping our own Alibaba stands from PR (estimate: ~$4 stand + chip, ~$6 USPS) would add roughly $19 per order, but means doing the fulfillment ourselves. Worth it once the funnel is proven.
- **No follow-up emails** (decided 2026-12-10): the stand ships pre-programmed and the buyer gets only the receipt and the tracking email. The review count stays on our server, used only to check a guarantee claim.

**Decision:** option B below. The funnel sells only the product: the **Stand ReviewsPR, $57 with shipping included** (was $37, then $47; see the profit check and the market research), with the guarantee as the hook ("Si no funciona, es gratis": no new review in 14 days → refund, keep the stand). Not "free + $40 shipping": calling a price "shipping" is a disguised price under the FTC's rule on "free" (16 CFR 251).

**The price shows only at checkout** (decided 2026-12-10): ads and the sales page say "un solo pago, envío incluido"; $57 first appears in the order form.

The pages are in `docs/embudo/`: map (`index.html`), ads, sales page (the home page at reviewspr.com, `home.js`; the old `kit.html` was retired 2026-12-11), upsell (`oto.html`), thank-you page, emails.

## What people pay (market research, 2026-12-10)

No survey of Puerto Rico owners exists that we could find, so this is what the market already charges, from sellers' own pages and roundups read today.

**A plain review stand, bought one at a time**

| Where | Price |
|---|---|
| Amazon, generic NFC stand ([compact white](https://www.amazon.com/Compact-1-STAND-Customer-Feedback-Subscription/dp/B0D9QRQPJW)) | $16.99 |
| Amazon, [Review Highway](https://www.amazon.com/Google-Review-Stand-Reusable-Business/dp/B0DQFKK1SB) | $19.90 (list $29.90) |
| TAPro | $24 (list $39); 2-pack $59 |
| Tap Tag retail | from $29.95; custom two-large stand $44.95 (list $99.95) |
| Zappy, Powered Cards | $40 |
| TapFive | from $49.95 |
| Tapt | $50 |
| TAPiTAG | €49.99 to €85 |

Sources: [Reviewflowz roundup](https://www.reviewflowz.com/blog/best-nfc-review-cards), [Powered Cards](https://marketingpowered.ai/cards), [Tap Tag](https://taptag.shop/products/tap-review-card), [TAPro](https://taprocard.com/pages/google-review-card-supplier).

**What owners pay monthly for review software**

| Tool | Price |
|---|---|
| NiceJob | $75 to $135 a month (sources disagree on the exact tiers) |
| Birdeye | about $299 to $449 a month |
| Podium | about $300 to $600 a month |

Sources: [Blur Studio](https://www.blurstudio.ai/knowledge/nicejob-vs-birdeye), [RightResponse](https://www.rightresponseai.com/blog/nicejob-pricing), [GoodMarks](https://goodmarks.io/blog/birdeye-vs-podium), [Chris Brannan](https://cwbrannan.com/blog/podium-vs-birdeye-vs-nicejob).

**What a better rating is worth.** Michael Luca (Harvard Business School) matched Yelp ratings to Washington State revenue records for Seattle restaurants: one more star went with 5% to 9% more revenue. It is one study, of restaurants on Yelp, not Google, so use it as direction, not as a promise on the page.

**What it means for the price**
- **"A stand" tops out around $50.** Anyone who searches Amazon sees $17 to $20. At $47 we are already at the top of that bracket; what carries the price is everything that isn't the plastic: we find the business, program it, ship it in its own box, the guarantee, and it's in Puerto Rican Spanish. None of the stands above bundles all of that, but nobody has measured what that bundle is worth to a buyer.
- **Above $50 the buyer stops comparing us to stands and starts comparing us to service.** Against $75+ a month, $55 or $57 once is still less than one month of the cheapest software.
- **The decision rule:** money per visitor = conversion rate × margin. At $57 the margin is $23.23; at $47 it is $14.22. **$57 earns more unless it cuts sales by more than 39%.** $55 ($21.42) wins unless it cuts sales by more than 34%.
- **Decided (2026-12-10): launch at $57, keep $47 as the fallback.** Run the first 30 to 50 sales at $57. If cost per buyer stays under about $23, keep it. If conversion falls by more than a third, go back to $47. All pages now say $57; the minimum-wage line says "menos que seis horas" ($57 is about 5½ hours at $10.50).

## Order bumps and upsell: how they work

| Step | Offer | Price | Tap Tag cost | Profit each |
|---|---|---|---|---|
| Checkout | Stand ReviewsPR (Standup Sign, small) | $57 | $20.97 + $8.95 shipping | $25.13 |
| Bump (only one) | **Segundo Stand ReviewsPR**: a second stand for the other register or the bar, same link, same box, no extra shipping | +$37 | $20.97 | $16.06 (before Stripe) |
| Upsell (one click) | Paquete Mesas: 3 stickers for the tables, same box | $49 (86% of the stand) | $35.61 | $13.39 |
| Downsell (if no) | 1 sticker | $19 | $11.87 | $7.13 |

Per 100 buyers at the target take rates (second stand 15%, Paquete Mesas 10%, 1 sticker 10% of the rest, 7 refunds): stands +$2,708 ($57 − $20.97 − $8.95 shipping), second stand +$240, Paquete Mesas +$134, 1 sticker +$64, Stripe −$236, refunds −$399 = **about $2,511, or $25 per buyer before ads** (was $1,711 with the $8 custom box, dropped 2026-12-11). The stand covers its own ads up to about $25 a sale; with the panel, up to about $50 over 24 months. These are targets, not results.

**Stack simplified (2026-12-11, second pass):** the owner found the earlier stack confusing (two bumps, Perfil ReviewsPR $47, the $127 10-sticker pack, Doble o Nada on the thank-you page). Now: one bump, one upsell with one downsell, nothing to sell on the thank-you page. Perfil ReviewsPR and the 10-sticker pack are dropped from this funnel. Doble o Nada stays on its own page (`docs/oferta.html`) and is not offered to stand buyers for now. Digital bonuses were then dropped altogether (same day): every add-on is a physical product.

How it runs:
1. **HighLevel order form** (included in the Starter account): two bump checkboxes, then the one-click upsell page charged to the same card, then the downsell.
2. When the buyer finishes (or after 30 minutes), a **HighLevel workflow sends a webhook** to our Cloudflare Worker.
3. The Worker builds the business's **direct Google review link**, `https://search.google.com/local/writereview?placeid=<Place ID>`, from the Place ID the buyer picked in the order form's business search, and sends **one order** to Tap Tag's API: the stand plus every sticker, all programmed with that link (about 75 characters, under Tap Tag's ~130 limit). One order means one $8 shipping charge, and stickers from bump 1 plus the upsell count together toward the 10+ price.
4. Tap Tag's "shipped" webhook comes back to the Worker, which triggers the tracking email. The rest of the sequence is in `docs/embudo/correos.html`.

**Built (2026-12-11), from Tap Tag's Partner API guide:** `pedidos.js`.
- `POST /api/pedidos`: HighLevel's workflow webhook (header `X-ReviewsPR-Clave`) → one Tap Tag order: the standard small Standup Sign ×1 or ×2 plus Review Sticky Tags ×N (Tap Tag's default Google design, no artwork of ours; SKUs in `wrangler.toml`), all with `review_link` = the direct Google link, shipped to `country_code: US`, `province_code: PR`. Saved in the D1 table `pedidos`. Retries are safe: Tap Tag never makes two orders with the same `order_id`.
- `POST /api/taptag`: Tap Tag's signed webhook (HMAC-SHA256, 5-minute window, repeats ignored by `X-TapTag-Delivery`). Saves stage and tracking; on `order.shipped` it forwards email + tracking to HighLevel's inbound webhook (`HIGHLEVEL_ENVIO_URL`), which sends the "ya salió" email.
- `scripts/taptag.js catalogo | saldo | cotizar | pedido <id>`: checks SKUs, prices, deposit and the Puerto Rico shipping charge.
- Starts in test mode (`TAPTAG_PRUEBA = "1"`): orders are checked but never charged, printed or shipped.

**What the API guide settles or flags:**
- **Branded gift box: keep it OFF on the partner settings page.** If it is on, Tap Tag adds `TT-GIFT-BOX` ($8) to every order automatically.
- **No "delivered" event.** Webhooks stop at `order.shipped`. **Built (2026-12-11): `entregas.js`.** USPS's own Tracking API won't work for us: since April 1, 2026 it is free only to the owner of the Mailer ID on the label, and the labels are Tap Tag's; anyone else needs a paid license and the shipper's authorization ([USPS API Access](https://www.usps.com/business/api-access.htm)). So the Worker opens an **EasyPost** tracker for each tracking number ($0.03 per USPS tracker, [EasyPost tracking guide](https://docs.easypost.com/guides/tracking-guide)). EasyPost's signed webhook hits `POST /api/easypost`; the Worker re-reads the tracker from EasyPost before trusting it. A daily check (same cron as the review count) catches any missed webhook for 30 days after shipping. On "delivered": the date is saved, the business joins the daily review count (`places`, key `pedido-<order>`, baseline on arrival, check through day 15, removed after day 20), and HighLevel's inbound webhook (`HIGHLEVEL_ENTREGA_URL`) gets order, email, business and delivery date to start the delivery, +3, +7 and +15 emails.
- **Never `setup_on_arrival`:** the buyer would set it up in Tap Tag's app and see the Tap Tag name. The code always sends a link.
- **Shipping:** the guide says $8 per US order, $38 international. Puerto Rico goes as `US` + `PR`; run `cotizar` once to confirm it is not charged $38 (the owner was quoted $8.95).
- **Volume tiers count per product per order:** 2 stands stay in the 1–9 tier; 10+ stickers in one order get 50% off.
- **Packing slip** shows our order number, the items and the address; no Tap Tag name and no prices.
- **Artwork: decided 2026-12-11, we use Tap Tag's default design** (the white Google stand and sticky tag). No print files to make. These are the products the cost model already used ($20.97 stand, $11.87 sticker), so the numbers don't change. The printed text is Tap Tag's, not ours: ask whether it comes in Spanish, and until then don't promise Spanish text on the stand.

Still to do: the two SKUs (`SKU_STAND`, `SKU_STICKER`, from `scripts/taptag.js catalogo`), the secrets, the deposit, registering `https://reviewspr.com/api/taptag` as a webhook (event `order.shipped` at least), and the HighLevel form and workflow (its webhook body must send: pedido, nombre, apellido, negocio, email, place_id, direccion1, direccion2, ciudad, zip, telefono, segundo_stand, stickers).

---

# Earlier analysis: can Tap Tag fulfil a product funnel? (checked 2026-12-10)

The idea: a Russell Brunson style funnel that sells only the review product. Tap Tag prints, programs and ships it, so we never touch fulfillment. The front end would be "free, just pay shipping".

Sources: Tap Tag's white label page and its Partner FAQ (November 2026), both read on 2026-12-10.

## 1. Can Tap Tag do it? Yes, operationally

| Need | Tap Tag |
|---|---|
| One unit per customer, shipped to them | Yes. Blind-shipped the next business day in plain packaging, with no Tap Tag name anywhere. |
| Programmed with each business's link | Yes. We send the link with each order, by API or Shopify webhook. **Decided 2026-12-10: send the direct Google review link** (`search.google.com/local/writereview?placeid=…`), not a reviewspr.com redirect, so the stands keep working whatever happens to our site. Links must be under about 130 characters, which it is. |
| Our own checkout and funnel | Yes. Stripe payments go straight to us, then the API creates the Tap Tag order. Their order form is optional. |
| Bumps and the upsell in the same box | Yes, if we send the Tap Tag order **after** the upsell page. One order means one shipping charge ($8.95 to Puerto Rico, confirmed). |
| Our own emails | Yes. Webhooks report each step (received, in production, shipped with tracking). Tap Tag never emails our customers. |
| Testing before money | Test mode is free. Going live needs a $200 deposit, which is refundable. |

**Two things to confirm with Tap Tag before anything else:**
1. **Shipping to Puerto Rico.** Their price is $8 "in the US" and $38 "to any other country". Puerto Rico uses domestic USPS, but if their form treats it as another country, every order costs $30 more and the idea is dead. **Confirmed 2026-12-11: $8.95 to Puerto Rico.**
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
4. **The new way.** A stand at the register with a chip and a QR, plus 7 words for staff to say when they charge: "¿Nos dejas tu reseña? Es aquí mismo." (was "Si te gustó, déjanos una reseña aquí."). Nothing to install, no app.
5. **The result.** We have no real numbers yet. Use the 2 pilot businesses' numbers here, and until then tell the story without inventing figures.

### Offer (the stack)
| Piece | Price |
|---|---|
| **Stand ReviewsPR**: counter stand with a chip and QR, already programmed with your Google review page | $37, free shipping |
| ~~Las 7 palabras (card for staff) + how to place it (one page)~~ dropped 2026-12-11 | — |
| Weekly email: how many people tapped or scanned it | included (the ascension hook, if we ever want one) |
| **Bump 1: Las 50 Respuestas Salvavidas** (digital) | +$9 |
| **Bump 2: Sticky tag for the door or the second register** (Review Sticky Tag, same box) | +$19 (costs $11.87) |
| **Upsell: Paquete Local**, 10 sticky tags for every table (10+ in one order gets 50% off: $8.48 each) | $127 (costs $84.80, about $38 profit) |
| **Guarantee**: if no new review arrives in 14 days, we refund the $37 and they keep the stand | |

Rules still apply: no review gating, no incentives for reviews, the same ask for every customer, no invented totals or fake scarcity, and no texts (email only).

## 5. Before building anything
1. ~~Ask Tap Tag: is Puerto Rico $8 or $38?~~ $8.95, confirmed. Which Review Card price is current? Can one API order mix products (stand + sticky tags)?
2. Order one Standup Sign to yourself through test mode, then live: check how it looks, the print, the tap, and the delivery time to Puerto Rico.
3. Choose A, B or C. Then rewrite the funnel pages (`docs/embudo/`) around it.
