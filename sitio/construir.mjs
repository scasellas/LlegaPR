// Construye dist/, lo que Cloudflare sirve como archivos fijos (wrangler.toml, [assets]): una copia
// de public/ más el blog (/blog/), el mapa del sitio (/sitemap.xml) y lo de redes (/social/: los
// feeds, un JSON por publicación, las vistas previas y las imágenes que usan).
// Todo lo demás (la portada, los enlaces cortos, el panel) lo sigue respondiendo worker.js.
// Los artículos y las publicaciones se revisan al cargarlos: uno que rompe una regla detiene todo.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { cargarArticulos } from './articulos.mjs';
import { RUTA_CSS, cssBlog, mapaDelSitio, paginaArticulo, paginaIndice, piezasDePortada } from './paginas.mjs';
import { hoyPR } from './reglas.mjs';
import { CHANNELS, archivosDe, cargarSocial, feedDe, feedTodo, itemsDe, jsonItem, leerConfig, rutaVista, vistaPrevia } from './social.mjs';
import { paginaSticker } from '../sticker.js';

const RAIZ = resolve(import.meta.dirname, '..');

/** El contenido de blog-estado.js: lo que la portada necesita saber del blog. */
export const estadoBlog = (hay) =>
  `// ¿El blog tiene al menos un artículo? La portada enseña el enlace «Blog» en el pie solo si lo hay.
// Este archivo lo escribe \`npm run build\` (sitio/construir.mjs) cuando la respuesta cambia: no lo edites a mano.
export const HAY_BLOG = ${hay};
`;

/**
 * Construye el sitio. Las pruebas pasan sus propias carpetas; `npm run build` usa las del proyecto.
 * - contenido: la carpeta con blog/ y social/ (content/).
 * - publico: los archivos fijos que se copian tal cual (public/).
 * - salida: donde queda todo (dist/).
 * - estado: el archivo blog-estado.js que lee la portada (null: no escribirlo).
 * - hoy: la fecha desde la que una publicación de redes ya entra a los feeds.
 */
export function construir({
  contenido = join(RAIZ, 'content'),
  publico = join(RAIZ, 'public'),
  salida = join(RAIZ, 'dist'),
  estado = join(RAIZ, 'blog-estado.js'),
  config = leerConfig(),
  hoy = hoyPR(),
} = {}) {
  const dirSocial = join(contenido, 'social');
  const imagenes = join(dirSocial, 'images');
  const articulos = cargarArticulos(join(contenido, 'blog'));
  const social = cargarSocial(dirSocial, { articulos, config });
  const hayBlog = articulos.length > 0;

  rmSync(salida, { recursive: true, force: true });
  mkdirSync(salida, { recursive: true });
  if (existsSync(publico)) cpSync(publico, salida, { recursive: true });
  const escribir = (ruta, texto) => {
    const f = join(salida, ruta);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, texto);
  };

  // El blog, con la barra, el pie y las letras de la portada.
  const piezas = piezasDePortada(paginaSticker({ indexar: true, blog: hayBlog }));
  escribir(RUTA_CSS.slice(1), cssBlog(piezas));
  escribir('blog/index.html', paginaIndice(articulos, piezas));
  for (const a of articulos) escribir(`${a.path.slice(1)}index.html`, paginaArticulo(a, articulos, piezas));
  escribir('sitemap.xml', mapaDelSitio(articulos));

  // Redes: un feed por red y uno con todas, un JSON por item, una vista previa por publicación y
  // solo las imágenes y videos que las publicaciones usan.
  escribir('social/all.xml', feedTodo(social, hoy, imagenes));
  for (const c of CHANNELS) {
    escribir(`social/${c}.xml`, feedDe(c, social, hoy, imagenes));
    for (const it of itemsDe(c, social, hoy)) escribir(`social/items/${it.guid}.json`, jsonItem(it));
  }
  for (const p of social) escribir(`${rutaVista(p).slice(1)}index.html`, vistaPrevia(p));
  for (const f of new Set(social.flatMap(archivosDe))) {
    mkdirSync(join(salida, 'social'), { recursive: true });
    cpSync(join(imagenes, f), join(salida, 'social', f));
  }

  // La portada se entera de si hay blog (sticker.js lee blog-estado.js). Solo se escribe si cambia,
  // para que `wrangler dev` no reconstruya en círculo.
  if (estado) {
    const nuevo = estadoBlog(hayBlog);
    if (!existsSync(estado) || readFileSync(estado, 'utf8').replace(/\r\n/g, '\n') !== nuevo) writeFileSync(estado, nuevo);
  }
  return { articulos, social, hayBlog, salida };
}
