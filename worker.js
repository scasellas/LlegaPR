// ReviewsPR: reviewspr.com/<negocio>[/<uso>] busca el enlace, anota la visita y reenvía.
import { paginaPrincipal } from './home.js';
import { datosDeEjemplo, paginaPanel } from './panel.js';
import { paginaResenas, resenasDeEjemplo } from './resenas.js';
import { contarResenas } from './resenasGoogle.js';
import { paginaRegistro } from './registro.js';
import { paginaSuscribir } from './suscribir.js';
import { paginaEntrar } from './entrar.js';
import { buscarNegocios, origenPermitido } from './buscarNegocios.js';
import { recibirPedido, recibirAvisoTapTag } from './pedidos.js';
import { recibirAvisoEasyPost, revisarEntregas } from './entregas.js';
import { ROBOTS, buscarPost, llms, paginaBlog, paginaPost, rssBlog, sitemap } from './blog.js';
import { CANALES, feedCanal, feedTodos, itemJson, vistaPrevia } from './redes.js';

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|skype|discord|embedly|curl|wget|python-requests|headless|lighthouse|monitor/i;
const NO_EXISTE = 'Este enlace no existe o ya terminó.';
// Marcas que lleva cada enlace impreso: ?qr en el código QR, ?nfc en el chip de la postal.
// No se reenvían al destino.
const MARCA_QR = 'qr';
const MARCA_NFC = 'nfc';
const MARCAS = new Set([MARCA_QR, MARCA_NFC]);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    // Buscador de negocios del formulario de compra (la ruta "api" no puede ser un negocio).
    if (url.pathname === '/api/negocios') {
      if (request.method === 'OPTIONS') {
        const origen = request.headers.get('Origin');
        if (!origen || !origenPermitido(origen, env)) return new Response(null, { status: 403 });
        return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': origen, 'Access-Control-Allow-Methods': 'GET', Vary: 'Origin', 'Access-Control-Max-Age': '86400' } });
      }
      if (request.method === 'GET') return buscarNegocios(request, env);
    }
    // Pedido terminado (flujo de HighLevel) → Tap Tag. Y los avisos de Tap Tag de vuelta.
    if (url.pathname === '/api/pedidos' && request.method === 'POST') return recibirPedido(request, env);
    if (url.pathname === '/api/taptag' && request.method === 'POST') return recibirAvisoTapTag(request, env, ctx);
    // Escaneos de USPS vía EasyPost: cuándo llegó el stand.
    if (url.pathname === '/api/easypost' && request.method === 'POST') return recibirAvisoEasyPost(request, env);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Método no permitido', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const partes = url.pathname.toLowerCase().split('/').filter(Boolean);
    if (partes.length === 0) return html(paginaPrincipal());
    // Los buscadores ven la página principal y el blog (blog.js); los enlaces cortos y el panel, no.
    if (url.pathname === '/robots.txt') return texto(ROBOTS, 'text/plain');
    if (url.pathname === '/sitemap.xml') return texto(sitemap(), 'application/xml');
    if (url.pathname === '/llms.txt') return texto(llms(), 'text/plain');
    if (partes[0] === 'blog') {
      // Una sola dirección por página: /blog y /blog/<slug>, en minúsculas y sin barra al final.
      const canonica = partes.length === 1 ? '/blog' : `/blog/${partes[1]}`;
      if (partes.length <= 2 && url.pathname !== canonica) {
        url.pathname = canonica;
        return Response.redirect(url.toString(), 301);
      }
      if (partes.length === 1) return html(paginaBlog());
      if (partes.length === 2 && partes[1] === 'rss.xml') return texto(rssBlog(), 'application/rss+xml');
      const post = partes.length === 2 ? buscarPost(partes[1]) : null;
      return post ? html(paginaPost(post)) : html(paginaBlog(), 404);
    }
    // Los feeds que Make lee para publicar en Instagram y Facebook (redes.js). Las imágenes
    // (/social/<archivo>.jpg) las sirve Cloudflare desde public/social/ sin pasar por aquí.
    if (partes[0] === 'social') {
      if (url.pathname === '/social/all.xml') return texto(feedTodos(), 'application/rss+xml', 'no-store');
      const canal = /^\/social\/([a-z]+)\.xml$/.exec(url.pathname)?.[1];
      if (CANALES.includes(canal)) return texto(feedCanal(canal), 'application/rss+xml', 'no-store');
      const item = /^\/social\/items\/([a-z0-9-]+)\.json$/.exec(url.pathname)?.[1];
      const json = item && itemJson(item);
      if (json) return texto(json, 'application/json', 'no-store');
      const vista = partes[1] === 'preview' && partes.length === 3 && vistaPrevia(partes[2]);
      if (vista) return html(vista);
      return html(paginaPrincipal(NO_EXISTE), 404);
    }
    if (partes[0] === 'panel') {
      // Suscribirse al panel ($29 al mes), fuera del embudo. La enlaza el correo de la primera semana.
      if (partes.length === 1) return html(paginaSuscribir());
      // Entrar al panel: lleva a la subcuenta de HighLevel de cada dueño (con nuestra marca).
      if (partes.length === 2 && partes[1] === 'entrar') return html(paginaEntrar());
      // Por ahora solo la demostración. El panel real de cada negocio necesita
      // un enlace firmado para que nadie vea los números de otro.
      if (partes.length === 2 && partes[1] === 'demo') return html(paginaPanel(datosDeEjemplo()));
      if (partes.length === 3 && partes[1] === 'demo' && partes[2] === 'resenas') return html(paginaResenas(resenasDeEjemplo()));
      // Crear el panel después de pagar la suscripción ($29 al mes, aparte del stand). Demostración: todavía no crea cuentas.
      if (partes.length === 2 && partes[1] === 'registro') return html(paginaRegistro());
      return html(paginaPrincipal(NO_EXISTE), 404);
    }
    if (partes.length > 2) return html(paginaPrincipal(NO_EXISTE), 404);

    const [business, use = ''] = partes;
    const link = await env.DB.prepare(
      'SELECT destination, utm_source, utm_medium, utm_campaign, expires_at, fallback FROM links WHERE business = ? AND use = ?'
    ).bind(business, use).first();

    if (!link) return html(paginaPrincipal(NO_EXISTE), 404);

    if (link.expires_at && new Date(link.expires_at) <= new Date()) {
      return link.fallback ? reenviar(link.fallback) : html(paginaPrincipal(NO_EXISTE), 410);
    }

    const ua = request.headers.get('User-Agent') || '';
    if (request.method === 'GET' && ua && !BOTS.test(ua)) {
      const visita = env.DB.prepare(
        'INSERT INTO visits (business, use, city, device, via) VALUES (?, ?, ?, ?, ?)'
      ).bind(
        business,
        use,
        request.cf?.city ?? null,
        dispositivo(ua),
        url.searchParams.has(MARCA_NFC) ? 'nfc' : url.searchParams.has(MARCA_QR) ? 'qr' : 'escrito'
      ).run().catch((e) => console.error('No se anotó la visita:', e));
      ctx.waitUntil(visita);
    }

    return reenviar(destino(link, url.searchParams));
  },

  // Trabajo programado (wrangler.toml → [triggers]): primero revisa entregas pendientes
  // (un stand que llegó entra al conteo), luego anota el total de reseñas en Google.
  async scheduled(event, env, ctx) {
    const hoy = new Date(event.scheduledTime);
    ctx.waitUntil(
      revisarEntregas(env, { hoy })
        .catch((e) => console.error('No se revisaron las entregas:', e))
        .then(() => contarResenas(env, { hoy }))
    );
  },
};

// Destino final: las etiquetas del visitante pasan (p. ej. un id de afiliado);
// las etiquetas de campaña del enlace mandan sobre las del visitante.
function destino(link, delVisitante) {
  const d = new URL(link.destination);
  for (const [k, v] of delVisitante) {
    if (!MARCAS.has(k) && !d.searchParams.has(k)) d.searchParams.set(k, v);
  }
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
    if (link[k]) d.searchParams.set(k, link[k]);
  }
  return d.toString();
}

function dispositivo(ua) {
  if (/iphone|ipad|ipod/i.test(ua)) return 'iphone';
  if (/android/i.test(ua)) return 'android';
  if (/windows|macintosh|linux|cros/i.test(ua)) return 'computadora';
  return 'otro';
}

function reenviar(a) {
  // 302 sin caché: cada visita pasa por aquí y se cuenta.
  return new Response(null, { status: 302, headers: { Location: a, 'Cache-Control': 'no-store' } });
}

function texto(cuerpo, tipo, cache = 'public, max-age=300') {
  return new Response(cuerpo, {
    headers: { 'Content-Type': `${tipo}; charset=utf-8`, 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' },
  });
}

function html(cuerpo, status = 200) {
  return new Response(cuerpo, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=300' : 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  });
}
