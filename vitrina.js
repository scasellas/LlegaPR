// La vitrina 3D: el Stand ReviewsPR dibujado con CSS, que gira según el scroll.
// La usa home.js. docs/embudo/kit.html lleva una copia igual, pegada a mano.

export const VITRINA_CSS = String.raw`/* ---------- VITRINA 3D: el stand de cerca, girando al bajar ---------- */
.vitrina { padding: 0; background: var(--sal); }
.vit-pista { height: 560vh; position: relative; }
.vit-fijo { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); align-items: center; gap: clamp(1rem, 3vw, 3rem); max-width: 72rem; margin: 0 auto; padding: 0 clamp(1rem, 4vw, 2.5rem); }
.vit-textos { position: relative; min-height: 15rem; }
.vit-paso { position: absolute; inset: 0 0 auto 0; opacity: 0; transform: translateY(18px); transition: opacity .45s ease, transform .45s ease; }
.vit-paso.activo { opacity: 1; transform: none; }
.vit-paso .mono { color: var(--flamboyan); }
.vit-paso h2 { font-size: clamp(2.1rem, 4.6vw, 3.6rem); line-height: .95; letter-spacing: -.045em; margin: .6rem 0 .9rem; }
.vit-paso h2 em { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: 0; color: var(--flamboyan); }
.vit-paso p { font-size: clamp(1rem, 1.6vw, 1.15rem); color: #3B342F; max-width: 26rem; }
.vit-puntos { display: flex; gap: .45rem; margin-top: 1.5rem; position: absolute; top: calc(100% + .5rem); left: 0; }
.vit-puntos i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--linea); transition: background .3s, transform .3s; }
.vit-puntos i.activo { background: var(--flamboyan); transform: scale(1.25); }
.vit-nota { position: absolute; right: clamp(1rem, 4vw, 2.5rem); bottom: 1.2rem; font: 500 .66rem/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--gris); }

.vit-escena { position: relative; height: 100%; perspective: 1800px; perspective-origin: 50% 35%; }
.vit-piso { position: absolute; left: 50%; top: 78%; width: 0; height: 0; transform-style: preserve-3d; }
.vit-sombra { position: absolute; left: 50%; top: 78%; width: 330px; height: 70px; margin: -35px 0 0 -165px; border-radius: 50%; background: radial-gradient(closest-side, rgba(20,17,15,.28), rgba(20,17,15,0)); transform: translate(calc(var(--tx, 0) * 1px), calc(var(--ty, 0) * 1px)) scale(var(--e, 1)) scaleX(var(--sx, 1)); transition: none; }
.vit-obj { position: absolute; left: 0; top: 0; transform-style: preserve-3d; transform: translate(calc(var(--tx, 0) * 1px), calc(var(--ty, 0) * 1px)) scale(var(--e, 1)) rotateX(calc(var(--rx, -10) * 1deg)) rotateY(calc(var(--ry, -20) * 1deg)); }
.vit-obj .g { position: absolute; left: 0; top: 0; transform-style: preserve-3d; }
.vit-obj .c { position: absolute; backface-visibility: hidden; }
/* caras del PVC */
.vit-obj .c.borde { background: #E9E3D9; }
.vit-obj .c.borde.luz { background: #F7F3EC; }
.vit-obj .c.borde.sombra { background: #D6CEC1; }
.vit-obj .c.cara { background: #FFFFFF; border-radius: 12px; overflow: hidden; }
.vit-obj .c.dorso { background: #FBF8F3; border-radius: 12px; }
.vit-obj .c.pie-top { background: #F3EEE6; border-radius: 0 0 12px 12px; }
.vit-obj .c.cara::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255,255,255,0) 35%, rgba(255,255,255,.55) 48%, rgba(255,255,255,0) 60%); transform: translateX(calc(var(--brillo, 0) * 1%)); pointer-events: none; }
.vit-obj .c.cara::before { content: ""; position: absolute; inset: 0; background: rgba(20,17,15,var(--sombra-cara, 0)); pointer-events: none; z-index: 5; }

/* arte del frente (275 × 400: 7 × 10 cm), el diseño estándar del stand */
.arte { position: absolute; inset: 0; color: #202124; font-family: "Poppins", var(--texto); }
.arte .pt { position: absolute; border-radius: 50%; width: var(--d); height: var(--d); left: calc(var(--x) - var(--d) / 2); top: calc(var(--y) - var(--d) / 2); background: var(--c); }
.arte .nfc-ico { position: absolute; right: 12px; top: 9px; width: 15px; height: 15px; color: #202124; }
.arte .marca { position: absolute; left: 0; right: 0; top: 128px; display: grid; justify-items: center; text-align: center; }
.arte .gw { font-weight: 500; font-size: 56px; line-height: 1; letter-spacing: -2px; }
.arte .gw b { font-weight: inherit; }
.arte .rv { margin-top: 2px; font-weight: 500; font-size: 19px; line-height: 1; color: #5f6368; display: flex; align-items: center; gap: 6px; }
.arte .rv .st { color: #F4511E; font-size: 13px; letter-spacing: 1px; }
.arte .marca small { margin-top: 5px; font-size: 10px; font-weight: 500; color: #202124; }
.arte .mano { position: absolute; left: 6px; top: 280px; width: 70px; height: 88px; }
.arte .tos { position: absolute; left: 80px; top: 334px; font-weight: 600; font-size: 14px; line-height: 1.1; letter-spacing: -.3px; }
.arte .qrsvg { position: absolute; right: 13px; top: 284px; width: 80px; height: 80px; display: block; }
.arte .franja { position: absolute; left: 0; right: 0; bottom: 12px; height: 6px; display: grid; grid-template-columns: repeat(4, 1fr); }
.arte .franja i:nth-child(1) { background: #4285F4; } .arte .franja i:nth-child(2) { background: #EA4335; } .arte .franja i:nth-child(3) { background: #34A853; } .arte .franja i:nth-child(4) { background: #FBBC05; }
/* chip visto por dentro */
.chip { position: absolute; right: 18px; top: 16px; width: 64px; height: 64px; border-radius: 10px; opacity: var(--chip, 0); z-index: 6; pointer-events: none;
  background: repeating-radial-gradient(circle at 50% 50%, rgba(255,196,0,.0) 0 5px, rgba(255,196,0,.95) 5px 7px), radial-gradient(circle, rgba(255,74,28,.9) 0 6px, transparent 7px);
  box-shadow: 0 0 0 2px rgba(255,196,0,.9), 0 0 28px 10px rgba(255,196,0,.55); }
.chip-ondas { position: absolute; right: 50px; top: 48px; width: 0; height: 0; opacity: var(--chip, 0); z-index: 6; pointer-events: none; }
.chip-ondas span { position: absolute; left: -60px; top: -60px; width: 120px; height: 120px; border-radius: 50%; border: 2px solid var(--sol); animation: vit-onda 2.2s ease-out infinite; opacity: 0; }
.chip-ondas span:nth-child(2) { animation-delay: .73s; } .chip-ondas span:nth-child(3) { animation-delay: 1.46s; }
@keyframes vit-onda { from { transform: scale(.25); opacity: .95; } to { transform: scale(1.5); opacity: 0; } }

/* teléfono */
.vit-tel { position: absolute; width: 150px; height: 304px; margin: -152px 0 0 -75px; border-radius: 26px; background: #1d1916; box-shadow: inset 0 0 0 5px #2c2622, 0 30px 50px rgba(20,17,15,.3); opacity: var(--tel-op, 0); transform-style: preserve-3d; }
.vit-tel .pant { position: absolute; inset: 9px; border-radius: 18px; overflow: hidden; background: #0e0c0b; }
.vit-tel .isla { position: absolute; left: 50%; top: 9px; width: 44px; height: 12px; margin-left: -22px; border-radius: 8px; background: #000; z-index: 3; }
.vit-tel .bloq, .vit-tel .resena { position: absolute; inset: 0; transition: opacity .35s ease; }
.vit-tel .bloq { display: grid; place-items: center; align-content: center; gap: 6px; color: #f4efe6; font: 600 30px/1 var(--texto); letter-spacing: -.03em; background: linear-gradient(160deg, #3a2a22, #14110F); }
.vit-tel .bloq small { font: 500 8px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: #b9ada0; }
.vit-tel .resena { opacity: var(--pantalla, 0); background: #fff; color: #202124; font-family: var(--texto); padding: 30px 12px 12px; display: grid; align-content: start; gap: 9px; }
.vit-tel .resena .neg { display: flex; gap: 7px; align-items: center; }
.vit-tel .resena .neg i { width: 26px; height: 26px; border-radius: 50%; background: var(--flamboyan); color: #fff; display: grid; place-items: center; font: 800 12px/1 var(--texto); font-style: normal; }
.vit-tel .resena .neg b { font-size: 11px; line-height: 1.1; }
.vit-tel .resena .neg span { display: block; font: 400 8px/1.2 var(--texto); color: #5f6368; }
.vit-tel .resena .est { display: flex; justify-content: space-between; padding: 6px 4px; }
.vit-tel .resena .est svg { width: 19px; height: 19px; }
.vit-tel .resena .caja { height: 70px; border: 1px solid #dadce0; border-radius: 8px; padding: 7px; font-size: 8.5px; color: #80868b; }
.vit-tel .resena .pub { justify-self: end; background: #1a73e8; color: #fff; font-size: 9px; font-weight: 700; padding: 6px 12px; border-radius: 14px; transition: transform .15s, background .15s; }
.vit-tel .resena .pub.toca { transform: scale(.88); background: #1557b0; }
.vit-tel .resena .est svg path { transition: fill .2s, stroke .2s; }
.vit-tel .resena .est svg.llena path { fill: #FBBC04; stroke: #FBBC04; }
.vit-tel .resena .est svg.llena { animation: vit-brota .35s cubic-bezier(.2, .9, .3, 1.6); }
@keyframes vit-brota { from { transform: scale(.4); } }
.vit-tel .resena .caja.llena { color: #202124; }
.vit-tel .resena .caja.escribe::after { content: ""; display: inline-block; width: 1px; height: 9px; margin-left: 1px; vertical-align: -1px; background: #1a73e8; animation: vit-cursor .8s steps(1) infinite; }
@keyframes vit-cursor { 50% { opacity: 0; } }
.vit-tel .resena .ej { position: absolute; left: 12px; top: 199px; font: 500 6.5px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #80868b; border: 1px solid #dadce0; border-radius: 4px; padding: 3px 4px; }
.vit-tel .hecho { position: absolute; left: 7px; right: 7px; bottom: 8px; z-index: 2; background: #202124; color: #fff; border-radius: 10px; display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 2px 7px; padding: 8px 9px; font: 700 9px/1.15 var(--texto); opacity: 0; transform: translateY(130%); transition: opacity .3s, transform .5s cubic-bezier(.2, .9, .3, 1.2); }
.vit-tel .hecho i { grid-row: span 2; width: 22px; height: 22px; border-radius: 50%; background: #1e8e3e; display: grid; place-items: center; }
.vit-tel .hecho i svg { width: 13px; height: 13px; }
.vit-tel .hecho small { font: 400 7px/1.25 var(--texto); color: #bdc1c6; }
.vit-tel.lista .hecho { opacity: 1; transform: none; }
.vit-tel.lista .resena .pub { background: #1e8e3e; }

@media (max-width: 820px) {
  .vit-fijo { grid-template-columns: 1fr; grid-template-rows: auto 1fr; align-content: stretch; padding-top: 4.5rem; padding-bottom: 5.5rem; gap: 0; }
  .vit-textos { min-height: 11.5rem; }
  .vit-paso h2 { font-size: clamp(1.8rem, 8vw, 2.4rem); }
  .vit-puntos { position: absolute; top: 0; margin-top: 0; }
  .vit-paso { top: 1.3rem; }
  .vit-escena { min-height: 0; }
}
/* Sin JS o con movimiento reducido: una sola vista quieta y los pasos en lista */
.vit-estatico .vit-pista { height: auto; }
.vit-estatico .vit-fijo { position: relative; height: auto; padding-top: 3rem; padding-bottom: 3rem; }
.vit-estatico .vit-textos { min-height: 0; display: grid; gap: 1.5rem; }
.vit-estatico .vit-paso { position: static; opacity: 1; transform: none; }
.vit-estatico .vit-paso h2 { font-size: clamp(1.5rem, 3vw, 2rem); margin: .3rem 0; }
.vit-estatico .vit-puntos { display: none; }
.vit-estatico .vit-escena { height: 34rem; }
.vit-estatico .chip-ondas span { animation: none; }
html:not(.js) .vit-escena { display: none; }`;

// El primer paso es lo primero que se ve; en la portada lleva el titular de la página.
export const PASO_STAND = `<div class="vit-paso activo"><span class="mono">El stand · de cerca</span><h2>Así es <em>el stand.</em></h2><p>7 × 10 cm de PVC blanco. Cabe al lado de la máquina de tarjetas sin estorbar.</p></div>`;

export const vitrinaHTML = (primerPaso = PASO_STAND, extra = '', portada = '') => `<!-- VITRINA 3D: el stand de cerca -->
<section class="vitrina" id="vitrina" aria-label="El Stand ReviewsPR, de cerca"${portada ? ` data-portada="${portada}"` : ''}>
  <div class="vit-pista">
    <div class="vit-fijo">${extra}
      <div class="vit-textos">
        ${primerPaso}
        <div class="vit-paso"><span class="mono">01 · Forma</span><h2>Se sostiene <em>solo.</em></h2><p>Es una sola pieza en forma de L, de 4 mm de grueso. No hay que pegarlo, ni atornillarlo, ni armarlo.</p></div>
        <div class="vit-paso"><span class="mono">02 · Chip</span><h2>Con un chip <em>adentro.</em></h2><p>Antes de salir lo programamos con tu página de reseñas de Google. Nadie tiene que configurar nada.</p></div>
        <div class="vit-paso"><span class="mono">03 · Toque</span><h2>Un toque <em>abre tu página.</em></h2><p>Se abre tu página de reseñas, lista para escribir. Sin bajar apps, sin buscarte en Google.</p></div>
        <div class="vit-paso"><span class="mono">04 · Reseña</span><h2>Estrellas, dos líneas <em>y Publicar.</em></h2><p>Sus estrellas y sus palabras: dos líneas y tocan Publicar. En menos de un minuto queda en tu perfil de Google.</p></div>
        <div class="vit-paso"><span class="mono">05 · QR</span><h2>¿Sin chip? <em>Escanean.</em></h2><p>El código QR lleva al mismo sitio. Lo lee la cámara del celular.</p></div>
        <div class="vit-puntos" aria-hidden="true"><i class="activo"></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="vit-escena" aria-hidden="true">
        <div class="vit-sombra"></div>
        <div class="vit-piso"><div class="vit-obj" id="vit-obj"></div></div>
      </div>
      <span class="vit-nota">Ilustración: el diseño final puede variar</span>
    </div>
  </div>
</section>
<template id="vit-arte">
  <div class="arte">
    <i class="pt" style="--x:30px;--y:45px;--d:64px;--c:#EA4335"></i><i class="pt" style="--x:97px;--y:18px;--d:40px;--c:#34A853"></i><i class="pt" style="--x:190px;--y:42px;--d:86px;--c:#4285F4"></i><i class="pt" style="--x:252px;--y:66px;--d:44px;--c:#EA4335"></i><i class="pt" style="--x:90px;--y:76px;--d:26px;--c:#FBBC05"></i><i class="pt" style="--x:6px;--y:118px;--d:30px;--c:#4285F4"></i><i class="pt" style="--x:262px;--y:110px;--d:22px;--c:#FBBC05"></i><i class="pt" style="--x:276px;--y:40px;--d:24px;--c:#34A853"></i>
    <svg class="nfc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 8.5a5 5 0 0 1 0 7"/><path d="M10 6a9 9 0 0 1 0 12"/><path d="M14 3.5a13 13 0 0 1 0 17"/></svg>
    <div class="marca"><span class="gw" aria-hidden="true"><b style="color:#4285F4">G</b><b style="color:#EA4335">o</b><b style="color:#FBBC05">o</b><b style="color:#4285F4">g</b><b style="color:#34A853">l</b><b style="color:#EA4335">e</b></span><span class="rv">Reseñas <span class="st">★★★★★</span></span><small>Déjanos tu reseña</small></div>
    <svg class="mano" viewBox="0 0 70 88" fill="none" stroke="#202124" stroke-linecap="round" stroke-linejoin="round"><path d="M46 8a9 9 0 0 1 4 9M50 3a15 15 0 0 1 6 15" stroke-width="3"/><g transform="rotate(24 34 40)"><rect x="22" y="12" width="24" height="44" rx="4" fill="#fff" stroke-width="4.5"/><path d="M30 17h8" stroke-width="2.5"/></g><path d="M3 86l11-24c2-5 4-9 8-12l9-7c3-2 6 0 5 3l-5 9 9 1c3 0 4 3 2 5l-4 3c2 1 2 4 0 5l-3 2c1 2 0 4-2 5l-9 3-6 9" fill="#202124" stroke-width="2"/></svg>
    <span class="tos">Toca o<br>escanea</span>
    <svg class="qrsvg" viewBox="0 0 29 29" shape-rendering="crispEdges"></svg>
    <div class="franja"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="chip"></div>
  <div class="chip-ondas"><span></span><span></span><span></span></div>
</template>
<template id="vit-tel">
  <div class="pant">
    <span class="isla"></span>
    <div class="bloq">9:41<small>Toca para leer</small></div>
    <div class="resena">
      <div class="neg"><i>T</i><b>Tu negocio<span>Escribe una reseña · Público</span></b></div>
      <div class="est"><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="#9aa0a6" stroke-width="1.6"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="#9aa0a6" stroke-width="1.6"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="#9aa0a6" stroke-width="1.6"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="#9aa0a6" stroke-width="1.6"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="none" stroke="#9aa0a6" stroke-width="1.6"/></svg></div>
      <div class="caja">Cuéntale a otros cómo te fue…</div>
      <span class="pub">Publicar</span>
      <span class="ej">Ejemplo</span>
    </div>
    <div class="hecho"><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>Reseña publicada<small>Gracias por contarle a otros cómo te fue.</small></div>
  </div>
</template>`;

// Corre en el navegador, no en el Worker: se manda como texto dentro de un <script>.
const montar = () => {
  const sec = document.getElementById('vitrina');
  const obj = document.getElementById('vit-obj');
  if (!sec || !obj) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Medidas reales (Tap Tag, tamaño pequeño): 7 × 10 cm, PVC de 4 mm. 1 mm ≈ 3.94 px.
  const W = 275, H = 400, T = 16, D = 112, INCL = 9;

  const caja = (w, h, d, clases = {}) => {
    const g = document.createElement('div'); g.className = 'g';
    const caras = [
      ['front', w, h, `translateZ(${d / 2}px)`],
      ['back', w, h, `rotateY(180deg) translateZ(${d / 2}px)`],
      ['right', d, h, `rotateY(90deg) translateZ(${w / 2}px)`],
      ['left', d, h, `rotateY(-90deg) translateZ(${w / 2}px)`],
      ['top', w, d, `rotateX(90deg) translateZ(${h / 2}px)`],
      ['bottom', w, d, `rotateX(-90deg) translateZ(${h / 2}px)`],
    ];
    for (const [n, fw, fh, tr] of caras) {
      const c = document.createElement('div');
      c.className = 'c ' + (clases[n] || 'borde');
      c.style.cssText = `width:${fw}px;height:${fh}px;left:${-fw / 2}px;top:${-fh / 2}px;transform:${tr}`;
      g.appendChild(c); g[n] = c;
    }
    return g;
  };

  // El panel, inclinado hacia atrás sobre el borde de abajo
  const panel = caja(W, H, T, { front: 'cara', back: 'dorso', top: 'borde luz', left: 'borde sombra', right: 'borde' });
  panel.style.transform = `translate3d(0, ${-T}px, 0) rotateX(${INCL}deg) translate3d(0, ${-H / 2}px, 0)`;
  panel.front.appendChild(document.getElementById('vit-arte').content.cloneNode(true));
  // El pie de la L, hacia el frente
  const pie = caja(W, T, D, { top: 'pie-top', front: 'borde luz', left: 'borde sombra' });
  pie.style.transform = `translate3d(0, ${-T / 2}px, ${D / 2 - T / 2}px)`;
  obj.append(pie, panel);

  // Teléfono: plano en el mismo espacio 3D
  const tel = document.createElement('div'); tel.className = 'vit-tel';
  tel.appendChild(document.getElementById('vit-tel').content.cloneNode(true));
  obj.appendChild(tel);

  // QR decorativo (no lleva a ningún sitio): patrones de esquina + módulos fijos
  const qr = sec.querySelector('.qrsvg');
  if (qr) {
    let s = 7, r = '';
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const esq = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z M${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
      const enEsq = (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20);
      if (!enEsq && rnd() > 0.52) r += `M${x} ${y}h1v1h-1z`;
    }
    qr.innerHTML = `<g fill="#14110F">${esq(0, 0)}${esq(22, 0)}${esq(0, 22)}<path d="${r}"/></g>`;
  }

  const pasos = [...sec.querySelectorAll('.vit-paso')];
  const puntos = [...sec.querySelectorAll('.vit-puntos i')];

  if (quieto) { sec.classList.add('vit-estatico'); }

  // Cuadros clave: p = avance 0–1 dentro de la sección
  const K = [
    { p: 0.00, ry: -38, rx: -12, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.11, ry: -20, rx: -10, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.24, ry: -84, rx: -6, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.32, ry: -84, rx: -6, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.42, ry: -10, rx: -8, z: 1.08, tx: 0, ty: 20, chip: 1, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.47, ry: -10, rx: -8, z: 1.08, tx: 0, ty: 20, chip: 1, tel: 0, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.56, ry: -16, rx: -8, z: 1.0, tx: -30, ty: 10, chip: 1, tel: 1, pan: 0, q: 0, mano: 0, esc: 0 },
    { p: 0.60, ry: -16, rx: -8, z: 1.0, tx: -30, ty: 10, chip: 1, tel: 1, pan: 1, q: 0, mano: 0, esc: 0 },
    { p: 0.64, ry: -16, rx: -8, z: 1.0, tx: -30, ty: 10, chip: 0, tel: 1, pan: 1, q: 0, mano: 0, esc: 0 },
    { p: 0.71, ry: -26, rx: -6, z: 0.92, tx: 70, ty: 0, chip: 0, tel: 1, pan: 1, q: 0, mano: 1, esc: 0 },
    { p: 0.86, ry: -26, rx: -6, z: 0.92, tx: 70, ty: 0, chip: 0, tel: 1, pan: 1, q: 0, mano: 1, esc: 1 },
    { p: 0.89, ry: -26, rx: -6, z: 0.92, tx: 70, ty: 0, chip: 0, tel: 1, pan: 1, q: 0, mano: 1, esc: 1 },
    { p: 0.925, ry: -24, rx: -6, z: 0.94, tx: 60, ty: 0, chip: 0, tel: 0, pan: 1, q: 0.15, mano: 1, esc: 1 },
    { p: 0.97, ry: -9, rx: -6, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 1, q: 1, mano: 1, esc: 1 },
    { p: 1.00, ry: -9, rx: -6, z: 1.0, tx: 0, ty: 0, chip: 0, tel: 0, pan: 1, q: 1, mano: 1, esc: 1 },
  ];
  const suave = (t) => t * t * (3 - 2 * t);
  const en = (p) => {
    let i = 0; while (i < K.length - 2 && p > K[i + 1].p) i++;
    const a = K[i], b = K[i + 1], t = suave(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p || 1))));
    const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * t; return o;
  };
  const rangos = [0, 0.17, 0.37, 0.52, 0.67, 0.91];

  const portada = sec.dataset.portada ? sec.dataset.portada.split(' ').map(Number) : null;
  let escala = 1, ancho = 0, alto = 0, pz = 1, px = 0, py = 0;
  const medir = () => {
    const e = sec.querySelector('.vit-escena').getBoundingClientRect();
    ancho = e.width; alto = e.height;
    // en celular el stand puede ocupar más del ancho: no hay columna de texto al lado
    const angosta = innerWidth <= 820;
    escala = Math.max(0.45, Math.min(1.25, (alto * (angosta ? 0.74 : 0.66)) / H, (ancho * (angosta ? 0.8 : 0.62)) / (W + 60)));
    if (portada) {
      const ancha = innerWidth > 820;
      // que el stand quepa a lo alto, con aire arriba para la barra
      pz = Math.min(ancha ? portada[0] : (portada[2] || 1), (alto * 0.8) / (H * escala * 1.08));
      px = ancha ? portada[1] * ancho : 0;
      py = ancha ? alto * 0.06 : 0;
    }
  };

  // La reseña de ejemplo: estrellas una a una, el texto letra a letra, Publicar y listo.
  const estrellas = [...tel.querySelectorAll('.resena .est svg')];
  const cajaT = tel.querySelector('.resena .caja'), pub = tel.querySelector('.resena .pub');
  const VACIA = cajaT.textContent, FRASE = 'Rápidos y bien amables. El café, brutal. Volvemos seguro.';
  let antes = '';
  const escribe = (e) => {
    const n = Math.min(5, Math.floor((e / 0.22) * 5 + 0.0001));
    const letras = Math.round(Math.min(1, Math.max(0, (e - 0.26) / 0.5)) * FRASE.length);
    const estado = n + '|' + letras + '|' + (e > 0.8) + (e > 0.88);
    if (estado === antes) return; antes = estado;
    estrellas.forEach((s, i) => s.classList.toggle('llena', i < n));
    cajaT.textContent = letras ? FRASE.slice(0, letras) : VACIA;
    cajaT.classList.toggle('llena', letras > 0);
    cajaT.classList.toggle('escribe', e > 0.22 && e < 0.78);
    pub.classList.toggle('toca', e > 0.8 && e <= 0.88);
    tel.classList.toggle('lista', e > 0.88);
  };

  const pinta = (p, mira = { x: 0, y: 0, vaiven: 0 }) => {
    const v = quieto ? { ry: -20, rx: -10, z: 1, tx: 0, ty: 0, chip: 0, tel: 0, pan: 0, mano: 0, esc: 0 } : en(p);
    // al principio el stand se mece y sigue un poco al puntero; luego manda el scroll
    const libre = Math.max(0, 1 - p * 6);
    v.ry += (mira.x * 10 + mira.vaiven * 4) * libre; v.rx -= mira.y * 6 * libre;
    // portada: el stand empieza más grande y corrido (data-portada="zoom desplazamiento [zoom-celular]")
    const w0 = 1 - suave(Math.min(1, p / 0.16));
    if (portada && w0 > 0) { v.z *= 1 + (pz - 1) * w0; v.tx += px * w0 / escala; v.ty += py * w0 / escala; }
    const st = sec.style, zq = 1 + (v.q || 0) * (Math.min(1.45, (alto * (ancho > 820 ? 0.86 : 0.7)) / (H * escala)) - 1), e = escala * v.z * zq;
    st.setProperty('--ry', v.ry.toFixed(2)); st.setProperty('--rx', v.rx.toFixed(2));
    st.setProperty('--e', e.toFixed(3));
    // acercamiento al QR: centro del QR en el frente ≈ (74, −104) px desde el piso
    const q = v.q || 0, txQ = ancho > 820 ? -40 * e : 0, tyQ = (ancho > 820 ? 0.18 : 0.1) * H * e;
    st.setProperty('--tx', ((1 - q) * v.tx * escala + q * txQ).toFixed(1)); st.setProperty('--ty', ((1 - q) * v.ty * escala + q * tyQ).toFixed(1));
    st.setProperty('--chip', v.chip.toFixed(2));
    st.setProperty('--pantalla', v.pan.toFixed(2));
    st.setProperty('--sx', (0.55 + 0.45 * Math.abs(Math.cos(v.ry * Math.PI / 180))).toFixed(3));
    st.setProperty('--brillo', (-120 + (v.ry + 90) * 2.6).toFixed(1));
    st.setProperty('--sombra-cara', (0.22 * (1 - Math.abs(Math.cos(v.ry * Math.PI / 180)))).toFixed(3));
    // teléfono: entra por la derecha y se acerca al chip (arriba a la derecha del frente)
    // luego se pone de frente, más grande, para escribir la reseña
    const t = v.tel, m = v.mano, mx = (a, b) => a + (b - a) * m;
    const x = mx(330 - 255 * t, -150), y = mx(-250 - 70 * t, -205 + 190 * (1 - t)), z = mx(140 - 60 * t, 230);
    tel.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${mx(-24 + 10 * t, -v.ry)}deg) rotateX(${mx(0, -v.rx)}deg) rotateZ(${mx(18 - 30 * t, 0)}deg) scale(${mx(1, 1.42)})`;
    escribe(v.esc);
    st.setProperty('--tel-op', Math.min(1, t * 2.5).toFixed(2));
    if (!quieto) {
      let n = 0; rangos.forEach((r, i) => { if (p >= r) n = i; });
      if (sec.dataset.paso !== String(n)) sec.dataset.paso = n;
      st.setProperty('--p', p.toFixed(4));
      pasos.forEach((el, i) => el.classList.toggle('activo', i === n));
      puntos.forEach((el, i) => el.classList.toggle('activo', i === n));
    }
  };

  // El scroll marca la meta; el stand llega con un poco de inercia.
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let meta = 0, ahora = 0, visible = true, corriendo = false;
  const mira = { x: 0, y: 0, vaiven: 0 }, miraMeta = { x: 0, y: 0 };
  const leer = () => {
    const r = sec.getBoundingClientRect(), recorrido = r.height - innerHeight;
    meta = Math.min(1, Math.max(0, -r.top / (recorrido || 1)));
  };
  const paso = (t) => {
    ahora += (meta - ahora) * 0.14;
    if (Math.abs(meta - ahora) < 0.0004) ahora = meta;
    mira.x += (miraMeta.x - mira.x) * 0.08; mira.y += (miraMeta.y - mira.y) * 0.08;
    mira.vaiven = Math.sin(t / 1400);
    pinta(ahora, mira);
    if (visible) requestAnimationFrame(paso); else corriendo = false;
  };
  const arrancar = () => { if (!corriendo && visible) { corriendo = true; requestAnimationFrame(paso); } };
  medir(); pinta(0);
  if (!quieto) {
    addEventListener('scroll', leer, { passive: true });
    if (fino) addEventListener('pointermove', (e) => { miraMeta.x = e.clientX / innerWidth - 0.5; miraMeta.y = e.clientY / innerHeight - 0.5; }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; arrancar(); }).observe(sec);
    leer(); ahora = meta; arrancar();
  }
  addEventListener('resize', () => { medir(); leer(); if (quieto) pinta(0); });
};

export const VITRINA_JS = `(${montar.toString()})();`;
