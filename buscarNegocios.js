// Buscador de negocios para el formulario de compra: el dueño escoge su negocio
// de la lista de Google y nos llega su Place ID exacto (sin errores al programar el stand).
// Usa Places API (New) Autocomplete: 10,000 búsquedas gratis al mes, luego $2.83 por 1,000.
// La clave nunca va al navegador: el formulario llama a /api/negocios?q=... y este
// servidor llama a Google. Misma clave que el conteo de reseñas (GOOGLE_PLACES_KEY).

const MIN = 3;
const MAX = 80;

// Orígenes que pueden usar el buscador: reviewspr.com y los que se añadan en
// ORIGENES_PERMITIDOS (separados por coma), p. ej. el dominio del formulario de HighLevel.
export function origenPermitido(origen, env = {}) {
  if (!origen) return true; // misma página (reviewspr.com) o servidor a servidor
  const lista = ['https://reviewspr.com', ...(env.ORIGENES_PERMITIDOS || '').split(',').map((o) => o.trim()).filter(Boolean)];
  return lista.includes(origen);
}

export async function buscarNegocios(request, env, { fetcher = fetch } = {}) {
  const origen = request.headers.get('Origin');
  const cors = origen && origenPermitido(origen, env)
    ? { 'Access-Control-Allow-Origin': origen, Vary: 'Origin' } : {};
  const json = (cuerpo, status = 200) => new Response(JSON.stringify(cuerpo), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors },
  });

  if (!origenPermitido(origen, env)) return json({ error: 'Origen no permitido' }, 403);
  if (!env.GOOGLE_PLACES_KEY) return json({ error: 'Buscador no configurado' }, 503);

  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').trim().slice(0, MAX);
  if (q.length < MIN) return json({ negocios: [] });
  // Un token por visita junta las búsquedas de una misma persona (lo genera el navegador).
  const sesion = (url.searchParams.get('sesion') || '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64);

  const cuerpo = { input: q, includedRegionCodes: ['pr'], languageCode: 'es' };
  if (sesion) cuerpo.sessionToken = sesion;
  try {
    const res = await fetcher('https://places.googleapis.com/v1/places:autocomplete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': env.GOOGLE_PLACES_KEY },
      body: JSON.stringify(cuerpo),
    });
    if (!res.ok) throw new Error(`Google respondió ${res.status}`);
    const d = await res.json();
    const negocios = (d.suggestions || [])
      .map((s) => s.placePrediction)
      .filter(Boolean)
      .slice(0, 5)
      .map((p) => ({
        placeId: p.placeId,
        nombre: p.structuredFormat?.mainText?.text || p.text?.text || '',
        lugar: p.structuredFormat?.secondaryText?.text || '',
      }));
    return json({ negocios });
  } catch (e) {
    console.error('Falló la búsqueda de negocios:', e);
    return json({ negocios: [], error: 'No se pudo buscar ahora' }, 502);
  }
}
