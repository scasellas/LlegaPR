# Order form in HighLevel (GHL)

Location: `6AC7cDNcKv6DGWU4LV14`. Built 2026-12-11.

## What is already created (through the API)

The GHL API has no endpoint for funnels, pages or order forms; those are read-only there. So the products, prices and contact fields were created by API, and the page itself is assembled in the funnel builder (steps below).

### Products and prices (all one-time, USD, physical)

| Role | Product | Product ID | Price | Price ID |
|---|---|---|---|---|
| Main | Stand ReviewsPR | `6b1c6f1039887f98c78dd2d7` | $37 (changed from $57 on 2026-12-12; the price is now named «Stand ReviewsPR», without «envío incluido»). Shipping $8.95 is charged apart, as in `docs/embudo/pago.html`; the product description in GHL still says «Envío incluido» | `6b1c6f1895ebbcdc7b24a5d9` |
| Order bump | Segundo Stand ReviewsPR | `6b1c6f1139887f98c78dd2e3` | $29, compare-at $37 (changed 2026-12-12) | `6b1c6f191be8c39b4e9e7cd0` |
| One-click upsell | Letrero de Puerta ReviewsPR (Tap Tag Window Review Sticker), created 2026-12-12 | `6b1d983d7b88d81e531a0405` | $29 | `6b1d9846e35ff8f5912740ee` |

No downsell and no sticker bump since 2026-12-12. The old products Paquete Mesas ($49, `6b1c6f11d551d196f36efbbb`) and Sticker ReviewsPR (1) ($19, `6b1c6f12d551d196f36efbd1`) were deleted from HighLevel on 2026-12-12, together with the two funnel B products (see «Embudo B»). HighLevel now holds three ReviewsPR products (the table above) and the nine Estable Studio ones.

Statement descriptor on all of them: `REVIEWSPR`. Not in the online store. No tax attached yet (see IVU below).

### Contact fields

| Field | Key | Type | Notes |
|---|---|---|---|
| ReviewsPR · Google Place ID | `contact.reviewspr__google_place_id` | Text | Filled by the business search on the order page |
| ReviewsPR · Segundo stand | `contact.reviewspr__segundo_stand` | Radio `si` / `no` | Set by the workflow when the bump is bought |
| ReviewsPR · Letrero | `contact.reviewspr__letrero` | Radio `si` / `no` | Created 2026-12-12 (id `IakOCW1mkwFngntOzKQ7`). Set by the workflow when the door sign is bought |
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
2. **Letrero** (one-click upsell): **Letrero de Puerta ReviewsPR · $29**, copy in `docs/embudo/oto.html`. Yes or no → Gracias. No downsell.
3. **Gracias**: paste the content of `docs/embudo/gracias.html`. That page reads `?placeid=&nombre=`. GHL won't add those itself, so add this code element at the top of the page:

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
   - Letrero de Puerta bought → Update contact field **Letrero = si**, else **no**.

   The door sign is a separate charge after the main order. Wait about 15 minutes (or until the buyer reaches Gracias) before sending, so one order goes to Tap Tag with everything in it.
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
  "segundo_stand": "{{contact.reviewspr__segundo_stand}}",
  "letrero": "{{contact.reviewspr__letrero}}"
}
```

   Pick the order-ID merge field from the trigger's list in the editor; the names above are the usual ones, so check them against the picker. `pedido` must be unique per order, because Tap Tag uses it so a repeated call doesn't place a second order.
5. Add tag **pedido-enviado-a-taptag**.

### The customer's account link (link replacement and tap counts)

Each order's stand is programmed with `reviewspr.com/<negocio>/resena`, which forwards to Google, so every tap and scan is counted and the owner can change where it goes. The `/api/pedidos` response returns `cuenta`, the owner's private account link (`reviewspr.com/cuenta/<negocio>/<firma>`), and the shipping notice to `HIGHLEVEL_ENVIO_URL` carries it too. Map `cuenta` to a contact custom field, **reviewspr__cuenta** (to create), in the inbound webhook workflow. Four emails use it as `{cuenta}`: "Tu stand salió" (the first time the owner gets it), "Llegó tu stand", Entrega + 3 and Entrega + 7. It is not in the Day 0 receipt, because the link only exists once the Worker has made the order. One-time setup:

```
npx wrangler secret put CUENTA_SECRETO
npx wrangler d1 execute reviewspr --remote --command "ALTER TABLE pedidos ADD COLUMN slug TEXT"
npx wrangler d1 execute reviewspr --remote --command "ALTER TABLE pedidos ADD COLUMN telefono TEXT"
```

`CUENTA_SECRETO` is any long random text. Without it the Worker refuses orders (503), so no stand ships without an account. Changing it later breaks every account link already sent; the stands keep working. The `ALTER TABLE` lines are only for a database created before each column. Orders and notices work without `telefono`; they just go out without the phone.

The shipping and delivery notices come back on their own: the Worker posts to `HIGHLEVEL_ENVIO_URL` on shipping and to `HIGHLEVEL_ENTREGA_URL` on delivery. Create two "Inbound Webhook" workflows, put their URLs in those secrets, and have the delivery one add the **entregado** tag that starts the post-delivery emails.

### Repeat customers: one card per order (2026-12-22)

A customer can order more than once, for another business and with another email. HighLevel keeps one contact (matched by phone or email) and that contact only holds the latest order's data, so everything that moves a card goes by **order number**, never by "the contact's latest card":

- **Pedido** creates a new card for every order. The account blocks duplicate opportunities, so the step has "allow duplicate" turned on; the account setting stays off because Estable's pipelines share the account. The card's **source** is `ReviewsPR · Pedido <order id>`. (A custom opportunity field can't be used: workflow steps reject it.)
- **Enlace listo, Envío and Entrega** find the contact by email or phone, save the notice's `pedido` in the contact field **ReviewsPR · Pedido del último aviso** (`contact.reviewspr__pedido_del_ltimo_aviso`, id `O3M6X0K4pfv0hS7EaIlz`), and remove their tag before adding it. Without the removal, a second order's tag isn't new and nothing moves.
- **Pipeline** (`c699aaa5-ab11-42c2-90d1-dcfa3d9b0e99`), started by those tags, finds the card whose source has that order number and moves it.
- **Entrega** saves the order's own `cuenta` again before each of its three emails, because another order may have replaced it during the waits. If the notice has no `cuenta`, it keeps the saved one.

The shipping and delivery notices carry `pedido`, `email`, `negocio`, `cuenta` and `telefono`. A card made by hand needs the same source text, or the notices won't move it.

### Drafts created by API (2026-12-12)

Made through HighLevel's own MCP server (`leadconnector`), all in **draft**, in the workflow folder **ReviewsPR**. Nothing sends until each is published.

| Workflow | ID | What it does |
|---|---|---|
| ReviewsPR · Pedido | `713c1938-7cf9-4d2b-b6ef-a29aac5a29f7` | Order with Stand ReviewsPR → wait 15 min → if Place ID → POST `/api/pedidos` → wait 5 min → if the contact has no **pedido-enviado-a-taptag** tag: internal notification "Pedido NO salió a Tap Tag" + tag **pedido-no-salio**. No Place ID → internal notification. (Since 2026-12-16 the tag and the reset of Segundo stand / Letrero happen in Enlace listo, which only runs when the Worker confirms the order. Before that, a failed webhook still got tagged as sent.) |
| ReviewsPR · Enlace listo | `9de1e44f-fce5-4824-a46f-e9799c21976f` | Inbound webhook from the Worker after Tap Tag accepts an order → find contact → save pedido, enlace and cuenta → tag **pedido-enviado-a-taptag** → Segundo stand and Letrero back to `no` → email "Tu enlace está listo". |
| ReviewsPR · Pedido: extras | `1de51d16-877d-4173-ba00-4411d7af049d` | Order with Segundo Stand → field `si`; order with Letrero de Puerta → field `si`. Runs during the 15-minute wait. |
| ReviewsPR · Envío | `0c005f1a-3ba8-4016-be46-dae651189e6f` | Inbound webhook → find contact by email or phone → save `pedido`, `cuenta` and `rastreo_url` → "Portal: crear el Stand del cliente" (added later the same day by the Client Apps work, workflow version 2) → tag `enviado` → email "Tu stand salió". |
| ReviewsPR · Entrega | `5e9b1055-4872-4f3c-aead-9b170f748770` | Inbound webhook → find contact by email or phone → save `pedido` → tag `entregado` → save `cuenta` (again before each email) → "Llegó tu stand" → 3 days → "Entrega + 3" → 4 days → "Entrega + 7". |

Email templates (HTML): Tu stand salió `6b1dfc99893918d8329f8484`, Llegó tu stand `6b1dfc9a3c50bae04fb81b08`, Entrega + 3 `6b1dfc9b46d98dfa5a3cf109`, Entrega + 7 `6b1dfc9c91c1d9b06d27456b`. New contact field **ReviewsPR · Rastreo** (`contact.reviewspr__rastreo`, id `562ITmY9U2CwsFnFNqPi`).

Left to do by hand before publishing:

1. **Pedido**: in the webhook step, replace `PEGAR_AQUI_PEDIDOS_SECRETO` with the `PEDIDOS_SECRETO` value. Check `{{order.id}}` against the merge-field picker, and open the "¿Tiene Place ID?" condition and the webhook body to confirm the builder shows them as intended (their shape was accepted by the API but not seen in the builder).
2. **Envío and Entrega**: the inbound webhook trigger has no mapped request, and the builder will not publish until one is mapped. Open the trigger, copy its URL into `HIGHLEVEL_ENVIO_URL` / `HIGHLEVEL_ENTREGA_URL`, send one sample request and pick it as the mapping reference.
3. The two marketing emails use `{{email.unsubscribe_link}}`; confirm it in a test send.
4. Not built yet: Day 0, Day 4, Day 10, Entrega + 15 and Entrega + 45.

## Embudo B: sticker $27 (prueba contra el stand a $57)

Decided 2026-12-11: run both funnels with the same ad budget and keep the one that leaves more money per ad dollar after 20–30 sales each.

**Products deleted 2026-12-12.** «Sticker de Reseñas ReviewsPR» and «Stand de Counter ReviewsPR (añadido)» no longer exist in HighLevel, so the IDs in the table below are dead. To run this test, create both products again first.

### Created through the API (2026-12-11)

| Product | Product ID | Price | Price ID | Role |
|---|---|---|---|---|
| Sticker de Reseñas ReviewsPR | 6b1c8a4c153f0157c302f341 | $27 | 6b1c8a523612138dc34d3ec5 | Front end (Tap Tag Review Sticky Tag) |
| Stand de Counter ReviewsPR (añadido) | 6b1c8a4cf2b25721929924e1 | $37 | 6b1c8a5378a77859e1010303 | Order bump (Tap Tag small Standup Sign) |
| Letrero de Puerta ReviewsPR | to create | $29 | | Upsell, same as funnel A |

New contact field: `contact.reviewspr__stands` (NUMERICAL, id UWeTKiQ6Od0kb62rjPxh). Funnel B uses it instead of «Segundo stand».

Per order before ads: sticker alone $27 − $11.87 − $8.95 shipping − $1.08 Stripe = **$5.10**; the stand bump adds $37 − $20.97 − $1.37 = **$14.66** (same box, no extra shipping).

### Pages

1. **Landing:** `reviewspr.com` (`sticker.js`; the `/sticker` address was removed on 2026-12-12 and forwards to the home page). Shows the price. Put the order page URL in `PEDIDO_STICKER` before publishing; until then the button is marked demo.
2. **Order page:** 2-step order form, product **Sticker de Reseñas** ($27), order bump **Stand de Counter (añadido)** ($37) with the text «Añade el stand de counter: se para solo, trae QR y llega en el mismo paquete». Same business-search snippet (`docs/embudo/ghl-buscador.html`) and hidden Place ID field as funnel A.
3. **Upsell (door sign) / Gracias:** the same pages as funnel A, copied into this funnel.

### Workflow «ReviewsPR · Pedido B»

Same as funnel A with three changes:

1. **Trigger:** Order Submitted, filtered to the "ReviewsPR · Sticker" funnel, **first purchase only** (submission type = primary). The upsell is a separate purchase and must not start a second run, or Tap Tag gets two orders.
2. **Wait** until the contact has the Gracias page view, at most 60 minutes, then set the fields from everything the contact bought in this order:
   - Stand de Counter bought → **Stands = 1**, else **0**.
   - **Stickers** = 1 (the front-end sticker). **Letrero** = si if the door sign was bought.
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
  "stickers": "{{contact.reviewspr__stickers}}",
  "letrero": "{{contact.reviewspr__letrero}}"
}
```

The Worker (`pedidos.js`) accepts both: with `stands` it ships that many stands (0 is fine); without it, funnel A's 1 or 2. An order with no stand and no sticker is refused.

### Emails

The 9 emails say «tu stand». For funnel B, copy them and say «tu pedido» or «tu sticker»: the receipt, the shipping notice («Tu sticker salió») and «Llegó». The guarantee line in funnel B is the one on the landing page: **all of the order is refunded** if no new Google review arrives in the 14 days after delivery; claims by replying within 30 days of delivery.

## Before the first real sale

- **IVU 11.5%**: create the tax in Payments → Settings → Taxes, attach it to the four products, and confirm with the accountant how it applies. It wasn't created by API because it's a money decision.
- Payments: connect Stripe to this location, and use test mode for the first order.
- Test order with `TAPTAG_PRUEBA = "1"` in `wrangler.toml`. It must reach Tap Tag marked as a test with the right Place ID, one stand or two, and the right number of stickers.
- `SKU_STAND`, `SKU_STICKER` and `SKU_LETRERO` filled in (`node scripts/taptag.js catalogo`).
