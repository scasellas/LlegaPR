// Entrega por USPS: saber cuándo llegó el stand, para empezar los correos de "llegó"
// (+3, +7, +15) y el conteo de la garantía.
//
// Por qué EasyPost y no la API de USPS: desde el 1 de abril de 2026, USPS da el rastreo
// gratis solo al dueño del Mailer ID de la etiqueta. Las etiquetas son de Tap Tag, no
// nuestras, y Tap Tag deja de avisar en "shipped". EasyPost rastrea cualquier número de
// USPS por $0.03 cada uno (rastreador aparte, sin comprar la etiqueta con ellos).
//
// Cómo corre:
//   1. Tap Tag avisa "shipped" con el número (pedidos.js) → crearRastreo() abre un
//      rastreador en EasyPost.
//   2. EasyPost avisa cada escaneo a POST /api/easypost (firmado). No le creemos al cuerpo:
//      volvemos a pedir el rastreador a EasyPost con nuestra clave y usamos eso.
//   3. Respaldo: el trabajo diario (worker.js → scheduled) revisa los pedidos enviados que
//      no han llegado, por si se perdió un aviso.
//   Cuando USPS dice "delivered": se guarda la fecha, el negocio entra a la lista de
//   conteo de reseñas (base el día que llegó, chequeo a los 15 días) y HighLevel recibe
//   el aviso para mandar "Llegó tu stand" y seguir con +3, +7 y +15.
//
// El aviso lleva la cuenta de ESTE pedido y el teléfono: un cliente puede tener varios pedidos,
// con otro negocio y otro email, y el contacto de HighLevel solo guarda los datos del último.
//
// Secretos: EASYPOST_KEY (clave de API), EASYPOST_FIRMA (webhook_secret del webhook),
//           HIGHLEVEL_ENTREGA_URL (webhook entrante del flujo de HighLevel "llegó").

import { urlCuenta } from './cuenta.js';

export const EASYPOST_API = 'https://api.easypost.com/v2';
const DIA = 24 * 60 * 60 * 1000;
const DIAS_MAX_RASTREO = 30;  // después de esto dejamos de preguntar (y se revisa a mano)
const DIAS_CONTEO = 20;       // el conteo diario de reseñas cubre la garantía (15 días) y un margen

// Prefijo de los negocios que vienen del embudo en la tabla places (no tienen enlace corto).
export const negocioDePedido = (orderId) => `pedido-${orderId}`;

function cabeceras(env) {
  return { Authorization: 'Basic ' + btoa(`${env.EASYPOST_KEY}:`), 'Content-Type': 'application/json' };
}

// Abre (o recupera) el rastreador. EasyPost devuelve el mismo si se repite el número.
export async function crearRastreo(env, orderId, numero, empresa) {
  if (!env.EASYPOST_KEY || !numero) return null;
  const tracker = { tracking_code: numero };
  if (!empresa || /usps/i.test(empresa)) tracker.carrier = 'USPS';
  const res = await fetch(`${EASYPOST_API}/trackers`, { method: 'POST', headers: cabeceras(env), body: JSON.stringify({ tracker }) });
  const t = await res.json().catch(() => ({}));
  if (!res.ok || !t.id) {
    console.error('EasyPost no abrió el rastreador', orderId, res.status, t?.error);
    return null;
  }
  await env.DB.prepare('UPDATE pedidos SET tracker_id = ? WHERE order_id = ?').bind(t.id, orderId).run();
  await aplicarEstado(env, orderId, t);
  return t;
}

// El teléfono del comprador, para que HighLevel encuentre el contacto aunque ya tenga otro email.
// Nunca tumba un aviso: si la base todavía no tiene la columna (ver schema.sql), devuelve null.
export async function telefonoDelPedido(DB, orderId) {
  try {
    return (await DB.prepare('SELECT telefono FROM pedidos WHERE order_id = ?').bind(orderId).first())?.telefono ?? null;
  } catch (e) {
    console.error('No se leyó el teléfono de', orderId, e);
    return null;
  }
}

// Fecha de entrega: el escaneo "delivered" más reciente; si no viene, la última actualización.
export function fechaEntrega(t) {
  const d = (t.tracking_details || []).filter((x) => x.status === 'delivered' && x.datetime).map((x) => x.datetime).sort().pop();
  return new Date(d || t.updated_at || Date.now()).toISOString().slice(0, 19) + 'Z';
}

// Guarda el estado del rastreador en el pedido. Si es la primera vez que dice "delivered",
// arranca la garantía y avisa a HighLevel. Devuelve true si acaba de marcarse entregado.
export async function aplicarEstado(env, orderId, t) {
  const fila = await env.DB.prepare('SELECT order_id, email, negocio, place_id, entregado, prueba, slug FROM pedidos WHERE order_id = ?').bind(orderId).first();
  if (!fila) return false;
  await env.DB.prepare(`UPDATE pedidos SET estado_envio = ?, actualizado = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE order_id = ?`)
    .bind(t.status || null, orderId).run();
  if (t.status !== 'delivered' || fila.entregado) return false;

  const cuando = fechaEntrega(t);
  // Solo marca si nadie lo marcó antes (webhook y revisión diaria pueden coincidir).
  const r = await env.DB.prepare('UPDATE pedidos SET entregado = ? WHERE order_id = ? AND entregado IS NULL').bind(cuando, orderId).run();
  if ((r?.meta?.changes ?? r?.changes ?? 1) === 0) return false;

  if (!fila.prueba) {
    // La garantía se mide desde aquí: el conteo diario de reseñas toma la base y el chequeo a los 15 días.
    await env.DB.prepare('INSERT OR IGNORE INTO places (business, place_id, desde) VALUES (?, ?, ?)')
      .bind(negocioDePedido(orderId), fila.place_id, cuando).run();
    if (env.HIGHLEVEL_ENTREGA_URL) {
      const cuenta = fila.slug && env.CUENTA_SECRETO ? await urlCuenta(env.CUENTA_SECRETO, fila.slug) : null;
      const telefono = await telefonoDelPedido(env.DB, orderId);
      const res = await fetch(env.HIGHLEVEL_ENTREGA_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pedido: orderId, email: fila.email, negocio: fila.negocio, entregado: cuando, cuenta, telefono }),
      }).catch((e) => ({ ok: false, error: e }));
      if (!res.ok) console.error('HighLevel no recibió la entrega de', orderId, res.status ?? res.error);
    }
  }
  return true;
}

// POST /api/easypost
export async function recibirAvisoEasyPost(request, env) {
  if (!env.EASYPOST_FIRMA || !env.EASYPOST_KEY) return json({ ok: false }, 503);
  const crudo = await request.text();
  if (!(await firmaEasyPostValida(request, crudo, env.EASYPOST_FIRMA))) return json({ ok: false, error: 'Firma inválida.' }, 401);

  let ev;
  try { ev = JSON.parse(crudo); } catch { return json({ ok: false }, 400); }
  const trackerId = ev?.result?.object === 'Tracker' ? ev.result.id : null;
  if (ev?.description !== 'tracker.updated' || !trackerId) return json({ ok: true, ignorado: true });

  const fila = await env.DB.prepare('SELECT order_id FROM pedidos WHERE tracker_id = ?').bind(trackerId).first();
  if (!fila) return json({ ok: true, ignorado: true });

  // El estado lo confirmamos con EasyPost, no con el cuerpo del aviso.
  const t = await pedirRastreador(env, trackerId);
  if (!t) return json({ ok: false, error: 'EasyPost no contestó.' }, 502); // EasyPost reintenta
  const entregado = await aplicarEstado(env, fila.order_id, t);
  return json({ ok: true, estado: t.status, entregado });
}

async function pedirRastreador(env, id) {
  try {
    const res = await fetch(`${EASYPOST_API}/trackers/${encodeURIComponent(id)}`, { headers: cabeceras(env) });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

// Respaldo diario: pedidos enviados, sin entregar, de los últimos 30 días.
// También limpia del conteo de reseñas a los compradores que ya pasaron la garantía.
export async function revisarEntregas(env, { hoy = new Date() } = {}) {
  const hechos = { revisados: 0, entregados: 0 };
  if (env.EASYPOST_KEY) {
    const desde = new Date(hoy - DIAS_MAX_RASTREO * DIA).toISOString();
    const { results } = await env.DB.prepare(
      `SELECT order_id, tracker_id, rastreo_numero, rastreo_empresa FROM pedidos
        WHERE entregado IS NULL AND prueba = 0 AND rastreo_numero IS NOT NULL AND enviado >= ?`
    ).bind(desde).all();
    for (const p of results) {
      try {
        const t = p.tracker_id ? await pedirRastreador(env, p.tracker_id) : await crearRastreo(env, p.order_id, p.rastreo_numero, p.rastreo_empresa);
        if (!t) continue;
        hechos.revisados++;
        if (p.tracker_id && (await aplicarEstado(env, p.order_id, t))) hechos.entregados++;
        else if (!p.tracker_id && t.status === 'delivered') hechos.entregados++;
      } catch (e) {
        console.error('No se revisó la entrega de', p.order_id, e);
      }
    }
  }
  // Pasada la garantía, el comprador sin panel sale del conteo diario (cada consulta a Google cuesta).
  await env.DB.prepare(`DELETE FROM places WHERE business LIKE 'pedido-%' AND desde < ?`)
    .bind(new Date(hoy - DIAS_CONTEO * DIA).toISOString().slice(0, 19) + 'Z').run();
  return hechos;
}

// EasyPost firma de dos formas; aceptamos cualquiera de las dos si es correcta.
//   v2: x-hmac-signature-v2 = "hmac-sha256-hex=" + HMAC(secreto, x-timestamp + "POST" + x-path + cuerpo),
//       con x-timestamp en formato RFC 2822 y una ventana de 5 minutos.
//   v1: x-hmac-signature   = "hmac-sha256-hex=" + HMAC(secreto, cuerpo).
// El secreto va normalizado NFKD, como en las librerías oficiales.
export async function firmaEasyPostValida(request, crudo, secreto, ahora = Date.now()) {
  const s = secreto.normalize('NFKD');
  const v2 = request.headers.get('x-hmac-signature-v2');
  const ts = request.headers.get('x-timestamp');
  const ruta = request.headers.get('x-path');
  if (v2 && ts && ruta) {
    const t = Date.parse(ts);
    if (Number.isFinite(t) && ahora - t <= 300_000 && t - ahora <= 30_000) {
      const esperado = 'hmac-sha256-hex=' + (await hmacHex(s, `${ts}${request.method.toUpperCase()}${ruta}${crudo}`));
      if (await igualSeguro(esperado, v2.toLowerCase())) return true;
    }
  }
  const v1 = request.headers.get('x-hmac-signature');
  if (v1) {
    const esperado = 'hmac-sha256-hex=' + (await hmacHex(s, crudo));
    if (await igualSeguro(esperado, v1.toLowerCase())) return true;
  }
  return false;
}

async function hmacHex(secreto, texto) {
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const firma = await crypto.subtle.sign('HMAC', clave, new TextEncoder().encode(texto));
  return [...new Uint8Array(firma)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function igualSeguro(a, b) {
  const [x, y] = await Promise.all([hmacHex('cmp', a), hmacHex('cmp', b)]);
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return dif === 0;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
