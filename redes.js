// ReviewsPR en redes: los feeds que Make lee para publicar en Instagram y Facebook.
// /social/all.xml (todo junto: un solo escenario de Make), /social/instagram.xml, /social/facebook.xml
// y /social/items/<guid>.json (cada publicación, lista para los pasos de Make).
// Las imágenes están en public/social/ y Cloudflare las sirve tal cual en /social/<archivo>.
// Portado de Estable Studio (site/content/social.ts), sin LinkedIn ni inglés.
import { SOCIAL } from './generado/contenido.js';
import { SITIO } from './blog.js';

export const CANALES = ['instagram', 'facebook'];
const NOMBRES = { instagram: 'Instagram', facebook: 'Facebook' };

/** Hoy en Puerto Rico (UTC−4 todo el año), YYYY-MM-DD. */
export const hoyPR = (ahora = new Date()) => new Date(ahora.getTime() - 4 * 3600_000).toISOString().slice(0, 10);

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdata = (s) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

/**
 * Lo que publica un canal: los posts con versión para él, fechados hoy o antes, del más nuevo al más
 * viejo. El id es el canal y la fecha, nunca el nombre del archivo: un post al día, así que un archivo
 * renombrado o editado no parece nuevo y no se publica dos veces.
 */
export function itemsDelCanal(canal, hoy = hoyPR(), posts = SOCIAL) {
  return posts
    .filter((p) => p.date <= hoy)
    .flatMap((p) => {
      const v = p.versions.find((x) => x.channel === canal);
      if (!v) return [];
      const archivos = p.slides ?? [p.image];
      return [{
        guid: `reviewspr-${canal}-${p.date}`,
        channel: canal,
        date: p.date,
        kind: p.kind,
        format: p.slides ? 'carousel' : 'photo',
        lang: 'es',
        text: v.text,
        link: p.link || `${SITIO}/`,
        alt: p.alt,
        media: archivos.map((file) => ({ url: `${SITIO}/social/${file}`, type: file.endsWith('.jpg') ? 'image/jpeg' : 'image/png', file, bytes: p.media[file] ?? 0 })),
      }];
    })
    .slice(0, 20);
}

export const urlItem = (it) => `${SITIO}/social/items/${it.guid}.json`;

function feed(nombre, lista, todos = false) {
  const items = lista.map((it) => {
    const contenido = (m) => `<media:content url="${m.url}" medium="image" type="${m.type}"><media:description>${xml(it.alt)}</media:description></media:content>`;
    return `    <item>
      <title>${xml(it.text.split('\n')[0])}</title>
      <link>${xml(it.link)}</link>
      <guid isPermaLink="false">${it.guid}</guid>
      <pubDate>${new Date(Date.parse(`${it.date}T12:00:00Z`) + (todos ? CANALES.indexOf(it.channel) * 1000 : 0)).toUTCString()}</pubDate>
${todos ? `      <category>${it.channel}</category>\n` : ''}      <category>${it.kind}</category>
      <category>${it.format}</category>
      <source url="${urlItem(it)}">${it.guid}</source>
      <description>${cdata(it.text)}</description>
${it.media.map((m) => `      <enclosure url="${m.url}" length="${m.bytes}" type="${m.type}" />`).join('\n')}
      ${it.media.length > 1 ? `<media:group>${it.media.map(contenido).join('')}</media:group>` : contenido(it.media[0])}
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>ReviewsPR en ${todos ? 'redes' : nombre}</title>
    <link>${SITIO}/</link>
    <description>Publicaciones de ReviewsPR para ${nombre}.</description>
${items.join('\n')}
  </channel>
</rss>
`;
}

/** /social/<canal>.xml */
export const feedCanal = (canal, hoy = hoyPR(), posts = SOCIAL) => feed(NOMBRES[canal], itemsDelCanal(canal, hoy, posts));

/** /social/all.xml: los dos canales en un feed, para un solo escenario de Make. Instagram primero cada día. */
export function feedTodos(hoy = hoyPR(), posts = SOCIAL) {
  const items = CANALES.flatMap((c) => itemsDelCanal(c, hoy, posts))
    .sort((a, b) => b.date.localeCompare(a.date) || CANALES.indexOf(b.channel) - CANALES.indexOf(a.channel))
    .slice(0, 30);
  return feed('Instagram y Facebook', items, true);
}

/**
 * /social/items/<guid>.json: una publicación como datos. Make lo lee (es el <source> del feed) y
 * publica desde `publish`, con los campos como los toman sus pasos:
 * - `image_url`: la foto de un post de foto, o null.
 * - `images`: las láminas de un carrusel, en orden, como las toma el paso de carrusel de Instagram.
 * - `photos`: solo Facebook: la foto o las láminas, como las toma su paso «post with photos».
 */
export function itemJson(guid, hoy = hoyPR(), posts = SOCIAL) {
  const it = CANALES.flatMap((c) => itemsDelCanal(c, hoy, posts)).find((x) => x.guid === guid);
  if (!it) return null;
  return JSON.stringify({
    guid: it.guid, channel: it.channel, date: it.date, kind: it.kind, format: it.format, lang: it.lang,
    text: it.text, link: it.link, alt: it.alt,
    media: it.media.map((m) => ({ url: m.url, type: m.type })),
    publish: {
      text: it.text,
      image_url: it.format === 'photo' ? it.media[0].url : null,
      images: it.format === 'carousel' ? it.media.map((m) => ({ media_type: 'IMAGE', image_url: m.url })) : [],
      photos: it.channel === 'facebook' ? it.media.map((m) => ({ type: 'url', url: m.url })) : [],
      video_url: null,
    },
  }, null, 2);
}

/**
 * /social/preview/<archivo>: cómo se va a ver un post, para la tarjeta de aprobación (el pull request).
 * Enseña también los programados para después de hoy; nada aquí se publica.
 */
export function vistaPrevia(key, posts = SOCIAL) {
  const p = posts.find((x) => x.key === key);
  if (!p) return null;
  const imgs = (p.slides ?? [p.image]).map((f) => `<img src="/social/${f}" alt="${xml(p.alt)}" width="540" height="675">`).join('');
  const versiones = p.versions.map((v) => `<section><h2>${NOMBRES[v.channel]}</h2><div class="medios">${imgs}</div><p class="texto">${xml(v.text)}</p></section>`).join('');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Vista previa: ${xml(p.key)}</title>
<style>body{margin:0;padding:2rem;background:#F4EFE6;color:#14110F;font:16px/1.5 system-ui,sans-serif}section{background:#fff;border-radius:16px;padding:1.25rem;margin:0 0 1.5rem;max-width:62rem}.medios{display:flex;gap:.75rem;overflow-x:auto}.medios img{width:270px;height:auto;border-radius:8px;flex:none}.texto{white-space:pre-wrap}.meta{color:#5E574F}</style>
</head><body>
<h1>${xml(p.key)}</h1>
<p class="meta">Vista previa para aprobar. Sale el ${xml(p.date)} (${p.slides ? `carrusel de ${p.slides.length} láminas` : 'foto'}). Texto alternativo: ${xml(p.alt)}</p>
${versiones}
</body></html>`;
}
