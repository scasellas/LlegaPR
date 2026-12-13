// Las publicaciones de redes: un archivo por día en content/social/, con una versión para cada red
// (Instagram y Facebook) y sus imágenes en content/social/images/: la imagen cuadrada o la 4:5
// (una foto), las láminas (un carrusel) o el video con su portada (un Reel). Facebook lleva su
// propio texto y sale con los mismos archivos que Instagram.
// El sitio publica un feed por red (/social/<red>.xml) y uno con todas (/social/all.xml) que la
// automatización (Make) vigila, más un JSON por publicación (/social/items/<guid>.json): la misma
// publicación como datos, con una parte `publish` en la forma que piden los pasos de publicar.
// El <source> de cada item del feed es la dirección de su JSON.
// La API de Instagram solo acepta imágenes JPEG, así que lo que va para allá son archivos .jpg.
// Cada publicación se revisa aquí al construir; una que rompe una regla detiene la construcción y
// nunca llega a una red. Formato: content/social/README.md.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse as leerYaml } from 'yaml';
import {
  BLOG,
  CARNADA,
  MARCA,
  PAGINAS_FIJAS,
  PORTADA,
  PROHIBIDO,
  SECCIONES_PORTADA,
  SITIO,
  escapar,
  fechaDe,
  hoyPR,
  pareceIngles,
  partir,
  preciosDe,
} from './reglas.mjs';
import { cargarArticulos } from './articulos.mjs';

export const DIR_SOCIAL = resolve(import.meta.dirname, '../content/social');
/** Donde otro agente guarda la configuración de redes. Si no está, valen los límites de abajo. */
export const CONFIG_SOCIAL = resolve(import.meta.dirname, '../content-pipeline/social/social.config.yaml');

export const KINDS = ['launch', 'blog', 'tip', 'myth', 'work'];
export const CHANNELS = ['instagram', 'facebook'];
const NOMBRES = { instagram: 'Instagram', facebook: 'Facebook' };
/** Cómo sale una publicación: una foto, un carrusel de láminas o un Reel. */
export const formatoDe = (p) => (p.video ? 'reel' : p.slides ? 'carousel' : 'photo');
const LAMINA = [
  [1080, 1350],
  [1080, 1080],
];

/**
 * Lo que acepta cada red. Instagram enseña ~125 caracteres antes de «más»; a Facebook se le piden
 * 140. `links`: si el texto puede llevar direcciones (el de Instagram no: no se pueden tocar, así
 * que manda a la gente al enlace del perfil).
 */
export const REGLAS = {
  instagram: { min: 150, max: 2200, hook: 125, hashtags: [3, 8], links: false, sizes: LAMINA },
  facebook: { min: 150, max: 2200, hook: 140, hashtags: [0, 3], links: true, sizes: LAMINA },
};

/**
 * Las reglas con el largo que pide social.config.yaml (channels.<red>.chars: [mínimo, máximo]), si
 * el archivo existe y lo trae. Nunca más flojas que lo que la red misma acepta.
 */
export function reglasCon(config) {
  const reglas = structuredClone(REGLAS);
  for (const c of CHANNELS) {
    const chars = config?.channels?.[c]?.chars;
    if (Array.isArray(chars) && chars.length === 2 && chars.every((n) => Number.isInteger(n) && n > 0) && chars[0] < chars[1]) {
      reglas[c].min = Math.max(1, chars[0]);
      reglas[c].max = Math.min(REGLAS[c].max, chars[1]);
    }
  }
  return reglas;
}

/** social.config.yaml leído, o null si no está o no se puede leer. */
export function leerConfig(archivo = CONFIG_SOCIAL) {
  if (!existsSync(archivo)) return null;
  try {
    return leerYaml(readFileSync(archivo, 'utf8')) ?? null;
  } catch (e) {
    throw new Error(`${archivo} no se puede leer: ${e.message}`);
  }
}

const NOMBRE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(-[a-z0-9]+)*)$/;
const SECCION = /^<!--\s*([a-z]+)\s+([a-z]{2})\s*-->\s*$/m;
const MARKDOWN = /(\*\*|__|^#{1,6} |\]\(|^> )/m;
const igual = (s) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim();

/** El nombre de una imagen: un PNG, o un JPEG (.jpg), que es lo que acepta Instagram. */
const IMAGEN = /^[a-z0-9-]+\.(png|jpg)$/;
const esJpeg = (nombre) => nombre.endsWith('.jpg');

/** Qué es un archivo de imagen y su ancho y alto, leídos de su cabecera. */
export function infoImagen(archivo) {
  const b = readFileSync(archivo);
  if (b.length >= 24 && b.toString('ascii', 1, 4) === 'PNG')
    return { type: 'png', size: [b.readUInt32BE(16), b.readUInt32BE(20)] };
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let p = 2;
  while (p + 9 <= b.length && b[p] === 0xff) {
    const marca = b[p + 1];
    // De SOF0 a SOF15 traen el tamaño; DHT (c4), JPG (c8) y DAC (cc) caen en el rango pero no son cuadros.
    if (marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca))
      return { type: 'jpeg', size: [b.readUInt16BE(p + 7), b.readUInt16BE(p + 5)] };
    p += 2 + b.readUInt16BE(p + 2);
  }
  return null;
}

/** La duración (s) y el tamaño de la pista de video, de las cajas de cabecera de un MP4. */
export function infoMp4(archivo) {
  const b = readFileSync(archivo);
  let duration = 0;
  let width = 0;
  let height = 0;
  const recorrer = (desde, hasta) => {
    let p = desde;
    while (p + 8 <= hasta) {
      let size = b.readUInt32BE(p);
      const type = b.toString('ascii', p + 4, p + 8);
      let cab = 8;
      if (size === 1) {
        size = Number(b.readBigUInt64BE(p + 8));
        cab = 16;
      } else if (size === 0) size = hasta - p;
      if (size < cab || p + size > hasta) return;
      if (type === 'moov' || type === 'trak') recorrer(p + cab, p + size);
      else if (type === 'mvhd') {
        const v1 = b[p + cab] === 1;
        const o = p + cab + (v1 ? 20 : 12);
        const escala = b.readUInt32BE(o);
        duration = (v1 ? Number(b.readBigUInt64BE(o + 4)) : b.readUInt32BE(o + 4)) / escala;
      } else if (type === 'tkhd') {
        const w = b.readUInt32BE(p + size - 8) / 65536;
        const h = b.readUInt32BE(p + size - 4) / 65536;
        if (w && h) {
          width = w;
          height = h;
        }
      }
      p += size;
    }
  };
  recorrer(0, b.length);
  return duration ? { duration, width, height } : null;
}

/**
 * Todas las publicaciones, de la más nueva a la más vieja. `dir` es content/social/ (las pruebas
 * pasan una carpeta de ejemplos); sus imágenes están en `<dir>/images/`. `articulos` son los del
 * blog (para saber a qué páginas se puede enlazar) y `config` lo leído de social.config.yaml.
 */
export function cargarSocial(dir = DIR_SOCIAL, { articulos, config = leerConfig() } = {}) {
  const imagenes = join(dir, 'images');
  const archivos = existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.md') && f !== 'README.md')
        .sort()
    : [];
  const errores = [];
  const posts = [];
  if (!archivos.length) return posts;
  const reglas = reglasCon(config);
  articulos ??= cargarArticulos();
  const paginas = new Set([PORTADA, ...PAGINAS_FIJAS, ...(articulos.length ? [BLOG] : []), ...articulos.map((a) => a.path)]);
  const dias = new Map();

  for (const archivo of archivos) {
    const err = (msg) => errores.push(`content/social/${archivo}: ${msg}`);
    const key = archivo.replace(/\.md$/, '');
    const nombre = NOMBRE.exec(key);
    if (!nombre) {
      err('el nombre del archivo va como YYYY-MM-DD-palabras-con-guiones.md');
      continue;
    }
    const partes = partir(readFileSync(join(dir, archivo), 'utf8'));
    if (!partes) {
      err('tiene que empezar con sus datos entre líneas ---');
      continue;
    }
    const { datos: meta, resto } = partes;

    const date = fechaDe(meta.date);
    if (date !== nombre[1]) err(`date (${date || 'falta'}) tiene que ser la fecha del nombre del archivo (${nombre[1]})`);
    if (dias.has(date)) err(`${dias.get(date)}.md ya publica el ${date}; una publicación al día`);
    dias.set(date, key);
    const kind = meta.kind;
    if (!KINDS.includes(kind)) err(`kind tiene que ser uno de ${KINDS.join(', ')}`);

    // Las versiones: secciones <!-- red es -->.
    const trozos = resto.split(SECCION);
    const versiones = [];
    for (let i = 1; i < trozos.length; i += 3)
      versiones.push({ channel: trozos[i], lang: trozos[i + 1], text: trozos[i + 2].trim() });
    if (!versiones.length) err('sin versiones: añade las secciones <!-- instagram es --> y <!-- facebook es -->');
    for (const v of versiones) {
      if (!CHANNELS.includes(v.channel))
        err(`<!-- ${v.channel} ${v.lang} -->: ${MARCA} publica solo en ${CHANNELS.join(' y ')}; quita esta versión`);
      else if (v.lang !== 'es')
        err(`<!-- ${v.channel} ${v.lang} -->: ${MARCA} escribe solo en español; ponla como <!-- ${v.channel} es -->`);
    }
    for (const c of CHANNELS)
      if (versiones.filter((v) => v.channel === c).length > 1) err(`dos versiones de ${c}; una por red`);
    const validas = versiones.filter((v) => CHANNELS.includes(v.channel));

    // Las imágenes.
    const revisar = (campo, nombreArchivo, permitidos) => {
      const imagen = String(nombreArchivo ?? '');
      if (!imagen) return '';
      const f = join(imagenes, imagen);
      if (!IMAGEN.test(imagen))
        err(`${campo}: el nombre de una imagen de content/social/images/ (minúsculas-con-guiones.jpg, o .png)`);
      else if (!existsSync(f)) err(`${campo} ${imagen} no está en content/social/images/`);
      else {
        const info = infoImagen(f);
        const dice = esJpeg(imagen) ? 'jpeg' : 'png';
        if (!info) err(`${campo} ${imagen} no es un PNG ni un JPEG`);
        else if (info.type !== dice)
          err(`${campo} ${imagen} es un archivo ${info.type.toUpperCase()}; guárdalo otra vez con ese nombre`);
        else if (!permitidos.some(([w, h]) => w === info.size[0] && h === info.size[1]))
          err(`${campo} ${imagen} mide ${info.size.join(' × ')}; usa ${permitidos.map((s) => s.join(' × ')).join(', ')}`);
        if (statSync(f).size > 5_000_000) err(`${campo} ${imagen} pasa de 5 MB`);
      }
      return imagen;
    };
    const image = revisar('image', meta.image, [[1080, 1080]]);
    // Un video: el Reel, con su portada. Su guion (`reel:`) queda en el archivo para la revisión.
    const esVideo = !!meta.video;
    let video;
    let poster;
    if (esVideo) {
      video = String(meta.video);
      const f = join(imagenes, video);
      if (!/^[a-z0-9-]+\.mp4$/.test(video)) err('video: el nombre de un MP4 de content/social/images/ (minúsculas-con-guiones.mp4)');
      else if (!existsSync(f)) err(`video ${video} no está en content/social/images/`);
      else {
        const info = infoMp4(f);
        if (!info) err(`video ${video} no es un MP4 que se pueda leer`);
        else {
          if (info.width !== 1080 || info.height !== 1920)
            err(`video ${video} mide ${info.width} × ${info.height}; usa 1080 × 1920 (vertical)`);
          if (info.duration < 3 || info.duration > 90)
            err(`video ${video} dura ${info.duration.toFixed(1)} s; va entre 3 y 90 s`);
        }
        if (statSync(f).size > 50_000_000) err(`video ${video} pasa de 50 MB`);
      }
      poster = revisar('poster', meta.poster, [[1080, 1920]]) || undefined;
      if (!poster) err('poster: falta la portada del video (1080 × 1920)');
      if (meta.image_portrait || meta.slides) err('una publicación con video lleva el video y su portada; sin image_portrait ni slides');
      if (!meta.reel) err('reel: falta el guion del video');
    } else if (meta.poster) err('poster: solo una publicación con video lleva portada');
    // La imagen 4:5: una foto la usa cuando la hay; si no, la cuadrada.
    const portrait = (!esVideo && revisar('image_portrait', meta.image_portrait, [[1080, 1350]])) || undefined;
    // Las láminas: un carrusel, de 2 a 10, todas del mismo tamaño.
    let slides;
    if (meta.slides !== undefined && !esVideo) {
      const lista = Array.isArray(meta.slides) ? meta.slides.map(String) : [];
      if (lista.length < 2 || lista.length > 10) err('slides: un carrusel lleva de 2 a 10 imágenes');
      else {
        const tamanos = lista.map((f, i) => {
          const ok = revisar(`slides.${i + 1}`, f, LAMINA);
          return ok && existsSync(join(imagenes, ok)) ? (infoImagen(join(imagenes, ok))?.size ?? null) : null;
        });
        const primero = tamanos.find((x) => x);
        if (primero && tamanos.some((x) => x && (x[0] !== primero[0] || x[1] !== primero[1])))
          err('slides: todas las láminas van del mismo tamaño');
        slides = lista;
      }
      if (portrait) err('image_portrait: un carrusel sale con sus láminas; quita image_portrait');
    }
    if (!image && !portrait && !slides && !esVideo)
      err('falta la imagen: image (1080 × 1080), image_portrait (1080 × 1350), slides (un carrusel) o video (un Reel)');
    // Una imagen distinta para una red.
    const images = {};
    for (const [c, f] of Object.entries(meta.images ?? {})) {
      if (!CHANNELS.includes(c)) {
        err(`images.${c}: no es una red (${CHANNELS.join(', ')})`);
        continue;
      }
      images[c] = revisar(`images.${c}`, f, reglas[c].sizes);
    }
    // La API de Instagram solo acepta JPEG: lo que esta publicación manda allá tiene que serlo.
    // Facebook sale con los mismos archivos, así que la regla vale con cualquiera de las dos redes.
    if (!esVideo && validas.length) {
      const enviadas = slides
        ? slides.map((f, i) => [`slides.${i + 1}`, f])
        : [
            ...(images.instagram ? [['images.instagram', images.instagram]] : []),
            ...(portrait ? [['image_portrait', portrait]] : image ? [['image', image]] : []),
          ];
      for (const [campo, f] of enviadas)
        if (IMAGEN.test(f) && !esJpeg(f))
          err(`${campo} ${f}: Instagram solo acepta imágenes JPEG; ponle ${f.replace(/\.png$/, '.jpg')} y guárdala otra vez`);
    }
    const alt = String(meta.alt?.es ?? '').trim();
    if (meta.alt?.en !== undefined) err(`alt.en: ${MARCA} escribe solo en español; quita alt.en`);
    if (!alt) err('alt.es: describe la imagen en español para los lectores de pantalla');
    else if (alt.length > 250) err('alt.es pasa de 250 caracteres');

    // La página a la que apunta.
    if (meta.link?.en !== undefined) err(`link.en: ${MARCA} no tiene páginas en inglés; quita link.en`);
    const link = meta.link ? String(meta.link.es ?? '') : '';
    if (meta.link && !link) err('link.es: la dirección completa de la página a la que apunta');
    if (link && !link.startsWith(`${SITIO}/`)) err(`link: ${link} tiene que ser una dirección completa de reviewspr.com`);
    else if (link && !paginas.has(link.slice(SITIO.length).split('#')[0]))
      err(`link: ${link} no es una página del sitio (las direcciones del blog terminan en /)`);
    if (kind === 'blog' && !link.includes('/blog/')) err('una publicación de un artículo necesita link.es: la dirección del artículo');

    for (const v of validas) {
      const donde = v.channel;
      const r = reglas[v.channel];
      const texto = v.text;
      if (texto.length > r.max) err(`${donde}: ${texto.length} caracteres (máximo ${r.max})`);
      if (texto.length < r.min) err(`${donde}: ${texto.length} caracteres (mínimo ${r.min}); di algo útil`);
      const gancho = texto.split('\n')[0];
      if (gancho.length > r.hook)
        err(`${donde}: la primera línea tiene ${gancho.length} caracteres; ${NOMBRES[v.channel]} enseña unos ${r.hook} antes de «más»`);
      if (MARKDOWN.test(texto)) err(`${donde}: sin Markdown (sale tal cual); texto simple, direcciones completas`);
      const etiquetas = texto.match(/(^|\s)#[\p{L}\d_]+/gu) ?? [];
      if (etiquetas.length < r.hashtags[0] || etiquetas.length > r.hashtags[1])
        err(`${donde}: lleva de ${r.hashtags[0]} a ${r.hashtags[1]} hashtags (tiene ${etiquetas.length})`);
      for (const re of [...PROHIBIDO, ...CARNADA]) {
        const hallado = re.exec(texto);
        if (hallado) err(`${donde}: usa "${hallado[0]}" (sin rayas — ni –, palabras huecas ni carnada de interacción)`);
      }
      for (const p of new Set(preciosDe(texto)))
        err(`${donde}: menciona el precio ${p}; en redes no va ningún precio (regla de la marca)`);
      if (pareceIngles(texto)) err(`${donde}: parece estar en inglés; ${MARCA} escribe solo en español`);

      const urls = [...texto.matchAll(/https?:\/\/[^\s)]+/g)].map((x) => x[0].replace(/[.,;:!?]+$/, ''));
      if (!r.links) {
        // Instagram: sin direcciones en el texto (no se pueden tocar); se manda al enlace del perfil.
        if (urls.length) err(`${donde}: el texto de Instagram no lleva enlaces; di «link en la bio»`);
        if (link && !/\b(link|enlace)\b.{0,12}\b(bio|perfil)\b/i.test(texto))
          err(`${donde}: manda a la gente al enlace del perfil («link en la bio»)`);
        continue;
      }
      for (const cruda of new Set(urls)) {
        const url = cruda === SITIO ? `${SITIO}/` : cruda; // el dominio solo es la portada
        if (!url.startsWith(`${SITIO}/`)) {
          err(`${donde}: el enlace ${url}: solo se enlaza a páginas de reviewspr.com`);
          continue;
        }
        const [ruta, ancla] = url.slice(SITIO.length).split('#');
        if (!paginas.has(ruta)) err(`${donde}: el enlace ${url} no es una página del sitio (las direcciones del blog terminan en /)`);
        if (ancla && ruta === PORTADA && !SECCIONES_PORTADA.includes(`#${ancla}`))
          err(`${donde}: el enlace ${url}: la portada no tiene #${ancla}`);
      }
      if (kind === 'blog' && link && !texto.includes(link)) err(`${donde}: enlaza al artículo (${link})`);
    }

    // Lo escrito en las imágenes y lo dicho en el Reel es tan público como los textos: las mismas reglas.
    const dibujado = [alt];
    const juntar = (v) => {
      if (typeof v === 'string') dibujado.push(v);
      else if (Array.isArray(v)) v.forEach(juntar);
      else if (v && typeof v === 'object') Object.values(v).forEach(juntar);
    };
    [meta.card, meta.cards, meta.reel].forEach(juntar);
    for (const texto of dibujado) {
      const donde = `en una tarjeta, el Reel o el alt ("${texto.length > 40 ? `${texto.slice(0, 40)}…` : texto}")`;
      for (const re of [...PROHIBIDO, ...CARNADA]) {
        const hallado = re.exec(texto);
        if (hallado) err(`${donde}: usa "${hallado[0]}" (sin rayas — ni –, palabras huecas ni carnada de interacción)`);
      }
      for (const p of new Set(preciosDe(texto))) err(`${donde}: menciona el precio ${p}; en redes no va ningún precio (regla de la marca)`);
      if (pareceIngles(texto)) err(`${donde}: parece estar en inglés; ${MARCA} escribe solo en español`);
    }

    // Nada sale dos veces: un artículo se comparte una vez, y ninguna red abre dos publicaciones igual.
    for (const v of validas) {
      const repetida = posts.find((p) =>
        p.versions.some((o) => o.channel === v.channel && igual(o.text.split('\n')[0]) === igual(v.text.split('\n')[0])),
      );
      if (repetida) err(`${v.channel}: abre con la misma línea que ${repetida.key}.md`);
    }
    if (kind === 'blog' && link) {
      const compartido = posts.find((p) => p.kind === 'blog' && p.link === link);
      if (compartido) err(`ese artículo ya se compartió en ${compartido.key}.md`);
    }

    posts.push({ key, date, kind, image, image_portrait: portrait, slides, video, poster, images, alt, link, versions: validas });
  }

  if (errores.length) throw new Error(`Las publicaciones de redes no pasan la revisión:\n  - ${errores.join('\n  - ')}`);
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

const cdata = (s) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

/** Los archivos de content/social/images/ que usa una publicación (los que el sitio tiene que servir). */
export const archivosDe = (p) =>
  [p.image, p.image_portrait, p.video, p.poster, ...(p.slides ?? []), ...Object.values(p.images ?? {})].filter(Boolean);

/**
 * Lo que lista el feed de una red: las publicaciones con versión para ella, con fecha de hoy o
 * anterior, la más nueva primero. El guid es la red y la fecha, nunca el nombre del archivo: una
 * al día, así que un archivo renombrado o editado no parece nuevo ni se publica dos veces.
 */
export function itemsDe(channel, posts, hoy = hoyPR()) {
  return posts
    .filter((p) => p.date <= hoy)
    .flatMap((p) => {
      const v = p.versions.find((x) => x.channel === channel);
      if (!v) return [];
      const imagen = p.images?.[channel] ?? p.image_portrait ?? p.image;
      const conVideo = !!p.video;
      const conLaminas = !!p.slides && !conVideo;
      const archivos = conVideo ? [p.video] : conLaminas ? p.slides : [imagen];
      return [
        {
          guid: `reviewspr-${channel}-${p.date}`,
          channel,
          date: p.date,
          kind: p.kind,
          format: conVideo ? 'reel' : conLaminas ? 'carousel' : 'photo',
          lang: v.lang,
          text: v.text,
          link: p.link || SITIO + PORTADA,
          alt: p.alt,
          media: archivos.map((file) => ({
            url: `${SITIO}/social/${file}`,
            type: conVideo ? 'video/mp4' : esJpeg(file) ? 'image/jpeg' : 'image/png',
            file,
          })),
          poster: conVideo && p.poster ? `${SITIO}/social/${p.poster}` : undefined,
        },
      ];
    })
    .slice(0, 20);
}

/** Donde está el JSON de un item: /social/items/<guid>.json. */
export const urlItem = (it) => `${SITIO}/social/items/${it.guid}.json`;

/** /social/<red>.xml: las publicaciones más nuevas con versión para esa red. */
export function feedDe(channel, posts, hoy = hoyPR(), imagenes = join(DIR_SOCIAL, 'images')) {
  return feedXml(NOMBRES[channel], itemsDe(channel, posts, hoy), imagenes);
}

/**
 * /social/all.xml: los items de todas las redes en un solo feed, para una automatización que corre
 * como un solo escenario. Son los mismos items, con los mismos guid y JSON; la primera categoría
 * de cada uno es su red. Los de un mismo día van a un segundo de distancia, para que un lector que
 * sigue la fecha más nueva los vea todos.
 */
export function feedTodo(posts, hoy = hoyPR(), imagenes = join(DIR_SOCIAL, 'images')) {
  const items = CHANNELS.flatMap((c) => itemsDe(c, posts, hoy))
    .sort((a, b) => b.date.localeCompare(a.date) || CHANNELS.indexOf(b.channel) - CHANNELS.indexOf(a.channel))
    .slice(0, 30);
  return feedXml('every channel', items, imagenes, true);
}

function feedXml(nombre, lista, imagenes, todo = false) {
  const items = lista.map((it) => {
    const peso = (file) => (existsSync(join(imagenes, file)) ? statSync(join(imagenes, file)).size : 0);
    const adjuntos = it.media.map((m) => `      <enclosure url="${m.url}" length="${peso(m.file)}" type="${m.type}" />`);
    const contenido = (m) =>
      `<media:content url="${m.url}" medium="${m.type.startsWith('video') ? 'video' : 'image'}" type="${m.type}"><media:description>${escapar(it.alt)}</media:description>${it.poster ? `<media:thumbnail url="${it.poster}" />` : ''}</media:content>`;
    const media =
      it.media.length > 1
        ? `      <media:group>${it.media.map(contenido).join('')}</media:group>`
        : `      ${contenido(it.media[0])}`;
    return `    <item>
      <title>${escapar(it.text.split('\n')[0])}</title>
      <link>${escapar(it.link)}</link>
      <guid isPermaLink="false">${it.guid}</guid>
      <pubDate>${new Date(Date.parse(`${it.date}T12:00:00Z`) + (todo ? CHANNELS.indexOf(it.channel) * 1000 : 0)).toUTCString()}</pubDate>
${todo ? `      <category>${it.channel}</category>\n` : ''}      <category>${it.kind}</category>
      <category>${it.format}</category>
      <source url="${urlItem(it)}">${it.guid}</source>
      <description>${cdata(it.text)}</description>
${adjuntos.join('\n')}
${media}
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${MARCA} on ${todo ? 'social media' : nombre}</title>
    <link>${SITIO}/</link>
    <description>Posts queued for ${MARCA} on ${nombre}.</description>
${items.join('\n')}${items.length ? '\n' : ''}  </channel>
</rss>
`;
}

/**
 * /social/items/<guid>.json: un item del feed como JSON. La automatización lo lee (su dirección es
 * el <source> del item) y publica desde `publish`, cuyos campos ya vienen en la forma que piden sus
 * pasos:
 * - `text`: el texto tal como lo toma la red.
 * - `image_url`: la imagen de una foto, o null.
 * - `images`: las láminas de un carrusel en orden, como las pide el paso de carrusel de Instagram; si no, vacío.
 * - `photos`: solo Facebook: la foto, o las láminas en orden, como las pide su paso de «publicar con fotos»; si no, vacío.
 * - `video_url`: el MP4 de un Reel, o null.
 */
export function jsonItem(it) {
  const video = it.format === 'reel';
  return JSON.stringify(
    {
      guid: it.guid,
      channel: it.channel,
      date: it.date,
      kind: it.kind,
      format: it.format,
      lang: it.lang,
      text: it.text,
      link: it.link,
      alt: it.alt,
      media: it.media.map((m) => ({ url: m.url, type: m.type })),
      poster: it.poster ?? null,
      publish: {
        text: it.text,
        image_url: it.format === 'photo' ? it.media[0].url : null,
        images: it.format === 'carousel' ? it.media.map((m) => ({ media_type: 'IMAGE', image_url: m.url })) : [],
        photos: it.channel === 'facebook' && !video ? it.media.map((m) => ({ type: 'url', url: m.url })) : [],
        video_url: video ? it.media[0].url : null,
      },
    },
    null,
    2,
  );
}

/** Donde está la vista previa de una publicación: /social/preview/<nombre del archivo>/. */
export const rutaVista = (p) => `/social/preview/${p.key}/`;

/**
 * /social/preview/<nombre del archivo>/: una publicación tal como sale, para aprobarla. El texto de
 * cada red con lo que esa red recibe (la imagen, las láminas en orden o el Reel). No se indexa, no
 * está en el mapa del sitio y no carga nada de fuera. A diferencia de los feeds, enseña la
 * publicación sea cual sea su fecha.
 */
export function vistaPrevia(p) {
  const tarjetas = CHANNELS.flatMap((channel) => {
    const it = itemsDe(channel, [p], '9999-12-31')[0];
    if (!it) return [];
    const media =
      it.media[0].type === 'video/mp4'
        ? `<video controls playsinline preload="metadata" src="/social/${it.media[0].file}"${p.poster ? ` poster="/social/${p.poster}"` : ''}></video>`
        : it.media.length > 1
          ? `<div class="slides">${it.media.map((m, i) => `<figure><img src="/social/${m.file}" alt="" loading="lazy"><figcaption>${i + 1} / ${it.media.length}</figcaption></figure>`).join('')}</div>`
          : `<img src="/social/${it.media[0].file}" alt="${escapar(it.alt)}">`;
    const texto = `<p class="text">${escapar(it.text)}</p>`;
    // Instagram enseña la imagen primero y el texto debajo; Facebook, el texto primero.
    const cuerpo = channel === 'instagram' ? media + texto : texto + media;
    return [
      `<section>
  <h2>${NOMBRES[channel]}</h2>
  <p class="meta">${it.format} · ${it.text.length} caracteres${REGLAS[channel].links ? '' : ' · enlace en el perfil'}</p>
  <article>${cuerpo}</article>
  <p class="meta">Texto alternativo: ${escapar(it.alt)}</p>
</section>`,
    ];
  });
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Vista previa: ${escapar(p.key)}</title>
<style>
:root { color-scheme: light dark; --bg: #f4efe6; --card: #fff; --ink: #14110f; --soft: #5e574f; --line: #ddd5c8; }
@media (prefers-color-scheme: dark) { :root { --bg: #14110f; --card: #201d1b; --ink: #f4efe6; --soft: #a8a29b; --line: #3a342e; } }
* { box-sizing: border-box; }
body { margin: 0; padding: 20px 16px 48px; background: var(--bg); color: var(--ink); font: 16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
main { max-width: 560px; margin: 0 auto; }
h1 { font-size: 20px; margin: 0 0 4px; overflow-wrap: anywhere; }
h2 { font-size: 18px; margin: 32px 0 2px; }
.meta { margin: 0 0 10px; color: var(--soft); font-size: 14px; }
article { background: var(--card); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; margin-bottom: 10px; }
.text { margin: 0; padding: 14px 16px; white-space: pre-wrap; overflow-wrap: anywhere; }
img, video { display: block; width: 100%; height: auto; }
.slides { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 8px 8px; }
.slides figure { flex: 0 0 86%; margin: 0; scroll-snap-align: center; }
.slides figcaption { text-align: center; color: var(--soft); font-size: 13px; padding-top: 4px; }
</style>
</head>
<body>
<main>
<h1>${escapar(p.key)}</h1>
<p class="meta">Vista previa para aprobar. Sale el ${escapar(p.date)}, tipo: ${escapar(p.kind)}. Nada de esto se publica hasta que el pull request se une a main.</p>
${tarjetas.join('\n')}
</main>
</body>
</html>
`;
}
