// Pedidos del embudo → Tap Tag, y avisos de Tap Tag → HighLevel.
//
// 1. POST /api/pedidos: el flujo de HighLevel avisa que el comprador terminó (después
//    del upsell y el downsell). Armamos UN pedido de Tap Tag con todo lo que compró y lo
//    enviamos a su API. Tap Tag lo imprime, lo programa y lo envía sin su marca.
// 2. POST /api/taptag: Tap Tag avisa cada paso del pedido (webhook firmado). Guardamos
//    la etapa y el rastreo, y cuando sale ("shipped") se lo pasamos a HighLevel, que
//    manda el correo "Tu stand ya salió". Tap Tag nunca le escribe al comprador.
//
import { crearRastreo, telefonoDelPedido } from './entregas.js';
import { asignarEnlace, enlaceDelStand, urlCuenta } from './cuenta.js';

// Secretos (npx wrangler secret put, nunca en el código):
//   TAPTAG_KEY            clave ttp_… de la página de socio ("Send orders from your own system")
//   TAPTAG_FIRMA          secreto whsec_… del webhook que registramos en Tap Tag
//   PEDIDOS_SECRETO       clave que HighLevel manda en X-ReviewsPR-Clave
//   HIGHLEVEL_ENVIO_URL   webhook entrante del flujo de HighLevel que manda el correo de envío
//   CUENTA_SECRETO        firma los enlaces de la cuenta del cliente (ver cuenta.js)
// Variables (wrangler.toml → [vars]):
//   TAPTAG_PRUEBA         "1" = pedidos de prueba (se revisan, no se cobran ni se envían)
//   SKU_STAND, SKU_STICKER, SKU_LETRERO   SKUs de Tap Tag con su diseño estándar de Google (sin arte nuestro).
//                              Sácalos de `node scripts/taptag.js catalogo`.

export const TAPTAG_API = 'https://fkvjikytizswjgkyqmdm.supabase.co/functions/v1/partner-orders';

// Productos listos de Tap Tag, con su diseño estándar de Google: no llevan arte nuestro.
//   stand:   Standup Sign pequeño, blanco, 4 × 2.75 in ($20.97 de 1 a 9)
//   sticker: Review Sticky Tag ($11.87 de 1 a 9, $8.48 de 10 en adelante)
//   letrero: Window Review Sticker, el letrero de la puerta ($20.97 de 1 a 9)
// El SKU exacto de cada uno sale del catálogo (scripts/taptag.js) y va en wrangler.toml.

const MAX_STICKERS = 10;
const MAX_STANDS = 2;
const MAX_LETREROS = 2;

// Enlace directo para dejar reseña en Google. Va igual en cada producto: a todos por igual.
export function enlaceResena(placeId) {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
}

// Convierte el aviso de HighLevel en el pedido de Tap Tag. Devuelve { pedido } o { problemas }.
// Lo que manda HighLevel (cuerpo personalizado del webhook del flujo):
//   pedido, nombre, apellido, negocio, place_id, direccion1, direccion2, ciudad, zip,
//   telefono, stickers (0 a 10), letrero (0 a 2, el de la puerta: la oferta después del pago)
//   y los stands de una de dos formas:
//     embudo A (stand $57): segundo_stand (true/false o «si»/«sí») → 1 o 2 stands
//     embudo B (sticker $27): stands (0 o 1, el stand añadido); stickers ya incluye el del frente
// enlace: lo que se programa en el chip y el QR. Con el embudo es reviewspr.com/<negocio>/resena
// (cuenta los usos y se puede cambiar); sin él, el enlace de Google directo.
export function armarPedido(d, { skuStand, skuSticker, skuLetrero, prueba = false, enlace } = {}) {
  const problemas = [];
  const txt = (v) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');

  const orderId = txt(d?.pedido);
  if (!orderId) problemas.push('pedido: falta el número de pedido');
  else if (orderId.length > 100) problemas.push('pedido: más de 100 caracteres');

  const placeId = txt(d?.place_id);
  if (!/^[A-Za-z0-9_-]{10,}$/.test(placeId)) problemas.push('place_id: falta o no parece un Place ID de Google');

  const nombre = txt(d?.nombre), apellido = txt(d?.apellido), negocio = txt(d?.negocio);
  if (!nombre && !negocio) problemas.push('nombre o negocio: hace falta uno');
  for (const k of ['direccion1', 'ciudad']) if (!txt(d?.[k])) problemas.push(`${k}: falta`);
  const zip = txt(d?.zip);
  // Puerto Rico: los códigos postales empiezan con 006, 007 o 009.
  if (!/^00[679]\d{2}(-\d{4})?$/.test(zip)) problemas.push('zip: no es un código postal de Puerto Rico');

  const stickers = Number(d?.stickers ?? 0);
  if (!Number.isInteger(stickers) || stickers < 0 || stickers > MAX_STICKERS) problemas.push('stickers: número entero de 0 a 10');
  // Con «stands» manda ese número (embudo B). Sin él, el embudo A: 1 stand, o 2 con el segundo.
  let stands;
  if (d?.stands !== undefined && d?.stands !== null && String(d.stands).trim() !== '') {
    stands = Number(d.stands);
    if (!Number.isInteger(stands) || stands < 0 || stands > MAX_STANDS) problemas.push('stands: número entero de 0 a 2');
  } else {
    const segundo = d?.segundo_stand === true || ['true', 'si', 'sí', 'yes', '1'].includes(String(d?.segundo_stand ?? '').trim().toLowerCase());
    stands = segundo ? 2 : 1;
  }
  const sv = d?.letrero, letreroTxt = String(sv ?? '').trim().toLowerCase();
  // Igual que «segundo_stand»: solo cuenta si dice que sí o trae un número. Un campo vacío de
  // HighLevel puede llegar como texto raro ("null", "[]"...): eso es que no compró el letrero
  // (el workflow «extras» siempre escribe "si" cuando lo compra).
  const letreros = sv === true || ['si', 'sí', 'yes', 'true'].includes(letreroTxt) ? 1 : /^-?\d+(\.\d+)?$/.test(letreroTxt) ? Number(letreroTxt) : 0;
  if (!Number.isInteger(letreros) || letreros < 0 || letreros > MAX_LETREROS) problemas.push(`letrero: número entero de 0 a 2 (llegó «${String(sv ?? '')}»)`);
  if (stands === 0 && stickers === 0 && !letreros) problemas.push('pedido vacío: ni stands ni stickers');

  if (stands > 0 && !skuStand) problemas.push('SKU_STAND: falta el SKU del stand');
  if (stickers > 0 && !skuSticker) problemas.push('SKU_STICKER: falta el SKU del sticker');
  if (letreros > 0 && !skuLetrero) problemas.push('SKU_LETRERO: falta el SKU del letrero de la puerta');
  if (problemas.length) return { problemas };

  const review_link = enlace || enlaceResena(placeId);
  const business = negocio || undefined;
  // Siempre con enlace: nunca "setup_on_arrival", que le enseña al comprador la app de Tap Tag.
  // Sin artwork_url: el diseño es el estándar de Tap Tag (la API rechaza arte en productos listos).
  const items = [];
  if (stands > 0) items.push({ sku: skuStand, quantity: stands, business, review_link });
  if (stickers > 0) items.push({ sku: skuSticker, quantity: stickers, business, review_link });
  if (letreros > 0) items.push({ sku: skuLetrero, quantity: letreros, business, review_link });

  const pedido = {
    order_id: orderId,
    order_name: `ReviewsPR ${orderId}`,
    ship_to: {
      first_name: nombre || undefined,
      last_name: apellido || undefined,
      company: negocio || undefined,
      address1: txt(d.direccion1),
      address2: txt(d.direccion2) || undefined,
      city: txt(d.ciudad),
      // Puerto Rico es envío de EE. UU. por USPS. Confirma el cargo con `scripts/taptag.js cotizar`.
      province_code: 'PR',
      zip,
      country_code: 'US',
      phone: txt(d.telefono) || undefined,
    },
    items,
  };
  if (prueba) pedido.test = true;
  return { pedido: JSON.parse(JSON.stringify(pedido)) }; // quita los undefined
}

// POST /api/pedidos
export async function recibirPedido(request, env, ctx) {
  if (!env.PEDIDOS_SECRETO || !env.TAPTAG_KEY || !env.CUENTA_SECRETO) return json({ ok: false, error: 'Faltan secretos en el Worker.' }, 503);
  if (!(await igualSeguro(request.headers.get('X-ReviewsPR-Clave') || '', env.PEDIDOS_SECRETO))) {
    return json({ ok: false, error: 'Clave incorrecta.' }, 401);
  }
  let datos;
  try { datos = await request.json(); } catch { return json({ ok: false, error: 'El cuerpo no es JSON.' }, 400); }

  const opciones = { skuStand: env.SKU_STAND, skuSticker: env.SKU_STICKER, skuLetrero: env.SKU_LETRERO, prueba: env.TAPTAG_PRUEBA === '1' };
  const revisado = armarPedido(datos, opciones);
  if (revisado.problemas) return json({ ok: false, error: 'Pedido incompleto.', problemas: revisado.problemas }, 400);

  // El stand lleva nuestro enlace (reviewspr.com/<negocio>/resena), que reenvía a Google.
  // Se crea antes de mandar el pedido: cuando Tap Tag lo programe, ya funciona.
  const slug = await asignarEnlace(env.DB, {
    orderId: revisado.pedido.order_id, negocio: datos.negocio || datos.nombre, placeId: String(datos.place_id).trim(),
  });
  const { pedido } = armarPedido(datos, { ...opciones, enlace: enlaceDelStand(slug) });
  const cuenta = await urlCuenta(env.CUENTA_SECRETO, slug);
  // Guarda el nombre ya: si Tap Tag no contesta y HighLevel reintenta, se usa el mismo enlace.
  await env.DB.prepare(
    `INSERT INTO pedidos (order_id, place_id, etapa, slug) VALUES (?, ?, 'enviando', ?)
     ON CONFLICT (order_id) DO UPDATE SET slug = COALESCE(pedidos.slug, excluded.slug)`
  ).bind(pedido.order_id, String(datos.place_id).trim(), slug).run();
  // Si Tap Tag ya lo había aceptado (HighLevel reintentó), no se repite el correo del enlace.
  const previo = await env.DB.prepare('SELECT etapa FROM pedidos WHERE order_id = ?').bind(pedido.order_id).first();
  const yaAceptado = previo && !['enviando', 'error'].includes(previo.etapa);

  // Reintentar es seguro: Tap Tag no crea dos pedidos con el mismo order_id.
  let res, cuerpo;
  try {
    res = await fetch(TAPTAG_API, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.TAPTAG_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(pedido),
    });
    cuerpo = await res.json().catch(() => ({}));
  } catch (e) {
    console.error('Tap Tag no contestó:', e);
    return json({ ok: false, error: 'Tap Tag no contestó. Reintenta con el mismo pedido.' }, 502);
  }

  const etapa = cuerpo.ok ? (cuerpo.stage || (res.status === 202 ? 'on_hold' : 'received')) : 'error';
  await env.DB.prepare(
    `INSERT INTO pedidos (order_id, email, negocio, place_id, etapa, hub_order_id, costo, prueba, detalle, slug)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (order_id) DO UPDATE SET slug = COALESCE(pedidos.slug, excluded.slug),
       email = COALESCE(excluded.email, pedidos.email), negocio = COALESCE(excluded.negocio, pedidos.negocio), etapa = excluded.etapa, prueba = excluded.prueba, hub_order_id = COALESCE(excluded.hub_order_id, pedidos.hub_order_id),
       costo = COALESCE(excluded.costo, pedidos.costo), detalle = excluded.detalle, actualizado = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
  ).bind(
    pedido.order_id,
    typeof datos.email === 'string' ? datos.email.trim().toLowerCase() || null : null,
    datos.negocio ?? null,
    datos.place_id,
    etapa,
    cuerpo.hub_order_id ?? null,
    cuerpo.wholesale_total ?? null,
    pedido.test ? 1 : 0,
    cuerpo.ok ? null : JSON.stringify({ status: res.status, error: cuerpo.error, problems: cuerpo.problems, code: cuerpo.code }),
    slug,
  ).run();

  // Aparte y sin tumbar el pedido: si la base no tiene la columna todavía, el pedido sale igual.
  const telefono = String(datos.telefono ?? '').trim();
  if (telefono) {
    await env.DB.prepare('UPDATE pedidos SET telefono = ? WHERE order_id = ?').bind(telefono, pedido.order_id).run()
      .catch((e) => console.error('No se guardó el teléfono de', pedido.order_id, e));
  }

  if (!cuerpo.ok) {
    // 402 = falta depósito, 400/422 = datos. Nada se creó; se corrige y se reenvía.
    console.error('Tap Tag rechazó el pedido', pedido.order_id, res.status, cuerpo);
    return json({ ok: false, error: cuerpo.error || 'Tap Tag rechazó el pedido.', problemas: cuerpo.problems, status_taptag: res.status }, 502);
  }
  // Y HighLevel manda el correo «Tu enlace de reseñas está listo» (flujo ReviewsPR · Enlace listo),
  // que guarda el enlace y la cuenta en el contacto. Un fallo aquí no tumba el pedido.
  const enlace = enlaceDelStand(slug);
  if (env.HIGHLEVEL_ENLACE_URL && !yaAceptado) {
    const aviso = fetch(env.HIGHLEVEL_ENLACE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pedido: pedido.order_id,
        email: typeof datos.email === 'string' ? datos.email.trim().toLowerCase() || null : null,
        negocio: datos.negocio || datos.nombre || null,
        enlace, cuenta,
      }),
    }).catch((e) => console.error('HighLevel no recibió el enlace:', e));
    if (ctx?.waitUntil) ctx.waitUntil(aviso); else await aviso;
  }
  return json({ ok: true, order_id: pedido.order_id, etapa, costo: cuerpo.wholesale_total ?? null, enlace, cuenta });
}

// POST /api/taptag
export async function recibirAvisoTapTag(request, env, ctx) {
  if (!env.TAPTAG_FIRMA) return json({ ok: false }, 503);
  const crudo = await request.text();
  const firmaOk = await verificarFirma(crudo, request.headers.get('X-TapTag-Signature') || '', env.TAPTAG_FIRMA);
  if (!firmaOk) return json({ ok: false, error: 'Firma inválida.' }, 401);

  const entrega = request.headers.get('X-TapTag-Delivery') || '';
  let aviso;
  try { aviso = JSON.parse(crudo); } catch { return json({ ok: false }, 400); }
  const o = aviso?.data?.order;
  if (!o?.order_id) return json({ ok: true, ignorado: true });

  // Una entrega repetida se ignora.
  if (entrega) {
    const r = await env.DB.prepare('INSERT OR IGNORE INTO avisos_taptag (entrega, tipo, order_id) VALUES (?, ?, ?)')
      .bind(entrega, aviso.type || '', o.order_id).run();
    if ((r?.meta?.changes ?? r?.changes ?? 1) === 0) return json({ ok: true, repetido: true });
  }

  const t = o.tracking || {};
  await env.DB.prepare(
    `UPDATE pedidos SET etapa = ?, rastreo_empresa = COALESCE(?, rastreo_empresa), rastreo_numero = COALESCE(?, rastreo_numero),
       rastreo_url = COALESCE(?, rastreo_url), enviado = COALESCE(?, enviado), actualizado = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
     WHERE order_id = ?`
  ).bind(o.stage || aviso.type?.replace('order.', '') || 'received', t.company ?? null, t.number ?? null, t.url ?? null, o.shipped_at ?? null, o.order_id).run();

  // Salió: EasyPost empieza a rastrear la entrega (entregas.js). Después de contestar: Tap Tag espera 10 s.
  if (aviso.type === 'order.shipped' && !aviso.test && t.number) {
    ctx.waitUntil(crearRastreo(env, o.order_id, t.number, t.company).catch((e) => console.error('No se abrió el rastreo:', e)));
  }
  // Y HighLevel manda el correo con el rastreo.
  if (aviso.type === 'order.shipped' && !aviso.test && env.HIGHLEVEL_ENVIO_URL) {
    const fila = await env.DB.prepare('SELECT email, negocio, slug FROM pedidos WHERE order_id = ?').bind(o.order_id).first();
    const cuenta = fila?.slug && env.CUENTA_SECRETO ? await urlCuenta(env.CUENTA_SECRETO, fila.slug) : null;
    const telefono = await telefonoDelPedido(env.DB, o.order_id);
    ctx.waitUntil(fetch(env.HIGHLEVEL_ENVIO_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pedido: o.order_id, email: fila?.email ?? null, negocio: fila?.negocio ?? null,
        rastreo_empresa: t.company ?? null, rastreo_numero: t.number ?? null, rastreo_url: t.url ?? null, enviado: o.shipped_at ?? null,
        cuenta, telefono,
      }),
    }).catch((e) => console.error('HighLevel no recibió el envío:', e)));
  }
  return json({ ok: true });
}

// X-TapTag-Signature: t=<segundos>,v1=<hex>. v1 = HMAC-SHA256 de "<t>.<cuerpo>" con el secreto.
export async function verificarFirma(crudo, cabecera, secreto, ahora = Date.now()) {
  const partes = Object.fromEntries(cabecera.split(',').map((p) => {
    const i = p.indexOf('=');
    return [p.slice(0, i).trim(), p.slice(i + 1).trim()];
  }));
  const t = Number(partes.t);
  if (!Number.isFinite(t) || Math.abs(ahora / 1000 - t) > 300 || !partes.v1) return false;
  const esperado = await hmacHex(secreto, `${partes.t}.${crudo}`);
  return igualSeguro(esperado, partes.v1);
}

export async function hmacHex(secreto, texto) {
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const firma = await crypto.subtle.sign('HMAC', clave, new TextEncoder().encode(texto));
  return [...new Uint8Array(firma)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Comparación en tiempo constante (compara los HMAC de ambos lados).
async function igualSeguro(a, b) {
  const [x, y] = await Promise.all([hmacHex('cmp', a), hmacHex('cmp', b)]);
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return dif === 0;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
