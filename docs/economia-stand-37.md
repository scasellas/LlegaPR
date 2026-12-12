# The money at $37: bumps, ads and affiliates (2026-12-12)

Every number here comes from `scripts/economia.py` (run `python3 scripts/economia.py`). Costs are the ones already confirmed in `docs/embudo-taptag.md`. **Take rates and the refund rate are guesses until real orders come in**; replace them with real numbers after the first 30–50 sales.

## Inputs

| Input | Value | Source |
|---|---|---|
| Stand price | $37 | the homepage |
| Shipping | $8.95, paid by the customer, paid by us to Tap Tag: nets to $0 | confirmed 2026-12-11 |
| Tap Tag stand | $20.97 each (1–9 units) | `docs/embudo-taptag.md` |
| Tap Tag door sign (Window Review Sticker) | $20.97 each (1–9 units) | `docs/oferta.md`, partner price list |
| Stripe | 2.9% + $0.30 on everything charged, IVU included | Stripe's standard rate |
| IVU | 11.5% on products, passed through (ask the accountant how it applies) | |
| HighLevel | $0: the account costs us nothing | confirmed 2026-12-12 |
| Refunds (guess) | 7% of buyers use the guarantee: products refunded; Tap Tag cost and Stripe fees are lost | same guess as the earlier model |

## Per buyer, before ads

The offer (changed 2026-12-12): the stand, **one** bump at checkout (a second stand), and **one** offer after paying (a door sign). No sticker bump, no sticker pack, no downsell.

| Item | Takes it (guess) | Price | Cost | Stripe | Margin each | Per buyer |
|---|---|---|---|---|---|---|
| Stand | 100% | $37 | $20.97 | $1.76 | $14.27 | $14.27 |
| Bump: second stand | 14% | **$29** | $20.97 | $0.94 | $7.09 | $0.99 |
| One-time offer: door sign | 15% | **$29** | $20.97 | $1.24 | $6.79 | $1.02 |
| Refunds (7% of $45.41 average products) | | | | | | −$3.18 |
| **Net per buyer** | | | | | | **$13.11** |

The stand itself makes almost all of it. The two extras add about $2. The earlier stack (door sticker bump $19, 3 stickers $49, downsell 2 for $35) made $14.51 a buyer; the simpler offer gives up about $1.40 a buyer at these guessed take rates in exchange for two fewer steps and one product that fits the door.

**The door sign** is Tap Tag's Window Review Sticker: chip and QR, Google design, for the glass of the door or the shop window. It costs the same $20.97 as the stand. Before selling it: check its size and whether the printed text comes in Spanish, order one in test mode to see that it taps well through the glass, and get a real photo (the offer page has none until then).

## The second stand: $29

The second stand costs us the same $20.97 as the first, so every dollar off comes out of margin. It ships in the same box, so there's no extra shipping.

| Second stand price | Margin each | Take (guess) | Per buyer |
|---|---|---|---|
| $37 (before) | $14.83 | 8% | $1.19 |
| $32 | $10.00 | 11% | $1.10 |
| **$29** | **$7.09** | **14%** | **$0.99** |
| $27 | $5.16 | 16% | $0.83 |
| $25 | $3.22 | 18% | $0.58 |

The price barely moves profit: $0.58 to $1.19 per buyer. **$29 is the pick.** "$29 instead of $37" is a real, visible discount (the anchor is our own price, not an invented "value"), it still clears $7, and more owners leave with two stands. That means more taps, more reviews, and a better shot at the guarantee not being used. Below $27 it isn't worth the packing risk.

Checkout copy (in `docs/embudo/pago.html`): «Sí, añade un segundo stand por +$29 (en vez de $37). Para la otra registradora, la barra o la entrada. Mismo negocio y misma página de reseñas, llega en el mismo paquete sin más envío y entra en la garantía de 14 días.»

**In HighLevel (you do this; I don't touch GHL):** on the product «Segundo Stand ReviewsPR» (`6b1c6f1139887f98c78dd2e3`), change the price from $37 to $29, or add a $29 price and use it in the order bump. Paste the copy above as the bump text, unchecked. The workflow already sends `segundo_stand` and the Worker orders 2 stands (`pedidos.js`).

## Ads: the stop line is now about $13 a sale

At $37 you keep $13.11 a buyer before ads. That is the most you can pay Meta or Google for a sale and break even. There is no monthly software bill on top: HighLevel costs us nothing.

| Cost per sale | Per buyer | 30 sales/mo | 60 sales/mo | 100 sales/mo |
|---|---|---|---|---|
| $8 | $5.11 | +$153 | +$306 | +$511 |
| $10 | $3.11 | +$93 | +$186 | +$311 |
| $12 | $1.11 | +$33 | +$66 | +$111 |
| $15 | −$1.89 | −$57 | −$114 | −$189 |
| $20 | −$6.89 | −$207 | −$414 | −$689 |
| $25 | −$11.89 | −$357 | −$714 | −$1,189 |

**This replaces the old $30 stop line, which was set when the stand was $57.** The new rules:

- **Under $10 a sale:** profitable, scale slowly.
- **$10–13:** thin, about $0–3 a buyer.
- **Over $13 after 30 sales:** stop and fix the ad or the offer.

We don't know yet what a sale costs in Puerto Rico; the first $300–500 of ads answers that.

If ads come in above $13, these are the levers, biggest first:

1. **Price.** At $47 the net is $22.08 a buyer, so ads can cost up to about $22. At $42 it is $17.60. Test it only once the $37 page has real numbers to compare against.
2. **Cost per stand.** Tap Tag is $20.97. Shipping our own stands (an earlier estimate: about $4 for stand and chip, plus postage) would roughly double the margin, but it means doing the packing ourselves. Worth it once the funnel works.
3. **Affiliates.** You pay only after a sale has cleared the 14 days, so you never pay for clicks that don't buy. See below.

## Affiliates: pay what an ad would cost, never more

A sale from an affiliate is worth the same $13.11 as any other, so a commission is just a cost per sale paid after the fact. The rule: **the commission is at most what you'd happily pay Meta for the same sale (about $10), and it is paid only on orders that pass the 14-day guarantee.** Then an affiliate sale is never worse than an ad sale, and a refunded order costs you nothing in commission.

| Commission | Paid per sale | Expected cost (7% refunded, not paid) | We keep per buyer |
|---|---|---|---|
| $8 flat | $8.00 | $7.44 | $5.67 |
| $10 flat | $10.00 | $9.30 | $3.81 |
| $12 flat | $12.00 | $11.16 | $1.95 |
| 15% of products | $6.81 on an average order | $6.33 | $6.77 |
| 20% of products | $9.08 on an average order | $8.45 | $4.66 |

### The program (proposal)

**Two kinds of affiliate:**

1. **Clientes (stand owners) — $8 per sale.** Every buyer gets their own link in the day-15 email, as already planned in PROJECT.md. **Lower the planned $15 to $8:** $15 was set when the stand was $57, and at $37 it would lose about $1 on every referred sale. Owners talk to owners (the barber next door), so this is the cheapest channel there is.
2. **Socios — 20% of the order's products** (about $9 on an average order, more when they bring buyers who take the second stand or the door sign). Socios are people who already serve many small businesses in Puerto Rico: registradora/POS installers, accountants, web designers and social-media managers, and merchants' associations. A percentage rewards them for sending owners who buy a second stand or the door sign.

**The rules for both:**

- **When the commission is paid:**
  - only on the first order of a new business;
  - only after the order is delivered and its 14-day guarantee has passed, and not if it was refunded;
  - products only, never shipping or IVU.
- **Payout:** once a month when the balance reaches $25, by ATH Móvil or PayPal. Ask the accountant which tax forms apply to these payments in Puerto Rico.
- **One commission per order.** The last affiliate link clicked within 30 days gets it. If the buyer came from our own ad, nobody does. No self-referrals.
- **The affiliate must disclose** that they get paid, with the ready line «Me pagan $8 si compras con mi enlace» (socios: «Me pagan una comisión si compras con mi enlace»). This is the FTC rule, and it fits the brand.
- **Affiliates must not:**
  - promise results or quote numbers;
  - text people who didn't ask;
  - bid on "ReviewsPR" in ads;
  - offer anything in exchange for Google reviews.

  Any of these ends the account and its unpaid balance.
- **The guarantee and the price stay the same for referred buyers.** No affiliate discount: at $37 there's no room for one.

**How it would run:** HighLevel's Affiliate Manager can hold the campaigns, commission rules (flat or %), the 14-day hold and the payout list. Check that your plan includes it.

The homepage now keeps an affiliate's code: a visit to `reviewspr.com/?am_id=CODE` (HighLevel's parameter) or `?r=CODE` saves the code in the browser for 30 days. The order form passes it on to the payment page, so the sale is credited even if the owner buys days later.

**What to watch:**

- **Sales and refunds:** sales per affiliate, and the refund rate of affiliate orders against ad orders. If an affiliate's buyers refund twice as often, the commission is paying for bad fits.
- **Socio clicks:** if socios send clicks but no sales, the 20% isn't the problem; the page or the fit is.

## Not counted here

- **The panel (on hold).** When it ships it adds recurring money per buyer. That is what can later pay socios a recurring share. Nothing about it goes on the page until it works.
- **Time** spent packing, answering email or managing affiliates.
- **Chargebacks, and buyers who take more than one bump at once:** the take rates are treated as independent.
