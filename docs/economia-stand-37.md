# The money at $37: bumps, ads and affiliates (2026-12-12)

**Update 2026-12-22: the door sign is gone, Perfil al día replaces it.** Tap Tag only ships its Window Review Sticker with Tap Tag branding, so it was dropped. The one-click offer after paying is now **Perfil al día · ReviewsPR × Estable Studio, $79 + IVU** (see «Perfil al día» below). Without it each buyer leaves **$12.39** before ads; with it, at a guessed 1 in 15 taking it, **$17.47**. **Keep the ads stop line at about $12 a sale until 30 sales show the real take rate**, then move it up toward $17 if it holds.

Every number here comes from `scripts/economia.py` (run `python3 scripts/economia.py`). Costs are the ones already confirmed in `docs/embudo-taptag.md`. **Take rates and the refund rate are guesses until real orders come in**; replace them with real numbers after the first 30–50 sales.

## Inputs

| Input | Value | Source |
|---|---|---|
| Stand price | $37 | the homepage |
| Shipping | $8.95, paid by the customer, paid by us to Tap Tag: nets to $0 | confirmed 2026-12-11 |
| Tap Tag stand | $20.97 each (1–9 units) | `docs/embudo-taptag.md` |
| Stripe | 2.9% + $0.30 on everything charged, IVU included | Stripe's standard rate |
| IVU | 11.5% on products, passed through (ask the accountant how it applies) | |
| HighLevel | $0: the account costs us nothing | confirmed 2026-12-12 |
| Refunds (guess) | 7% of buyers use the guarantee: products refunded; Tap Tag cost and Stripe fees are lost | same guess as the earlier model |

## Per buyer, before ads

The offer (changed 2026-12-22): the stand, **one** bump at checkout (a second stand), and **one** offer after paying (Perfil al día, $79, below). The door sign was dropped. The table below leaves Perfil al día out, so it shows the floor. No sticker bump, no sticker pack, no downsell.

| Item | Takes it (guess) | Price | Cost | Stripe | Margin each | Per buyer |
|---|---|---|---|---|---|---|
| Stand | 100% | $37 | $20.97 | $1.76 | $14.27 | $14.27 |
| Bump: second stand | 14% | **$29** | $20.97 | $0.94 | $7.09 | $0.99 |
| Refunds (7% of $41.06 average products) | | | | | | −$2.87 |
| **Net per buyer** | | | | | | **$12.39** |

The stand itself makes almost all of it; the second stand adds about $1. The door sign added about $0.72 a buyer at a guessed 15% take, so dropping it costs little.

**The door sign (dropped 2026-12-22)** was Tap Tag's Window Review Sticker at $20.97. Tap Tag only ships it with Tap Tag branding, so it is out of the offer.

## Perfil al día: $79 (2026-12-22)

The one-click offer after paying. Estable Studio (same owner) puts the buyer's Google Business Profile in order: hours, phone, address, categories, services, description and photos. ReviewsPR charges it (shows as REVIEWSPR); it never goes to Tap Tag.

| Take rate (guess) | Per buyer from Perfil | Net per buyer |
|---|---|---|
| 3% | $2.28 | $14.68 |
| **1 in 15 (6.7%)** | **$5.08** | **$17.47** |
| 10% | $7.62 | $20.01 |

- **Margin:** $79 − $2.85 Stripe (on $79 + IVU) = $76.15. No product cost; it costs the owner 60–90 minutes, not counted here. At the hourly rate that's about $50–75 an hour.
- **Refunds:** its own rule, not the 14-day guarantee. Full $79 + IVU back only if Google won't give the owner access. Not in the 7% refund line, which is products only.
- **Capacity:** at 1–2 stands a day and 1 in 15 taking it, about 1 a week. Estable's cap is 5 a week; past that, pause the offer in the funnel rather than miss the 5-day promise.
- **Next step for the buyer:** Estable's Launch (a website), with the $79 credited. Offered in the Delivery + 15 P.D., only to buyers who ticked the Estable box.
- **IVU:** charged on the service like on the products. Ask the accountant whether a service to a business takes 11.5% or the 4% business-to-business rate.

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

## Ads: the stop line is now about $12 a sale

At $37 you keep $12.39 a buyer before ads. That is the most you can pay Meta or Google for a sale and break even. There is no monthly software bill on top: HighLevel costs us nothing.

| Cost per sale | Per buyer | 30 sales/mo | 60 sales/mo | 100 sales/mo |
|---|---|---|---|---|
| $8 | $4.39 | +$132 | +$264 | +$439 |
| $10 | $2.39 | +$72 | +$144 | +$239 |
| $12 | $0.39 | +$12 | +$24 | +$39 |
| $15 | −$2.61 | −$78 | −$156 | −$261 |
| $20 | −$7.61 | −$228 | −$456 | −$761 |
| $25 | −$12.61 | −$378 | −$756 | −$1,261 |

**This replaces the old $30 stop line, which was set when the stand was $57.** The new rules:

- **Under $10 a sale:** profitable, scale slowly.
- **$10–12:** thin, about $0–2 a buyer.
- **Over $12 after 30 sales:** stop and fix the ad or the offer.

We don't know yet what a sale costs in Puerto Rico; the first $300–500 of ads answers that.

If ads come in above $12, these are the levers, biggest first:

1. **Price.** At $47 the net is $21.37 a buyer, so ads can cost up to about $21. At $42 it is $16.88. Test it only once the $37 page has real numbers to compare against.
2. **Cost per stand.** Tap Tag is $20.97. Shipping our own stands (an earlier estimate: about $4 for stand and chip, plus postage) would roughly double the margin, but it means doing the packing ourselves. Worth it once the funnel works.
3. **Affiliates.** You pay only after a sale has cleared the 14 days, so you never pay for clicks that don't buy. See below.

## Affiliates: pay what an ad would cost, never more

A sale from an affiliate is worth the same $12.39 as any other, so a commission is just a cost per sale paid after the fact. The rule: **the commission is at most what you'd happily pay Meta for the same sale (about $10), and it is paid only on orders that pass the 14-day guarantee.** Then an affiliate sale is never worse than an ad sale, and a refunded order costs you nothing in commission.

| Commission | Paid per sale | Expected cost (7% refunded, not paid) | We keep per buyer |
|---|---|---|---|
| $8 flat | $8.00 | $7.44 | $4.95 |
| $10 flat | $10.00 | $9.30 | $3.09 |
| $12 flat | $12.00 | $11.16 | $1.23 |
| 15% of products | $6.16 on an average order | $5.73 | $6.66 |
| 20% of products | $8.21 on an average order | $7.64 | $4.76 |

### The program (proposal)

**Two kinds of affiliate:**

1. **Clientes (stand owners) — $8 per sale.** Every buyer gets their own link in the day-15 email, as already planned in PROJECT.md. **Lower the planned $15 to $8:** $15 was set when the stand was $57, and at $37 it would lose about $1.50 on every referred sale. Owners talk to owners (the barber next door), so this is the cheapest channel there is.
2. **Socios — 20% of the order's products** (about $8 on an average order, more when they bring buyers who take the second stand). Socios are people who already serve many small businesses in Puerto Rico: registradora/POS installers, accountants, web designers and social-media managers, and merchants' associations. A percentage rewards them for sending owners who buy a second stand.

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
