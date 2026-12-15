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

---

## Update 2026-12-15: getting the buyer's total under $51

**Why it's $51:** $37 stand + $8.95 shipping = $45.95, plus 11.5% IVU = **$51.23**. Most of it is Tap Tag: $20.97 a stand (1–9 tier) + $8.95 shipping = **$29.92 per order** before we earn anything. Tap Tag counts volume tiers per product per order, so one stand per order is always the worst price.

**Price the buyer pays if we keep today's $14.27 margin a stand** (Stripe 2.9% + 30¢ on the total with IVU; same model as `docs/economia-stand-37.md`):

| Source | Our cost, delivered in PR | Price + shipping | With IVU |
|---|---|---|---|
| Tap Tag, 1 stand per order (today) | $29.92 | $45.98 | **$51.26** |
| Tap Tag, 10+ in one order to us in PR, we mail each one | ~$23.50 ($14.98 + ~$2 freight share + ~$6 USPS + $0.50 mailer) | ~$39 | **~$44** |
| ABC RFID $5 stand, or an Alibaba sample batch; we mail | ~$13 | ~$28.50 | **~$32** |
| Alibaba 100+ custom stand (~$1–4.30), we mail | ~$9.50 | ~$25 | **~$28** |

USPS from PR to PR is domestic; ~$6 is an estimate from 2026 commercial Ground Advantage zone 1 rates (EasyPost lists ~$6.03 for the smallest cubic tier). Check the real rate on Pirate Ship with a packed stand.

**The catch with every cheaper option:** we stop being "Tap Tag programs and ships each order". Someone in PR has to hold stock and mail stands. Each unit also needs its own link: the **serial route** above (`reviewspr.com/s/0001`, linked to the business when sold). It needs a `/s/<serial>` route in `worker.js`. The stand already depends on reviewspr.com for the account page uses (decision 2026-12-12), so this changes nothing new.

### Suppliers checked 2026-12-15

| Supplier | Fits? | Price | Notes |
|---|---|---|---|
| **Tap Tag white label** | Today's supplier | 30% to 70% off retail by volume | Blind-ships, programs each unit, NTAG213. Tiers are per product per order: a 10+ batch to us gets the lower price. Ask whether they will program serial links (0001…0010) in one order. |
| **ABC RFID** | Best first test | Card $1, small or big stand $5, plate $4 | China factory store, can buy 1. Programs a link given at checkout. Ask for blank chips or our serial URLs, not their dynamic QR. |
| **Alibaba factories** | Cheapest at volume | Acrylic NFC stand $1.00–3.50 (MOQ 100, logo from 100); $2.00–4.30 (logo from 500) | Needs a sample, a freight quote to PR, and variable (serial) QR + chip. |
| **One Tap Only** | Only at 300+ | Agency price by quote; custom design 500+ | Ships anywhere. The buyer sets the link by verifying an email: extra step for the owner. |
| **Pocket Factory** (NYC) | No stands | Cards: $19 for 1, $10.90 each at 10 | White label, ships each order to the client. Cards only. |
| **Smartap** | Cards, bulk | $12 at 10, $5.70 at 100, $3.90 at 500; free tracked shipping | Buyer writes the chip with their app. |
| **Review Highway** | Maybe | Partner prices not published, from 10 units | Ships to the agency by default. Ask for a quote. |
| **Reviews Card** (UK) | No | Stand $48 retail; reseller price by email | Ships from the UK. |
| **Tap2Review** | No | Charges $20 CAD to reveal its supplier | Skip. |

### Recommendation

1. **This week, no new supplier:** ask Tap Tag for a 10-stand order shipped to us in PR, each chip and QR with its own serial link, at the 10+ price. If yes, the buyer's total drops to about **$44** (for example $34 + $5.95 shipping + IVU) with the same margin, and stands arrive in PR in 1–2 days instead of a week.
2. **In parallel:** order one ABC RFID $5 stand and 2–3 Alibaba samples (acrylic, NTAG213, serial QR + chip, freight to PR). If the quality holds up, a total of about **$27–32** works ("$24.95, envío incluido"), with the same $14 a stand.
3. **Before either:** add `/s/<serial>` to `worker.js`, and a way to link a serial to a business when an order comes in (today `pedidos.js` sends the link to Tap Tag instead).
4. Ask the accountant whether the price can include IVU ("$29.99 todo incluido"). That's the number the buyer remembers.

Sources: [Tap Tag white label](https://taptag.shop/pages/white-label-nfc-items-digital-business-cards), [ABC RFID review products](https://www.abcrfid.com/product-category/google-review-cards/), [One Tap Only resellers](https://onetaponly.com/pages/resellers), [Pocket Factory agency guide](https://getpocketfactory.com/blogs/news/best-nfc-google-review-card-suppliers-for-agencies), [Smartap enterprise](https://smartap.me/pages/enterprise-solutions), [Review Highway white label](https://reviewhighway.com/white-label-google-review-cards/), [Reviews Card resellers](https://www.reviewscard.com/pages/affiliates-resellers), [Alibaba acrylic NFC stand](https://www.alibaba.com/product-introduction/Custom-Acrylic-Google-review-NFC-table_1601016366987.html), [Alibaba NFC stand, $2.00–4.30](https://www.alibaba.com/product-introduction/Custom-Nfc-Review-Stand-Nfc-Google_1601002505318.html), [EasyPost USPS rates](https://www.easypost.com/usps-rate-chart/).
