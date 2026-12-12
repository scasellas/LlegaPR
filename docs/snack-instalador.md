# Embudo C: Instalador de Reseñas en 15 Minutos ($17)

> **Parked (2026-12-12):** sell the stand first (funnels A and B). Revisit only if 20–30 real sales show the stand can't pay for its ads. Draft workbook: `docs/instalador/manuscrito.md`.

A digital front end that feeds the Stand ReviewsPR (proposed 2026-12-12, not built). It reverses the 2026-12-11 decision «physical products only» for this funnel only: funnels A ($57 stand) and B ($27 sticker) stay as they are. Run it as a third test with the same ad budget and the same stop rule (money per ad dollar after 20–30 sales).

Why digital now: `docs/embudo-taptag.md` shows physical add-ons make $5–15 each, "only digital add-ons are nearly pure margin", and `docs/funnel-review.md` flagged the missing digital OTO. Here the low-cost thing is the entry point, and the stand becomes the upgrade for buyers who already use the system.

The rules still hold everywhere in this product: ask every customer the same way (no review gating), no discounts or gifts for reviews, no fake or moved reviews, never ask for Yelp reviews, and no texts to the owner's customers without their consent.

---

## The offer in one line

**«Instala tu sistema de reseñas en 15 minutos: tu enlace directo de Google, tu QR en el mostrador y la frase que tu equipo le dice a cada cliente. Hoy mismo empiezas a pedir reseñas.»**

| | |
|---|---|
| Name | **Instalador de Reseñas en 15 Minutos** (Instalador ReviewsPR) |
| Price | **$17**, one payment, digital, instant access |
| Promise | By the end of 15 minutes, every customer who pays is asked for a review, with a link that opens Google's review box in one tap |
| Measurable outcome | A working direct review link, a printed QR on the counter, the link in 4 places the customer already looks, and a day-0 review count to compare against |
| Guarantee | 14 days: if no new review arrives after you install it, we refund the $17. Same spirit as the stand's guarantee |
| Format | 6 short videos (2–3 min each) + 1 fill-in workbook (PDF) + printable QR card + tracker sheet, on one access page |

### Why it sells
- The pain is already proven by the ads for funnels A and B: «El de al lado tiene 212 reseñas. Tú tienes 23.»
- $17 is an impulse price. Below the $17–50 that plain stands cost on Amazon, so it doesn't compete with them: it's the system, not hardware.
- The result can be checked the same day (scan the QR, the review box opens) and counted in a week.
- Spanish-first and Puerto Rico–specific (ATH Móvil, Clover, local businesses), which the English tools don't do.

---

## Step 6: the 6 pillars

Each pillar is one video and one page of the workbook. The whole install takes about 15 minutes; pillars 4–6 are short habits the owner keeps after.

### Pillar 1 · Setup: your direct review link (3 min)

**Focus.** One link that opens Google's "write a review" box straight away, with no searching. This is what removes the 6 steps that make people say «sí, ahorita» and never do it.

**15-minute action.** Get the link and test it on a phone.

**How to.**
1. Open the Google Maps app (or google.com/business) signed in as the business owner.
2. Go to your Business Profile → **Pedir reseñas** (Ask for reviews) → **Copiar enlace**. That gives a short `g.page/r/...` link.
3. If you don't manage the profile yet: search your business on Google, copy the Place ID from our search box on the access page, and use `https://search.google.com/local/writereview?placeid=<PLACE ID>`. (The access page can use the same Places search as the order form, `/api/negocios`, so the buyer just picks the business and gets the link.)
4. Paste it in the workbook. Open it on your phone in a private window: the review box with stars should appear.

**Templates/tools.** Workbook page 1 (link box, profile checklist); access-page link finder.

**Success metric.** The link opens the review box on a phone that isn't signed in as the owner. ✅ / ❌

### Pillar 2 · Installation: QR on the counter + the link in 4 places (5 min)

**Focus.** Put the link where every customer already looks, at the moment they pay.

**15-minute action.** Print the QR card, place it, and paste the link in 4 places.

**How to.**
1. Enter the link on the access page → download your QR card (PDF, letter size, 4 cards per page, with «Escanea y reseña» and the business name). Print it, cut it, put one in a cheap acrylic frame or tape it next to the card reader.
2. Placement: at the register, at eye level, next to where they pay. Not behind the owner, not on the door.
3. Paste the link in:
   - **Receipts / invoices** (Clover, Square, ATH Móvil Business notes, the invoice footer)
   - **WhatsApp Business quick reply** `/resena` (only for chats the customer started)
   - **Instagram and Facebook bio**
   - **Email signature**
4. Scan the printed QR with two different phones.

**Templates/tools.** QR card generator (same code as `scripts/nuevo.js`), receipt line «¿Te atendimos bien? Déjanos tu reseña: <enlace>», bio line, signature line.

**Success metric.** 4 of 4 places done; the printed QR opens the review box.

### Pillar 3 · Customization: the line your team says to everyone (3 min)

**Focus.** The script, said the same way to every customer at the end of every sale. That's what Google's and the FTC's rules require, and it is also what works.

**15-minute action.** Choose the line for your type of business, write it on the staff card, and say it out loud three times.

**How to.**
- The base line: **«¿Nos dejas tu reseña en Google? Es aquí mismo, toca o escanea.»** (pointing at the QR)
- When to say it, by business:
  - Restaurant / café: when bringing the check or at the register
  - Salon / barber: when the customer pays, after the final look
  - Auto shop: when handing back the keys
  - Store: when giving the receipt
- If they say «ahorita»: «Claro, también te llega en el recibo.»
- Never: «si te gustó…», «si estás contento…» (that filters who gets asked), and never offer a discount or gift.

**Templates/tools.** Staff card (printable, half page), 6 business-type variants, «lo que nunca decimos» list.

**Success metric.** Every person who works the register can say the line without reading it.

### Pillar 4 · Optimization: count, then reply (2 min + 1 min a day)

**Focus.** Know where you start, and answer every review so Google and future customers see someone is there.

**15-minute action.** Write down today's total reviews and star rating (day 0), and reply to the 3 most recent reviews.

**How to.**
1. Workbook tracker: day 0 total and stars. Same check on day 7, 14 and 30.
2. Reply to every new review within 48 hours. Three base replies:
   - 5 stars: «¡Gracias, [nombre]! Nos alegra que te gustara [lo que mencionó]. Te esperamos pronto.»
   - 3–4 stars: «Gracias por tu reseña, [nombre]. Tomamos nota de [punto], y queremos que la próxima sea de 5.»
   - 1–2 stars: «[Nombre], sentimos que no fue lo que esperabas. Escríbenos a [contacto] para resolverlo.» Short, calm, offline.
3. If the QR gets no scans in a week, move it closer to the card reader.

**Templates/tools.** Tracker sheet (Google Sheet copy), 3 reply templates.

**Success metric.** New reviews per week compared with the weekly average before day 0; 100% of reviews answered.

### Pillar 5 · Automation: ask without anyone remembering (2 min)

**Focus.** The link goes out on its own with every receipt or booking confirmation, so the ask doesn't depend on a busy employee.

**15-minute action.** Turn on the review link in the one system that already sends customers something automatically.

**How to.** Pick the one you use:
- **Clover / Square:** receipt footer or custom message → paste the receipt line.
- **Shopify / Wix:** order-confirmation email → add the line under the order.
- **Booksy / Fresha / Google Calendar bookings:** the confirmation or "after visit" message.
- **Email invoices** (QuickBooks, Wave): invoice footer.

Only systems that already message the customer because they bought or booked. No new text lists: texts to customers need their consent (TCPA).

**Templates/tools.** One-page guide per system (where the setting is, with screenshots); receipt line.

**Success metric.** Test purchase or test booking shows the link.

### Pillar 6 · Scaling: the 5-minute weekly check (keep doing it)

**Focus.** Keep the flow going and spread it as the business grows.

**15-minute action.** Put a 5-minute weekly reminder in the calendar: count, reply, remind the team.

**How to.**
1. Every Monday: new reviews this week, stars, all answered?
2. Remind the team of the line at the shift meeting (asking everyone, not rewarding anyone for reviews).
3. Add a second QR where people wait: tables, the waiting chair, the pick-up counter.
4. When the paper QR wears out or people ignore it: a stand that people just tap (the upsell).

**Templates/tools.** Weekly check card, calendar reminder text, «dónde más poner tu QR» list by business type.

**Success metric.** Review count up every week for 4 weeks; star rating stable or rising.

---

## Step 7: order bumps (checkout)

The owner found two bumps confusing in funnel A (2026-12-11), so **run one bump live** and keep the other two as tests.

| | Bump | Price | Makes it | Why it fits |
|---|---|---|---|---|
| **Live** | **Respondedor de Reseñas con IA**: a ready ChatGPT prompt (or custom GPT) that writes replies in Spanish in the owner's own tone, 1–5 stars, plus the step-by-step plan for a bad review | **$14** | More effective | Pillar 4 asks them to reply to everything; this makes each reply take 30 seconds. Digital, nearly pure margin |
| Test 2 | **Tarjeta Lista**: we make your QR card for you, with your business name, already linked to your review page, ready to print (PDF in your email) | $9 | Easier | Built from the Place ID the order form already captures, with the same code as `scripts/nuevo.js`. Zero labor |
| Test 3 | **Pedido Automático**: setup guides for 12 systems used in PR (Clover, Square, ATH Móvil Business, Shopify, Wix, Booksy, Fresha, QuickBooks…) with screenshots and the exact text | $19 | Faster | Turns Pillar 5 from "find the setting" into "copy, paste, done" |

Bump text (live): «☑ Sí, añade el Respondedor con IA por $14: contesta cada reseña en 30 segundos, en español y con tu estilo.» Not pre-checked.

---

## Step 8: upsells (Solution → Problem → Solution)

### OTO1: Stand ReviewsPR + Perfil de Google Listo, **$77** (one click)

- **Solution they just bought:** the system works, the QR is on the counter.
- **Problem it creates:** paper QRs get ignored, bent and lost; people have to open the camera. And once reviews start arriving, a half-empty Google profile wastes them.
- **Solution:** the **Stand ReviewsPR** (Tap Tag's counter stand, programmed with their direct link, tap or scan, shipped to PR) + **Perfil de Google Listo** (digital: fill-in templates for categories, services, description, photos and Q&A, done in 15 minutes).
- Price logic: the stand alone is $57 on reviewspr.com, the guide alone $27 → $77 together, only on this page. Margin about **$44.55** after Tap Tag ($20.97), shipping ($8.95) and Stripe.
- Ships through the existing Tap Tag webhook (`pedidos.js`); add a GHL product and set the stand count as funnel A does.

**Downsell (if no): Perfil de Google Listo alone, $27.** Digital, about $25.92 net. Not the $19 sticker: as a separate physical order it loses about $2.67 after shipping.

### OTO2: Instalación Hecha Contigo, **$197**

- **Solution they now have:** the system and the stand.
- **Problem:** no time, and not sure the profile, the placement and the replies are right; the owner wants someone to do it with them.
- **Solution:** a 45-minute video call in Spanish. We set up the Business Profile, the review link in their receipt system, the placement, the staff line, and reply with them to their unanswered reviews. Then one 15-minute check-in on day 30 with their before/after numbers.
- Limit: **10 a month** (real capacity, not invented scarcity: say exactly that).
- Bridge: these calls are the natural place to offer the monthly service (Plan ReviewsPR or the panel when it's back) and to refer businesses with weak websites to Estable Studio.

### Funnel map

    Ad → Sales page (reviewspr.com/instalar) → Checkout $17 [+ bump $14]
        → OTO1 Stand + Perfil $77 → (no) Downsell Perfil $27
        → OTO2 Instalación Hecha Contigo $197
        → Gracias (access link, email with the same link)

### Rough numbers per buyer (assumed take rates, check with `docs/embudo/numeros.html`)

| Piece | Take rate | Per buyer |
|---|---|---|
| Front end $17 | 100% | $16.21 |
| Bump $14 | 30% | $3.99 |
| OTO1 $77 (net $44.55) | 12% | $5.35 |
| Downsell $27 | 15% of the rest | $3.42 |
| OTO2 $197 | 3% | $5.73 (plus about 1 hour of work each) |
| Refunds | 7% of $17 | −$1.19 |
| **Total before ads** | | **about $33.50** |

About $25 per buyer in funnel A. The difference depends on take rates nobody has measured yet: treat it as a hypothesis for 20–30 sales, not a result. Stop line: cost per sale above about $30.

---

## Step 9: product outline

### Modules

| # | Module | Video | Workbook page | Download |
|---|---|---|---|---|
| 0 | Bienvenida: qué vas a tener en 15 minutos | 1 min | Checklist on one page | Workbook PDF |
| 1 | Tu enlace directo | 3 min | Link box + test | Link finder |
| 2 | Tu QR y los 4 lugares | 3 min | 4-place checklist | QR cards PDF |
| 3 | La frase para todos | 2 min | Staff card | Staff card PDF |
| 4 | Cuenta y contesta | 2 min | Tracker + 3 replies | Tracker sheet |
| 5 | Que se pida solo | 2 min | System picker | Receipt line |
| 6 | El chequeo del lunes | 2 min | Weekly check | Calendar text |

### Script template for each video

1. **Hook** (10 s): the problem in one sentence. «Si tu cliente tiene que buscarte en Google, no te va a dejar reseña.»
2. **Why** (20 s): one reason, no theory.
3. **Do it now** (1–2 min): screen recording, step by step, at real speed.
4. **Check** (15 s): what they should see when it works.
5. **Next** (5 s): «Pasa al módulo siguiente.»

### Workbook page template

Title · what you'll have at the end · 3–5 numbered steps · fill-in boxes · ✅ check · «si no funciona» (2 common fixes).

### Buyer's checklist

- [ ] My link opens the review box on another phone
- [ ] QR printed and at the register, at eye level
- [ ] Link on receipts, WhatsApp quick reply, Instagram bio, email signature
- [ ] Everyone at the register knows the line
- [ ] Day-0 count written down; 3 latest reviews answered
- [ ] Link turned on in my automatic receipts or bookings
- [ ] Monday reminder in my calendar

### Success tracking

- **Buyer side:** the tracker sheet (reviews and stars on day 0, 7, 14, 30) and the guarantee claim form asks for those same numbers.
- **Our side:** a Place ID is captured at checkout, so `resenasGoogle.js` can record their review count daily, exactly as it does for stand buyers. That gives the real before/after numbers for the ads (with permission, and never invented).

### Delivery

- An access page on reviewspr.com (for example `/instalar/acceso?k=<code>`), built like the other pages in this repo, or a HighLevel membership course. The page is simpler: one link in the receipt email, no login.
- Emails: Day 0 receipt with the access link; Day 1 «¿Ya lo instalaste?»; Day 7 «Cuenta tus reseñas» (with the stand offer for those who didn't take OTO1); Day 14 guarantee reminder.

## To decide before building

1. Run funnel C as a third test, or replace funnel B with it?
2. Access page on reviewspr.com, or HighLevel membership?
3. Who records the videos and in what voice (owner on camera, or screen + voice only)?
4. Is OTO2 in from the start, or added after the first 30 buyers?
