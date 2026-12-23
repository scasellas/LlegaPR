// ReviewsPR: la portada, que es la página de venta del stand. Diseño aprobado el 2026-12-23.
// Un solo producto y un solo botón: el Stand de counter. La portada enseña el total que se cobra
// ($51.24: el stand, el envío y el IVU) y su desglose, para que el pago no traiga sorpresas.
// El segundo stand ($29) y Perfil Al Día ($79) salen solo en el embudo de HighLevel, no aquí.
// Las cuentas: docs/economia-stand-37.md. El embudo: docs/embudo-ghl.md.
//
// El blog toma de aquí las letras, los iconos, la barra y el pie (sitio/paginas.mjs): el CSS que va
// desde «La barra y el pie» hasta el final de su <style>, el pin y el <footer class="pie">.

// El enlace «Blog» del pie sale solo cuando el blog tiene artículos (lo decide la construcción).
import { HAY_BLOG } from './blog-estado.js';
// Adónde va el botón: la página de pago del embudo en HighLevel (en vivo desde 2026-12-15).
// Vacío = demo: los botones bajan al cierre, que avisa que los pedidos abren pronto.
export const PEDIDO_STICKER = 'https://pedidos.reviewspr.com/';

// Los mismos números que cobra HighLevel. Si cambia un precio allá, cambia aquí.
export const PRECIO_STAND = 37;
export const ENVIO = '8.95'; // a costo
export const IVU = '5.29'; // 11.5 % del stand y del envío, redondeado por línea
export const TOTAL = (PRECIO_STAND + Number(ENVIO) + Number(IVU)).toFixed(2);
// La garantía devuelve el stand; el envío y el IVU no.
const NO_SE_DEVUELVE = (Number(ENVIO) + Number(IVU)).toFixed(2);

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const PIN = `<svg class="pin" viewBox="0 0 24 30" aria-hidden="true"><path fill="currentColor" d="M0.72 16.11A12 12 0 1 1 23.27 16.11C21.23 21.74 14.7 26.79 12.45 29.46Q12 30 11.55 29.46C9.3 26.79 2.77 21.74 0.72 16.11Z"/><circle cx="7.75" cy="12" r="2.1" fill="#FFC400"/><path d="M11.1 8.29A5 5 0 0 1 11.1 15.72M13.81 5.28A9.05 9.05 0 0 1 13.81 18.73" fill="none" stroke="#FFC400" stroke-width="2.1" stroke-linecap="round"/></svg>`;

// Pixel de Meta (el mismo dataset que pedidos.reviewspr.com): manda PageView en la portada, para que
// Meta cuente las visitas que llegan de los anuncios, e InitiateCheckout cuando tocan un botón que va al
// pago (el script al pie). Solo en la portada (indexar), no en los avisos 404.
const PIXEL_ID = '1198455562622207';
const PIXEL_META = `<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');
</script>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1"></noscript>`;

// aviso: una línea encima de la barra (la usa el Worker para «Este enlace no existe o ya terminó.»).

export function paginaSticker({ pedido = PEDIDO_STICKER, indexar = false, aviso = '', blog = HAY_BLOG } = {}) {
  const demo = !pedido;
  const destino = demo ? '#pedir' : escapar(pedido);
  const titulo = 'Stand de reseñas de Google para tu counter · ReviewsPR';
  const descripcion = 'Un stand con chip y código QR para donde cobras. Tu cliente acerca el celular y se abre tu página de reseñas en Google. Llega programado a cualquier pueblo de Puerto Rico.';
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta property="og:type" content="website">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="Tu cliente acerca el celular al pagar y se abre tu página de reseñas en Google.">
<meta property="og:image" content="/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icono-32.png" type="image/png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta name="theme-color" content="#f4efe6">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Figtree:wght@400..700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=PR&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light;--rojo:#ff4a1c;--tinta:#14110f;--sal:#f4efe6;--sol:#ffc400;--papel:#fff;--gris:#5e574f;--linea:#ddd3c4;
--d:"Bricolage Grotesque","Arial Narrow",system-ui,sans-serif;--t:"Figtree",system-ui,-apple-system,"Segoe UI",sans-serif}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:76px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--sal);color:var(--tinta);font:400 17px/1.55 var(--t);overflow-x:clip}
h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0}ul,ol{padding:0;list-style:none}
img,svg{display:block;max-width:100%;height:auto}
a{color:inherit}
h1,h2{font-family:var(--d);font-weight:800;font-stretch:78%;letter-spacing:-.025em;line-height:.96;text-wrap:balance}
h1{font-size:clamp(2.75rem,5.9vw,5.4rem)}
h2{font-size:clamp(2.2rem,4.7vw,4.1rem)}
h3{font:700 1.3rem/1.2 var(--d);font-stretch:88%;letter-spacing:-.015em}
.banda{padding:clamp(64px,8vw,112px) max(5vw,20px)}
.w{max-width:1200px;margin-inline:auto}
.lead{font-size:clamp(1.1rem,1.5vw,1.25rem);line-height:1.5;max-width:38em;text-wrap:pretty}
.chico{font-size:.95rem;line-height:1.5}
:focus-visible{outline:3px solid var(--tinta);outline-offset:3px}
.oscuro :focus-visible{outline-color:var(--sol)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:14px 30px;border-radius:99px;background:var(--rojo);color:var(--tinta);font:700 1.13rem/1.15 var(--t);text-decoration:none;text-align:center;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}.btn:active{transform:none}
.btn.t{background:var(--tinta);color:var(--papel)}

.logo{display:inline-flex;align-items:center;gap:8px;font:800 1.5rem/1 var(--d);font-stretch:85%;letter-spacing:-.04em;text-decoration:none;min-height:44px}
.logo svg{width:22px}.logo em{font:italic 400 1.6rem/1 "Instrument Serif",Georgia,serif;letter-spacing:-.02em}

/* Portada */
.hero{background:var(--sal);position:relative;padding:clamp(24px,3.4vw,52px) max(5vw,20px) 0;overflow:clip}
.hero::after{content:"";position:absolute;inset:auto 0 0;height:104px;background:var(--tinta)}
.hero .w{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;position:relative;z-index:1}
.hero-t{padding-bottom:140px}
.hero .lead{margin:24px 0 30px;font-weight:500;max-width:29em}
.hero .chico{margin-top:14px;font-weight:600}
.escena{position:relative;align-self:end;height:clamp(440px,48vw,640px);margin-bottom:34px}
.stand{position:absolute;bottom:0;left:-2%;height:93%;width:auto;max-width:none;filter:drop-shadow(0 18px 14px rgba(20,17,15,.35))}
.cel{position:absolute;right:-1%;top:17%;height:62%;aspect-ratio:9/18.6;background:var(--tinta);border-radius:34px;padding:9px;transform:rotate(9deg);box-shadow:-14px 22px 34px rgba(20,17,15,.35);animation:toca 1.1s .35s cubic-bezier(.2,.8,.2,1) both}
.pan{height:100%;background:#fff;border-radius:26px;padding:30px 16px 16px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.35}
.pan b{font-size:17px}
.pan i{font-style:normal;color:var(--gris)}
.est{display:flex;gap:4px}.est svg{flex:1;max-width:32px}
.campo{flex:1;border:1.5px solid #c9c2b8;border-radius:10px;padding:10px;color:var(--gris)}
.pub{background:#e9e5de;border-radius:99px;padding:10px;text-align:center;font-weight:700}
.ondas{position:absolute;left:59%;top:-3%;width:29%;overflow:visible}
.ondas path{fill:none;stroke:var(--rojo);stroke-width:9;stroke-linecap:round;animation:onda .5s both}
.ondas path:nth-child(1){animation-delay:1.05s}.ondas path:nth-child(2){animation-delay:1.2s}.ondas path:nth-child(3){animation-delay:1.35s}
@keyframes toca{from{transform:translate(90px,60px) rotate(20deg)}}
@keyframes onda{from{opacity:0}}
.datos{position:relative;z-index:1;background:var(--tinta);color:var(--sal);padding:0 max(5vw,20px) 30px}
.datos ul{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.datos li{font-size:1rem;line-height:1.35}.datos b{display:block;font:700 1.25rem/1.25 var(--d);font-stretch:88%;color:var(--papel)}

/* 4 contra 1 */
.vs{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:clamp(36px,5vw,64px);border-radius:28px;overflow:hidden}
.vs>div{padding:clamp(26px,3.6vw,48px)}
.vs .a{background:#e6ddcf}.vs .b{background:var(--rojo);display:flex;flex-direction:column}
.num{font:800 clamp(7rem,17vw,15rem)/.78 var(--d);font-stretch:75%;letter-spacing:-.06em;margin:22px 0 26px;display:flex;align-items:flex-end;gap:.08em}
.num span{font-size:clamp(1.7rem,3vw,2.6rem);line-height:1;letter-spacing:-.01em}
.a ol{counter-reset:p}.a li{counter-increment:p;padding:11px 0;border-top:1.5px solid #c9bda9;display:flex;gap:14px;font-weight:500}
.a li::before{content:counter(p);font-weight:700}
.b .lead{font:700 clamp(1.35rem,2.3vw,1.95rem)/1.2 var(--d);font-stretch:88%;letter-spacing:-.01em;margin-top:auto}
.dos{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(20px,4vw,64px);align-items:end}

/* Pasos */
.blanco{background:var(--papel)}
.pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,2.2vw,30px);margin-top:clamp(36px,5vw,60px)}
.pasos img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:22px;margin-bottom:20px}
.pasos p{margin-top:8px;max-width:30em}
.frase{font:700 clamp(1.25rem,1.8vw,1.55rem)/1.22 var(--d);font-stretch:88%;letter-spacing:-.015em}

/* Precio */
.sol{background:var(--sol)}
.precio{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);gap:clamp(36px,6vw,96px);align-items:start}
.recibo{background:#fff;padding:34px 30px 46px;transform:rotate(-2deg);filter:drop-shadow(0 18px 20px rgba(90,60,0,.28));clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),95% 100%,90% calc(100% - 12px),85% 100%,80% calc(100% - 12px),75% 100%,70% calc(100% - 12px),65% 100%,60% calc(100% - 12px),55% 100%,50% calc(100% - 12px),45% 100%,40% calc(100% - 12px),35% 100%,30% calc(100% - 12px),25% 100%,20% calc(100% - 12px),15% 100%,10% calc(100% - 12px),5% 100%,0 calc(100% - 12px))}
.recibo .logo{font-size:1.35rem;margin-bottom:12px}.recibo .logo svg{color:var(--rojo)}.recibo .logo em{color:var(--rojo)}
.recibo dl div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-top:1.5px dashed #cfc7bb}
.recibo dd{font-weight:700;font-variant-numeric:tabular-nums}
.recibo .total{border-top:3px solid var(--tinta);align-items:baseline;font-weight:700}
.recibo .total dd{font:800 clamp(3rem,6vw,4rem)/1 var(--d);font-stretch:78%;letter-spacing:-.04em}
.recibo .btn{width:100%;margin-top:16px}
.recibo .chico{margin-top:14px;text-align:center}
.razones{margin-top:34px}
.razones li{padding:20px 0;border-top:2px solid var(--tinta)}
.razones p{max-width:34em;margin-top:4px}

/* Cuenta */
.oscuro{background:var(--tinta);color:var(--sal)}
.cuenta{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(36px,6vw,88px);align-items:center}
.cuenta .lead{margin-top:22px;color:#d8cfc3}
.cuenta .puntos{margin-top:28px}.puntos li{padding:14px 0;border-top:1px solid #4a433d}
.panel{background:var(--sal);color:var(--tinta);border-radius:28px;padding:clamp(20px,2.6vw,34px)}
.panel header{display:flex;justify-content:space-between;gap:12px;font-weight:700}
.panel header span{color:var(--gris);font-weight:500}
.per{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0 26px}
.per div{background:#fff;border-radius:16px;padding:14px 16px}
.per dt{font-size:.95rem;color:var(--gris)}.per dd{font:800 clamp(2rem,4vw,3.2rem)/1 var(--d);font-stretch:80%;letter-spacing:-.03em;margin-top:6px}
.barras{display:grid;grid-template-columns:repeat(8,1fr);gap:clamp(5px,1vw,10px);align-items:end;height:150px;margin-top:12px}
.barras span{height:calc(var(--h)*1.9%);background:var(--sol);border-radius:8px 8px 3px 3px}.barras span:last-child{background:var(--rojo)}
.dest{border:0;padding:0;margin:26px 0 0}.dest legend{font-weight:700;padding:0;margin-bottom:10px}
.dest div{display:flex;flex-wrap:wrap;gap:8px}
.dest button{min-height:46px;padding:8px 18px;border-radius:99px;border:2px solid var(--tinta);background:none;color:inherit;font:600 1rem/1 var(--t);cursor:pointer}
.dest button[aria-pressed=true]{background:var(--tinta);color:#fff}
.dest p{margin-top:12px;font-weight:600}
.cuenta figcaption{margin-top:14px;color:#bdb3a7}

/* Garantia */
.gar a{display:inline-flex;align-items:center;min-height:44px}
.gar{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(30px,5vw,80px);align-items:center}
.dias{font:800 clamp(11rem,29vw,25rem)/.72 var(--d);font-stretch:75%;letter-spacing:-.07em;color:var(--rojo);margin-left:-.03em}
.dias span{display:block;font-size:.27em;line-height:1;letter-spacing:-.01em;color:var(--tinta);margin-top:.28em}
.dev{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:28px 0 20px}
.dev div{border-radius:18px;padding:18px 20px;background:#fff}.dev div:last-child{background:#e6ddcf}
.dev b{display:block;font:800 2.4rem/1 var(--d);font-stretch:80%;letter-spacing:-.03em;margin-bottom:6px}

/* Cual te conviene */
.cual{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:16px;margin-top:clamp(34px,4.5vw,56px);align-items:stretch}
.cual article{padding:28px 26px;border-radius:24px;background:var(--sal);display:flex;flex-direction:column;gap:12px}
.cual .n{background:var(--sol)}
.cual b.p{font:800 2.1rem/1 var(--d);font-stretch:80%;letter-spacing:-.03em}
.cual p.si{font-weight:600;margin-top:auto;padding-top:14px;border-top:1.5px solid rgba(20,17,15,.25)}

/* Preguntas */
.faq{display:grid;grid-template-columns:.8fr 1.4fr;gap:clamp(28px,5vw,80px);align-items:start}
.faq .lead{margin-top:18px}
details{border-top:2px solid var(--tinta)}details:last-child{border-bottom:2px solid var(--tinta)}
summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 0;font:700 1.22rem/1.25 var(--d);font-stretch:88%}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font:500 1.9rem/1 var(--t);flex:none}details[open] summary::after{content:"\\2212"}
details p{padding:0 40px 22px 0;max-width:40em}

/* Cierre */
.fin{background:var(--sol);overflow:clip;padding-bottom:0}
.fin .w{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(30px,5vw,80px);align-items:end}
.fin h2{font-size:clamp(2.8rem,7vw,6.2rem)}
.fin .lead{margin:22px 0 28px;font-weight:500}
.fin-t{padding-bottom:clamp(56px,7vw,96px)}
.luego{display:grid;gap:0;margin-top:34px}.luego li{display:grid;grid-template-columns:9.5em 1fr;gap:14px;padding:12px 0;border-top:1.5px solid rgba(20,17,15,.35)}
.fin img{width:min(100%,430px);margin:0 auto;filter:drop-shadow(0 14px 18px rgba(20,17,15,.35))}
.movil{display:none}

@media(max-width:900px){
 .hero .w,.dos,.vs,.precio,.cuenta,.gar,.faq,.fin .w{grid-template-columns:minmax(0,1fr)}
 .hero-t{padding-bottom:0}.escena{height:min(112vw,560px);width:min(100%,520px);margin-inline:auto}
 .datos ul{grid-template-columns:1fr 1fr}
 .cual{grid-template-columns:minmax(0,1fr)}.cual .n{order:-1}
 .recibo{max-width:440px}
 .fin img{width:min(78%,340px)}
}
@media(max-width:640px){
 body{padding-bottom:78px}
 .banda{padding-block:60px}
 .hero .btn,.fin .btn{width:100%}
 .pasos{grid-template-columns:minmax(0,1fr);gap:36px}.pasos img{aspect-ratio:5/4;margin-bottom:16px}.pasos li:first-child img{object-position:50% 25%}
 .luego li{grid-template-columns:minmax(0,1fr);gap:2px}
 .cel{border-radius:26px;padding:7px}.pan{border-radius:20px;padding:20px 11px 11px;gap:8px;font-size:13px}.pan b{font-size:15px}
 .movil{display:block;position:fixed;inset:auto 0 0;z-index:10;background:var(--sal);padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--linea)}
 .movil .btn{width:100%;min-height:54px}.movil.off{visibility:hidden}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}

.hero .btn.t{background:var(--rojo);color:var(--tinta)}
#problema{background:var(--papel)}#como{background:var(--sal)}

/* Empiezas hoy y las dudas */
.hoy{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(36px,6vw,96px);align-items:center}
.hoy .lead{margin:22px 0 30px;color:#d8cfc3}
.chat{background:#efe7da;color:var(--tinta);border-radius:28px;padding:20px 20px 16px;display:flex;flex-direction:column;gap:12px;font-size:1.08rem}
.quien{border-bottom:1px solid #d3c7b5;padding-bottom:12px}
.globo{align-self:flex-end;max-width:86%;background:#d6f3c4;border-radius:18px 18px 4px 18px;padding:14px 16px 10px;line-height:1.4}
.globo.de{align-self:flex-start;background:#fff;border-radius:18px 18px 18px 4px}
.globo small{display:block;text-align:right;color:#5b5a50;font-size:.8rem;margin-top:4px}.globo u{color:#0b5c8a}
.nota{text-align:center;color:var(--gris);font-size:.9rem}
.dudas{margin-top:clamp(30px,4vw,52px)}
.dudas li{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(14px,4vw,64px);padding:clamp(26px,3.4vw,44px) 0;border-top:2px solid var(--tinta);align-items:start}
.piensa{font:800 clamp(1.7rem,3.1vw,2.7rem)/1.04 var(--d);font-stretch:80%;letter-spacing:-.02em;text-wrap:balance}
.dudas h3{font-size:1.45rem}.dudas li div p{margin-top:8px;max-width:34em}
.recibo dd{flex:none}
@media(max-width:900px){.hoy{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.dudas li{grid-template-columns:minmax(0,1fr)}.hoy .btn{width:100%}}
@media(max-width:640px){.pasos{gap:26px}.pasos li{display:grid;grid-template-columns:116px 1fr;column-gap:18px;align-content:start}.pasos img,.pasos li:first-child img{grid-row:1/3;aspect-ratio:4/5;margin:0;border-radius:16px;object-position:78% 50%}.pasos li>:nth-child(2){align-self:end}.pasos li:nth-child(2) img{object-position:74% 50%!important}}
.skip-link{position:absolute;left:-999px}.skip-link:focus{left:12px;top:12px;z-index:50;background:var(--papel);padding:12px 18px;border-radius:99px}
</style>
<style>
/* ---------- La barra y el pie, con sus propios colores (aparte del kit) ---------- */
.aviso { margin: 0; padding: .8rem clamp(1.25rem, 4vw, 3.5rem); background: #FFC400; color: #14110F; font-weight: 700; text-align: center; }
.barra, .pie { --b-tinta: #14110F; --b-sal: #F4EFE6; --b-flamboyan: #FF4A1C; --b-flamboyan-tx: #E03C0E; --b-sol: #FFC400; --b-borde: clamp(1.25rem, 4vw, 3.5rem); --b-curva: cubic-bezier(.16, 1, .3, 1);
  font-family: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif; font-variation-settings: "wdth" 100; }
.barra { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .7rem var(--b-borde); color: var(--b-tinta);
  background: rgba(244, 239, 230, .78); -webkit-backdrop-filter: blur(16px) saturate(1.4); backdrop-filter: blur(16px) saturate(1.4); box-shadow: 0 1px 0 rgba(20, 17, 15, .08); }
.barra .logo { display: inline-flex; align-items: center; gap: .45rem; font-weight: 800; font-stretch: 85%; font-size: 1.55rem; letter-spacing: -.04em; text-decoration: none; line-height: 1; color: inherit; }
.barra .logo .pin { height: 1.15em; width: auto; flex: none; }
.barra .logo em { color: var(--b-flamboyan-tx); }
.barra .logo em, .pie .gigante em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; font-stretch: normal; letter-spacing: -.01em; }
.barra nav { display: flex; align-items: center; gap: clamp(1rem, 2.5vw, 2.25rem); font-size: 1.0625rem; }
.barra nav a { text-decoration: none; font-weight: 600; color: inherit; }
.barra nav a:not(.pastilla) { position: relative; }
.barra nav a:not(.pastilla)::after { content: ""; position: absolute; left: 0; right: 0; bottom: -.2rem; height: 2px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .16s var(--b-curva); }
.barra nav a:not(.pastilla):hover::after { transform: scaleX(1); transform-origin: left; }
.barra .pastilla { background: var(--b-tinta); color: var(--b-sal); padding: .65rem 1.15rem; border-radius: 99px; transition: background .15s, color .15s, transform .15s var(--b-curva); }
.barra .pastilla:hover { background: var(--b-flamboyan); color: var(--b-tinta); }
.barra .pastilla:active { transform: scale(.96); }
.barra :focus-visible { outline: 3px solid #B8300F; outline-offset: 4px; border-radius: 4px; }
@media (max-width: 64rem) { .barra nav a:not(.pastilla) { display: none; } }
.pie { background: var(--b-tinta); color: var(--b-sal); padding: 2rem var(--b-borde) 0; overflow: clip; font-size: 1.0625rem; line-height: 1.55; }
.pie .fila { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .75rem 2rem; color: #8F877C; border-top: 1px solid #3A342E; padding-top: 1.5rem; }
.pie .gigante { display: flex; align-items: center; gap: .08em; margin: 2.5rem 0 -.12em; font-size: clamp(3rem, 17.8vw, 20rem); font-weight: 800; font-stretch: 78%; letter-spacing: -.055em; line-height: .8; color: var(--b-flamboyan); white-space: nowrap; }
.pie .gigante em { color: var(--b-sal); letter-spacing: -.03em; }
.pie .gigante .pin { height: .72em; width: auto; flex: none; }
.pie :focus-visible { outline-color: var(--b-sol); }
.pie esensee-credit a, .pie .fila a { color: inherit; }
/* El nombre sube al llegar al pie (solo con JS y sin movimiento reducido: la clase «vivo» la pone el script). */
.pie.vivo .gigante > * { transform: translateY(105%); transition: transform 1.3s var(--b-curva); }
.pie.vivo .gigante > span { transition-delay: .12s; }
.pie.vivo.visto .gigante > * { transform: none; }

</style>
<style>
/* Solo en la portada: el pie va sin el nombre gigante y, en el celular, la barra de arriba no tapa. */
.pie { padding-bottom: 28px; } .pie .fila a { display: inline-block; padding: 8px 0; } .pie .gigante { display: none; }
@media (max-width: 640px) { .barra { position: static; } .barra .pastilla { display: none; } }
</style>
${indexar ? PIXEL_META : ''}
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="est" viewBox="0 0 24 24"><path d="M12 2.8l2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17.4l-5.8 3.2 1.3-6.5L2.7 9.6l6.5-.8z" fill="none" stroke="#8b8378" stroke-width="1.6" stroke-linejoin="round"/></symbol></svg>
${aviso ? `<p class="aviso" role="status">${escapar(aviso)}</p>` : ''}
<header class="barra">
  <a class="skip-link" href="#top">Ir al contenido</a>
  <a class="logo" href="#top" aria-label="ReviewsPR, inicio">${PIN}<span>Reviews<em>PR</em></span></a>
  <nav aria-label="Principal">
    <a href="#como">Cómo funciona</a>
    <a href="#cuenta">Tu cuenta</a>
    <a href="#oferta">El precio</a>
    <a href="#garantia">Garantía</a>
    <a href="#preguntas">Preguntas</a>
    <a class="pastilla" href="${destino}" data-pedido>Pedir mi stand</a>
  </nav>
</header>

<main id="top">
<section class="hero" aria-labelledby="hero-h"><div class="w">
  <div class="hero-t">
    <h1 id="hero-h">Tus clientes ya están contentos. Falta que lo digan en Google.</h1>
    <p class="lead">Pon este stand donde cobras. Tu cliente acerca el celular y le sale tu página para dejarte la reseña. Sin app y sin buscarte.</p>
    <a class="btn t" href="${destino}" data-pedido>Quiero el stand por $${TOTAL}</a>
    <p class="chico">Envío e IVU incluidos. Un solo pago.</p>
  </div>
  <div class="escena" role="img" aria-label="Un celular se acerca al chip del stand de reseñas y se abre la página para escribir una reseña. La pantalla es un ejemplo.">
    <img class="stand" src="/img/stand-solo.webp" width="658" height="782" alt="" fetchpriority="high">
    <svg class="ondas" viewBox="0 0 160 100" aria-hidden="true"><path d="M52 92a40 40 0 0 1 56 0"/><path d="M34 70a66 66 0 0 1 92 0"/><path d="M16 48a92 92 0 0 1 128 0"/></svg>
    <div class="cel" aria-hidden="true"><div class="pan"><b>Tu negocio</b><i>¿Cómo te fue?</i>
      <div class="est"><svg viewBox="0 0 24 24"><use href="#est"/></svg><svg viewBox="0 0 24 24"><use href="#est"/></svg><svg viewBox="0 0 24 24"><use href="#est"/></svg><svg viewBox="0 0 24 24"><use href="#est"/></svg><svg viewBox="0 0 24 24"><use href="#est"/></svg></div>
      <div class="campo">Cuenta cómo te fue</div><div class="pub">Publicar</div></div></div>
  </div>
</div></section>
<div class="datos"><ul class="w">
  <li><b>Empiezas hoy</b>Tu enlace te llega por email.</li>
  <li><b>Sin mensualidad</b>Pagas una vez.</li>
  <li><b>14 días de garantía</b>Desde que te llega.</li>
  <li><b>A cualquier pueblo</b>En 1 a 2 semanas.</li>
</ul></div>

<section class="banda" id="problema" aria-labelledby="h-prob"><div class="w">
  <div class="dos"><h2 id="h-prob">Te dicen «qué bueno todo». Y se van sin dejar la reseña.</h2>
  <p class="lead">No es que no quieran. Es que en la casa son cuatro pasos, y se les olvida.</p></div>
  <div class="vs">
    <div class="a"><h3>En la casa, después</h3><p class="num">4<span>pasos</span></p>
      <ol><li>Abrir Google</li><li>Buscar tu negocio</li><li>Encontrar las reseñas</li><li>Tocar «Escribir reseña»</li></ol></div>
    <div class="b"><h3>En tu counter, al pagar</h3><p class="num">1<span>toque</span></p>
      <p class="lead">Acerca el celular y ya está en tu página. Mientras más fácil es, más probable es que te la dejen.</p></div>
  </div>
</div></section>

<section class="banda" id="como" aria-labelledby="h-como"><div class="w">
  <h2 id="h-como">Tú solo dices una frase</h2>
  <ol class="pasos">
    <li><img src="/img/stand-counter.webp" srcset="/img/stand-counter-700.webp 700w, /img/stand-counter.webp 880w" sizes="(max-width: 640px) 120px, 33vw" width="700" height="864" alt="El stand sobre el counter de granito de un restaurante" loading="lazy"><h3>Lo pones donde cobras</h3><p>Al lado de la registradora, de frente al cliente.</p></li>
    <li><img src="/img/paso-mesa.webp" srcset="/img/paso-mesa-700.webp 700w, /img/paso-mesa.webp 1400w" sizes="(max-width: 640px) 120px, 33vw" width="1400" height="924" alt="El stand sobre una mesa de madera en la terraza de un restaurante" loading="lazy" style="object-position:72% 50%"><p class="frase" style="margin-top:0">«Si tienes un minutito, nos ayuda mucho una reseña en Google.»</p><p>La dices tú o quien esté cobrando. La misma para todos.</p></li>
    <li><img src="/img/paso-toque.webp" srcset="/img/paso-toque-700.webp 700w, /img/paso-toque.webp 2000w" sizes="(max-width: 640px) 120px, 33vw" width="2000" height="1152" alt="De cerca: el dibujo del celular y el código QR del stand" loading="lazy" style="object-position:38% 50%"><h3>El cliente acerca el celular</h3><p>Le sale tu página de reseñas. Si su celular no lee el chip, escanea el QR.</p></li>
  </ol>
</div></section>

<section class="banda oscuro" aria-labelledby="h-hoy"><div class="w hoy">
  <div><h2 id="h-hoy">Empiezas hoy, antes de que llegue el stand</h2>
    <p class="lead">Pagas y hoy mismo te llega por email tu enlace de reseñas. Mándaselo por WhatsApp a tus clientes de esta semana, con un mensaje como este.</p>
    <a class="btn" href="${destino}" data-pedido>Quiero empezar hoy</a></div>
  <div class="chat" role="img" aria-label="Ejemplo de un mensaje de WhatsApp que pide una reseña con el enlace del negocio">
    <p class="quien"><b>Cliente de hoy</b></p>
    <p class="globo">¡Gracias por visitarnos! ¿Nos dejas tu reseña en Google? Nos ayuda muchísimo:<br><u>tu enlace de reseñas</u><small>4:12 p. m.</small></p>
    <p class="globo de">¡Claro! Ahora mismo.<small>4:15 p. m.</small></p>
    <p class="nota">Conversación de ejemplo</p>
  </div>
</div></section>

<section class="banda" aria-labelledby="h-dudas"><div class="w">
  <h2 id="h-dudas">Lo que quizás estás pensando</h2>
  <ol class="dudas">
    <li><p class="piensa">«Eso es un letrero más.»</p><div><h3>Un letrero espera. Esto se usa al pagar.</h3><p>En ese momento tu cliente está frente a ti, ya sabe cómo le fue y casi siempre tiene el celular a la mano. Dos horas después, tu negocio es una cosa más en su día.</p></div></li>
    <li><p class="piensa">«Me da pena pedir una reseña.»</p><div><h3>Señalar es más fácil que pedir.</h3><p>Dices una frase corta y señalas el stand. Es la misma para todos, así que nadie siente que lo escogiste.</p></div></li>
    <li><p class="piensa">«Mis clientes no saben de tecnología.»</p><div><h3>Si sabe pagar con el celular, sabe usar esto.</h3><p>Es el mismo gesto: acercarlo. Y si prefiere la cámara, ahí está el código QR.</p></div></li>
  </ol>
</div></section>

<section class="banda sol" id="oferta" aria-labelledby="h-precio"><div class="w precio">
  <div class="recibo">
    <span class="logo">${PIN}<span>Reviews<em>PR</em></span></span>
    <dl><div><dt>El stand programado y tu cuenta</dt><dd>$${PRECIO_STAND}.00</dd></div><div><dt>Envío a cualquier pueblo</dt><dd>$${ENVIO}</dd></div><div><dt>IVU</dt><dd>$${IVU}</dd></div><div class="total"><dt>Total</dt><dd>$${TOTAL}</dd></div></dl>
    <a class="btn" href="${destino}" data-pedido>Quiero el stand</a>
    <p class="chico">Pagas una sola vez. El stand es tuyo.</p>
  </div>
  <div><h2 id="h-precio">Todo esto por $${TOTAL}</h2>
    <ul class="razones">
      <li><h3>El stand, programado con tu negocio</h3><p>Escoges tu negocio al pedir. Lo sacas del paquete y lo pones. No configuras nada.</p></li>
      <li><h3>Tu enlace de reseñas, hoy</h3><p>Te llega por email para que empieces por WhatsApp sin esperar el correo.</p></li>
      <li><h3>Tu cuenta, sin mensualidad</h3><p>Ves cuántas veces lo usan. Y si mañana quieres mandar a la gente a Facebook, Yelp o Tripadvisor, lo cambias ahí.</p></li>
      <li><h3>Ayuda por email para arrancar</h3><p>Dónde ponerlo, qué decir y qué revisar en los primeros días.</p></li>
      <li><h3>14 días para verlo funcionar</h3><p>Si no llega ni una reseña nueva, te devolvemos los $${PRECIO_STAND}. Y te quedas con el stand.</p></li>
    </ul></div>

</div></section>

<section class="banda oscuro" id="cuenta" aria-labelledby="h-cuenta"><div class="w cuenta">
  <div><h2 id="h-cuenta">Mira cuántas veces lo tocan</h2>
    <p class="lead">Tu stand trae una cuenta, sin mensualidad. Si los usos bajan, sabes que toca recordarle a tu equipo que pida la reseña.</p>
    <ul class="puntos"><li>Qué días y a qué hora lo usan más</li><li>Desde qué pueblos y con qué celular</li><li>Cómo van las últimas 8 semanas</li></ul></div>
  <figure><div class="panel">
    <header>Tu cuenta<span>Tu negocio</span></header>
    <dl class="per"><div><dt>Hoy</dt><dd>6</dd></div><div><dt>7 días</dt><dd>38</dd></div><div><dt>30 días</dt><dd>151</dd></div></dl>
    <b>Usos por semana</b>
    <div class="barras" aria-hidden="true"><span style="--h:22"></span><span style="--h:30"></span><span style="--h:28"></span><span style="--h:41"></span><span style="--h:37"></span><span style="--h:45"></span><span style="--h:52"></span><span style="--h:38"></span></div>
    <fieldset class="dest"><legend>¿Adónde lleva tu stand? Prueba.</legend><div id="dest"><button type="button" aria-pressed="true">Google</button><button type="button" aria-pressed="false">Facebook</button><button type="button" aria-pressed="false">Yelp</button><button type="button" aria-pressed="false">Tripadvisor</button></div><p id="dest-t" aria-live="polite">El mismo stand ahora abre tu página en Google.</p></fieldset>
  </div><figcaption class="chico">Números de ejemplo. Un uso es cada vez que abren tu enlace. No cuenta reseñas.</figcaption></figure>
</div></section>

<section class="banda" id="garantia" aria-labelledby="h-gar"><div class="w gar">
  <p class="dias" aria-hidden="true">14<span>días</span></p>
  <div><h2 id="h-gar">Si no llega ni una reseña nueva, te devolvemos los $${PRECIO_STAND}</h2>
    <div class="dev"><div><b>$${PRECIO_STAND}.00</b>Te lo devolvemos. Y te quedas con el stand.</div><div><b>$${NO_SE_DEVUELVE}</b>Envío e IVU. Esto no se devuelve.</div></div>
    <p>Los 14 días cuentan desde que te llega. Contestas el email de tu orden, miramos tu perfil de Google y te reembolsamos. Tienes hasta 30 días después de la entrega para pedirlo. Una vez por negocio.</p>
    <p class="chico" style="margin-top:12px"><a href="/terminos#garantia">Lee las reglas de la garantía</a></p></div>
</div></section>

<!-- Aquí va la foto y la cita del primer cliente que dé permiso. Nunca una inventada. -->

<section class="banda blanco" aria-labelledby="h-cual"><div class="w">
  <h2 id="h-cual">¿Y si compro otro?</h2>
  <p class="lead" style="margin-top:18px">Hay opciones más baratas. Esto es lo que cambia.</p>
  <div class="cual">
    <article><h3>El QR de Google</h3><b class="p">$0</b><p>Lo buscas en tu perfil, lo bajas y lo imprimes. No trae chip y no te dice cuántos lo escanean.</p><p class="si">Escógelo si no quieres gastar nada.</p></article>
    <article><h3>Un stand de Amazon</h3><b class="p">Más barato</b><p>Algunos llegan en blanco y los programas tú. La cuenta y la garantía dependen del vendedor.</p><p class="si">Escógelo si no te molesta programarlo.</p></article>
    <article class="n"><h3>ReviewsPR</h3><b class="p">$${TOTAL} en total</b><p>Llega programado con tu negocio. Trae tu cuenta y 14 días de garantía. Te contesta una persona, en español.</p><p class="si">Escógelo si lo quieres sacar del paquete y empezar.</p></article>
  </div>
</div></section>

<section class="banda" id="preguntas" aria-labelledby="h-faq"><div class="w faq">
  <div><h2 id="h-faq">Antes de pedir</h2><p class="lead">Es para negocios que cobran en persona: restaurantes, barberías, salones, tiendas, talleres y clínicas.</p><p class="lead">No es para ti si tu negocio no sale en Google o si nadie pasa por donde cobras.</p></div>
  <div>
    <details open><summary>¿Me garantizan más reseñas?</summary><p>No te prometemos un número. El stand le quita pasos al cliente, y eso ayuda. Pero alguien tiene que pedirla al cobrar.</p></details>
    <details><summary>¿Funciona con todos los celulares?</summary><p>Los iPhone desde el XR y casi todos los Android: lo acercan y listo. Los demás escanean el QR. Nadie baja una app.</p></details>
    <details><summary>¿Qué necesito para usarlo?</summary><p>Un perfil de negocio en Google, el que sale en Maps. Si no lo tienes, lo creas gratis.</p></details>
    <details><summary>¿El stand está en español?</summary><p>El stand dice «Tap or Scan», en inglés. La frase la dices tú, en español.</p></details>
    <details><summary>¿Y si alguien deja una reseña mala?</summary><p>Puede pasar. Se le pide a todos igual, así que tu perfil enseña tu negocio de verdad. Contesta con calma: la gente también lee cómo contestas.</p></details>
    <details><summary>¿Hay que pagar algo después?</summary><p>No. Pagas una vez. El stand es tuyo y la cuenta viene incluida.</p></details>
  </div>
</div></section>
</main>

<section class="banda fin" id="pedir" aria-labelledby="h-fin"><div class="w">
  <div class="fin-t"><h2 id="h-fin">Que Google lo sepa.</h2>
    <p class="lead">Tu stand programado, tu cuenta y 14 días de garantía. $${TOTAL} en total.</p>
    ${demo ? '<p class="lead"><b>Los pedidos abren pronto.</b></p>' : `<a class="btn t" href="${destino}" data-pedido>Pedir mi stand</a>`}
    <ol class="luego"><li><b>Hoy</b>Escoges tu negocio y pagas. Tu enlace de reseñas te llega por email y ya funciona.</li><li><b>Próximo día laborable</b>Sale tu stand, ya programado.</li><li><b>En 1 a 2 semanas</b>Te llega por correo y lo pones donde cobras.</li></ol></div>
  <img src="/img/stand-solo.webp" width="658" height="782" alt="El stand de reseñas" loading="lazy">
</div></section>

<footer class="pie">
  <div class="fila">
    <span>ReviewsPR.com · Que Google lo sepa.</span>
    <span>&copy; 2026 ReviewsPR. No estamos afiliados con Google; Google es marca de Google LLC.</span>
    <span>${blog ? '<a href="/blog/">Blog</a> · ' : ''}<a href="/terminos">Términos y condiciones</a> · <a href="/privacidad">Privacidad</a> · <a href="mailto:hola@reviewspr.com">hola@reviewspr.com</a></span>
    <!-- El crédito de Estable (public/esensee-credit.js, el mismo de los sitios de clientes). Sin el script queda el enlace. -->
    <esensee-credit lang="es"><a href="https://estable.studio/">Built by Estable Studio</a></esensee-credit>
  </div>
  <div class="gigante" aria-hidden="true">${PIN}<span>Reviews<em>PR</em></span></div>
</footer>
<div class="movil"><a class="btn" href="${destino}" data-pedido>Pedir mi stand por $${TOTAL}</a></div>

<script type="module" src="/esensee-credit.js"></script>
<script type="module">
// La cuenta de ejemplo: los botones cambian adónde «lleva» el stand. Y en el celular, la barra de abajo
// se esconde mientras hay otro botón de pedir en pantalla.
{const b=[...document.querySelectorAll('#dest button')],t=document.getElementById('dest-t');
b.forEach(x=>x.addEventListener('click',()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));t.textContent='El mismo stand ahora abre tu página en '+x.textContent+'.'}));
const m=document.querySelector('.movil'),v=new Set,ob=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?v.add(e.target):v.delete(e.target));m.classList.toggle('off',v.size>0)});
document.querySelectorAll('main .btn, .fin .btn').forEach(x=>ob.observe(x))}
// Afiliados: ?am_id= (HighLevel) o ?r= se guarda 30 días y viaja al pago con el pedido.
// Ver docs/economia-stand-37.md. Solo se guarda el código, nada del visitante.
const AFIL = 'reviewspr_afiliado', DIAS30 = 30 * 864e5;
try {
  const u = new URLSearchParams(location.search);
  const codigo = (u.get('am_id') || u.get('r') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  if (codigo) localStorage.setItem(AFIL, JSON.stringify({ codigo, hasta: Date.now() + DIAS30 }));
  const guardado = JSON.parse(localStorage.getItem(AFIL) || 'null');
  if (guardado && guardado.hasta <= Date.now()) localStorage.removeItem(AFIL);
  const pasar = new URLSearchParams();
  for (const [k, v] of u) if (/^(utm_[a-z]+|fbclid|gclid)$/.test(k)) pasar.set(k, v.slice(0, 200));
  if (guardado && guardado.hasta > Date.now()) { pasar.set('am_id', guardado.codigo); pasar.set('r', guardado.codigo); }
  if ([...pasar].length) for (const a of document.querySelectorAll('a[data-pedido][href^="http"]')) {
    const url = new URL(a.href);
    for (const [k, v] of pasar) url.searchParams.set(k, v);
    a.href = url.href;
  }
} catch {}
// Meta: InitiateCheckout cuando tocan un botón que va a la página de pago, para ver en Ads Manager
// cuántos pasan de la portada al pago. Se espera un momento (máx. 300 ms) para que el evento salga
// antes de cambiar de página. Con Ctrl/Cmd o clic del medio se abre aparte y no se detiene nada.
for (const a of document.querySelectorAll('a[data-pedido][href^="http"]')) {
  a.addEventListener('click', (e) => {
    if (typeof window.fbq !== 'function') return;
    try { window.fbq('track', 'InitiateCheckout', { value: ${PRECIO_STAND}, currency: 'USD', content_name: 'Stand ReviewsPR', num_items: 1 }); } catch { return; }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    e.preventDefault();
    setTimeout(() => { location.href = a.href; }, 300);
  });
}
</script>
</body>
</html>`;
}
