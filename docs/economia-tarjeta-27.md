# The $39 review card: does it pay for its own ads? (2026-12-22)

Every number here comes from `scripts/economia_tarjeta.py` (run `python3 scripts/economia_tarjeta.py`).
**Take rates, refunds and the cost per sale are guesses until real orders come in.** After the first
30 sales, run it with what actually happened (see [After 30 sales](#after-30-sales)).

**Self-liquidating** means each buyer leaves at least as much as the ads cost to get them. Then the
ads pay for themselves, and any Profile fix that turns into a Launch Client with Estable is profit.

## The offer

```
Review card $39 all-in      ─► Bumps at checkout: counter stand $29, door sign $29
                            ─► One-click after paying: Perfil al día · ReviewsPR × Estable Studio, $79 ─► Gracias
```

- **The card** is Tap Tag's Google Review Tap Card: credit-card size, chip and QR. The cheapest Tap Tag
  product with a QR, which phones without a chip, and people who don't know about tapping, need.
- **The page says $39, IVU and shipping included** (changed 2026-12-22). Today's stand comes to $50.21.
  The checkout and the receipt list each charge:
  card $26.95 + IVU $3.10 + shipping $8.95 = **$39.00**. Bumps show "$29 + IVU" (stand and door sign
  are $32.34 each with IVU).
- **Both bumps ship in the same box**, so they add no shipping.
- **The Profile fix** is done by Estable Studio, the same owner. It has its own refund rule; the 14-day
  guarantee covers only the card and the bumps.

## Inputs

| Input | Value | Source |
|---|---|---|
| Tap Tag review card | **$13.97** | 70% of today's $19.95 retail (taptag.shop, 2026-12-22). **Confirm** with `node scripts/taptag.js catalogo` |
| Tap Tag stand, door sign | $20.97 each | `docs/economia-stand-37.md` |
| Shipping | $8.95, paid by the buyer, paid to Tap Tag: nets to $0 | confirmed 2026-12-11 |
| IVU | 11.5% on products and on the Profile fix, not on shipping; passed through | same as `scripts/economia.py`; ask the accountant |
| Stripe | 2.9% + $0.30 on everything charged | |
| Refunds (guess) | 7% of buyers; card and bumps refunded, the buyer keeps them | same guess as the stand model |

## Per buyer, before ads

| Item | Takes it (guess) | Price | Cost | Stripe | Margin each | Per buyer |
|---|---|---|---|---|---|---|
| Card | 100% | $26.95 | $13.97 | $1.43 | $11.55 | $11.55 |
| Bump: counter stand | 30% | $29 | $20.97 | $0.94 | $7.09 | $2.13 |
| Bump: door sign | 15% | $29 | $20.97 | $0.94 | $7.09 | $1.06 |
| One-click: Profile fix | 7% | $79 | — | $2.85 | $76.15 | $5.33 |
| Refunds (7% of $40.00 average products) | | | | | | −$2.80 |
| **Net per buyer** | | | | | | **$17.27** |

With weaker take rates (stand 15%, door sign 10%, fix 3%): **$13.21**. With stronger ones (40%, 20%,
10%): **$20.31**.

**The Profile fix is worth $5.33 a buyer.** Without it, each buyer leaves $11.94. It also costs the
owner 60–90 minutes each, which isn't counted in dollars here.

## Ads: the stop line is about $17 a sale

| Ads cost per sale | Per buyer | 30 buyers |
|---|---|---|
| $10 | +$7.27 | +$218 |
| $15 | +$2.27 | +$68 |
| **$17** | **+$0.27** | **+$8** |
| $20 | −$2.73 | −$82 |
| $22 (the stand's base case) | −$4.73 | −$142 |

- **Under about $17 a sale, the funnel pays for its own ads.**
- **Over it, it doesn't.** The stand's base case guessed $22 a sale. A $39 card should convert better
  than a $50 stand, but nobody knows by how much until ads run.

## After 30 sales

Run the model with real numbers:

```bash
python3 scripts/economia_tarjeta.py --cpa 18 --stand 0.22 --door 0.09 --fix 0.05 --refund 0.04
```

It prints the new net per buyer and says whether the funnel is self-liquidating at that cost per sale.

**If it isn't, in this order:**
1. **Fix the ads** (creative, audience) to bring the cost per sale down.
2. **Strengthen the Profile fix offer.** It moves the number most.
3. **Raise the card** to $29–32 (`--card 32`).

**Drop the card to $19 only if ads cost under about $10 a sale.** At $19, each buyer leaves about $10.

## Not counted here

- The owner's time on each Profile fix.
- Launch Clients that come from the Profile fix: the real profit, if it happens.
- The affiliate program: an $8 commission comes off the net per buyer for referred sales.
- Tap Tag's partner deposit and any price change.
