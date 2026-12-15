# Cost and profit per supplier (2026-12-15)

From `scripts/economia-proveedores.py` (run `python3 scripts/economia-proveedores.py`; every assumption is at the top of the file). **One stand per order, no bump or door sign**, so the suppliers compare cleanly. "Profit" is what you keep per buyer **before ads**, after Stripe and 7% guarantee refunds.

**Today:** $37 + $8.95 shipping. The buyer pays $50.20 ($51.23 if IVU is also charged on shipping), and you keep **$11.68**.

## Price to the buyer and your profit

New prices include shipping; IVU goes on top.

| Your price (shipping included) | $19.95 | $24.95 | **$29.95** | $34.95 |
|---|---|---|---|---|
| **Buyer pays with IVU** | **$22.24** | **$27.82** | **$33.39** | **$38.97** |

| Supplier | Your cost, delivered | Profit at $19.95 | at $24.95 | **at $29.95** | at $34.95 |
|---|---|---|---|---|---|
| Tap Tag, 1 per order (today) | $29.92 | −$12.31 | −$7.82 | −$3.33 | $1.15 |
| Tap Tag, 10+ to PR, you mail | $23.48 | −$5.87 | −$1.38 | $3.11 | $7.59 |
| Shenzhen Tianjun (variable QR) | $14.42 | $3.19 | $7.68 | **$12.17** | $16.65 |
| Guangzhou Boto (L-shape) | $12.50 | $5.11 | $9.60 | **$14.09** | $18.57 |
| Shenzhen Chuangxinjia (verified) | $11.90 | $5.71 | $10.20 | **$14.69** | $19.17 |
| Chengdu Mind IOT (verified) | $11.60 | $6.01 | $10.50 | **$14.99** | $19.47 |
| Quanzhou Xiaoju (Spanish, stock) | $10.40 | $7.21 | $11.70 | **$16.19** | $20.67 |
| Shenzhen Ecatoo | $9.06 | $8.54 | $13.03 | **$17.52** | $22.01 |
| Shenzhen Kazhirun | $9.05 | $8.56 | $13.05 | **$17.54** | $22.02 |

## What goes into "cost, delivered" (imported stands)

| Piece | Per stand | Notes |
|---|---|---|
| Factory price | $0.70–4.28 | the 100-unit price, top of the range when a range is listed |
| Air freight to PR | $1.00 | ~10 kg for 100 stands at ~$10/kg: **estimate** |
| Import duties | 50% of factory price | **placeholder, set high on purpose**; the DDP quote gives the real figure |
| Setup / variable data | $0.50 | ~$50 spread over 100 |
| USPS to the buyer | $6.00 | **estimate**; now the biggest single cost |
| Mailer | $0.50 | |
| Your packing time | $0 | set `LABOR` if you pay someone |

If freight and duties come in **twice as high**, profit at $29.95 is still Tianjun $9.03, Chuangxinjia $12.39 and Ecatoo $16.17.

## Cash before the first sale

| Supplier | First order | Cash up front |
|---|---|---|
| Tap Tag, 10+ | 10 | $170 |
| Shenzhen Kazhirun / Ecatoo | 100 | ~$255 |
| Guangzhou Boto | 50 | ~$325 |
| Quanzhou Xiaoju | 100 | ~$390 |
| Chengdu Mind / Chuangxinjia | 100 | ~$510–540 |
| Shenzhen Tianjun | 100 | ~$790 |

## Reading it

- **$29.95 with shipping included ($33.39 with IVU)** pays you more than today with every Alibaba supplier: $12–17.50 against $11.68. The buyer pays about $17 less.
- **$24.95 ($27.82 with IVU)** pays about the same as today ($10–13) with the verified factories, at roughly half the buyer's price.
- **Tap Tag can't follow you down.** Even at 10+, it loses money below about $27.
- Once the stand is cheap, **USPS ($6) is most of the cost**. Hand delivery in the metro area or a flatter stand that mails as a large envelope would add $4–5 more to profit.
- The profit is also the most you can pay Meta per sale. Today's stop line is about $13 a sale (with the extras). At $29.95 with Chuangxinjia, the stand alone already allows about $14.70.
