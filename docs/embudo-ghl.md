# Order form in HighLevel (GHL)

Location: `6AC7cDNcKv6DGWU4LV14`. Built 2026-12-11.

## What is already created (through the API)

The GHL API has no endpoint for funnels, pages or order forms; those are read-only there. So the products, prices and contact fields were created by API, and the page itself is assembled in the funnel builder (steps below).

### Products and prices (all one-time, USD, physical)

| Role | Product | Product ID | Price | Price ID |
|---|---|---|---|---|
| Main | Stand ReviewsPR | `6b1c6f1039887f98c78dd2d7` | $37 (changed from $57 on 2026-12-12; the price is now named «Stand ReviewsPR», without «envío incluido»). Shipping $8.95 is charged apart, as in `docs/embudo/pago.html`; the product description in GHL still says «Envío incluido» | `6b1c6f1895ebbcdc7b24a5d9` |
| Order bump | Segundo Stand ReviewsPR | `6b1c6f1139887f98c78dd2e3` | $29, compare-at $37 (changed 2026-12-12) | `6b1c6f191be8c39b4e9e7cd0` |
| One-click upsell | **Perfil Al Día · ReviewsPR × Estable Studio** (service), created 2026-12-22 | `6b2ac0bf5624e1557ef47b12` | $79 (+ IVU, same tax as the products) | `6b2ac0e9a764e9e113462c59` |

The door sign (Letrero de Puerta ReviewsPR, Tap Tag Window Review Sticker, product `6b1d983d7b88d81e531a0405`, price `6b1d9846e35ff8f5912740ee`) was dropped the same day because Tap Tag only ships it with Tap Tag branding. It is still active in HighLevel: archive it once the funnel no longer uses it. No downsell and no sticker bump since 2026-12-12. The old products Paquete Mesas ($49, `6b1c6f11d551d196f36efbbb`) and Sticker ReviewsPR (1) ($19, `6b1c6f12d551d196f36efbd1`) were deleted from HighLevel on 2026-12-12, together with the two funnel B products (see «Embudo B»). HighLevel held three ReviewsPR products (the two above and the door sign) and the nine Estable Studio ones.

Statement descriptor on all of them: `REVIEWSPR`. Not in the online store. No tax attached yet (see IVU below).

### Contact fields

| Field | Key | Type | Notes |
|---|---|---|---|
| ReviewsPR · Google Place ID | `contact.reviewspr__google_place_id` | Text | Filled by the business search on the order page |
| ReviewsPR · Segundo stand | `contact.reviewspr__segundo_stand` | Radio `si` / `no` | Set by the workflow when the bump is bought |
| ReviewsPR · Letrero | `contact.reviewspr__letrero` | Radio `si` / `no` | Not used since 2026-12-22 (door sign dropped). Id `IakOCW1mkwFngntOzKQ7`; can be deleted. The Worker ignores a `letrero` value |
| ReviewsPR · Cuenta | `contact.reviewspr__cuenta` | Text | Created 2026-12-12 (id `ZeeaQnyIQhMnl6Fymv7W`). The owner's account link from `/api/pedidos` |
| ReviewsPR · Stickers | `contact.reviewspr__stickers` | Number | Funnel B only (the front-end sticker); 0 in funnel A |
| Business Name (already existed) | `contact.business_name` | Text | Reused for the business name |

Address, city, zip and phone use GHL's standard contact fields.

## Build the funnel (in the GHL app)

Sites → Funnels → New funnel "ReviewsPR · Stand". Steps:

1. **Pago** (order form page)
   - Add a **2-step order form**. Step 1 collects first and last name, email, phone, and the shipping address (turn on "Shipping address"). Step 2 is the card.
   - Products tab of this step: add **Stand ReviewsPR · $37**. Shipping is $8.95 on top: no shipping zone or rate exists in GHL yet (checked 2026-12-12).
   - Order bump: **Segundo Stand ReviewsPR · $29** (was $37). Bump text, unchecked by default: «Sí, añade un segundo stand por +$29 (en vez de $37). Para la otra registradora, la barra o la entrada. Mismo negocio y misma página de reseñas, llega en el mismo paquete sin más envío y entra en la garantía de 14 días.»
   - In step 1 of the form, add the hidden custom field **ReviewsPR · Google Place ID** if your form version allows custom fields. Then, above the form, add a **Code (Custom JS/HTML)** element and paste all of `docs/embudo/ghl-buscador.html`. When the buyer picks a business, it fills that field and Business Name.
   - Near the button: «Incluye el envío de $8.95» and the guarantee line from `docs/embudo/pago.html`. Don't add a countdown or "quedan X".
   - Meta event (added 2026-12-19): paste `docs/embudo/ghl-pixel.html` in this step's Settings → Tracking code → Footer code. It sends AddPaymentInfo when «Continuar al pago» is tapped with step 1 filled. The homepage already sends InitiateCheckout when a button to this page is tapped (`sticker.js`).
2. **Perfil Al Día** (one-click upsell, replaces the Letrero step 2026-12-22): product **Perfil Al Día · ReviewsPR × Estable Studio · $79**, copy in `docs/embudo/oto.html`. Yes or no → Gracias. No downsell. Must say who does it («Lo hace Estable Studio»; since 2026-12-22 buyers are not told it has the same owner), its own guarantee (full refund if Google won't give access) and that it shows as REVIEWSPR on the statement.
3. **Gracias**: on «yes», send them to Gracias with `?perfil=1` so the «revisa tu email hoy» block shows: paste the content of `docs/embudo/gracias.html`. That page reads `?placeid=&nombre=`. GHL won't add those itself, so add this code element at the top of the page:

```html
<script>
(function () {
  var u = new URL(location.href);
  if (u.searchParams.get('placeid')) return;
  try {
    var n = JSON.parse(sessionStorage.getItem('reviewspr_negocio') || 'null');
    if (n && n.placeid) {
      u.searchParams.set('placeid', n.placeid);
      u.searchParams.set('nombre', n.nombre || '');
      location.replace(u.toString());
    }
  } catch (e) {}
})();
</script>
```

Then give the funnel its domain (`pedidos.reviewspr.com`) and add that exact origin to the Worker:

```bash
npx wrangler secret put ORIGENES_PERMITIDOS
```

Value: `https://pedidos.reviewspr.com,https://links.estable.studio` (the second one is only for testing in HighLevel preview). Without it, the browser blocks the business search.

## Workflow: order → Tap Tag

Automation → Workflows → New "ReviewsPR · Pedido".

1. **Trigger**: Order Submitted (or Payment Received), filtered to the "ReviewsPR · Stand" funnel.
2. **If/else** on the purchased products:
   - Segundo Stand bought → Update contact field **Segundo stand = si**, else **no**.

   Wait about 15 minutes before sending, so the extras workflow has set the field.
3. **If Place ID is empty** → internal notification to you: "Pedido sin negocio: escoger el Place ID a mano". Stop here. The Worker refuses an order without it, so nothing ships wrong.
4. **Webhook (custom)**:
   - POST `https://reviewspr.com/api/pedidos`
   - Header `X-ReviewsPR-Clave`: the same value as the `PEDIDOS_SECRETO` secret.
   - Body (JSON):

```json
{
  "pedido": "{{order.id}}",
  "nombre": "{{contact.first_name}}",
  "apellido": "{{contact.last_name}}",
  "negocio": "{{contact.business_name}}",
  "email": "{{contact.email}}",
  "telefono": "{{contact.phone}}",
  "place_id": "{{contact.reviewspr__google_place_id}}",
  "direccion1": "{{contact.address1}}",
  "direccion2": "",
  "ciudad": "{{contact.city}}",
  "zip": "{{contact.postal_code}}",
  "segundo_stand": "{{contact.reviewspr__segundo_stand}}"
}
```

   Pick the order-ID merge field from the trigger's list in the editor; the names above are the usual ones, so check them against the picker. `pedido` must be unique per order, because Tap Tag uses it so a repeated call doesn't place a second order.
5. Add tag **pedido-enviado-a-taptag**.

### Workflow: Perfil Al Día → Estable (2026-12-22, build by hand)

Automation → Workflows → New "ReviewsPR · Perfil Al Día". The order to Tap Tag doesn't change: `pedidos.js` ignores this product.

1. **Trigger:** Order Submitted / Payment Received with product **Perfil Al Día** (`6b2ac0bf5624e1557ef47b12`).
2. Add tag **perfil-al-dia**.
3. **Internal notification** to Estable: «Perfil Al Día: {{contact.business_name}}», with name, email, phone and `https://www.google.com/maps/place/?q=place_id:{{contact.reviewspr__google_place_id}}`.
4. **Emails.** All five are below, under «Perfil Al Día: the emails». Sender name **Estable Studio**, reply-to **support@estable.studio**, so replies (photos, «Llámenme», «Devuélvanme») reach Estable. Every email links the guide, **reviewspr.com/perfil** (`public/perfil.html`).
   - Same hour: **Email 1**.
   - Wait 3 days → if no tag **perfil-acceso**: **Email 2**.
   - Wait 4 more days → if still no tag: **Email 3**, and an internal notification «Perfil Al Día: 7 días sin acceso, {{contact.business_name}}».
   - Goal event: tag **perfil-acceso** added → leave the reminders.
5. **Second workflow, «ReviewsPR · Perfil Al Día: acceso».** Trigger: tag **perfil-acceso** added (Estable adds it by hand after accepting Google's invitation) → **Email 4**.
6. **Email 5** goes out by hand from Estable when the work is done, because it carries the list of changes. Then tag **perfil-listo**.

Before publishing: make sure **support@estable.studio** is a Google account (any address can be one) and can accept Business Profile invitations. If Estable would rather use another address, change it in the emails and in `public/perfil.html` (it appears 3 times there).

#### Perfil Al Día: the upsell page

The funnel «ReviewsPR · Stand» has three steps: Pago (`/`), Letrero (`/letrero`), Gracias (`/gracias`). Reuse the Letrero step:

1. Step settings: rename it «Perfil Al Día», path `/perfil-al-dia`.
2. Products tab of the step: remove the door sign, add **Perfil Al Día · ReviewsPR × Estable Studio**, price $79.
3. Edit the page: delete the door-sign content. Add one section with a **Custom JS/HTML** element and paste all of `docs/embudo/ghl-perfil.html` (built by `node scripts/ghl-perfil.mjs` from `oto.html`; rerun it after editing the offer).
4. Below it, a second section with two native **Buttons**:
   - text `PERFIL-SI`, Action **One click up/down sell product** → Perfil Al Día;
   - text `PERFIL-NO`, Action **Go to next step**.
   The snippet hides both and presses them when the buyer taps the page's own «Sí» / «No, gracias». In the editor they stay visible; on the live page they don't.
5. «Sí» leaves `reviewspr_perfil=1` in sessionStorage; Gracias shows the «mira tu email hoy» block on that or `?perfil=1`, so the upsell's redirect needs no parameter.
6. Save, publish, and buy once in test mode: say yes, check that Gracias shows the block, the order has both products and the Perfil workflow fired.

#### Perfil Al Día: live in HighLevel (2026-12-22)

Both workflows were built through the API and published, in the ReviewsPR folder:

| Workflow | ID | Trigger | Does |
|---|---|---|---|
| ReviewsPR · Perfil Al Día | `d7e49c04-276c-4f3f-8702-b9d80e66bfd0` | Order submitted with product `6b2ac0bf5624e1557ef47b12` (fires on the upsell too) | Clears `perfil-acceso`/`perfil-listo`, tags `perfil-al-dia`, notifies the team (with a Maps link from the Place ID), sends email 1; day 3 without `perfil-acceso` sends email 2; day 7 without it sends email 3 and a second notification |
| ReviewsPR · Perfil Al Día · Acceso | `ad551a41-e018-45b4-acb7-a200e31987e3` | Tag `perfil-acceso` added | Sends email 4 |

Emails go from «Estable Studio» <hola@reviewspr.com>; replies land in hola@. Email 5 stays manual.
Templates 1 and 4 use `{{contact.company_name}}`, the field the order form fills.

Still by hand in the builder (the API can't edit funnel pages or order forms):
the upsell step (see «Perfil Al Día: the upsell page»), the Estable opt-in checkbox,
and removing the door-sign bump.

#### Perfil Al Día: the emails

Created in HighLevel as HTML templates on 2026-12-22 (renamed «Perfil Al Día · N» the same day) (Marketing → Emails → Templates). Sender name «Estable Studio», from `hola@reviewspr.com` (the verified domain). Templates can't hold a reply-to, so set **reply-to support@estable.studio** in each workflow's Send Email step.

| Email | Template ID |
|---|---|
| 1 · Acceso (al pagar) | `6b2ac70f74ad9c7d7c375011` |
| 2 · Recordatorio (día 3) | `6b2ac74e74ad9c7d7c375984` |
| 3 · Último aviso (día 7) | `6b2ac74f761e704496950b44` |
| 4 · Ya tenemos acceso | `6b2ac750798285a9769fa25a` |
| 5 · Listo (llenar a mano) | `6b2ac752c7e50c2f79c5e491`: the box of changes says «[LLENAR ANTES DE ENVIAR]»; duplicate it per client, never send it as is |

**Email 1 · same hour.** Subject «Perfil Al Día: lo único que te toca». Preview «2 minutos y empezamos.»
> Hola {{contact.first_name}}:
>
> Gracias por pedir Perfil Al Día para {{contact.business_name}}. Somos Estable Studio y lo hacemos junto a ReviewsPR. En tu estado de cuenta sale como REVIEWSPR.
>
> Lo único que te toca es darnos acceso a tu perfil de Google. Son 2 minutos:
>
> 1. Abre google.com/search?q=my+business con la cuenta de Google de tu negocio.
> 2. Toca ⋮ Más, después Configuración del Perfil de Negocio, después Personas y acceso.
> 3. Toca Agregar y escribe support@estable.studio.
> 4. En Acceso, escoge Administrador y toca Invitar.
>
> Si algo no sale igual, la guía completa está aquí: reviewspr.com/perfil
>
> Desde que tengamos acceso, en 5 días laborables tu perfil queda al día y te mandamos la lista de lo que cambiamos.
>
> Si quieres, contesta este email con las fotos que quieres que salgan primero.
>
> Si Google no te deja darnos acceso, contesta y te devolvemos los $79.
>
> Estable Studio

**Email 2 · day 3, no access yet.** Subject «¿Te salió lo del acceso?» Preview «Casi siempre es la cuenta de Google.»
> Hola {{contact.first_name}}:
>
> Todavía no nos llega la invitación a tu perfil de Google. Casi siempre es una de dos cosas:
>
> - Entraste con otra cuenta de Google. Prueba con la del negocio o la personal.
> - Tu cuenta es administradora, no propietaria. Solo el propietario puede invitar.
>
> Los pasos están aquí: reviewspr.com/perfil
>
> Si prefieres, contesta con un número y una hora, y te llamamos para hacerlo juntos.
>
> Estable Studio

**Email 3 · day 7, still no access.** Subject «Tu perfil: ¿te llamamos?» Preview «O te devolvemos los $79. Tú decides.»
> Hola {{contact.first_name}}:
>
> Pasó una semana y todavía no podemos entrar a tu perfil de Google. Contesta con una palabra:
>
> - «Llámenme»: te llamamos y lo hacemos juntos en 5 minutos.
> - «Devuélvanme»: te devolvemos los $79 y el IVU a la misma tarjeta.
>
> No te vamos a escribir más sobre esto. Cuando estés listo, contesta este email.
>
> Estable Studio

**Email 4 · tag perfil-acceso.** Subject «Ya tenemos acceso a tu perfil». Preview «En 5 días laborables queda al día.»
> Hola {{contact.first_name}}:
>
> Gracias. Ya entramos al perfil de {{contact.business_name}}.
>
> En 5 días laborables queda al día, y te mandamos la lista de lo que cambiamos. Si hay algo que quieres que cambiemos, o algo que no quieres que toquemos, contesta este email.
>
> Estable Studio

**Email 5 · done, sent by hand.** Subject «Tu perfil está al día». Preview «Esto es lo que cambiamos.»
> Hola {{contact.first_name}}:
>
> Terminamos. Esto es lo que cambiamos en tu perfil de Google:
>
> - Horario: [antes → ahora]
> - [Teléfono, dirección, categorías, servicios, descripción, fotos: solo lo que cambió]
>
> Google revisa algunos cambios y puede tardar unos días en enseñarlos. Si en una semana algo no sale, contesta y lo miramos.
>
> Para que siga al día: cuando cambies el horario, o cierres un feriado, cámbialo también en Google. Y contesta las reseñas que te traiga el stand.
>
> Ya nos puedes quitar el acceso: Personas y acceso, escoge Estable Studio y toca Quitar persona. Lo que arreglamos se queda.
>
> Estable Studio

Capacity: Estable takes at most 5 a week. If a week fills up, turn off the upsell step in the funnel until there's room, so the 5-day promise holds.

### The customer's account link (link replacement and tap counts)

Each order's stand is programmed with `reviewspr.com/<negocio>/resena`, which forwards to Google, so every tap and scan is counted and the owner can change where it goes. The `/api/pedidos` response returns `cuenta`, the owner's private account link (`reviewspr.com/cuenta/<negocio>/<firma>`), and the shipping notice to `HIGHLEVEL_ENVIO_URL` carries it too. Map `cuenta` to a contact custom field, **reviewspr__cuenta** (to create), in the inbound webhook workflow. Four emails use it as `{cuenta}`: "Tu stand salió" (the first time the owner gets it), "Llegó tu stand", Entrega + 3 and Entrega + 7. It is not in the Day 0 receipt, because the link only exists once the Worker has made the order. One-time setup:

```
npx wrangler secret put CUENTA_SECRETO
npx wrangler d1 execute reviewspr --remote --command "ALTER TABLE pedidos ADD COLUMN slug TEXT"
```

`CUENTA_SECRETO` is any long random text. Without it the Worker refuses orders (503), so no stand ships without an account. Changing it later breaks every account link already sent; the stands keep working. The `ALTER TABLE` is only for a database created before this change.

The shipping and delivery notices come back on their own: the Worker posts to `HIGHLEVEL_ENVIO_URL` on shipping and to `HIGHLEVEL_ENTREGA_URL` on delivery. Create two "Inbound Webhook" workflows, put their URLs in those secrets, and have the delivery one add the **entregado** tag that starts the post-delivery emails.

### Drafts created by API (2026-12-12)

Made through HighLevel's own MCP server (`leadconnector`), all in **draft**, in the workflow folder **ReviewsPR**. Nothing sends until each is published.

| Workflow | ID | What it does |
|---|---|---|
| ReviewsPR · Pedido | `713c1938-7cf9-4d2b-b6ef-a29aac5a29f7` | Order with Stand ReviewsPR → wait 15 min → if Place ID → POST `/api/pedidos` → wait 5 min → if the contact has no **pedido-enviado-a-taptag** tag: internal notification "Pedido NO salió a Tap Tag" + tag **pedido-no-salio**. No Place ID → internal notification. (Since 2026-12-16 the tag and the reset of Segundo stand / Letrero happen in Enlace listo, which only runs when the Worker confirms the order. Before that, a failed webhook still got tagged as sent.) |
| ReviewsPR · Enlace listo | `9de1e44f-fce5-4824-a46f-e9799c21976f` | Inbound webhook from the Worker after Tap Tag accepts an order → find contact → save enlace and cuenta → tag **pedido-enviado-a-taptag** → Segundo stand and Letrero back to `no` → email "Tu enlace está listo". |
| ReviewsPR · Pedido: extras | `1de51d16-877d-4173-ba00-4411d7af049d` | Order with Segundo Stand → field `si`. Runs during the 15-minute wait. (Its Letrero de Puerta branch is dead since 2026-12-22: remove it.) |
| ReviewsPR · Envío | `0c005f1a-3ba8-4016-be46-dae651189e6f` | Inbound webhook → find contact by email → save `cuenta` and `rastreo_url` → "Portal: crear el Stand del cliente" (added later the same day by the Client Apps work, workflow version 2) → tag `enviado` → email "Tu stand salió". |
| ReviewsPR · Entrega | `5e9b1055-4872-4f3c-aead-9b170f748770` | Inbound webhook → find contact by email → tag `entregado` → "Llegó tu stand" → 3 days → "Entrega + 3" → 4 days → "Entrega + 7". |

Email templates (HTML): Tu stand salió `6b1dfc99893918d8329f8484`, Llegó tu stand `6b1dfc9a3c50bae04fb81b08`, Entrega + 3 `6b1dfc9b46d98dfa5a3cf109`, Entrega + 7 `6b1dfc9c91c1d9b06d27456b`. New contact field **ReviewsPR · Rastreo** (`contact.reviewspr__rastreo`, id `562ITmY9U2CwsFnFNqPi`).

Left to do by hand before publishing:

1. **Pedido**: in the webhook step, replace `PEGAR_AQUI_PEDIDOS_SECRETO` with the `PEDIDOS_SECRETO` value. Check `{{order.id}}` against the merge-field picker, and open the "¿Tiene Place ID?" condition and the webhook body to confirm the builder shows them as intended (their shape was accepted by the API but not seen in the builder).
2. **Envío and Entrega**: the inbound webhook trigger has no mapped request, and the builder will not publish until one is mapped. Open the trigger, copy its URL into `HIGHLEVEL_ENVIO_URL` / `HIGHLEVEL_ENTREGA_URL`, send one sample request and pick it as the mapping reference.
3. The two marketing emails use `{{email.unsubscribe_link}}`; confirm it in a test send.
4. Not built yet: Day 0, Day 4, Day 10, Entrega + 15 and Entrega + 45.

## Bridge to Estable Studio (decided 2026-12-21, not built)

ReviewsPR and Estable Studio stay separate brands with separate funnels. Two links between them (2026-12-22): the one-click **Perfil Al Día** offer after paying (above), and, for buyers who opt in at checkout, a single P.D. about Estable's Launch (a website, with the $79 of Perfil Al Día credited) in the Delivery + 15 email. Nothing else from Estable reaches ReviewsPR buyers, and Estable's funnel doesn't sell stands. Changing the order form in HighLevel waits for the owner's yes.

**Order form, under the details:**

- Replace «Tus datos solo se usan para enviarte el pedido.» with «Usamos tus datos para enviarte el pedido y los avisos de tu stand.»
- Add a checkbox, **unticked**, not required: «Quiero recibir ofertas de Estable Studio, un estudio de páginas web y perfiles de Google que trabaja con ReviewsPR. Me puedo dar de baja cuando quiera.»
- It maps to a new contact field: **ReviewsPR · Ofertas Estable**, `contact.reviewspr__ofertas_estable`, checkbox.

**Workflow:** in the Delivery + 15 email, show the P.D. only when `reviewspr__ofertas_estable` is checked (an if/else branch with two versions of the email). A reply of «web» goes to the owner by hand.

**Past buyers:** orders placed before the new form is live never get the P.D., ticked or not. They bought under the old promise.

**Check after 30–50 sales:** how many ticked the box, and how many of those replied «web» or booked Launch with Estable. If close to none, drop the P.D. and keep the brands fully apart.

## Embudo B: sticker $27 (prueba contra el stand a $57)

Decided 2026-12-11: run both funnels with the same ad budget and keep the one that leaves more money per ad dollar after 20–30 sales each.

**Products deleted 2026-12-12.** «Sticker de Reseñas ReviewsPR» and «Stand de Counter ReviewsPR (añadido)» no longer exist in HighLevel, so the IDs in the table below are dead. To run this test, create both products again first.

### Created through the API (2026-12-11)

| Product | Product ID | Price | Price ID | Role |
|---|---|---|---|---|
| Sticker de Reseñas ReviewsPR | 6b1c8a4c153f0157c302f341 | $27 | 6b1c8a523612138dc34d3ec5 | Front end (Tap Tag Review Sticky Tag) |
| Stand de Counter ReviewsPR (añadido) | 6b1c8a4cf2b25721929924e1 | $37 | 6b1c8a5378a77859e1010303 | Order bump (Tap Tag small Standup Sign) |

New contact field: `contact.reviewspr__stands` (NUMERICAL, id UWeTKiQ6Od0kb62rjPxh). Funnel B uses it instead of «Segundo stand».

Per order before ads: sticker alone $27 − $11.87 − $8.95 shipping − $1.08 Stripe = **$5.10**; the stand bump adds $37 − $20.97 − $1.37 = **$14.66** (same box, no extra shipping).

### Pages

1. **Landing:** `reviewspr.com` (`sticker.js`; the `/sticker` address was removed on 2026-12-12 and forwards to the home page). Shows the price. Put the order page URL in `PEDIDO_STICKER` before publishing; until then the button is marked demo.
2. **Order page:** 2-step order form, product **Sticker de Reseñas** ($27), order bump **Stand de Counter (añadido)** ($37) with the text «Añade el stand de counter: se para solo, trae QR y llega en el mismo paquete». Same business-search snippet (`docs/embudo/ghl-buscador.html`) and hidden Place ID field as funnel A.
3. **Perfil Al Día / Gracias:** the same pages as funnel A, copied into this funnel.

### Workflow «ReviewsPR · Pedido B»

Same as funnel A with three changes:

1. **Trigger:** Order Submitted, filtered to the "ReviewsPR · Sticker" funnel, **first purchase only** (submission type = primary), so a repeat submission doesn't send Tap Tag a second order.
2. **Wait** until the contact has the Gracias page view, at most 60 minutes, then set the fields from everything the contact bought in this order:
   - Stand de Counter bought → **Stands = 1**, else **0**.
   - **Stickers** = 1 (the front-end sticker).
3. **Webhook body:** send `"stands"` instead of `"segundo_stand"`:

```json
{
  "pedido": "{{order.id}}",
  "nombre": "{{contact.first_name}}",
  "apellido": "{{contact.last_name}}",
  "negocio": "{{contact.business_name}}",
  "email": "{{contact.email}}",
  "telefono": "{{contact.phone}}",
  "place_id": "{{contact.reviewspr__google_place_id}}",
  "direccion1": "{{contact.address1}}",
  "direccion2": "",
  "ciudad": "{{contact.city}}",
  "zip": "{{contact.postal_code}}",
  "stands": "{{contact.reviewspr__stands}}",
  "stickers": "{{contact.reviewspr__stickers}}"
}
```

The Worker (`pedidos.js`) accepts both: with `stands` it ships that many stands (0 is fine); without it, funnel A's 1 or 2. An order with no stand and no sticker is refused.

### Emails

The 9 emails say «tu stand». For funnel B, copy them and say «tu pedido» or «tu sticker»: the receipt, the shipping notice («Tu sticker salió») and «Llegó». The guarantee line in funnel B is the one on the landing page: **all of the order is refunded** if no new Google review arrives in the 14 days after delivery; claims by replying within 30 days of delivery.

## Before the first real sale

- **IVU 11.5%**: create the tax in Payments → Settings → Taxes, attach it to the four products, and confirm with the accountant how it applies. It wasn't created by API because it's a money decision.
- Payments: connect Stripe to this location, and use test mode for the first order.
- Test order with `TAPTAG_PRUEBA = "1"` in `wrangler.toml`. It must reach Tap Tag marked as a test with the right Place ID, one stand or two, and the right number of stickers.
- `SKU_STAND` and `SKU_STICKER` filled in (`node scripts/taptag.js catalogo`).
