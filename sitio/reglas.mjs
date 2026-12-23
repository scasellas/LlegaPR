// Lo que comparten los artículos del blog (articulos.mjs) y las publicaciones de redes (social.mjs):
// la dirección del sitio, las reglas de la marca (docs/marca/voz.md) y cómo se lee un archivo.
import { parse as leerYaml } from 'yaml';

export const SITIO = 'https://reviewspr.com';
export const MARCA = 'ReviewsPR';
export const BLOG = '/blog/';
export const PORTADA = '/';
/** Las secciones de la portada a las que se puede enlazar (los id de sticker.js). */
export const SECCIONES_PORTADA = ['#como', '#oferta', '#garantia', '#preguntas', '#pedir'];
/** Páginas fijas de public/ (Cloudflare las sirve sin .html). */
export const PAGINAS_FIJAS = ['/terminos', '/privacidad', '/perfil'];

export const NOMBRE_CORTO = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const FECHA = /^\d{4}-\d{2}-\d{2}$/;

/** Regla de la marca: los precios salen solo en el pago. Un «$» seguido de un número no pasa. */
export const PRECIO = /\$\s?\d(?:[\d,]*\d)?(?:\.\d+)?/g;

/** Lo que el estilo de la casa no usa: rayas largas y palabras huecas (docs/marca/voz.md). */
export const PROHIBIDO = [
  /—/,
  /–/,
  /\b(revolucionari[oa]s?|de clase mundial|presencia digital|reputación online|valorad[oa] en|precio regular|estimado cliente|game[- ]changer)\b/i,
];
/** Carnada de interacción, que las mismas plataformas castigan. Solo en redes. */
export const CARNADA = [/\b(comenta|escribe) ["“«']?(sí|si|yo|abajo)\b/i, /\betiqueta a\b/i, /\bdale like si\b/i];

const INGLES = new Set(
  'the and your you with for of to is are this that it how what when from have will can our we they their not but why get more'.split(' '),
);
const ESPANOL = new Set(
  'el la los las de que y en un una tu tus para con por es se no lo su al del como más te si cómo qué son hay muy ya pero'.split(' '),
);
/**
 * ¿Este texto está en inglés? ReviewsPR escribe solo en español de Puerto Rico. Cuenta palabras
 * comunes de cada idioma: es inglés si las inglesas ganan (y hay al menos dos). Palabras sueltas en
 * inglés dentro de una frase en español (counter, reviews, link) no la disparan.
 */
export function pareceIngles(texto) {
  const gana = (trozo, minimo) => {
    let en = 0;
    let es = 0;
    for (const p of trozo.toLowerCase().match(/[\p{L}']+/gu) ?? []) {
      if (INGLES.has(p)) en++;
      else if (ESPANOL.has(p)) es++;
    }
    return en >= minimo && en > es;
  };
  // El texto entero, o una sola línea (un párrafo en inglés dentro de un texto en español).
  return gana(String(texto), 2) || String(texto).split('\n').some((linea) => gana(linea, 3));
}

/** Los precios que menciona un texto, tal como están escritos. */
export const preciosDe = (texto) => String(texto).match(PRECIO) ?? [];

/** Parte un archivo en sus datos (el bloque entre ---) y el resto. null si no empieza con ese bloque. */
export function partir(fuente) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(fuente.replace(/^﻿/, '').replace(/\r\n/g, '\n'));
  if (!m) return null;
  return { datos: leerYaml(m[1]) ?? {}, resto: m[2] };
}

/** Una fecha YYYY-MM-DD, aunque YAML la haya leído como fecha. */
export const fechaDe = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ''));

/** La fecha de hoy en Puerto Rico (UTC-4 todo el año): un post «de hoy» sale aunque en UTC ya sea mañana. */
export const hoyPR = (ahora = new Date()) => new Date(ahora.getTime() - 4 * 3600e3).toISOString().slice(0, 10);

export const escapar = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
