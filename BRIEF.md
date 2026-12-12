# ReviewsPR: brief

As of 2026-12-12. The full history of decisions is in [PROJECT.md](PROJECT.md).

## The business

**ReviewsPR gets local businesses in Puerto Rico more Google reviews.** Tagline: *«Que Google lo sepa.»*

- **Who buys:** owners of businesses where the customer pays at a counter: restaurants, cafés, salons, barbers, auto shops, stores. Sold in Spanish.
- **What they get:** a counter stand with an NFC chip and a QR code. The customer taps it with their phone or scans it, and the business's Google review box opens straight away. No app, nothing to search.
- **The account page:** each stand opens `reviewspr.com/<business>/resena`, which forwards to Google and counts every use. The owner gets a private link where they can see the uses (today, 7 days, 30 days) and change where the stand points (another Google business, or their Facebook, Yelp or Tripadvisor review page).
- **Fulfilment:** Tap Tag prints, programs and ships every order to Puerto Rico. No stock, no packing on our side.
- **Ownership:** its own business, separate from Estable Studio (same owner). Domain: reviewspr.com.
- **Guarantee:** if no new Google review arrives in the 14 days after delivery, the whole order is refunded. The buyer keeps what they received.
- **Rules it keeps:** ask every customer the same way (no filtering for happy customers), nothing in exchange for a review, no fake or copied reviews, no texts without consent.

## The offer

The funnel at reviewspr.com (`sticker.js`):

| Step | Product | Price | Margin before ads* |
|---|---|---|---|
| **Core offer** | **Stand ReviewsPR**: counter stand with chip + QR, programmed with the business's review page, plus the account page | **$37 + $8.95 shipping + IVU** | ~$14.40 |
| **Order bump** | **Sticker with chip** (the Google «G», about 3 cm) for the door or a second register, same link, same box | **$19** | ~$6.28 |
| **OTO 1** | **Paquete Mesas**: 3 stickers for the tables | **$49** | ~$12 |
| **OTO 2 (downsell)** | **1 sticker** | **$19** | ~$6.28 |

\*After Tap Tag's cost (stand $20.97, sticker $11.87), shipping ($8.95, charged once per order) and card fees (2.9% + $0.30). Extras ship in the same box. The OTO margins assume Tap Tag doesn't charge shipping again on them: confirm.

Then the thank-you page. No monthly fee and nothing sold on the thank-you page.

## Still open

1. **One funnel or two:** `/stand` still sells the stand at $57 with shipping included and a $37 second stand as the bump. Recommendation: keep only the $37 stand above and take `/stand` down.
2. **The downsell repeats the bump** (both are the $19 sticker). Recommendation: drop the downsell.
3. **HighLevel:** the order form isn't built yet. Charge $8.95 shipping once per order. Steps in [docs/embudo-ghl.md](docs/embudo-ghl.md).
4. **Before the first sale:** Cloudflare setup and deploy, the checkout link in `PEDIDO_STICKER` (`sticker.js`), one test order and one real order through Tap Tag, then ads at $20 a day. Review after 20–30 sales.

## Parked

- **Review panel ($29/month):** waiting on a HighLevel agency account or Google's API approval. See [docs/ghl-panel.md](docs/ghl-panel.md).
- **Funnel C ($17 digital installer):** sell the stand first. See [docs/snack-instalador.md](docs/snack-instalador.md).
