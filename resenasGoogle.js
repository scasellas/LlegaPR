// Cuenta las reseñas de Google de cada negocio con Places API (New).
// Los campos rating y userRatingCount son del SKU Place Details Enterprise:
// 1,000 llamadas gratis al mes y luego $20 por cada 1,000 (precios de 2026).
// Para gastar poco, solo se consulta un negocio cuando hace falta:
//   - los lunes (para tener un conteo reciente de cada negocio),
//   - cada día durante sus primeros 15 días con el stand (base y chequeo de la garantía),
//   - o si todavía no tiene ningún conteo.
// La clave va como secreto: npx wrangler secret put GOOGLE_PLACES_KEY

const DIA = 24 * 60 * 60 * 1000;

export function tocaContar({ hoy, desde, ultimo }) {
  if (!ultimo) return true;
  if (ultimo.slice(0, 10) === hoy.toISOString().slice(0, 10)) return false;
  if (hoy.getUTCDay() === 1) return true;
  if (desde) {
    const dias = (hoy - new Date(desde)) / DIA;
    if (dias >= -1 && dias <= 15) return true;
  }
  return false;
}

export async function contarResenas(env, { hoy = new Date(), fetcher = fetch } = {}) {
  if (!env.GOOGLE_PLACES_KEY) throw new Error('Falta el secreto GOOGLE_PLACES_KEY');
  const { results } = await env.DB.prepare(
    `SELECT p.business, p.place_id, p.desde, MAX(r.ts) AS ultimo
       FROM places p LEFT JOIN review_counts r ON r.business = p.business
      GROUP BY p.business`
  ).bind().all();

  const contados = [];
  for (const p of results) {
    if (!tocaContar({ hoy, desde: p.desde, ultimo: p.ultimo })) continue;
    try {
      const res = await fetcher(`https://places.googleapis.com/v1/places/${encodeURIComponent(p.place_id)}`, {
        headers: { 'X-Goog-Api-Key': env.GOOGLE_PLACES_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount' },
      });
      if (!res.ok) throw new Error(`Google respondió ${res.status}`);
      const d = await res.json();
      await env.DB.prepare('INSERT INTO review_counts (business, ts, total, rating) VALUES (?, ?, ?, ?)')
        .bind(p.business, hoy.toISOString().slice(0, 19) + 'Z', d.userRatingCount ?? 0, d.rating ?? null).run();
      contados.push(p.business);
    } catch (e) {
      console.error(`No se contaron las reseñas de ${p.business}:`, e);
    }
  }
  // Google limita cuánto tiempo se guardan datos de Places (el Place ID sí se puede guardar).
  // Borramos conteos de más de 30 días: después de eso, "nuevas" cuenta desde hace ~30 días.
  await env.DB.prepare('DELETE FROM review_counts WHERE ts < ?')
    .bind(new Date(hoy - 30 * DIA).toISOString().slice(0, 19) + 'Z').run();
  return contados;
}

// Reseñas nuevas desde que llegó el stand: último total menos el primer total
// anotado el día de llegada o después. Sirve para revisar la garantía cuando alguien la pide (uso interno, no se le manda al cliente).
export async function resenasNuevas(DB, business) {
  const lugar = await DB.prepare('SELECT desde FROM places WHERE business = ?').bind(business).first();
  if (!lugar?.desde) return null;
  const base = await DB.prepare(
    'SELECT total, ts FROM review_counts WHERE business = ? AND ts >= ? ORDER BY ts ASC LIMIT 1'
  ).bind(business, lugar.desde).first();
  const ahora = await DB.prepare(
    'SELECT total, rating, ts FROM review_counts WHERE business = ? ORDER BY ts DESC LIMIT 1'
  ).bind(business).first();
  if (!base || !ahora) return null;
  return { antes: base.total, ahora: ahora.total, nuevas: Math.max(0, ahora.total - base.total), rating: ahora.rating, desde: lugar.desde, al: ahora.ts };
}
