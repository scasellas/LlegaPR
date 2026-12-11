# NFC suppliers: alternatives to Tap Tag

Checked 2026-12-10. Prices are what each seller lists, before shipping to Puerto Rico. Factory prices from Alibaba are the ranges shown in their listings: they leave out shipping, setup and printing, and come with minimum orders. Get a quote and a sample before buying.

## What we need

| Piece | What it is | Who pays |
|---|---|---|
| **Kit postcard** | 2 per kit, paper, NFC chip + QR, mailed in an envelope | Inside the $17 kit: has to cost about $2 |
| **Service stand** | Counter stand for Doble o Nada | We pay, the client keeps it: under ~$25, ideally much less |
| **Extra table cards** | Paquete Mesas, extra cards for clients | Cheap |

Every piece needs **its own link** (`reviewspr.com/<negocio>/resena?nfc` on the chip, `?qr` on the QR), so the dashboard counts taps per business. That matters for choosing a supplier: a factory prints the same design on every unit unless it offers variable data.

## The options

| Supplier | What | Price | White label / custom | Ships from | Notes |
|---|---|---|---|---|---|
| **Tap Tag** (baseline) | Cards, stands, plates | Small stand $14.98 (Google design) or $22.48 (our design) at 10+; card $9.98 at 10+; +$8 per order | Yes: no Tap Tag name, blind-shipped, chip programmed per order | New York | The only one here that programs a different link on each unit for us and ships it to the client. 1–9 units = 30% off only |
| **Alibaba factories** | Custom-printed acrylic/PVC NFC stands | $1.50–2.30 each at 100 pcs; others $0.55–0.80 (MOQ 50) or $2.10–3.93 | Fully ours: our design, NTAG213; one listing offers variable QR printing | China, weeks | Cheapest by far. Needs a sample, a quote with shipping, and a plan for unique links (below) |
| **Alibaba factories** | Custom-printed PVC review cards | $0.70–2.50 (MOQ 25) or $0.82–2.45 (100 pcs) | Fully ours | China | Card-size, thicker than paper: not mailable at the letter rate in pairs |
| **ABC RFID** | Factory store: Google review card, small stand | Card $1.00, small stand $5.00, volume steps from 10 to 100 | Custom printing is a separate service; can order 1 to test | Putian, China | Programs the link if given at checkout. Their dynamic QR runs through their system: ask for our own URL instead |
| **Zappy Cards** | Card, counter stand | Card $15 at 10, stand $16 at 20 (list $30 / $40) | No white label (their brand) | USA | 90-day refund. Retail product, not a reseller program |
| **Review Zaps** | Card, stand | Card from $20, stand from $30 | Custom and bulk branded orders | Colorado | 180-day refund, free replacements. Ask for a bulk branded quote |
| **TAPro** | Cards, stands, bundles | 3/5/10-card packs; wholesale on Faire | Sells wholesale to stores (Faire), not white label | USA | Worth a look only as a stock product |
| **TapFive** | Card, sticker, plate, stand | From $19.95 card, $49.95 stand | No | — | Retail; too expensive for us |
| **Review Cards** | Printed QR cards, **no NFC** | 1,000 for $84.95 (about $0.09 each), free US delivery | Our logo | USA/Canada | Good for cheap table cards and handouts. QR only, so no tap count |
| **Do it ourselves** | Local print + NTAG213 stickers | Stickers $0.08–0.22 at 1,000; print $0.15–0.40 a card | Fully ours | Local + China | Already the plan for the kit postcard |

Sources: seller pages; the Zappy, Review Zaps, TapFive, ABC RFID, Review Cards and TAPro figures come from their own stores as summarised in Reviewflowz's December 2026 roundup ("10 Best NFC Google Review Cards and Tap Stands in 2026"); Alibaba ranges from the listings' search results.

## Unique links per unit: how to use a cheap factory

A factory prints one design 100 times. Three ways to still give every business its own link:

1. **Blank chip, we encode.** The factory prints our design and leaves the chip empty. We write each chip with a phone (NFC Tools, about 10 seconds) and stick a small QR label printed locally. Cheap; a few minutes per stand.
2. **Serial numbers (best at volume).** The factory prints a different serial QR and encodes a matching chip on each unit (variable data: ask for it, one listing offers "variable QR code"). Each unit opens `reviewspr.com/s/0001`, `0002`, and so on. When we give stand 0001 to Café del Pueblo, we link it in our database. No encoding, no stickers, and a stand can be moved to another business later. Needs a small change to the link server: a `/s/<serial>` route and a table that maps serials to businesses.
3. **Tap Tag.** They program a unique link per order. Costs 5–10× more.

## Recommendation

| Piece | Pick | Cost each | Why |
|---|---|---|---|
| Kit postcard | **Do it ourselves**: local print + NTAG213 sticker roll | ~$0.40–0.60 before mail | Paper and thin enough to mail; nothing on this list beats it |
| Service stand, first 10 | **Tap Tag**, small stand, our design | $22.48 (+$8) | Arrives programmed in about a week; no setup while we sell the first clients |
| Service stand, from client 10 on | **Alibaba factory**, custom acrylic stand with serial QR + chip (option 2) | ~$2–4 with shipping (get a quote) | Saves about $18–20 a stand vs. Tap Tag. Order 100 after a sample |
| Paquete Mesas / extra table cards | Our postcard; or **Review Cards** for QR-only handouts | ~$0.40 / ~$0.09 | Cheap enough to give away |
| Test before committing | **ABC RFID** small stand | $5 | Can order a single unit to check quality and the read range |

Next steps:
1. Order 1 ABC RFID stand and ask 2–3 Alibaba suppliers for a sample of a custom acrylic stand with a blank chip, a quote for 100 with shipping to Puerto Rico, and whether they do variable (serial) QR and chip encoding.
2. Keep Tap Tag for the first 10 service stands.
3. If the serial route works, add `/s/<serial>` to the link server before the factory order.

## Links

ABC RFID:
- Google review cards and stands: https://www.abcrfid.com/product-category/google-review-cards/
- Custom printing (cards): https://www.abcrfid.com/customized-rfid-access-cards/
- Home page and contact: https://www.abcrfid.com/

Alibaba, custom NFC review stands and cards (listings change often; message 2–3 suppliers):
- Custom acrylic NFC review stand: https://www.alibaba.com/product-detail/Custom-Acrylic-Google-Review-Nfc-Stand_1600887261105.html
- Supplier store, NFC review stands ($2.10–3.93): https://hkcxj.en.alibaba.com/productgrouplist-964013164/NFC_Google_Review_Stand.html
- Supplier store, acrylic/PVC review stand ($0.55–0.80, MOQ 50): https://rfidlabel.en.alibaba.com/productgrouplist-940075726/NFC_Google_Review.html
- Supplier store, NFC review cards ($0.70–2.50, MOQ 25): https://cshintec.en.alibaba.com/productgrouplist-959083488-1/Google_Review_Products.html
- Custom NFC review card, NTAG213 ($0.82–2.45 at 100): https://www.alibaba.com/product-detail/Custom-NFC-Google-Review-Card-NTAG213_1601161648055.html
- Custom printed PVC review card: https://www.alibaba.com/product-detail/Custom-Printed-PVC-RFID-Review-Tag213_1601396106951.html
- Blank PVC NFC review stand, L style, custom QR and logo: https://www.alibaba.com/product-detail/GSC-Blank-White-Pvc-Nfc-Google_1601408347758.html
- Search: https://www.alibaba.com/trade/search?SearchText=custom+nfc+google+review+stand
