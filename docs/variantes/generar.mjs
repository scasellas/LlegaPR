// Tres versiones de la página principal para comparar: Brunson, Hormozi y combinada.
// Usan el mismo diseño de home.js; solo cambian el texto y el orden de las secciones.
// Reglas de siempre: sin precio, sin números inventados, sin testimonios, sin escasez falsa,
// sin «valorado en». Correr: node docs/variantes/generar.mjs
import { writeFileSync } from 'node:fs';
import { paginaPrincipal } from '../../home.js';

const AQUI = new URL('.', import.meta.url);
const base = paginaPrincipal();

const cambia = (html, viejo, nuevo) => {
  const n = html.split(viejo).length - 1;
  if (n !== 1) throw new Error(`Esperaba 1 vez, encontré ${n}: ${viejo.slice(0, 60)}`);
  return html.replace(viejo, () => nuevo);
};
const quita = (html, re) => {
  if (!re.test(html)) throw new Error(`No encontré ${re}`);
  return html.replace(re, '');
};
const linea = (t) => `<span class="linea"><span>${t}</span></span>`;

const H1_ACTUAL = `<h1>${linea('Más reseñas')} ${linea('en Google,')} <em>${linea('sin pedirlas tú.')}</em></h1>`;
const P_ACTUAL = '<p>Un stand con chip y QR. Tu cliente acerca el celular y se abre tu página de reseñas, lista para escribir.</p>';
const MONO_ACTUAL = '<span class="mono">Stand ReviewsPR · para tu counter</span>';
const VER_ACTUAL = '<a class="ver-mas" href="#recibes"><span class="vm-ver">Ver q</span><span class="vm-q">Q</span>ué incluye <span aria-hidden="true">↓</span></a>';
const verMas = (href, largo, corto) =>
  `<a class="ver-mas" href="${href}"><span class="vm-ver">${largo}</span><span class="vm-q">${corto}</span> <span aria-hidden="true">↓</span></a>`;

const ANTES = {
  recibes: '<section class="bloque" id="recibes">',
  garantia: '<section class="bloque garantia tapa" id="garantia">',
  reglas: '<section class="bloque reglas tapa" id="reglas">',
  preguntas: '<section class="bloque preguntas-b" id="preguntas">',
  fin: '</main>',
};
const antesDe = (html, donde, seccion) => cambia(html, ANTES[donde], `${seccion}\n\n  ${ANTES[donde]}`);
const QUIEN = /\s*<section class="bloque quien">[\s\S]*?<\/section>/;

// ---------- Secciones ----------

// Brunson: la historia (el momento en que se ve el problema de otra forma).
const RAZON = `  <section class="bloque razon" id="razon">
    <div class="razon-grid">
      <div class="sube">
        <span class="mono etiqueta">La razón</span>
        <h2>No es tu servicio. <em>Es que nadie lo pide.</em></h2>
      </div>
      <div class="razon-txt sube">
        <p class="cita">«Todo bien, gracias.»</p>
        <p>Conoces la escena. El cliente paga, sonríe, te dice eso y se va. Le encantó. Pero en Google no queda nada.</p>
        <p>No es que no quiera ayudarte. Es que nadie se lo pidió en el momento, y después se le olvida. Las reseñas no se pierden por un mal servicio: se pierden justo después de pagar.</p>
        <p><b>Por eso el stand va donde pagan.</b> Le pide la reseña a cada cliente ahí mismo, sin que tú tengas que decir nada.</p>
      </div>
    </div>
  </section>`;

// Brunson: tres creencias que frenan.
const CREENCIAS = `  <section class="bloque creencias oscuro tapa" id="creencias">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Tres cosas que no son ciertas</span>Lo que te dijeron <em>de las reseñas.</em></h2>
      <p>Si alguna te suena, no eres el único. Casi todos los dueños de negocio las creen.</p>
    </div>
    <ol class="mitos">
      <li class="sube"><span class="mono">01</span><s>«Si soy bueno, las reseñas llegan solas.»</s><p>Los clientes contentos casi nunca escriben si nadie se lo pide. No es falta de cariño: es que no se acuerdan.</p></li>
      <li class="sube"><span class="mono">02</span><s>«Pedir reseñas es incómodo.»</s><p>Lo incómodo es pedirlo tú, cara a cara. El stand se lo pide igual a todos, sin presión y sin que digas nada.</p></li>
      <li class="sube"><span class="mono">03</span><s>«Dejar una reseña es complicado.»</s><p>Antes sí: buscarte, encontrar el botón, escribir. Ahora acercan el celular y la página ya está abierta, lista para escribir.</p></li>
    </ol>
  </section>`;

// Brunson: imaginar el después.
const FUTURO = `  <section class="bloque futuro" id="futuro">
    <div class="futuro-caja sube">
      <span class="mono etiqueta">Imagina el mes que viene</span>
      <p class="grande-f">Abres Google Maps, buscas tu negocio y ves reseñas nuevas <em>de gente que conoces de nombre.</em></p>
      <p>La señora del café de las siete. El muchacho que siempre trae el carro al taller. Las escribieron porque, por primera vez, alguien se lo pidió en el momento. Eso es lo que busca el stand. Y si en 14 días no llega ni una, te devolvemos el dinero.</p>
    </div>
  </section>`;

// Brunson: todo lo que recibes, uno debajo del otro.
const PILA = `  <section class="bloque pila" id="oferta">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Todo lo que recibes</span>Esto es lo que <em>te llega.</em></h2>
      <p>Un solo pago. Sin mensualidad, sin nada que renovar.</p>
    </div>
    <ol class="pila-lista">
      <li class="sube"><b>El Stand ReviewsPR</b><span>Con chip y código QR. Se para solo al lado de la caja.</span></li>
      <li class="sube"><b>Programado con tu negocio</b><span>Lo enlazamos con tu página de reseñas de Google antes de enviarlo.</span></li>
      <li class="sube"><b>Envío incluido</b><span>A cualquiera de los 78 pueblos. Sale el próximo día laborable.</span></li>
      <li class="sube"><b>Garantía de 14 días</b><span>Si no llega ni una reseña nueva, te devolvemos el dinero y te quedas el stand.</span></li>
    </ol>
    <div class="pila-cta sube"><a class="boton" href="#pedir">Quiero mi stand <i aria-hidden="true">→</i></a><span>El precio lo ves al pedir.</span></div>
  </section>`;

// Brunson: la posdata.
const PD = `  <section class="bloque pd">
    <div class="pd-caja sube">
      <p><b>P.D.</b> Si bajaste hasta aquí sin pedir, una cosa más: el stand tiene garantía de 14 días. Si no llega ni una reseña nueva, te devolvemos el dinero y te lo quedas. Lo peor que puede pasar es que termines con un stand gratis en tu counter.</p>
      <a class="boton" href="#pedir">Pedir mi stand <i aria-hidden="true">→</i></a>
    </div>
  </section>`;

// Hormozi: la ecuación de valor (más de lo que quieres, menos de lo que cuesta llegar).
const VALOR = `  <section class="bloque valor" id="valor">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Por qué es buena oferta</span>Más de lo que quieres. <em>Menos de lo que te cuesta.</em></h2>
      <p>Cuatro preguntas que se hace cualquier dueño antes de comprar algo para su negocio.</p>
    </div>
    <div class="valor-grid">
      <article class="vc sube"><span class="flecha sube-f">↑</span><span class="mono">Lo que quieres</span><h3>Más reseñas en Google.</h3><p>De tus clientes de verdad, para que la gente que te busca vea lo que piensan los que ya vinieron.</p></article>
      <article class="vc sube"><span class="flecha sube-f">↑</span><span class="mono">Qué tan seguro es</span><h3>Lo ve cada cliente.</h3><p>Está donde pagan, funciona con casi todos los celulares y, si en 14 días no llega ni una reseña nueva, te devolvemos el dinero.</p></article>
      <article class="vc sube"><span class="flecha baja-f">↓</span><span class="mono">Cuánto tarda</span><h3>Funciona el día que llega.</h3><p>Llega en 1 a 2 semanas, ya programado con tu página de reseñas.</p></article>
      <article class="vc sube"><span class="flecha baja-f">↓</span><span class="mono">Cuánto trabajo</span><h3>Ninguno.</h3><p>Lo pones al lado de la caja. No hay app, ni cuenta, ni mensualidad.</p></article>
    </div>
  </section>`;

// Hormozi: cada cosa que frena, con su solución.
const FRENOS = `  <section class="bloque frenos oscuro tapa" id="frenos">
    <div class="cabeza sube">
      <h2><span class="mono etiqueta">Lo que te frena</span>Cada excusa, <em>resuelta.</em></h2>
      <p>Las razones de siempre para no tener más reseñas, y lo que hace el stand con cada una.</p>
    </div>
    <ul class="frenos-lista">
      <li class="sube"><s>Me da vergüenza pedir reseñas.</s><span>El stand pide por ti. Tú no dices nada.</span></li>
      <li class="sube"><s>Mis clientes no saben dónde dejarla.</s><span>El toque abre tu página de reseñas, lista para escribir.</span></li>
      <li class="sube"><s>No tengo tiempo para otra cosa.</s><span>Después de ponerlo, no hay nada que hacer.</span></li>
      <li class="sube"><s>No sé de tecnología.</s><span>Llega programado. Lo sacas de la caja y funciona.</span></li>
      <li class="sube"><s>¿Y si Google me borra las reseñas?</s><span>Seguimos sus reglas: a todos igual y sin premios.</span></li>
      <li class="sube"><s>¿Y si no funciona?</s><span>Te devolvemos el dinero y te quedas el stand.</span></li>
    </ul>
  </section>`;

// Hormozi: para quién no es.
const NO_ES = `  <section class="bloque no-es" id="no-es">
    <div class="no-caja sube">
      <span class="mono etiqueta">Para quién NO es</span>
      <h2>No lo compres <em>si…</em></h2>
      <ul>
        <li>Tu negocio no tiene perfil en Google. Sin perfil, el stand no tiene adónde llevar a tu cliente.</li>
        <li>Tus clientes nunca pasan por una caja o un counter: todo lo vendes por internet.</li>
        <li>Quieres escoger a quién se le pide la reseña. Eso va contra las reglas de Google, y no lo hacemos.</li>
      </ul>
    </div>
  </section>`;

// Hormozi: el trato, en una caja.
const TRATO = `  <section class="bloque trato" id="oferta">
    <div class="trato-caja sube">
      <div>
        <span class="mono etiqueta">El trato</span>
        <h2>Tú lo pones en el counter. <em>El riesgo es nuestro.</em></h2>
      </div>
      <div class="trato-lista">
        <ul class="incluye">
          <li>El stand, programado con tu página de reseñas</li>
          <li>Envío incluido a cualquier pueblo</li>
          <li>Pago único: sin mensualidad</li>
          <li>Si en 14 días no llega ni una reseña nueva, te devolvemos el dinero y te quedas el stand</li>
        </ul>
        <a class="boton" href="#pedir">Quiero mi stand <i aria-hidden="true">→</i></a>
      </div>
    </div>
  </section>`;

const CSS = String.raw`<style>
/* Variantes: secciones nuevas con el mismo sistema de home.js */
.razon-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(2rem, 6vw, 7rem); align-items: start; }
.razon h2 { font-size: clamp(3rem, 7vw, 7rem); }
.razon h2 em { color: var(--flamboyan); }
.razon-txt { display: grid; gap: 1.2rem; font-size: clamp(1.1rem, 1.5vw, 1.3rem); line-height: 1.5; font-weight: 500; }
.razon-txt .cita { font-family: var(--cursiva); font-style: italic; font-size: clamp(2.4rem, 4.6vw, 4.4rem); line-height: 1; color: var(--flamboyan); letter-spacing: -.01em; }
.creencias { background: var(--tinta); color: var(--sal); }
.creencias .cabeza h2 em { color: var(--sol); }
.creencias .etiqueta::before { background: var(--sol); }
.mitos { list-style: none; padding: 0; margin: clamp(3rem, 6vw, 5rem) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.mitos li { border: 1.5px solid #3A342E; border-radius: 1.6rem; padding: clamp(1.4rem, 2.4vw, 2rem); display: grid; gap: 1rem; align-content: start; }
.mitos .mono { color: var(--sol); }
.mitos s { font-family: var(--cursiva); font-style: italic; font-size: clamp(1.7rem, 2.6vw, 2.5rem); line-height: 1.05; text-decoration-color: var(--flamboyan); text-decoration-thickness: 2px; color: #E4DCCF; }
.mitos p { font-size: 1.05rem; line-height: 1.5; font-weight: 500; }
.futuro-caja { background: var(--sol); border-radius: clamp(1.6rem, 3vw, 2.6rem); padding: clamp(2rem, 6vw, 5.5rem); display: grid; gap: 1.5rem; }
.futuro-caja .etiqueta::before { background: var(--tinta); }
.grande-f { font-size: clamp(2.2rem, 5.2vw, 5rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.04em; line-height: .98; max-width: 60rem; }
.grande-f em { font-family: var(--cursiva); font-weight: 400; letter-spacing: -.01em; color: var(--flamboyan-osc); }
.futuro-caja > p:last-child { font-size: clamp(1.1rem, 1.5vw, 1.3rem); line-height: 1.5; font-weight: 500; max-width: 44rem; }
.pila h2 em { color: var(--flamboyan); }
.pila-lista { list-style: none; padding: 0; margin: clamp(2.5rem, 5vw, 4rem) 0 0; counter-reset: p; border-top: 1.5px solid var(--tinta); }
.pila-lista li { counter-increment: p; display: grid; grid-template-columns: 3.5rem minmax(0, 1fr) minmax(0, 1fr); gap: .5rem 2rem; align-items: baseline; padding: clamp(1.2rem, 2.6vw, 2rem) 0; border-bottom: 1.5px solid var(--tinta); }
.pila-lista li::before { content: "✓"; display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--flamboyan); color: var(--tinta); font-weight: 800; align-self: center; }
.pila-lista b { font-size: clamp(1.5rem, 3vw, 2.8rem); font-weight: 800; font-stretch: 82%; letter-spacing: -.035em; line-height: 1; }
.pila-lista span { font-size: 1.1rem; line-height: 1.45; font-weight: 500; color: var(--gris); }
.pila-cta { display: flex; flex-wrap: wrap; gap: 1rem 1.5rem; align-items: center; margin-top: clamp(2rem, 4vw, 3rem); }
.pila-cta span { font-weight: 600; color: var(--gris); }
.pd-caja { max-width: 52rem; margin: 0 auto; border: 1.5px dashed var(--tinta); border-radius: 1.6rem; padding: clamp(1.6rem, 4vw, 3rem); display: grid; gap: 1.5rem; justify-items: start; }
.pd-caja p { font-family: var(--cursiva); font-size: clamp(1.4rem, 2.4vw, 2.1rem); line-height: 1.25; }
.pd-caja b { font-family: var(--titular); font-weight: 800; color: var(--flamboyan); }
.pd { padding-top: 0 !important; }
.valor h2 em { color: var(--flamboyan); }
.valor-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; margin-top: clamp(2.5rem, 5vw, 4rem); }
.vc { position: relative; background: #E9E2D6; border-radius: 1.6rem; padding: clamp(1.4rem, 2.2vw, 2rem); display: grid; gap: .8rem; align-content: start; min-height: 20rem; }
.vc:nth-child(2) { background: var(--sol); } .vc:nth-child(3) { background: var(--papel); } .vc:nth-child(4) { background: var(--tinta); color: var(--sal); }
.vc h3 { font-size: clamp(1.6rem, 2.3vw, 2.3rem); line-height: .98; letter-spacing: -.035em; margin-top: auto; }
.vc p { font-size: 1rem; line-height: 1.45; font-weight: 500; }
.flecha { width: 3rem; height: 3rem; border-radius: 50%; display: grid; place-items: center; font-size: 1.5rem; font-weight: 800; }
.sube-f { background: var(--flamboyan); color: var(--tinta); } .baja-f { background: var(--tinta); color: var(--sal); }
.vc:nth-child(4) .baja-f { background: var(--sol); color: var(--tinta); }
.frenos { background: var(--tinta); color: var(--sal); }
.frenos .cabeza h2 em { color: var(--sol); }
.frenos .etiqueta::before { background: var(--sol); }
.frenos-lista { list-style: none; padding: 0; margin: clamp(2.5rem, 5vw, 4rem) 0 0; }
.frenos-lista li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .5rem 2rem; align-items: baseline; padding: clamp(1.1rem, 2.2vw, 1.7rem) 0; border-top: 1.5px solid #3A342E; }
.frenos-lista li:last-child { border-bottom: 1.5px solid #3A342E; }
.frenos-lista s { font-size: clamp(1.3rem, 2.4vw, 2.2rem); font-weight: 800; font-stretch: 84%; letter-spacing: -.03em; line-height: 1.05; color: #B9B1A6; text-decoration-color: var(--flamboyan); text-decoration-thickness: 2px; }
.frenos-lista span { display: flex; gap: .7rem; align-items: baseline; font-size: clamp(1.05rem, 1.5vw, 1.3rem); font-weight: 600; line-height: 1.35; }
.frenos-lista span::before { content: "✓"; flex: none; display: grid; place-items: center; width: 1.7rem; height: 1.7rem; border-radius: 50%; background: var(--sol); color: var(--tinta); font-size: .85rem; font-weight: 800; translate: 0 .2rem; }
.no-caja { border: 2px solid var(--tinta); border-radius: 1.8rem; padding: clamp(1.6rem, 4vw, 3.5rem); display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 1rem 3rem; align-items: start; }
.no-caja .etiqueta { grid-column: 1 / -1; margin: 0; }
.no-caja h2 { font-size: clamp(2.6rem, 6vw, 6rem); }
.no-caja h2 em { color: var(--flamboyan); }
.no-caja ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 1rem; }
.no-caja li { display: flex; gap: .8rem; font-size: clamp(1.05rem, 1.5vw, 1.25rem); font-weight: 600; line-height: 1.4; }
.no-caja li::before { content: "✕"; flex: none; display: grid; place-items: center; width: 1.8rem; height: 1.8rem; border-radius: 50%; background: var(--flamboyan); color: var(--tinta); font-weight: 800; font-size: .9rem; }
.trato-caja { background: var(--flamboyan); border-radius: clamp(1.6rem, 3vw, 2.6rem); padding: clamp(2rem, 5vw, 4.5rem); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem clamp(2rem, 5vw, 5rem); align-items: center; }
.trato-caja .etiqueta::before { background: var(--tinta); }
.trato-caja h2 { font-size: clamp(2.6rem, 5.6vw, 5.6rem); }
.trato-caja h2 em { color: var(--papel); }
.trato-caja .incluye { margin: 0 0 2rem; }
.trato-caja .incluye li::before { background: var(--tinta); color: var(--sal); }
.trato-caja .boton { background: var(--tinta); color: var(--sal); }
.trato-caja .boton::before { background: var(--sal); }
.trato-caja .boton:hover { color: var(--tinta); }
.trato-caja .boton i { background: var(--sal); color: var(--tinta); }
@media (max-width: 900px) {
  .razon-grid, .no-caja, .trato-caja { grid-template-columns: minmax(0, 1fr); }
  .mitos, .valor-grid { grid-template-columns: minmax(0, 1fr); }
  .vc { min-height: 0; }
  .pila-lista li { grid-template-columns: 2.8rem minmax(0, 1fr); }
  .pila-lista span { grid-column: 2; }
  .frenos-lista li { grid-template-columns: minmax(0, 1fr); }
}
@media (min-width: 901px) and (max-width: 1200px) { .valor-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
/* Selector de versión (solo en estas vistas previas) */
.versiones { position: fixed; right: 1rem; bottom: 1rem; z-index: 80; display: flex; gap: .25rem; padding: .3rem; border-radius: 99px; background: rgba(20,17,15,.88); backdrop-filter: blur(10px); box-shadow: 0 14px 30px -10px rgba(0,0,0,.5); font: 500 .7rem/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.versiones a { color: #CFC8BC; text-decoration: none; padding: .6rem .8rem; border-radius: 99px; }
.versiones a[aria-current] { background: var(--sol); color: var(--tinta); }
@media (max-width: 820px) { .versiones { left: .5rem; right: .5rem; bottom: .5rem; justify-content: space-between; font-size: .62rem; } .versiones a { padding: .55rem .5rem; } }
</style>`;

const VERSIONES = [['actual', 'Actual'], ['brunson', 'Brunson'], ['hormozi', 'Hormozi'], ['combinada', 'Combinada']];
const selector = (cual) => `<nav class="versiones" aria-label="Versiones de la página">${VERSIONES.map(([k, t]) =>
  `<a href="${k === 'actual' ? 'index' : k}.html"${k === cual ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;

const arma = (html, cual, titulo) => {
  html = cambia(html, '</head>', `${CSS}\n</head>`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>ReviewsPR · ${titulo}</title>`);
  return cambia(html, '</body>', `${selector(cual)}\n</body>`);
};

// ---------- Brunson: gancho → historia → oferta ----------
let brunson = base;
brunson = cambia(brunson, MONO_ACTUAL, '<span class="mono">Para dueños de negocio en Puerto Rico</span>');
brunson = cambia(brunson, H1_ACTUAL, `<h1>${linea('¿Contentos')} ${linea('y sin reseña?')} <em>${linea('Hay una razón.')}</em></h1>`);
brunson = cambia(brunson, P_ACTUAL, '<p>Tus clientes salen felices y en Google no queda nada. No es tu servicio: es otra cosa, y tiene arreglo. Te la explicamos abajo.</p>');
brunson = cambia(brunson, VER_ACTUAL, verMas('#razon', 'Ver la razón', 'La razón'));
brunson = antesDe(brunson, 'recibes', RAZON + '\n\n' + CREENCIAS);
brunson = antesDe(brunson, 'garantia', FUTURO + '\n\n' + PILA);
brunson = quita(brunson, QUIEN);
brunson = antesDe(brunson, 'fin', PD);

// ---------- Hormozi: la oferta y el riesgo primero ----------
let hormozi = base;
hormozi = cambia(hormozi, MONO_ACTUAL, '<span class="mono">Stand ReviewsPR · la oferta</span>');
hormozi = cambia(hormozi, H1_ACTUAL, `<h1>${linea('Más reseñas.')} ${linea('Cero trabajo.')} <em>${linea('Cero riesgo.')}</em></h1>`);
hormozi = cambia(hormozi, P_ACTUAL, '<p>Un stand que le pide la reseña a cada cliente, en el counter. Si en 14 días no llega ni una reseña nueva, te devolvemos el dinero y te quedas el stand.</p>');
hormozi = cambia(hormozi, VER_ACTUAL, verMas('#valor', 'Ver la oferta', 'La oferta'));
hormozi = antesDe(hormozi, 'recibes', VALOR + '\n\n' + FRENOS);
hormozi = antesDe(hormozi, 'reglas', NO_ES);
hormozi = quita(hormozi, QUIEN);
hormozi = antesDe(hormozi, 'preguntas', TRATO);

// ---------- Combinada: lo de hoy + la historia de Brunson + la oferta de Hormozi ----------
let combinada = base;
combinada = cambia(combinada, P_ACTUAL, '<p>Un stand con chip y QR. Tu cliente acerca el celular y se abre tu página de reseñas. Si en 14 días no llega ni una nueva, te devolvemos el dinero.</p>');
combinada = cambia(combinada, VER_ACTUAL, verMas('#razon', 'Ver por qué funciona', 'Por qué funciona'));
combinada = antesDe(combinada, 'recibes', RAZON + '\n\n' + VALOR);
combinada = antesDe(combinada, 'garantia', FRENOS.replace('oscuro tapa', 'oscuro'));
combinada = antesDe(combinada, 'reglas', NO_ES);
combinada = antesDe(combinada, 'fin', PD);

const salidas = { index: arma(base, 'actual', 'Actual'), brunson: arma(brunson, 'brunson', 'Brunson'), hormozi: arma(hormozi, 'hormozi', 'Hormozi'), combinada: arma(combinada, 'combinada', 'Combinada') };
for (const [n, html] of Object.entries(salidas)) writeFileSync(new URL(`${n}.html`, AQUI), html);
console.log('Listo:', Object.keys(salidas).map((n) => `${n}.html`).join(', '));
