# Order form in HighLevel (GHL)

Location: `6AC7cDNcKv6DGWU4LV14`. Built 2026-12-11.

## What is already created (through the API)

The GHL API has no endpoint for funnels, pages or order forms; those are read-only there. So the products, prices and contact fields were created by API, and the page itself is assembled in the funnel builder (steps below).

### Products and prices (all one-time, USD, physical)

| Role | Product | Product ID | Price | Price ID |
|---|---|---|---|---|
| Main | Stand ReviewsPR | `6b1c6f1039887f98c78dd2d7` | $57 "Stand ReviewsPR, envío incluido" | `6b1c6f1895ebbcdc7b24a5d9` |
| Order bump | Segundo Stand ReviewsPR | `6b1c6f1139887f98c78dd2e3` | $37 → **change to $29** (2026-12-12, see `docs/economia-stand-37.md`) | `6b1c6f191be8c39b4e9e7cd0` |
| One-click upsell | Letrero de Puerta ReviewsPR · **to create** (Tap Tag Window Review Sticker) | | $29 | |

No downsell and no sticker bump since 2026-12-12. The old products Paquete Mesas ($49, `6b1c6f11d551d196f36efbbb`) and Sticker ReviewsPR (1) ($19, `6b1c6f12d551d196f36efbd1`) are no longer in funnel A; leave them unpublished.

Statement descriptor on all of them: `REVIEWSPR`. Not in the online store. No tax attached yet (see IVU below).

### Contact fields

| Field | Key | Type | Notes |
|---|---|---|---|
| ReviewsPR · Google Place ID | `contact.reviewspr__google_place_id` | Text | Filled by the business search on the order page |
| ReviewsPR · Segundo stand | `contact.reviewspr__segundo_stand` | Radio `si` / `no` | Set by the workflow when the bump is bought |
| ReviewsPR · Letrero | `contact.reviewspr__letrero` | Radio `si` / `no` | **To create.** Set by the workflow when the door sign is bought |
| ReviewsPR · Stickers | `contact.reviewspr__stickers` | Number | Funnel B only (the front-end sticker); 0 in funnel A |
| Business Name (already existed) | `contact.business_name` | Text | Reused for the business name |

Address, city, zip and phone use GHL's standard contact fields.

## Build the funnel (in the GHL app)

Sites → Funnels → New funnel "ReviewsPR · Stand". Steps:

1. **Pago** (order form page)
   - Add a **2-step order form**. Step 1 collects first and last name, email, phone, and the shipping address (turn on "Shipping address"). Step 2 is the card.
   - Products tab of this step: add **Stand ReviewsPR · $57**.
   - Order bump: **Segundo Stand ReviewsPR · $29** (was $37). Bump text, unchecked by default: «Sí, añade un segundo stand por +$29 (en vez de $37). Para la otra registradora, la barra o la entrada. Mismo negocio y misma página de reseñas, llega en el mismo paquete sin más envío y entra en la garantía de 14 días.»
   - In step 1 of the form, add the hidden custom field **ReviewsPR · Google Place ID** if your form version allows custom fields. Then, above the form, add a **Code (Custom JS/HTML)** element and paste all of `docs/embudo/ghl-buscador.html`. When the buyer picks a business, it fills that field and Business Name.
   - Near the button: «$57, envío incluido» and the guarantee line. Don't add a countdown or "quedan X".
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

Then give the funnel its domain (for example `pedir.reviewspr.com`) and add that exact origin to the Worker:

```bash
npx wrangler secret put ORIGENES_PERMITIDOS
```

Value: `https://pedir.reviewspr.com`, comma-separated if there is more than one. Without it, the browser blocks the business search.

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
```

`CUENTA_SECRETO` is any long random text. Without it the Worker refuses orders (503), so no stand ships without an account. Changing it later breaks every account link already sent; the stands keep working. The `ALTER TABLE` is only for a database created before this change.

The shipping and delivery notices come back on their own: the Worker posts to `HIGHLEVEL_ENVIO_URL` on shipping and to `HIGHLEVEL_ENTREGA_URL` on delivery. Create two "Inbound Webhook" workflows, put their URLs in those secrets, and have the delivery one add the **entregado** tag that starts the post-delivery emails.

## Embudo B: sticker $27 (prueba contra el stand a $57)

Decided 2026-12-11: run both funnels with the same ad budget and keep the one that leaves more money per ad dollar after 20–30 sales each.

### Created through the API (2026-12-11)

| Product | Product ID | Price | Price ID | Role |
|---|---|---|---|---|
| Sticker de Reseñas ReviewsPR | 6b1c8a4c153f0157c302f341 | $27 | 6b1c8a523612138dc34d3ec5 | Front end (Tap Tag Review Sticky Tag) |
| Stand de Counter ReviewsPR (añadido) | 6b1c8a4cf2b25721929924e1 | $37 | 6b1c8a5378a77859e1010303 | Order bump (Tap Tag small Standup Sign) |
| Letrero de Puerta ReviewsPR | to create | $29 | | Upsell, same as funnel A |

New contact field: `contact.reviewspr__stands` (NUMERICAL, id UWeTKiQ6Od0kb62rjPxh). Funnel B uses it instead of «Segundo stand».

Per order before ads: sticker alone $27 − $11.87 − $8.95 shipping − $1.08 Stripe = **$5.10**; the stand bump adds $37 − $20.97 − $1.37 = **$14.66** (same box, no extra shipping).

### Pages

1. **Landing:** `reviewspr.com/sticker` (`sticker.js`). Shows the price. Put the order page URL in `PEDIDO_STICKER` before publishing; until then the button is marked demo.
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
