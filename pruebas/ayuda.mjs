// Ayudas de las pruebas del blog y de redes: una copia de los ejemplos (pruebas/fixtures/content)
// en una carpeta temporal, para cambiar un archivo y ver qué dice la revisión.
import { cpSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

export const EJEMPLOS = resolve(import.meta.dirname, 'fixtures/content');
export const HOY = '2026-12-13';

/** Una copia de los ejemplos, para ensuciarla. */
export function copia() {
  const dir = mkdtempSync(join(tmpdir(), 'reviewspr-contenido-'));
  cpSync(EJEMPLOS, dir, { recursive: true });
  // En Windows git puede dejar los ejemplos con finales de línea CRLF: las pruebas cambian trozos con \n.
  for (const carpeta of ['blog', 'social'])
    for (const f of readdirSync(join(dir, carpeta)).filter((x) => x.endsWith('.md')))
      writeFileSync(join(dir, carpeta, f), readFileSync(join(dir, carpeta, f), 'utf8').replace(/\r\n/g, '\n'));
  return dir;
}

/** Cambia un trozo de un archivo de la copia (falla si el trozo no está, para que la prueba no mienta). */
export function cambiar(dir, archivo, de, a) {
  const f = join(dir, archivo);
  const antes = readFileSync(f, 'utf8');
  if (!antes.includes(de)) throw new Error(`${archivo} no trae «${de}»`);
  writeFileSync(f, antes.replace(de, a));
}

/** El mensaje del error que lanza `fn`, o '' si no lanza. */
export function problemas(fn) {
  try {
    fn();
    return '';
  } catch (e) {
    return e.message;
  }
}

/** Un PNG de cabecera (la revisión solo lee la cabecera). */
export function png(archivo, w, h) {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8);
  b.write('IHDR', 12, 'ascii');
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  writeFileSync(archivo, b);
}

/** Un JPEG de cabecera con el tamaño dado. */
export function jpg(archivo, w, h) {
  const app = Buffer.from([0xff, 0xe0, 0x00, 0x04, 0x4a, 0x46]);
  const cuadro = Buffer.alloc(10);
  cuadro.writeUInt16BE(0xffc0, 0);
  cuadro.writeUInt16BE(8, 2);
  cuadro[4] = 8;
  cuadro.writeUInt16BE(h, 5);
  cuadro.writeUInt16BE(w, 7);
  writeFileSync(archivo, Buffer.concat([Buffer.from([0xff, 0xd8]), app, cuadro]));
}
