// Las publicaciones de redes: su revisión, los feeds y el JSON de cada item (sitio/social.mjs), y
// lo que la construcción deja en dist/social/. Corre contra los ejemplos de pruebas/fixtures/content.
// Formato: content/social/README.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cargarArticulos } from '../sitio/articulos.mjs';
import { construir } from '../sitio/construir.mjs';
import { revisarSitio } from '../sitio/revisar-sitio.mjs';
import { CHANNELS, cargarSocial, feedDe, feedTodo, itemsDe, jsonItem, leerConfig, reglasCon } from '../sitio/social.mjs';
import { EJEMPLOS, HOY, cambiar, copia, jpg, png, problemas } from './ayuda.mjs';

const SITIO = 'https://reviewspr.com';
const ARTICULO = `${SITIO}/blog/como-contestar-una-resena-mala-en-google/`;
const CARRUSEL = 'social/2026-12-04-resena-mala.md';
const FOTO = 'social/2026-12-06-donde-va-el-letrero.md';
const IMAGENES = join(EJEMPLOS, 'social/images');
/** Lo que pide social.config.yaml (lo escribe otro agente): Instagram de 200 a 600 caracteres. */
const CONFIG = { channels: { instagram: { chars: [200, 600] }, facebook: { chars: [250, 700] } } };
const articulos = cargarArticulos(join(EJEMPLOS, 'blog'));
const cargar = (dir = EJEMPLOS, config = CONFIG) => cargarSocial(join(dir, 'social'), { articulos, config });

test('las publicaciones de ejemplo pasan la revisión', () => {
  const posts = cargar();
  assert.deepEqual(posts.map((p) => p.key), ['2026-12-06-donde-va-el-letrero', '2026-12-04-resena-mala']);
  assert.deepEqual(posts[1].versions.map((v) => `${v.channel} ${v.lang}`), ['instagram es', 'facebook es']);
  assert.equal(posts[1].link, ARTICULO);
  // Sin social.config.yaml también pasan: valen los límites de cada red.
  assert.equal(cargar(EJEMPLOS, null).length, 2);
  assert.deepEqual(CHANNELS, ['instagram', 'facebook']);
});

test('los límites de caracteres salen de social.config.yaml, y sin él valen los de la red', () => {
  assert.deepEqual([reglasCon(null).instagram.min, reglasCon(null).instagram.max], [150, 2200]);
  assert.deepEqual([reglasCon(CONFIG).instagram.min, reglasCon(CONFIG).instagram.max], [200, 600]);
  assert.deepEqual([reglasCon(CONFIG).facebook.min, reglasCon(CONFIG).facebook.max], [250, 700]);
  // Nunca más de lo que la red acepta, y un valor raro se ignora.
  assert.equal(reglasCon({ channels: { instagram: { chars: [200, 9000] } } }).instagram.max, 2200);
  assert.equal(reglasCon({ channels: { instagram: { chars: 'muchos' } } }).instagram.min, 150);
  assert.equal(leerConfig(join(EJEMPLOS, 'no-existe.yaml')), null);
});

test('cada red recibe su item, con el guid de la red y la fecha', () => {
  const posts = cargar();
  const [foto, carrusel] = itemsDe('instagram', posts, HOY);
  assert.equal(carrusel.guid, 'reviewspr-instagram-2026-12-04');
  assert.equal(carrusel.format, 'carousel');
  assert.equal(carrusel.link, ARTICULO);
  assert.deepEqual(carrusel.media.map((m) => m.url), [1, 2, 3].map((i) => `${SITIO}/social/2026-12-04-resena-mala-${i}.jpg`));
  assert.equal(foto.guid, 'reviewspr-instagram-2026-12-06');
  assert.equal(foto.format, 'photo');
  // Una publicación sin enlace apunta a la portada.
  assert.equal(foto.link, `${SITIO}/`);
  // Antes de su fecha no está en el feed.
  assert.deepEqual(itemsDe('instagram', posts, '2026-12-05').map((it) => it.guid), ['reviewspr-instagram-2026-12-04']);
  assert.deepEqual(itemsDe('facebook', posts, '2026-12-03'), []);

  // El JSON de un item: la misma forma que lee la automatización.
  assert.deepEqual(JSON.parse(jsonItem(carrusel)), {
    guid: 'reviewspr-instagram-2026-12-04',
    channel: 'instagram',
    date: '2026-12-04',
    kind: 'blog',
    format: 'carousel',
    lang: 'es',
    text: carrusel.text,
    link: ARTICULO,
    alt: carrusel.alt,
    media: [1, 2, 3].map((i) => ({ url: `${SITIO}/social/2026-12-04-resena-mala-${i}.jpg`, type: 'image/jpeg' })),
    poster: null,
    publish: {
      text: carrusel.text,
      image_url: null,
      images: [1, 2, 3].map((i) => ({ media_type: 'IMAGE', image_url: `${SITIO}/social/2026-12-04-resena-mala-${i}.jpg` })),
      photos: [],
      video_url: null,
    },
  });
  const [fotoFb, carruselFb] = itemsDe('facebook', posts, HOY).map((it) => JSON.parse(jsonItem(it)));
  assert.equal(fotoFb.guid, 'reviewspr-facebook-2026-12-06');
  assert.equal(fotoFb.publish.image_url, `${SITIO}/social/2026-12-06-donde-va-el-letrero-4x5.jpg`);
  assert.deepEqual(fotoFb.publish.photos, [{ type: 'url', url: `${SITIO}/social/2026-12-06-donde-va-el-letrero-4x5.jpg` }]);
  assert.deepEqual(fotoFb.publish.images, []);
  assert.equal(carruselFb.publish.photos.length, 3);
  assert.ok(carruselFb.text.includes(ARTICULO));
});

test('los feeds listan los items con su JSON como <source>', () => {
  const posts = cargar();
  const ig = feedDe('instagram', posts, HOY, IMAGENES);
  assert.match(ig, /<title>ReviewsPR on Instagram<\/title>/);
  assert.equal((ig.match(/<item>/g) ?? []).length, 2);
  assert.ok(ig.includes('<guid isPermaLink="false">reviewspr-instagram-2026-12-04</guid>'));
  assert.ok(ig.includes(`<source url="${SITIO}/social/items/reviewspr-instagram-2026-12-04.json">reviewspr-instagram-2026-12-04</source>`));
  assert.ok(ig.includes('<category>blog</category>\n      <category>carousel</category>'));
  assert.ok(ig.includes('<pubDate>Fri, 04 Dec 2026 12:00:00 GMT</pubDate>'));
  const peso = statSync(join(IMAGENES, '2026-12-04-resena-mala-1.jpg')).size;
  assert.ok(ig.includes(`<enclosure url="${SITIO}/social/2026-12-04-resena-mala-1.jpg" length="${peso}" type="image/jpeg" />`));
  assert.match(ig, /<media:group>(<media:content [^>]+><media:description>[^<]+<\/media:description><\/media:content>){3}<\/media:group>/);
  assert.doesNotMatch(feedDe('facebook', posts, HOY, IMAGENES), /reviewspr-instagram/);

  // El de todas las redes: los mismos items, su red como primera categoría, a un segundo de distancia.
  const todo = feedTodo(posts, HOY, IMAGENES);
  assert.equal((todo.match(/<item>/g) ?? []).length, 4);
  assert.ok(todo.includes('<category>instagram</category>\n      <category>tip</category>\n      <category>photo</category>'));
  assert.ok(todo.includes('<pubDate>Sun, 06 Dec 2026 12:00:00 GMT</pubDate>') && todo.includes('<pubDate>Sun, 06 Dec 2026 12:00:01 GMT</pubDate>'));
  assert.doesNotMatch(todo, /linkedin/i);
});

test('la construcción deja los feeds, los JSON, las vistas previas y los archivos donde apuntan', (t) => {
  const salida = mkdtempSync(join(tmpdir(), 'reviewspr-dist-'));
  t.after(() => rmSync(salida, { recursive: true, force: true }));
  construir({ contenido: EJEMPLOS, salida, estado: null, config: CONFIG, hoy: HOY });
  for (const f of ['all.xml', 'instagram.xml', 'facebook.xml']) assert.ok(existsSync(join(salida, 'social', f)), f);
  for (const c of CHANNELS) {
    for (const it of itemsDe(c, cargar(), HOY)) {
      const json = JSON.parse(readFileSync(join(salida, 'social/items', `${it.guid}.json`), 'utf8'));
      for (const m of json.media) {
        const f = join(salida, m.url.slice(SITIO.length));
        assert.ok(existsSync(f) && statSync(f).size > 0, m.url);
      }
    }
  }
  const vista = readFileSync(join(salida, 'social/preview/2026-12-04-resena-mala/index.html'), 'utf8');
  assert.match(vista, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(vista, /<h2>Instagram<\/h2>[\s\S]*<h2>Facebook<\/h2>/);
  assert.deepEqual(revisarSitio({ contenido: EJEMPLOS, salida, estado: null, config: CONFIG, hoy: HOY }).problemas, []);
  // check:site avisa si un archivo no llegó a dist/.
  rmSync(join(salida, 'social/2026-12-04-resena-mala-2.jpg'));
  rmSync(join(salida, 'social/items/reviewspr-facebook-2026-12-06.json'));
  const { problemas: faltas } = revisarSitio({ contenido: EJEMPLOS, salida, estado: null, config: CONFIG, hoy: HOY });
  assert.ok(faltas.some((p) => /reviewspr-instagram-2026-12-04: el archivo .*resena-mala-2\.jpg no está en dist/.test(p)), faltas.join('\n'));
  assert.ok(faltas.some((p) => p.includes('falta social/items/reviewspr-facebook-2026-12-06.json')), faltas.join('\n'));
});

test('la revisión detiene una publicación que rompe una regla', (t) => {
  const en = (fn, config = CONFIG) => {
    const dir = copia();
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    fn(dir);
    return problemas(() => cargar(dir, config));
  };
  const con = (archivo, de, a, config) => en((dir) => cambiar(dir, archivo, de, a), config);

  // Regla de la marca: ningún precio, ni en el texto ni en lo que va dibujado.
  assert.match(con(FOTO, 'Ponlo donde cobras, de frente', 'Por $37 lo pones donde cobras, de frente'), /instagram: menciona el precio \$37; en redes no va ningún precio/);
  assert.match(con(FOTO, 'title: "Ponlo donde cobras."', 'title: "Ponlo donde cobras. $37"'), /en una tarjeta, el Reel o el alt .*menciona el precio \$37/);
  // Solo español, solo Instagram y Facebook.
  assert.match(con(FOTO, '<!-- facebook es -->', '<!-- facebook en -->'), /<!-- facebook en -->: ReviewsPR escribe solo en español; ponla como <!-- facebook es -->/);
  assert.match(con(FOTO, '<!-- facebook es -->', '<!-- linkedin en -->'), /<!-- linkedin en -->: ReviewsPR publica solo en instagram y facebook; quita esta versión/);
  assert.match(
    con(FOTO, '¿Dónde tienes el letrero para pedir reseñas?', 'Where do you keep the sign that asks for your reviews? This is what we have found with the owners.'),
    /facebook: parece estar en inglés/,
  );
  assert.match(con(FOTO, 'alt:\n  es:', 'alt:\n  en: "A review sign"\n  es:'), /alt\.en: ReviewsPR escribe solo en español/);
  assert.match(con(CARRUSEL, 'link:\n  es:', 'link:\n  en: https://reviewspr.com/en/blog/x/\n  es:'), /link\.en: ReviewsPR no tiene páginas en inglés/);

  // Nada sale dos veces: una publicación al día y por red, un artículo se comparte una vez, y
  // ninguna red abre dos publicaciones con la misma línea.
  const otroDia = (dir, fecha, cambios = (s) => s) => {
    const texto = readFileSync(join(dir, CARRUSEL), 'utf8').replace('date: 2026-12-04', `date: ${fecha}`);
    writeFileSync(join(dir, `social/${fecha}-otra-vez.md`), cambios(texto));
  };
  assert.match(
    en((dir) => {
      const texto = readFileSync(join(dir, FOTO), 'utf8').replace('date: 2026-12-06', 'date: 2026-12-04');
      writeFileSync(join(dir, 'social/2026-12-04-segunda-del-dia.md'), texto);
    }),
    /2026-12-04-resena-mala\.md ya publica el 2026-12-04; una publicación al día/,
  );
  assert.match(con(FOTO, '<!-- facebook es -->', '<!-- instagram es -->'), /dos versiones de instagram; una por red/);
  const repetida = en((dir) => otroDia(dir, '2026-12-08'));
  assert.match(repetida, /ese artículo ya se compartió en 2026-12-04-resena-mala\.md/);
  assert.match(repetida, /instagram: abre con la misma línea que 2026-12-04-resena-mala\.md/);
  assert.match(repetida, /facebook: abre con la misma línea que 2026-12-04-resena-mala\.md/);
  assert.match(con(FOTO, 'date: 2026-12-06', 'date: 2026-12-07'), /date \(2026-12-07\) tiene que ser la fecha del nombre del archivo \(2026-12-06\)/);

  // Los enlaces: Instagram manda a la bio; Facebook lleva el enlace completo del artículo.
  assert.match(con(CARRUSEL, 'El link está en la bio.', 'Búscalo en el blog.'), /instagram: manda a la gente al enlace del perfil/);
  assert.match(con(CARRUSEL, 'En el blog está el ejemplo completo.', `Léelo en ${ARTICULO}`), /instagram: el texto de Instagram no lleva enlaces/);
  assert.match(con(CARRUSEL, `quite:\n${ARTICULO}`, 'quite: en el blog.'), /facebook: enlaza al artículo/);
  assert.match(con(CARRUSEL, `quite:\n${ARTICULO}`, `quite:\n${ARTICULO}\nhttps://example.com/`), /facebook: el enlace https:\/\/example\.com\/: solo se enlaza a páginas de reviewspr\.com/);
  assert.match(con(CARRUSEL, `  es: ${ARTICULO}`, `  es: ${SITIO}/blog/no-existe/`), /link: https:\/\/reviewspr\.com\/blog\/no-existe\/ no es una página del sitio/);
  assert.match(con(CARRUSEL, `link:\n  es: ${ARTICULO}\n`, ''), /una publicación de un artículo necesita link\.es/);

  // El texto: el largo que pide la configuración, hashtags, sin Markdown ni carnada.
  const largo = 'Ahí la gente ya tiene el celular en la mano. '.repeat(12);
  assert.match(con(FOTO, 'Ahí la gente ya tiene el celular en la mano y', `${largo}y`), /instagram: \d+ caracteres \(máximo 600\)/);
  assert.equal(con(FOTO, 'Ahí la gente ya tiene el celular en la mano y', `${largo}y`, null), '', 'sin configuración vale el máximo de la red');
  assert.match(con(FOTO, ' #NegociosPR #ReseñasDeGoogle', ''), /instagram: lleva de 3 a 8 hashtags \(tiene 1\)/);
  assert.match(con(FOTO, 'Ponlo donde cobras, de frente', '**Ponlo** donde cobras, de frente'), /instagram: sin Markdown/);
  assert.match(con(FOTO, 'Y dilo en voz alta, a todos por igual. Ningún', 'Comenta "yo" y etiqueta a un dueño. Ningún'), /facebook: usa "Comenta "yo"/);
  assert.match(con(FOTO, 'Ningún letrero pide solo.\n', 'Ningún letrero pide solo — de verdad.\n'), /usa "—"/);
  assert.match(con(FOTO, 'Un letrero para pedir reseñas no hace nada detrás de una nevera.', `Un letrero ${'para pedir reseñas '.repeat(7)}no hace nada.`), /instagram: la primera línea tiene \d+ caracteres/);
  assert.match(con(FOTO, 'kind: tip', 'kind: palabra'), /kind tiene que ser uno de launch, blog, tip, myth, work/);
  assert.match(con(FOTO, 'alt:\n  es: "Un letrero de reseñas al lado de la registradora, de frente al cliente, bajo el titular «Ponlo donde cobras»."\n', ''), /alt\.es: describe la imagen en español/);

  // Las imágenes: Instagram solo acepta JPEG, del tamaño correcto, y tienen que estar.
  assert.match(
    en((dir) => {
      png(join(dir, 'social/images/2026-12-06-donde-va-el-letrero-4x5.png'), 1080, 1350);
      cambiar(dir, FOTO, 'letrero-4x5.jpg', 'letrero-4x5.png');
    }),
    /image_portrait 2026-12-06-donde-va-el-letrero-4x5\.png: Instagram solo acepta imágenes JPEG/,
  );
  assert.match(
    en((dir) => renameSync(join(dir, 'social/images/2026-12-04-resena-mala-2.jpg'), join(dir, 'social/images/otra.jpg'))),
    /slides\.2 2026-12-04-resena-mala-2\.jpg no está en content\/social\/images\//,
  );
  assert.match(en((dir) => jpg(join(dir, 'social/images/2026-12-04-resena-mala-3.jpg'), 1080, 1080)), /slides: todas las láminas van del mismo tamaño/);
  assert.match(en((dir) => jpg(join(dir, 'social/images/2026-12-06-donde-va-el-letrero-4x5.jpg'), 800, 1000)), /image_portrait .* mide 800 × 1000; usa 1080 × 1350/);
  assert.match(en((dir) => png(join(dir, 'social/images/2026-12-06-donde-va-el-letrero-4x5.jpg'), 1080, 1350)), /es un archivo PNG; guárdalo otra vez con ese nombre/);
  assert.match(con(CARRUSEL, '  - 2026-12-04-resena-mala-2.jpg\n  - 2026-12-04-resena-mala-3.jpg\n', ''), /slides: un carrusel lleva de 2 a 10 imágenes/);
  assert.match(con(FOTO, 'image_portrait: 2026-12-06-donde-va-el-letrero-4x5.jpg\n', ''), /falta la imagen: image \(1080 × 1080\), image_portrait/);
  assert.match(con(FOTO, 'image_portrait:', 'video: 2026-12-06-reel.mp4\nimage_portrait:'), /video 2026-12-06-reel\.mp4 no está en content\/social\/images\//);
});
