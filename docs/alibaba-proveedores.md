# Alibaba suppliers for the stand (checked 2026-12-15)

Goal: an acrylic NFC + QR counter stand for well under Tap Tag's $20.97, so the buyer's total can drop from $51 to about $28–32 (see `docs/proveedores-nfc.md`, update of 2026-12-15).

Data comes from each listing and the supplier summary Alibaba shows: prices **exclude shipping, duties and customization**, and "Verified" is Alibaba's own supplier check, not ours. About 100 stand listings came up; these are the ones that fit.

## Shortlist: factories for the custom order (100 units)

| # | Supplier | Type, years on Alibaba | On time / replies | Product | Price per unit | MOQ |
|---|---|---|---|---|---|---|
| 1 | **Shenzhen Chuangxinjia RFID Tag Co.** | Manufacturer, 17 yrs, **Verified** | 100% / ≤9h | [Waterproof acrylic NFC stand, NTAG213](https://www.alibaba.com/product-detail/Waterproof-Acrylic-NFC-Google-Tap-to_1601045135016.html) | $2.60 (100+), $2.00 (500+), $1.60 (5,000+) | 100 |
| 2 | **Shenzhen Tianjun Smart Card Co.** | Manufacturer, 12 yrs | 94.4% / ≤6h | [Acrylic stand with **variable QR** (a different code on each unit)](https://www.alibaba.com/product-detail/Customize-Variable-QR-Code-Google-Review_1600991270698.html) | $4.28 (100+), $3.29 (1,000+) | 100 |
| 3 | **Chengdu Mind IOT Technology Co.** | Manufacturer, 7 yrs, **Verified** | 100% / ≤2h | [Acrylic NFC table stand, custom QR](https://www.alibaba.com/product-detail/13-56-MHz-NFC-Acrylic-Table_1601569398535.html) | $0.90–2.40 | 100 |
| 4 | **Shenzhen Ecatoo IOT Technology Co.** | Manufacturer, 7 yrs | 100% / ≤2h | [Custom acrylic NFC + QR review stand](https://www.alibaba.com/product-detail/Custom-Acrylic-NFC-Tap-QR-Code_1601968336530.html) | $0.45–0.71 | 100 |
| 5 | Shenzhen Kazhirun Intelligent Technology | Manufacturer, 3 yrs | 90.4% / ≤6h | [UV-printed acrylic NFC stand](https://www.alibaba.com/product-detail/Uv-Printing-Customized-Qr-Code-Google_1601764796828.html) | $0.70 (100+), $0.60 (1,000+) | 100 |
| 6 | Guangzhou Boto Plastics | Trading company, 11 yrs | 100% / ≤6h | [L-shape acrylic table tent, custom logo](https://www.alibaba.com/product-detail/Custom-Logo-NFC-Google-Review-Stand_1601959288939.html) | $0.98–3.00 | 50 |

Start with **1, 2 and 3**: real factories, longest on the platform, two verified. Number 2 is the only one whose listing names variable QR, which is the serial plan (`reviewspr.com/s/0001`…). Ask the others if they can do it too.

## Samples now: ready-made, Spanish, buy 1–15

Generic stands with Spanish text already printed. These test the acrylic, the size and whether an iPhone and an Android read the chip well. They aren't the final product.

| Supplier | Type, years | Product | Price | MOQ |
|---|---|---|---|---|
| Quanzhou Xiaoju Technology | Trading co., 1 yr, 100% on time | [Spanish NFC Google review stand](https://www.alibaba.com/product-detail/Tarjetas-NFC-Google-Review-En-Espa_1601982514189.html) | $1.80 (1–99), $1.60 (100+) | 1 |
| Yiwu Niuze Trading | Trading co., 1 yr, 99.2% on time | [Spanish acrylic card + solid wood base](https://www.alibaba.com/product-detail/2-in-1-Spanish-Acrylic-NFC_1601985322304.html) | $1.19 with base, $0.99 without | 15 |
| Shanghai Zanrun Microelectronics | Mfr/trading, 1 yr, 100% on time | [In-stock counter stand](https://www.alibaba.com/product-detail/NFC-Review-Display-Stand-In-Stock_1601989985717.html) | $1.99 | 1 |

Cheaper but PVC, not acrylic: Chengdu Pivot U Card, [variable-QR PVC stand](https://www.alibaba.com/product-detail/Customizable-Variable-QR-Code-PVC-Stand_1601365855701.html), $0.25–0.65 at 100 (trading co., 3 yrs).

## Watch out

- **Shipping and duties are the real price.** A $0.70 stand can land at $3–5 once air freight and US duties on goods from China are added. Ask everyone for a **DDP quote to Puerto Rico** (duties paid, delivered to the door), and compare on that number.
- Pay only through **Trade Assurance** on Alibaba, never by direct transfer.
- 1-year-old trading companies are fine for a $2 sample, not for the 100-unit order.
- The chip must be **NTAG213** (or 215) and **not locked**, so we can rewrite it if a link breaks.

## Message to send (English; paste into each supplier's chat)

> Hello, I'm looking for a custom acrylic NFC + QR counter stand for Google reviews, for a business in Puerto Rico (USA).
>
> 1. Quantity: 100 units to start, then about 100 a month.
> 2. Size about 10×15 cm, clear or white acrylic, our design printed in full color (Spanish text). We send the artwork.
> 3. Chip: NTAG213, **not locked**.
> 4. **Variable data:** each unit needs its own QR code and its own chip URL, in sequence: `https://reviewspr.com/s/0001` to `https://reviewspr.com/s/0100`, with the number printed small on the back. Can you do this? Is there an extra cost?
> 5. Please quote **DDP to Puerto Rico 00901** (duties and shipping included), by air, and the production time.
> 6. Price for 1–3 samples with our design and serial links, shipped by air to Puerto Rico.
>
> Thank you.

## Next steps

1. Buy 1 sample each from Quanzhou Xiaoju and Shanghai Zanrun (about $4 plus shipping) to test how well they tap.
2. Send the message above to suppliers 1, 2, 3 and 4. Compare their DDP quotes.
3. Before the 100-unit order: add the `/s/<serial>` route to `worker.js` (see `docs/proveedores-nfc.md`).
