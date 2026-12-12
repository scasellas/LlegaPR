# The money at $37: bumps, ads and affiliates (2026-12-12)

Every number here comes from `scripts/economia.py` (run `python3 scripts/economia.py`). Costs are the ones already confirmed in `docs/embudo-taptag.md`. **Take rates and the refund rate are guesses until real orders come in**; replace them with real numbers after the first 30–50 sales.

## Inputs

| Input | Value | Source |
|---|---|---|
| Stand price | $37 | the homepage |
| Shipping | $8.95, paid by the customer, paid by us to Tap Tag: nets to $0 | confirmed 2026-12-11 |
| Tap Tag stand | $20.97 each (1–9 units) | `docs/embudo-taptag.md` |
| Tap Tag sticker | $11.87 each | same |
| Stripe | 2.9% + $0.30 on everything charged, IVU included | Stripe's standard rate |
| IVU | 11.5% on products, passed through (ask the accountant how it applies) | |
| HighLevel | $0: the account costs us nothing | confirmed 2026-12-12 |
| Refunds (guess) | 7% of buyers use the guarantee: products refunded; Tap Tag cost and Stripe fees are lost | same guess as the earlier model |

## Per buyer, before ads

| Item | Takes it (guess) | Price | Cost | Stripe | Margin each | Per buyer |
|---|---|---|---|---|---|---|
| Stand | 100% | $37 | $20.97 | $1.76 | $14.27 | $14.27 |
| Bump: second stand | 14% | **$29** | $20.97 | $0.94 | $7.09 | $0.99 |
| Bump: door sticker | 15% | $19 | $11.87 | $0.61 | $6.52 | $0.98 |
| Upsell: 3 stickers | 10% | $49 | $35.61 | $1.88 | $11.51 | $1.15 |
| Downsell: 2 stickers | 7% | $35 | $23.74 | $1.43 | $9.83 | $0.71 |
| Refunds (7% of $51.33 average products) | | | | | | −$3.59 |
| **Net per buyer** | | | | | | **$14.51** |

The downsell is **2 stickers for $35**, not 1 for $19: a buyer who checked the door-sticker bump would be offered the same sticker again at the same price. 1 for $19, 2 for $35, 3 for $49 is a clean ladder.

The stand itself makes almost all of it. Bumps and upsells together add about $3.70.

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

## Ads: the stop line is now about $14 a sale

At $37 you keep $14.51 a buyer before ads. That is the most you can pay Meta or Google for a sale and break even. There is no monthly software bill on top: HighLevel costs us nothing.

| Cost per sale | Per buyer | 30 sales/mo | 60 sales/mo | 100 sales/mo |
|---|---|---|---|---|
| $8 | $6.51 | +$195 | +$391 | +$651 |
| $10 | $4.51 | +$135 | +$271 | +$451 |
| $12 | $2.51 | +$75 | +$151 | +$251 |
| $15 | −$0.49 | −$15 | −$29 | −$49 |
| $20 | −$5.49 | −$165 | −$329 | −$549 |
| $25 | −$10.49 | −$315 | −$629 | −$1,049 |

**This replaces the old $30 stop line, which was set when the stand was $57.** The new rules:

- **Under $10 a sale:** profitable, scale slowly.
- **$10–14:** thin, about $0–4 a buyer.
- **Over $14 after 30 sales:** stop and fix the ad or the offer.

We don't know yet what a sale costs in Puerto Rico; the first $300–500 of ads answers that.

If ads come in above $14, these are the levers, biggest first:

1. **Price.** At $47 the net is $23.49 a buyer, so ads can cost up to about $23. At $42 it is $19.00. Test it only once the $37 page has real numbers to compare against.
2. **Cost per stand.** Tap Tag is $20.97. Shipping our own stands (an earlier estimate: about $4 for stand and chip, plus postage) would roughly double the margin, but it means doing the packing ourselves. Worth it once the funnel works.
3. **Affiliates.** You pay only after a sale has cleared the 14 days, so you never pay for clicks that don't buy. See below.

## Affiliates: pay what an ad would cost, never more

A sale from an affiliate is worth the same $14.51 as any other, so a commission is just a cost per sale paid after the fact. The rule: **the commission is at most what you'd happily pay Meta for the same sale (about $10), and it is paid only on orders that pass the 14-day guarantee.** Then an affiliate sale is never worse than an ad sale, and a refunded order costs you nothing in commission.

| Commission | Paid per sale | Expected cost (7% refunded, not paid) | We keep per buyer |
|---|---|---|---|
| $8 flat | $8.00 | $7.44 | $7.07 |
| $10 flat | $10.00 | $9.30 | $5.21 |
| $12 flat | $12.00 | $11.16 | $3.35 |
| 15% of products | $7.70 on an average order | $7.16 | $7.35 |
| 20% of products | $10.27 on an average order | $9.55 | $4.96 |

### The program (proposal)

**Two kinds of affiliate:**

1. **Clientes (stand owners) — $8 per sale.** Every buyer gets their own link in the day-15 email, as already planned in PROJECT.md. **Lower the planned $15 to $8:** $15 was set when the stand was $57, and at $37 it would lose about $1 on every referred sale. Owners talk to owners (the barber next door), so this is the cheapest channel there is.
2. **Socios — 20% of the order's products** (about $10 on an average order, more when they bring buyers who take the bumps). Socios are people who already serve many small businesses in Puerto Rico: registradora/POS installers, accountants, web designers and social-media managers, and merchants' associations. A percentage rewards them for sending owners who buy a second stand or the stickers.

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
