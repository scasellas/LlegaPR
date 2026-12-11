# Postal ReviewsPR: how to make it ourselves

Researched 2026-12-10. Prices are what each seller lists today, before tax. Factory (Alibaba) prices are listing ranges: ask for a quote.

## The card

- **Size and stock:** 5×7 in, 16 pt cover (0.016 in thick), full color both sides, UV front, matte back. Scored across the middle so it folds into a 5×3.5 in counter tent.
- **Front (facing the customer):** the business name, "Toca aquí" over the chip, and the QR (`?qr`) beside it with "o escanea".
- **Chip:** an NTAG213 paper sticker, 25 mm round, stuck on the inside of the fold, right behind "Toca aquí". NFC reads through card stock. Keep metallic or foil ink away from the chip, since it blocks the signal.
- **Why 25 mm and not smaller:** a bigger antenna reads from farther away and through phone cases. A 16 mm sticker works too but needs a closer tap.

## Printing

| Option | Price | Per card | Notes |
|---|---|---|---|
| **FullColorPR.com** (Puerto Rico, online since 2006), 5×7 16 pt | 250 for **$129.99**; 5,000 for **$399.99** | $0.52 at 250; $0.08 at 5,000 | Free delivery in PR, 3–5 business days. Quantities 250 / 500 / 1,000 / 2,500 / 5,000; the middle prices only show in the order form. Ask them to add a score line for the fold |
| FullColorPR, 4×6 16 pt | 250 for $79.99 | $0.32 | Smaller tent (4×3). Cheaper, less presence on the counter |
| UrgentPrinting (USA), 5×7 | from $84.99 | — | Mainland backup |
| Bulk commercial printers | — | about $0.08–0.50 | Typical range at volume |

Links: https://www.fullcolorpr.com/postcards-5x7-full-color-entrega-gratis-puerto-rico/ · https://www.fullcolorpr.com/postcards-4x6-full-color-entrega-gratis-puerto-rico/

**Important:** the QR differs for each business, and a print run is the same design 250 times. Two ways to handle it:
1. **Print a generic design with an empty white square** and stick a small QR label printed in-house (a sheet of labels from a laser printer). The chip is programmed per business anyway.
2. **Serial numbers** (`reviewspr.com/s/0001` …): ask the printer for "variable data" or numbered printing (FullColorPR sells numbered business cards, so they can number). Every card is different, and each serial is linked to a business when it ships. Needs the `/s/<serial>` route in the link server.

Start with option 1. Move to option 2 when we print 1,000+.

## The chips

| Source | What | Price | Per chip |
|---|---|---|---|
| **Amazon**, Timeskey, 1,000 × NTAG215 25 mm PET | Arrives in days, 4.5★ from 3,595 ratings | **$219** | $0.22 |
| **Alibaba**, blank paper NTAG213 mini tag | 1,000–9,999 pcs | listed $0.15 | $0.15 |
| **Alibaba**, NTAG213/215 wet inlay 25 mm | 1,000 pcs | listed $0.22 ($0.18 at 10,000) | $0.18–0.22 |
| Alibaba, cheapest paper NTAG213 25 mm listings | MOQ 500–1,000 | listed $0.04–0.07 | $0.04–0.07 |

NTAG215 costs a bit more than NTAG213 and holds more data, which we don't need: our link is short. Either works on every NFC phone.

Plan: **buy 100 from Amazon first** (the same listing sells 100 for testing), then 1,000–2,000 from Alibaba once a sample checks out.

Links: https://www.amazon.com/dp/B09NXW93D9 (1,000) · https://www.amazon.com/dp/B07CFKNKFL (100) · https://www.alibaba.com/product-detail/Wholesale-Custom-Printable-Blank-Ntag213-Chip_1601013396865.html · https://www.alibaba.com/product-detail/Mini-Size-Diameter-25mm-NFC-13_1601447453526.html

## Programming the chips

| Way | Cost | Speed | Use |
|---|---|---|---|
| **Phone + NFC Tools app** (free, iPhone and Android): Write → URL → `reviewspr.com/negocio/resena?nfc` → tap | $0 | about 10–15 s a chip | The first 100 kits |
| **USB writer (ACR122U, about $40) + a small script** that reads a list of businesses and writes each link | ~$40 | a few seconds a chip, no typing | From about 100 kits a month. We can write the script (it can also lock each chip so nobody can rewrite it) |
| Factory programs them (serial links) | quote | none for us | Only with serial numbers, at volume |

**Lock the chip after writing**, so a prankster can't point it somewhere else. The link always goes through reviewspr.com, so we can still change where it leads without touching the chip.

## Mailing

| | |
|---|---|
| Why not the postcard stamp | A postcard can be at most 6 × 4¼ in and 0.016 in thick. 5×7 is too big, and 16 pt plus a chip is too thick. So it goes as a **letter** |
| Envelope | A7 (5¼ × 7¼ in), about $0.07 |
| Weight | 2 cards in 16 pt ≈ 0.55 oz, plus the envelope ≈ 0.75 oz: **under 1 oz** (weigh one to confirm) |
| Postage, 1 oz letter | **$0.82** Forever stamp, **$0.78** metered (USPS, July 2026) |
| Risk | If the post office calls it rigid or lumpy (nonmachinable), add **$0.49**: $1.31 stamped / $1.27 metered. Two flexible cards in an envelope should pass; ask at the counter with a sample before the first 100 |
| Time | First-Class to addresses in PR: usually 2–5 days |

## Cost per kit (2 cards, one envelope)

| Piece | 250-card print run | 1,000+ run |
|---|---|---|
| 2 printed cards | $1.04 | ~$0.30–0.50 |
| 2 chips | $0.30–0.44 | $0.10–0.30 |
| QR labels | ~$0.05 | $0 with serial printing |
| Envelope | $0.07 | $0.05 |
| Postage | $0.78–0.82 | $0.78–0.82 |
| **Total** | **≈ $2.25–2.45** | **≈ $1.25–1.70** |
| If the post office charges the $0.49 surcharge | ≈ $2.75–2.95 | ≈ $1.75–2.20 |

Still fine against $17. The earlier estimate of $0.40–0.60 a card was right at volume; at 250 cards it is closer to $0.70.

## Steps to the first 10 kits (about $180 to start: 250 cards, 100 chips, labels; enough for 125 kits' worth of cards)

1. Design the card (5×7, fold, "Toca aquí", empty QR square). We can draft it in the brand.
2. Order 250 from FullColorPR ($129.99) with a score line.
3. Order 100 chips on Amazon (B07CFKNKFL) and a sheet of 2 × 2 in labels for the QR.
4. Program one, stick it, fold it, and test it on 3–4 phones, with and without a case: iPhone and Android.
5. Take a sealed envelope with 2 cards to the post office and ask whether it's machinable at 1 oz.
6. Mail one to yourself to check it arrives flat and still reads.
7. Then order 1,000+ chips from Alibaba and buy the USB writer once orders pick up.

## Imprimirla en casa (impresora + Cricut)

Sí sirve, y para los primeros 50–100 kits es más simple que la imprenta: cada postal sale con el QR y el nombre del negocio impresos, sin etiqueta.

1. `node scripts/postal.js cafe "Café del Pueblo"` → `docs/postal/salida/exterior-cafe.pdf` e `interior-cafe.pdf` (hoja de 5.25 × 7.25 in con sangrado).
2. Imprime a doble cara, **volteando por el lado largo**, en cartulina de 100–110 lb (cover). Es más fina que la de 16 pt: se para igual, pesa menos para el correo y el chip se lee igual.
3. Corta: la impresora de casa no imprime hasta el borde, así que el sangrado se corta. Con Cricut usa *Print Then Cut* (área máxima ≈ 6.75 × 9.25 in; la hoja de 5.25 × 7.25 cabe) o una guillotina de papel a 5 × 7.
4. Marca el doblez: herramienta de *scoring* de la Cricut Maker, o regla y un bolígrafo sin tinta.
5. Pega el chip en el círculo punteado de adentro, prográmalo y ciérralo con candado.

Ojo con la tinta: el fondo naranja y el negro cubren casi toda la hoja. En inyección de tinta sale caro por postal; una láser a color cuesta bastante menos por hoja. Cuando pases de ~100 al mes, vuelve a la imprenta con el cuadro para etiqueta (`node scripts/postal.js`).
