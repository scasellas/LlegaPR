# ReviewsPR: project brief

Everything decided about ReviewsPR as of 2026-12-10, written to start it as its own project. Copy this file and the code in this folder to the new project; nothing here depends on anything outside it.

## In one line

**ReviewsPR gets a business more Google reviews, and makes sure each one gets a reply.**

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
| ~~Name LlegaPR, domain llegapr.com.~~ llegapr.com was never registered (registry check 2026-12-11). | 2026-12-10 |
| **Renamed to ReviewsPR.** The owner bought **reviewspr.com**; Instagram and Facebook @reviewspr looked free (TikTok @reviewspr is taken by an unused account). Products follow the brand: Stand ReviewsPR, Postal ReviewsPR, Plan ReviewsPR. QR line is now "Escanea y reseña." The logo keeps the refined tap pin; the wordmark is "Reviews" bold + "PR" italic. Risk: a local seller already uses @nfc_reviewspr on Instagram, so the name can be confused with theirs (see docs/marca/competencia.md). The repository keeps its old name. | 2026-12-11 |
| A **review tool for any business** in Puerto Rico. | 2026-12-10 |
| **Its own business**, separate from Estable Studio (same owner). | 2026-12-10 |
| Messages to customers and owners are **text (SMS) only**. No WhatsApp. | 2026-12-10 |
| Owners never get the full HighLevel. | 2026-12-10 |
| **The funnel is product-only:** Stand ReviewsPR, $57 with shipping (raised from $37, then $47: see the profit check and market research in docs/embudo-taptag.md), printed and shipped by Tap Tag, with one order bump (second stand $37) and one upsell (3 stickers $49, downsell 1 sticker $19). Hook, Story, Offer. Not "free + inflated shipping". See docs/embudo-taptag.md. | 2026-12-10 |
| ~~**No follow-up emails to stand buyers.**~~ Amended 2026-12-11: one marketing email is allowed, see the referral row below. Review counts stay internal, used to check guarantee claims. | 2026-12-10 |
| **Panel sign-up page at reviewspr.com/panel** (`suscribir.js`, 2026-12-11): for owners who said no at checkout, linked from the +7 email. Same terms as the upsell: $29, "se cobra hoy y luego cada mes, hasta que lo canceles" next to the button, cancel with the receipt link, no free trial, nothing pre-checked, separate from the stand guarantee. The button goes to a HighLevel order form (`PANEL_PEDIDO`, empty until it exists: the page then shows "Demo · el botón todavía no cobra"). After paying, HighLevel sends the owner to /panel/registro. Not linked from the home page. | 2026-12-11 |
| **Email sequences (2026-12-11), replacing "one email after delivery":** 9 emails, copy in `docs/embudo/correos.html`. Before delivery: Day 0 receipt with the link and a ready WhatsApp message; Day 1–2 tracking; Day 4 where to put the stand (only if not delivered); Day 10 "still on the way" (only if not delivered). After USPS marks delivered: delivery day (place and test it, guarantee starts); +3 make staff use it; +7 reply to every review (one line offering the panel to non-subscribers, linking to reviewspr.com/panel); +15 refund offer, referral link, P.D. Estable; +45 asks for a short video, nothing in return (moved from +15 on 2026-12-12 so the owner has real results to tell). Order emails: receipt, tracking, still on the way, delivered. The other five are marketing, with an unsubscribe link. No texts, no incentives for reviews, no asking only happy customers. To build: the Worker reads USPS status and tells HighLevel. | 2026-12-11 |
| ~~**One email after delivery, sent once, 15 days after tracking says "delivered"**~~ Now the last of the post-delivery sequence (row above); content unchanged. (after the guarantee window). In order: the refund offer if no review arrived; the buyer's own referral link (reviewspr.com/?r=code), **~~$15~~ $8 per new business that buys through it (changed 2026-12-12), paid after that order's 14 days**, with a ready disclosure line («Me pagan $8 si compras con mi enlace»); and **a request for a short video testimonial**, good or bad, with nothing given in return (the 2 free panel months were removed 2026-12-12 while the panel is on hold). Unsubscribe link. The commission is a starting value, adjustable. | 2026-12-11 |
| **Stands are programmed with the business's direct Google review link**, not a reviewspr.com redirect. Nothing on the counter depends on our site staying up. Trade-off accepted: no tap counts, and a broken link means a replacement stand, not a server fix. | 2026-12-10 |
| ~~**Every stand ships in Tap Tag's custom box (+$8 per order).**~~ **Dropped 2026-12-11: no custom box,** Tap Tag's standard packaging. Shipping to Puerto Rico confirmed at $8.95 per order. At $57 with the current stack that leaves about **$25 per buyer before ads** (was $17 with the box). | 2026-12-10 |
| **Tap Tag's default Google design on the stand and stickers, no artwork of ours.** Same products the cost model used ($20.97 stand, $11.87 sticky tag), so profit is unchanged. The printed text is Tap Tag's: ask if it comes in Spanish; don't promise Spanish text on the stand until then. | 2026-12-11 |
| **Price raised to $57** after the market research: plain stands sell for $17–50, review software for $75+ a month. $57 earns more than $47 unless it cuts sales by more than 39%. Fallback: $47 if conversion falls by more than a third in the first 30–50 sales. | 2026-12-10 |
| ~~Offer stack rebuilt (2026-12-11) with Perfil ReviewsPR $47, the $127 sticker pack and Doble o Nada on the thank-you page.~~ Replaced the same day: the owner found it confusing. | 2026-12-11 |
| **Offer stack simplified (2026-12-11):** one bump, **second Stand ReviewsPR $37** (same box); one upsell, **3 stickers for the tables $49**, downsell **1 sticker $19**; nothing sold on the thank-you page. Perfil ReviewsPR and the 10-sticker pack dropped; Doble o Nada stays on its own page, not offered to stand buyers for now. About $25 per buyer before ads (with $8.95 shipping, no custom box). | 2026-12-11 |
| ~~**The 7 words are «¿Nos dejas tu reseña? Es aquí mismo.»**~~ Dropped 2026-12-11: we don't have "Las 7 palabras" as a thing. Removed from the thank-you page, the emails, the ads (the 7-words ad is gone, 6 ads now) and the map. What stays is Google's rule, as one line on the thank-you page: ask everyone the same way, never for discounts or gifts. | 2026-12-10 |
| ~~Bonuses made with Entrepedia: Las 7 Palabras and Las 50 Respuestas Salvavidas (PDF and Word).~~ Dropped 2026-12-11, files deleted (still in git history). | 2026-12-10 |
| **Physical products only.** No PDFs or digital bonuses: the stand, the second stand, and the stickers are the whole offer. (The 7-word phrase was dropped too, 2026-12-11.) | 2026-12-11 |
| **Ads at $20/day, not $10; stop line $30 per sale** (2026-12-11, from the economics calculator `docs/embudo/numeros.html`). At $10/day the HighLevel bill takes most of the margin. Each buyer leaves about $25 with the bump and stickers (no custom box), about $50 over 24 months with the panel at 10% take. Base case ($20/day, $22 a sale): break-even about month 6, lowest point about −$200. Review after 30–50 sales: over $30 per sale, stop and fix the ads; under 5% panel take, fix the panel page. Keep about $1,500 aside. Funnel map ladder now ends at the panel: Estable Studio and the Doble o Nada note were removed. | 2026-12-11 |
| **The home page is the sales page.** `docs/embudo/kit.html` was retired (in git history); ads and the funnel map point to reviewspr.com. The per-ad headlines (`?a=`) went with it. | 2026-12-11 |
| **Review panel becomes an upsell (replaces "free with the stand" the same day):** second one-click offer after the stickers, `docs/embudo/oto-panel.html`: **Panel ReviewsPR, $29/month**, cancel anytime from a link in the receipt, no free trial, no pre-checked box, price and "cada mes hasta que lo canceles" next to the button. Google and Facebook only until Yelp/TripAdvisor are confirmed. Runs on one HighLevel sub-account per subscriber (Unlimited plan pays off at about 7 subscribers). AI reply drafts; 1–3 stars always wait for the owner, auto-publishing 4–5 stars is off until the owner turns it on. Separate from the stand's 14-day guarantee. The thank-you page shows the panel login only to subscribers (`?panel=1`). | 2026-12-11 |
| **The panel is just the login area (2026-12-11):** no review aggregator of our own. Each subscriber's GHL sub-account already gathers Google and Facebook reviews and handles replies; reviewspr.com/panel/entrar (`entrar.js`) is the door to it, on our branded address (`app.reviewspr.com`, set `PANEL_ENTRAR`). Owners start at step 2 of "How owners get in". Point of sale review requests (ATH Móvil, Linga, Clover, Placetopay) wait until the panel is live. | 2026-12-11 |
| **Panel on hold; sell the stand first (2026-12-11):** the panel is out of the funnel (stickers go straight to Gracias, the week-one email no longer offers it). Our account is a GHL sub-account, which cannot create sub-accounts for clients. Options for later, in `docs/ghl-panel.md`: own panel (needs Google Business Profile API approval and a ReviewsPR profile verified 60+ days) or a GHL agency account ($97 Starter, 3 clients). When it is ready, announce it by email to buyers who have not unsubscribed. The code (`suscribir.js`, `entrar.js`, `/panel` routes) stays, unlinked. | 2026-12-11 |
| **Funnel B test: $27 sticker front end (2026-12-11):** Tap Tag Review Sticky Tag at $27 with shipping included, counter stand as a $37 bump, same upsell and downsell. Landing at `/sticker` (`sticker.js`) shows the price; the homepage (funnel A, $57 stand) still does not. Guarantee in B refunds the whole order. Same ad budget on both; after 20–30 sales each keep the one with more money per ad dollar. GHL products and the `reviewspr__stands` field are created; pages and workflow per `docs/embudo-ghl.md` «Embudo B». | 2026-12-11 |
| **Review panel, free with the stand (superseded, see above):** buyers sign up at `reviewspr.com/panel/registro` (linked from the thank-you page, no emails) with their order number and see Google, Facebook, Yelp and TripAdvisor reviews in one page. Google and Facebook through the owner's own account (all reviews, replies from the panel; needs Google and Meta approval); Yelp and TripAdvisor only show what their APIs allow (rating, total, latest 3 or 5) with a link to the rest. Never scraped. Demo only so far; **not mentioned on the home page until it works with real data.** | 2026-12-11 |
| **Second stand bump at $29 (was $37), "en vez de $37"; door sticker stays as a second bump at $19 (2026-12-12).** Same $20.97 Tap Tag cost, same box: $7.09 margin each. Price barely moves profit ($0.58–1.19 per buyer from $25 to $37); $29 is a real discount off our own price and puts two stands on more counters. Change the price in GHL by hand. See `docs/economia-stand-37.md`. | 2026-12-12 |
| **At $37 the stop line for ads is about $13 a sale, not $30 (2026-12-12).** Net per buyer before ads ≈ $13.11 since the door-sign stack (stand, second stand, door sign, 7% refunds). HighLevel costs us nothing, so it is left out of the math. Over $13 after 30 sales: stop and fix. Levers if ads cost more: price $42–47, our own fulfillment, affiliates. Take rates are guesses until real orders. | 2026-12-12 |
| **Downsell is now 2 stickers for $35, not 1 for $19 (2026-12-12).** One sticker at $19 is the door-sticker bump again, so a buyer who took the bump was offered the same thing twice. Ladder: 1 for $19 (bump), 2 for $35 (downsell), 3 for $49 (upsell). Net per buyer ≈ $14.51. Create the product «Stickers ReviewsPR (2)» at $35 in the payment system and set `reviewspr__stickers` = 2 for it. The Day 0 email now says the stand ships the next business day, not «mañana». | 2026-12-12 |
| **Members area in the funnel (2026-12-12):** the buyer's account page (`cuenta.js`, reviewspr.com/cuenta/<negocio>/<firma>) shows their stand's uses: today, 7 days, 30 days, all time, and the last 8 weeks. A use is any open of their link (chip, QR or the WhatsApp message), not a review. The link goes out in 4 emails as `{cuenta}`: «Tu stand salió» (first time), «Llegó», +3 and +7; the emails never state counts themselves. To do: create the HighLevel field `reviewspr__cuenta` and map `cuenta` from the shipping webhook. The stand now depends on reviewspr.com being up. Shown as step 7 of the walkthrough, with sample numbers labeled as such. | 2026-12-12 |
| **Metrics page for each client (2026-12-12):** `reviewspr.com/cuenta/<negocio>/<firma>/metricas`, linked from the account page («Ver todos mis números»). Same signed link as the account, read only, real data from D1: uses in the last 30 days against the 30 before, today and the last 7 days, uses per day, towns, busiest day and hour (Puerto Rico time), phone type. It is `panel.js` in its client version (`datos.cuenta`): it says «usos», and it does not split scanned from typed, because the stand carries one link. No review counts or stars: those stay internal. Checked locally with sample data, not yet with a real order. | 2026-12-12 |
| **Offer stack simplified again (2026-12-12): stand $37 → one bump (second stand $29) → one one-click offer (door sign $29, Tap Tag Window Review Sticker) → Gracias.** The $19 sticker bump, the 3 stickers $49 and the 2-sticker downsell are gone (replaces the two rows above). Net per buyer ≈ $13.11 (was $14.51 with the stickers), so the ads stop line is about $13 a sale. To do: create «Letrero de Puerta ReviewsPR» $29 and the contact field `reviewspr__letrero`; set `SKU_LETRERO`; order one door sign in test mode (size, Spanish text, tap through glass, a real photo). `pedidos.js` takes `letrero`. | 2026-12-12 |
| **Door sign dropped (2026-12-22): stand $37 → one bump (second stand $29) → Gracias.** (Same day, the slot after paying went to Perfil Al Día: see the next row.) Tap Tag only ships the Window Review Sticker with Tap Tag branding, so there is no offer after paying (replaces the door-sign parts of the two rows above). Net per buyer ≈ $12.39 (was $13.11), so the ads stop line is about $12 a sale. `pedidos.js` no longer reads `letrero` and `SKU_LETRERO` is gone; the upsell page `docs/embudo/oto.html` is deleted and the terms no longer list the sign. To do in HighLevel: take the Letrero step out of the funnel (pay → Gracias), remove the Letrero branch of «Pedido: extras», drop `letrero` from the webhook body, archive the product. | 2026-12-22 |
| **One-click offer after paying: Perfil Al Día · ReviewsPR × Estable Studio, $79 + IVU (2026-12-22).** Stand $37 → bump second stand $29 → Perfil Al Día → Gracias. Estable Studio (same owner) puts the buyer's Google profile in order, where the stand's reviews land; ReviewsPR charges it (REVIEWSPR on the statement, receipt line explains it). Own guarantee: full refund if Google won't give access; the 14-day guarantee doesn't cover it. Privacy page says buying it shares their details with Estable. 60–90 min each, cap 5 a week; at a guessed 1 in 15, +$5.08 a buyer ($17.47 net), but the ads stop line stays at about $12 until 30 sales show the take rate. Name written as a proprietary system (owner's call, same day): **Perfil Al Día**, with ™ only where it stands as a mark (offer heading, guide label, Gracias heading, terms heading, email labels, the HighLevel product name); plain «al día» in sentences («pon mi perfil al día») stays lowercase. Buyers are not told Estable has the same owner (owner's call, same day): every buyer-facing text calls it the studio that does Perfil Al Día / that works with ReviewsPR, and the privacy page still names Estable as a recipient. Leads to Estable's Launch with the $79 credited, via the +15 P.D. to buyers who ticked the Estable box (the P.D. now offers Launch, not the profile). HighLevel product `6b2ac0bf5624e1557ef47b12`, price `6b2ac0e9a764e9e113462c59`; funnel step and workflow by hand (`docs/embudo-ghl.md`). Page: `docs/embudo/oto.html`. | 2026-12-22 |
| **Affiliate program (proposal, 2026-12-12):** stand owners $8 per sale (replaces the planned $15, which loses money at $37); socios (POS installers, accountants, web/social managers, merchant associations) 20% of the order's products. Paid monthly from $25 after delivery + 14 days, not on refunds, first order of a new business, one commission per order, disclosure required, no review incentives. Homepage keeps `?am_id=` / `?r=` for 30 days and passes it to checkout. Details: `docs/economia-stand-37.md`. | 2026-12-12 |
| **Separate brands, one bridge to Estable Studio (2026-12-21).** ReviewsPR stays its own business and funnel. The only link: an unticked checkout box for offers from Estable Studio; buyers who tick it get one P.D. in the Delivery + 15 email, about Estable's Profile fix (their Google profile, where the new reviews land). It replaces the old «¿Tienes página web?» P.D., which went to everyone. Checkout line, privacy page (sections 4 and 5) and email updated; HighLevel form and workflow not yet. Past buyers never get it. Review after 30–50 sales. See `docs/embudo-ghl.md`, «Bridge to Estable Studio». | 2026-12-21 |
| **The price shows only at checkout.** Ads and the sales page never name it; the first place the buyer sees $57 is the order form. Copy says "un solo pago, envío incluido" and "te devolvemos tu dinero" instead. | 2026-12-10 |
| **No texts at the top of the funnel.** Kit buyers get email only; texts are for paying clients (and their customers) who opted in. | 2026-12-10 |
| **Ad tracking stays an Estable Studio service**, built on reviewspr.com links. Every printed code shows ReviewsPR.com: free promotion for ReviewsPR. | 2026-12-10 |
| The home page at reviewspr.com **sells the review service**, with a small "Hecho por Estable Studio" credit. | 2026-12-10 |
| ReviewsPR has **its own brand**: colours, type and logo (see Brand and copy). | 2026-12-10 |
| **AI answers reviews.** Suggested: 4–5 stars publish on their own; 1–3 stars wait for the owner's OK. | 2026-12-10 |
| **Customers opt in to ReviewsPR**, not to each business. One opt-in covers every ReviewsPR business they visit; texts come from ReviewsPR's number. Review requests go only for businesses the person actually visited. | 2026-12-10 |
| **Owners can log in** from the start: a trimmed, ReviewsPR-branded HighLevel with only Reviews switched on. Scan numbers appear inside it as a menu link to a small ReviewsPR page. Own dashboard only later. | 2026-12-10 |

## The product

### 1. Ask
- **Counter stand** (acrylic) and table or bag cards with a QR: "Escanea y déjanos tu reseña."
- **Postal ReviewsPR**: a mailed 5×7 postcard that folds into a counter tent, with an NFC chip ("Toca aquí", link ends in `?nfc`) and the QR beside it (`?qr`). Taps, scans and typed visits are counted apart (`via`: nfc, qr, escrito).
- The QR opens `reviewspr.com/<business>/resena`, which goes straight to the business's Google "write a review" box.
- **A text after each sale**, sent through HighLevel, with the same link. Draft (trim before use, see texting costs):
  > Gracias por visitar Café del Pueblo. ¿Nos dejas una reseña? reviewspr.com/cafe/resena Responde STOP para no recibir más.

### 2. Watch
- The owner gets a text for each new review (Google and Facebook), through HighLevel's reputation tools and the official platform connections.

### 3. Reply
- A drafted reply for each review is texted to the owner, who approves it by replying "SÍ" or with a link.
- Not verified: whether HighLevel can publish a reply from an SMS "SÍ". If not, approval goes through a link.

### 4. Report
- Monthly, by text with a link: scans per stand or code, new reviews, star rating, top cities.
- Scans come from ReviewsPR's own database (built). Review count and star rating need Google's data (Places or Business Profile API): **not built yet**.

## Rules that cannot be broken

1. **Ask every customer the same way.** No "happy customers to Google, unhappy ones to a private form" (review gating). Google forbids it, and so does the FTC's 2024 rule on reviews.
2. **No rewards for reviews.** No discount or gift in exchange for one.
3. **No fake or moved reviews.** Never re-post a review on another platform as a review.
4. **Yelp:** as far as we know, Yelp tells businesses not to ask for reviews. Track Yelp, never ask for Yelp reviews. Verify before launch.
5. **Texts need consent.** Only customers who gave their number and agreed to texts from ReviewsPR. One STOP stops all texts from ReviewsPR. Every text includes "Responde STOP". US telemarketing law (TCPA) applies in Puerto Rico.
6. **Register texting with the carriers (A2P 10DLC)** before sending. It is done once inside HighLevel, has small fees and can take days to weeks. Unregistered texts get blocked.
7. **Privacy:** a visit stores only link, time, city, device and scanned-or-typed. No IP addresses, no names.

The home page states rules 1, 2 and 5 to customers as selling points ("Reseñas reales, hechas bien").

## How owners get in

| Step | When | How |
|---|---|---|
| 1. **No login** | First ~10 businesses | Everything by text: new-review alerts, reply approvals, monthly summary with a link. Runs on HighLevel automations. |
| 2. **Trimmed HighLevel, branded** | When an owner asks for a login | One HighLevel sub-account per business. The owner's user has only **Reviews** (maybe reporting) switched on, language Spanish, on our own address (e.g. `app.reviewspr.com`) with the ReviewsPR logo. |
| 3. **Own dashboard** | Only with dozens of paying businesses | A login on reviewspr.com, connected straight to Google's Business Profile API. Needs Google's approval for API access; weeks to months of work. |

Checked in HighLevel's API (read only): sub-account users have per-feature switches (`reviewsEnabled`, `conversationsEnabled`, `contactsEnabled` and others) and a `platformLanguage` that can be `es`. HighLevel's public API does **not** expose Google reviews, so step 3 cannot be built on top of HighLevel.

Not checked: whether the HighLevel plan includes the reputation tools, unlimited sub-accounts and a custom app address, and what texts cost.

## Relationship with Estable Studio

- **Separate business:** businesses sign up with and pay ReviewsPR.
- **Ad tracking is Estable's.** Estable sells and bills it (e.g. to the ad seller Christian, Concepta Advertising Group); ReviewsPR provides the links (`reviewspr.com/<client>/bb1` and so on). No fee between them while both have the same owner. Write one down if either business takes on a partner or is sold.
- **Free promotion:** every billboard, newspaper ad and radio spot with a tracking code shows or says "ReviewsPR.com/…". People who type just `reviewspr.com` land on the home page, which sells the review service.
- **Referrals both ways:** Estable sends its clients to ReviewsPR; ReviewsPR sends businesses with weak websites to Estable. Fees not set. **How (2026-12-11):** a P.D. in the one email 15 days after delivery: «¿Tienes página web?», says Estable has the same owner, reply «web» to hear back. No price, no follow-up email. Not on the home page, the upsells or the thank-you page.
- **Credit:** the home page footer says "Hecho por Estable Studio".

## Brand and copy

- Write the domain as **ReviewsPR.com** in print.
- Tagline: **«Que Google lo sepa.»** (2026-12-11). Print line on the stand: **«Acerca tu celular o escanea. Deja tu reseña.»** Under a QR on its own: **"Escanea y reseña."** Full framework: `docs/marca/mensajes.md`.
- Home page headline: **"Más reseñas en Google, *sin tener que pedirlas tú.*"** Button: **"Quiero más reseñas"**.
- **Its own brand** (decided 2026-12-10), no longer Estable Studio's look:
  - Colours: flamboyán `#FF4A1C` (main), tinta `#14110F`, sal `#F4EFE6` (background), sol `#FFC400` (stars), white.
  - Type: Bricolage Grotesque for everything (headlines and text; emphasis is colour, never a second typeface), DM Mono for small labels.
  - Logo: a map pin with tap waves inside, next to "Reviews" in bold and "PR" in italic. It is drawn in `sticker.js` (`PIN`); full files in `docs/marca/logo/`.

Link naming: business short name, then the use.

    reviewspr.com/cafe/resena   Google review box             (main product)
    reviewspr.com/cafe/mapa     Google Maps directions
    reviewspr.com/cafe/wa       opens the business's own WhatsApp chat (a link, not a message ReviewsPR sends)
    reviewspr.com/cafe/bb1      business website, counted as billboard 1 (Estable's ad tracking)

## Pricing (suggestions, not decided)

**Proposed offer (2026-12-10): "Doble o Nada".** Full reasoning in `docs/oferta.md`, Full funnel drafts in `docs/embudo/` (start at `index.html`); service page `docs/oferta.html`. Replaces the old $99 setup + $29/month.

| Item | Proposal |
|---|---|
| Setup, visit, counter stand | $0 |
| Guarantee | No payment until day 60, and only if new Google reviews doubled vs. the 60 days before (minimum 10, provisional until the pilot) |
| Plan ReviewsPR (Pide · Contesta · Sube) | $49/month, month to month |
| Founding price, first 20 businesses | $39/month, locked 12 months |
| Extra stand / 10 table cards / second location | $35 / $25 / $29 a month |
| **Front door (Miles' RAS): Kit ReviewsPR**, 2 mailed NFC + QR postcards (fold into a counter tent) + the link on the thank-you page and by email + "Las 7 palabras" + Reto 7 días + weekly tap/scan email. **No texts to kit buyers**; texting starts only in the paid service | $17 with shipping, bumps $9 (50 Respuestas) and $19 (Paquete Mesas: 6 more postcards), OTO $97 Perfil ReviewsPR (downsell $27 guide) |

Pilot first: 2 businesses free on HighLevel Starter ($97) to get real before/after numbers, then the founding 20 on Unlimited.

### Cost per business (prices checked 2026-12-10 on HighLevel's site and help pages)

| Cost | Price | Fixed or per business |
|---|---|---|
| HighLevel Agency Unlimited (unlimited sub-accounts) | $297/month | Fixed |
| HighLevel Starter (few sub-accounts; enough for a 2-business pilot if still capped at 3) | $97/month | Fixed |
| Texting registration (A2P 10DLC), one for ReviewsPR | about $64 once + about $10.50/month | Fixed |
| ReviewsPR's text number | about $1–2/month | Fixed |
| Texts | about $0.008 per segment plus carrier fees, about $0.012 all-in | Per business |
| AI review replies (Reviews AI) | $0.01 per reply sent | Per business |
| Cloudflare (links, database, dashboards) | free tier | Fixed |
| Counter stand | about $20–30 printed, once (estimate, get a quote) | Per business, once |
| Postal ReviewsPR (kit: 2 NFC postcards mailed in one envelope) | about $2.00–2.50 all in: NTAG213 chip $0.08–0.22, print $0.15–0.40, envelope ~$0.07, letter postage $0.78 metered | Per kit, once |

Example business: 300 review-request texts a month at 2 segments, 40 owner alerts, 40 AI replies: about $8.50/month. With QR stand only, no texts: under $1/month.

Fixed costs of about $310/month spread over the businesses: 5 → $62 each, 10 → $31, 20 → $16, 50 → $6. At $29/month per business, ReviewsPR covers its costs at about 15 businesses on the Unlimited plan; at $49, about 8.

Before fixing prices, add up the cost per business: HighLevel sub-account, texts (any accented letter cuts a billed text from 160 characters to 70), Google API lookups, stand printing.

## Who buys

- Any local business where the customer stands at the counter: restaurants, cafés, salons, barbers, auto shops.
- First targets: Estable Studio's clients, and businesses Christian's ad sales already reach.
- Edge over Birdeye, Podium and HighLevel's own review tools: local, Spanish-first, done for the owner, with a physical stand.

## What is built

| File | What it does |
|---|---|
| `worker.js` | Cloudflare Worker. `reviewspr.com/<business>[/<use>]` looks up the link, records the visit, forwards with campaign tags; passes the visitor's own tags through (e.g. an affiliate id). Expired links go to a fallback page. Bots and link previews are not counted. Unknown links get the home page with "Este enlace no existe o ya terminó." `robots.txt` lets search engines index only the home page. |
| `sticker.js` | The home page: the sales page for the stand, with the hook, the problem, the three steps, what you get with the price, the guarantee, who it is for, questions and the closing. `CON_FORMULARIO` turns the order form on (off since 2026-12-12: the page says orders open soon). With `aviso` it is also the page for links that do not exist. The older page built around the 3D stand (`home.js`, `vitrina.js`, at `/stand`) was removed on 2026-12-12; `/stand` now forwards to the home page, and so does `/sticker` (the same page under a second address, removed the same day). |
| `panel.js` | The owner's scans page: visits per day, per link, cities, phone, and when people scan. Demo with sample data at `reviewspr.com/panel/demo`. Each client's real numbers are at `reviewspr.com/cuenta/<negocio>/<firma>/metricas`, behind the signed account link (`cuenta.js`). |
| `registro.js` | Sign-up for the review panel (demo at `reviewspr.com/panel/registro`): business, email, order number, then connect Google, Facebook, Yelp, TripAdvisor. Creates nothing yet. |
| `suscribir.js` | Panel sign-up and payment page at `reviewspr.com/panel`: what it includes, an example review with its suggested reply, $29 a month with the subscription terms, FAQs. The button goes to the HighLevel order form once `PANEL_PEDIDO` is set; until then it is marked as a demo. |
| `entrar.js` | Panel login page at `reviewspr.com/panel/entrar`: one button to the owner's branded HighLevel login (`PANEL_ENTRAR`), plus help for first time, lost password, the LeadConnector phone app, and a link to subscribe. Marked as a demo until `PANEL_ENTRAR` is set. The thank-you page's "Entrar a mi panel" points here. |
| `pedidos.js` | Orders to Tap Tag. `POST /api/pedidos` takes HighLevel's finished-order webhook and sends one Tap Tag order (Tap Tag's standard Google-design stand + sticky tags, no artwork, direct Google review link, ship to PR). `POST /api/taptag` takes Tap Tag's signed webhooks, saves stage and tracking in D1 `pedidos`, and forwards `order.shipped` to HighLevel for the tracking email. Test mode until `TAPTAG_PRUEBA = "0"`. `scripts/taptag.js` checks catalog, deposit, PR shipping. |
| `entregas.js` | Delivery tracking. USPS's API only serves the label owner (Tap Tag), so each tracking number gets an EasyPost tracker ($0.03). `POST /api/easypost` takes EasyPost's signed webhook and confirms with EasyPost; the daily cron is the backup. On delivery: saves the date, starts the 15-day review count for the guarantee, and tells HighLevel (`HIGHLEVEL_ENTREGA_URL`) to start the delivery emails. |
| `resenas.js` | The owner's reviews page, demo only (sample data at `reviewspr.com/panel/demo/resenas`): star rating, new reviews per month, AI replies waiting for the owner's OK (1–3 stars), recent reviews with the reply that went out. Real reviews need HighLevel's or Google's data behind it. |
| `schema.sql` | Cloudflare D1 tables: `links` and `visits`. |
| `scripts/nuevo.js` | Makes a link and its print-ready QR (SVG, captioned "ReviewsPR.com/cafe/resena · Escanea y reseña."). Shortcuts: `--resena <Place ID>`, `--mapa <Place ID>`, `--wa <phone>`. |
| `reporte.sql` | Monthly report queries: visits per link, per week, top cities, device. |
| `reviewspr.test.js` | `npm test`: five tests run the worker against the real schema in local SQLite. All pass. |
| `README.md` | Setup and how to add a link. |
| `capturas/` | Screenshots of the home page, desktop and phone. |

## Not live yet: setup

1. Free Cloudflare account; add reviewspr.com; change the nameservers at the registrar.
2. In the project folder: `npm install`, `npx wrangler login`, `npx wrangler d1 create reviewspr`, then paste the id into `wrangler.toml`.
3. `npx wrangler d1 execute reviewspr --remote --file schema.sql`, then `npx wrangler deploy`.
4. Make a test link, scan it with a phone, and check the visit was recorded.

## Next steps

1. Check the HighLevel plan: reputation tools, sub-accounts, custom app address, text costs.
2. Start A2P 10DLC text registration in HighLevel (it takes the longest).
3. Put reviewspr.com on Cloudflare and deploy.
4. Give ReviewsPR its own contact: a calendar or number for the home page button.
5. Build review count and star rating tracking (Google Places API key).
6. Design the counter stand and the Postal ReviewsPR (NFC + QR); get print and chip quotes and mail one test card.
7. Pilot with 2 or 3 businesses (Estable clients first), free or discounted, for real numbers.
8. Fix prices from the pilot's real cost per business.

## Open questions

- Its own HighLevel account, or Estable Studio's? Its own is cleaner for billing and branding.
- Opt-in wording for texts from ReviewsPR: have a lawyer check it, and confirm with HighLevel that one ReviewsPR texting registration can cover messages that name many businesses.
- Does a business get its customers' phone numbers, or does ReviewsPR keep the list?
- Check in HighLevel: custom menu links in sub-accounts (for the scans page), and how the Reviews reporting looks in Spanish.
- If review-request texts go out from one central ReviewsPR account, the business's own Reviews area won't count the requests sent. Acceptable, or send from each sub-account?
- Google only at first, or Facebook too?
- When a business cancels: suggested, the review link keeps working; the report and replies stop.
- Legal entity, bank account and taxes for the new business.
