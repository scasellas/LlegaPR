# LlegaPR: project brief

Everything decided about LlegaPR as of 2026-12-10, written to start it as its own project. Copy this file and the code in this folder to the new project; nothing here depends on anything outside it.

## In one line

**LlegaPR gets a business more Google reviews, and makes sure each one gets a reply.**

In Spanish: *servicio de reseñas*. The business that gets you reviews and answers them for you.

## What it is, and what it is not

| It is | It is not |
|---|---|
| A service that **asks** every customer for a review (counter stand, QR, text after the sale) | A public review site like Yelp |
| A way for the owner to **see** their own Google and Facebook reviews in one place | Scraping Google, Yelp or anyone else |
| **Reply** drafts for every review, approved by the owner | Copying reviews from one platform to another |
| A **monthly report**: new reviews, star rating, scans | Rewards or discounts for reviews |

## Decisions

| Decision | Date |
|---|---|
| Domain: **llegapr.com** (bought). "Llega" = arrive: good reviews are why people choose a business. | 2026-12-10 |
| A **review tool for any business** in Puerto Rico. | 2026-12-10 |
| **Its own business**, separate from Estable Studio (same owner). | 2026-12-10 |
| Messages to customers and owners are **text (SMS) only**. No WhatsApp. | 2026-12-10 |
| Owners never get the full HighLevel. | 2026-12-10 |
| **The funnel is product-only:** Stand Llega, $57 with shipping (raised from $37, then $47: see the profit check and market research in docs/embudo-taptag.md), printed and shipped by Tap Tag, with one order bump (second stand $37) and one upsell (3 stickers $49, downsell 1 sticker $19). Hook, Story, Offer. Not "free + inflated shipping". See docs/embudo-taptag.md. | 2026-12-10 |
| **No follow-up emails to stand buyers.** The stand ships pre-programmed; buyers get the receipt and tracking only. Review counts stay internal, used to check guarantee claims. | 2026-12-10 |
| **Stands are programmed with the business's direct Google review link**, not a llegapr.com redirect. Nothing on the counter depends on our site staying up. Trade-off accepted: no tap counts, and a broken link means a replacement stand, not a server fix. | 2026-12-10 |
| **Every stand ships in Tap Tag's custom box (+$8 per order).** Shipping to Puerto Rico confirmed at $8.95 per order (2026-12-11). At $57 with the current stack that leaves about $17 per buyer before ads, so ads must find a buyer for ≤ $17. | 2026-12-10 |
| **Price raised to $57** after the market research: plain stands sell for $17–50, review software for $75+ a month. $57 earns more than $47 unless it cuts sales by more than 39%. Fallback: $47 if conversion falls by more than a third in the first 30–50 sales. | 2026-12-10 |
| ~~Offer stack rebuilt (2026-12-11) with Perfil Llega $47, the $127 sticker pack and Doble o Nada on the thank-you page.~~ Replaced the same day: the owner found it confusing. | 2026-12-11 |
| **Offer stack simplified (2026-12-11):** one bump, **second Stand Llega $37** (same box); one upsell, **3 stickers for the tables $49**, downsell **1 sticker $19**; nothing sold on the thank-you page. Las 50 Respuestas becomes an included bonus. Perfil Llega and the 10-sticker pack dropped; Doble o Nada stays on its own page, not offered to stand buyers for now. About $17 per buyer before ads (with $8.95 shipping). | 2026-12-11 |
| **The 7 words are «¿Nos dejas tu reseña? Es aquí mismo.»** (was «Si te gustó, déjanos una reseña aquí.»). Google prohibits selectively asking for positive reviews; «si te gustó» reads that way. Same line on the site, the ads, the thank-you page and the bonus. | 2026-12-10 |
| **Bonuses made with Entrepedia:** Las 7 Palabras and Las 50 Respuestas Salvavidas (both included with every stand since 2026-12-11), PDF and Word in docs/bonos/. Template labels translated to Spanish after export. | 2026-12-10 |
| **The price shows only at checkout.** Ads and the sales page never name it; the first place the buyer sees $57 is the order form. Copy says "un solo pago, envío incluido" and "te devolvemos tu dinero" instead. | 2026-12-10 |
| **No texts at the top of the funnel.** Kit buyers get email only; texts are for paying clients (and their customers) who opted in. | 2026-12-10 |
| **Ad tracking stays an Estable Studio service**, built on llegapr.com links. Every printed code shows LlegaPR.com: free promotion for LlegaPR. | 2026-12-10 |
| The home page at llegapr.com **sells the review service**, with a small "Hecho por Estable Studio" credit. | 2026-12-10 |
| LlegaPR has **its own brand**: colours, type and logo (see Brand and copy). | 2026-12-10 |
| **AI answers reviews.** Suggested: 4–5 stars publish on their own; 1–3 stars wait for the owner's OK. | 2026-12-10 |
| **Customers opt in to LlegaPR**, not to each business. One opt-in covers every LlegaPR business they visit; texts come from LlegaPR's number. Review requests go only for businesses the person actually visited. | 2026-12-10 |
| **Owners can log in** from the start: a trimmed, LlegaPR-branded HighLevel with only Reviews switched on. Scan numbers appear inside it as a menu link to a small LlegaPR page. Own dashboard only later. | 2026-12-10 |

## The product

### 1. Ask
- **Counter stand** (acrylic) and table or bag cards with a QR: "Escanea y déjanos tu reseña."
- **Postal Llega**: a mailed 5×7 postcard that folds into a counter tent, with an NFC chip ("Toca aquí", link ends in `?nfc`) and the QR beside it (`?qr`). Taps, scans and typed visits are counted apart (`via`: nfc, qr, escrito).
- The QR opens `llegapr.com/<business>/resena`, which goes straight to the business's Google "write a review" box.
- **A text after each sale**, sent through HighLevel, with the same link. Draft (trim before use, see texting costs):
  > Gracias por visitar Café del Pueblo. ¿Nos dejas una reseña? llegapr.com/cafe/resena Responde STOP para no recibir más.

### 2. Watch
- The owner gets a text for each new review (Google and Facebook), through HighLevel's reputation tools and the official platform connections.

### 3. Reply
- A drafted reply for each review is texted to the owner, who approves it by replying "SÍ" or with a link.
- Not verified: whether HighLevel can publish a reply from an SMS "SÍ". If not, approval goes through a link.

### 4. Report
- Monthly, by text with a link: scans per stand or code, new reviews, star rating, top cities.
- Scans come from LlegaPR's own database (built). Review count and star rating need Google's data (Places or Business Profile API): **not built yet**.

## Rules that cannot be broken

1. **Ask every customer the same way.** No "happy customers to Google, unhappy ones to a private form" (review gating). Google forbids it, and so does the FTC's 2024 rule on reviews.
2. **No rewards for reviews.** No discount or gift in exchange for one.
3. **No fake or moved reviews.** Never re-post a review on another platform as a review.
4. **Yelp:** as far as we know, Yelp tells businesses not to ask for reviews. Track Yelp, never ask for Yelp reviews. Verify before launch.
5. **Texts need consent.** Only customers who gave their number and agreed to texts from LlegaPR. One STOP stops all texts from LlegaPR. Every text includes "Responde STOP". US telemarketing law (TCPA) applies in Puerto Rico.
6. **Register texting with the carriers (A2P 10DLC)** before sending. It is done once inside HighLevel, has small fees and can take days to weeks. Unregistered texts get blocked.
7. **Privacy:** a visit stores only link, time, city, device and scanned-or-typed. No IP addresses, no names.

The home page states rules 1, 2 and 5 to customers as selling points ("Reseñas reales, hechas bien").

## How owners get in

| Step | When | How |
|---|---|---|
| 1. **No login** | First ~10 businesses | Everything by text: new-review alerts, reply approvals, monthly summary with a link. Runs on HighLevel automations. |
| 2. **Trimmed HighLevel, branded** | When an owner asks for a login | One HighLevel sub-account per business. The owner's user has only **Reviews** (maybe reporting) switched on, language Spanish, on our own address (e.g. `app.llegapr.com`) with the LlegaPR logo. |
| 3. **Own dashboard** | Only with dozens of paying businesses | A login on llegapr.com, connected straight to Google's Business Profile API. Needs Google's approval for API access; weeks to months of work. |

Checked in HighLevel's API (read only): sub-account users have per-feature switches (`reviewsEnabled`, `conversationsEnabled`, `contactsEnabled` and others) and a `platformLanguage` that can be `es`. HighLevel's public API does **not** expose Google reviews, so step 3 cannot be built on top of HighLevel.

Not checked: whether the HighLevel plan includes the reputation tools, unlimited sub-accounts and a custom app address, and what texts cost.

## Relationship with Estable Studio

- **Separate business:** businesses sign up with and pay LlegaPR.
- **Ad tracking is Estable's.** Estable sells and bills it (e.g. to the ad seller Christian, Concepta Advertising Group); LlegaPR provides the links (`llegapr.com/<client>/bb1` and so on). No fee between them while both have the same owner. Write one down if either business takes on a partner or is sold.
- **Free promotion:** every billboard, newspaper ad and radio spot with a tracking code shows or says "LlegaPR.com/…". People who type just `llegapr.com` land on the home page, which sells the review service.
- **Referrals both ways:** Estable sends its clients to LlegaPR; LlegaPR sends businesses with weak websites to Estable. Fees not set.
- **Credit:** the home page footer says "Hecho por Estable Studio".

## Brand and copy

- Write the domain as **LlegaPR.com** in print.
- Print line under every QR: **"Escanea y llega."**
- Home page headline: **"Más reseñas en Google, *sin tener que pedirlas tú.*"** Button: **"Quiero más reseñas"**.
- **Its own brand** (decided 2026-12-10), no longer Estable Studio's look:
  - Colours: flamboyán `#FF4A1C` (main), tinta `#14110F`, sal `#F4EFE6` (background), sol `#FFC400` (stars), white.
  - Type: Bricolage Grotesque (headlines and text), Instrument Serif italic for emphasis, DM Mono for small labels.
  - Logo: a map pin with a star inside, next to "Llega" in bold and "PR" in italic. It is drawn in `home.js` (`MARCA`).

Link naming: business short name, then the use.

    llegapr.com/cafe/resena   Google review box             (main product)
    llegapr.com/cafe/mapa     Google Maps directions
    llegapr.com/cafe/wa       opens the business's own WhatsApp chat (a link, not a message LlegaPR sends)
    llegapr.com/cafe/bb1      business website, counted as billboard 1 (Estable's ad tracking)

## Pricing (suggestions, not decided)

**Proposed offer (2026-12-10): "Doble o Nada".** Full reasoning in `docs/oferta.md`, Full funnel drafts in `docs/embudo/` (start at `index.html`); service page `docs/oferta.html`. Replaces the old $99 setup + $29/month.

| Item | Proposal |
|---|---|
| Setup, visit, counter stand | $0 |
| Guarantee | No payment until day 60, and only if new Google reviews doubled vs. the 60 days before (minimum 10, provisional until the pilot) |
| Plan Llega (Pide · Contesta · Sube) | $49/month, month to month |
| Founding price, first 20 businesses | $39/month, locked 12 months |
| Extra stand / 10 table cards / second location | $35 / $25 / $29 a month |
| **Front door (Miles' RAS): Kit Llega**, 2 mailed NFC + QR postcards (fold into a counter tent) + the link on the thank-you page and by email + "Las 7 palabras" + Reto 7 días + weekly tap/scan email. **No texts to kit buyers**; texting starts only in the paid service | $17 with shipping, bumps $9 (50 Respuestas) and $19 (Paquete Mesas: 6 more postcards), OTO $97 Perfil Llega (downsell $27 guide) |

Pilot first: 2 businesses free on HighLevel Starter ($97) to get real before/after numbers, then the founding 20 on Unlimited.

### Cost per business (prices checked 2026-12-10 on HighLevel's site and help pages)

| Cost | Price | Fixed or per business |
|---|---|---|
| HighLevel Agency Unlimited (unlimited sub-accounts) | $297/month | Fixed |
| HighLevel Starter (few sub-accounts; enough for a 2-business pilot if still capped at 3) | $97/month | Fixed |
| Texting registration (A2P 10DLC), one for LlegaPR | about $64 once + about $10.50/month | Fixed |
| LlegaPR's text number | about $1–2/month | Fixed |
| Texts | about $0.008 per segment plus carrier fees, about $0.012 all-in | Per business |
| AI review replies (Reviews AI) | $0.01 per reply sent | Per business |
| Cloudflare (links, database, dashboards) | free tier | Fixed |
| Counter stand | about $20–30 printed, once (estimate, get a quote) | Per business, once |
| Postal Llega (kit: 2 NFC postcards mailed in one envelope) | about $2.00–2.50 all in: NTAG213 chip $0.08–0.22, print $0.15–0.40, envelope ~$0.07, letter postage $0.78 metered | Per kit, once |

Example business: 300 review-request texts a month at 2 segments, 40 owner alerts, 40 AI replies: about $8.50/month. With QR stand only, no texts: under $1/month.

Fixed costs of about $310/month spread over the businesses: 5 → $62 each, 10 → $31, 20 → $16, 50 → $6. At $29/month per business, LlegaPR covers its costs at about 15 businesses on the Unlimited plan; at $49, about 8.

Before fixing prices, add up the cost per business: HighLevel sub-account, texts (any accented letter cuts a billed text from 160 characters to 70), Google API lookups, stand printing.

## Who buys

- Any local business where the customer stands at the counter: restaurants, cafés, salons, barbers, auto shops.
- First targets: Estable Studio's clients, and businesses Christian's ad sales already reach.
- Edge over Birdeye, Podium and HighLevel's own review tools: local, Spanish-first, done for the owner, with a physical stand.

## What is built

| File | What it does |
|---|---|
| `worker.js` | Cloudflare Worker. `llegapr.com/<business>[/<use>]` looks up the link, records the visit, forwards with campaign tags; passes the visitor's own tags through (e.g. an affiliate id). Expired links go to a fallback page. Bots and link previews are not counted. Unknown links get the home page with "Este enlace no existe o ya terminó." `robots.txt` lets search engines index only the home page. |
| `home.js` | The home page: sells the review service (how it works, the three rules, button to get in touch), footer credit to Estable Studio. **Its button points to Estable Studio's booking calendar** until LlegaPR has its own (`CONTACTO`, top of the file). |
| `panel.js` | The owner's scans page: visits per day, per link, cities, phone, and when people scan. Demo with sample data at `llegapr.com/panel/demo`. The real per-business page still needs a signed link so owners only see their own numbers. |
| `resenas.js` | The owner's reviews page, demo only (sample data at `llegapr.com/panel/demo/resenas`): star rating, new reviews per month, AI replies waiting for the owner's OK (1–3 stars), recent reviews with the reply that went out. Real reviews need HighLevel's or Google's data behind it. |
| `schema.sql` | Cloudflare D1 tables: `links` and `visits`. |
| `scripts/nuevo.js` | Makes a link and its print-ready QR (SVG, captioned "LlegaPR.com/cafe/resena · Escanea y llega."). Shortcuts: `--resena <Place ID>`, `--mapa <Place ID>`, `--wa <phone>`. |
| `reporte.sql` | Monthly report queries: visits per link, per week, top cities, device. |
| `llegapr.test.js` | `npm test`: five tests run the worker against the real schema in local SQLite. All pass. |
| `README.md` | Setup and how to add a link. |
| `capturas/` | Screenshots of the home page, desktop and phone. |

## Not live yet: setup

1. Free Cloudflare account; add llegapr.com; change the nameservers at the registrar.
2. In the project folder: `npm install`, `npx wrangler login`, `npx wrangler d1 create llegapr`, then paste the id into `wrangler.toml`.
3. `npx wrangler d1 execute llegapr --remote --file schema.sql`, then `npx wrangler deploy`.
4. Make a test link, scan it with a phone, and check the visit was recorded.

## Next steps

1. Check the HighLevel plan: reputation tools, sub-accounts, custom app address, text costs.
2. Start A2P 10DLC text registration in HighLevel (it takes the longest).
3. Put llegapr.com on Cloudflare and deploy.
4. Give LlegaPR its own contact: a calendar or number for the home page button.
5. Build review count and star rating tracking (Google Places API key).
6. Design the counter stand and the Postal Llega (NFC + QR); get print and chip quotes and mail one test card.
7. Pilot with 2 or 3 businesses (Estable clients first), free or discounted, for real numbers.
8. Fix prices from the pilot's real cost per business.

## Open questions

- Its own HighLevel account, or Estable Studio's? Its own is cleaner for billing and branding.
- Opt-in wording for texts from LlegaPR: have a lawyer check it, and confirm with HighLevel that one LlegaPR texting registration can cover messages that name many businesses.
- Does a business get its customers' phone numbers, or does LlegaPR keep the list?
- Check in HighLevel: custom menu links in sub-accounts (for the scans page), and how the Reviews reporting looks in Spanish.
- If review-request texts go out from one central LlegaPR account, the business's own Reviews area won't count the requests sent. Acceptable, or send from each sub-account?
- Google only at first, or Facebook too?
- When a business cancels: suggested, the review link keeps working; the report and replies stop.
- Legal entity, bank account and taxes for the new business.
