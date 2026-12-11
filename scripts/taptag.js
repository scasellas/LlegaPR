// Consultas a la API de socio de Tap Tag, desde tu computadora. No crea pedidos.
//   TAPTAG_KEY=ttp_... node scripts/taptag.js catalogo    → los SKUs del stand y del sticker estándar, con precio
//   TAPTAG_KEY=ttp_... node scripts/taptag.js saldo       → depósito y si la cuenta está en modo prueba
//   TAPTAG_KEY=ttp_... SKU_STAND=... SKU_STICKER=... node scripts/taptag.js cotizar
//                                                         → cuánto sale 1 stand + 3 stickers a Puerto Rico
//   TAPTAG_KEY=ttp_... node scripts/taptag.js pedido 1042 → etapa y rastreo de un pedido
// La clave va en la variable de entorno, nunca en el código ni en el repositorio.
import { TAPTAG_API } from '../pedidos.js';

const clave = process.env.TAPTAG_KEY;
if (!clave) { console.error('Falta TAPTAG_KEY.'); process.exit(1); }
const [accion = 'catalogo', arg] = process.argv.slice(2);
const cab = { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' };

let res;
if (accion === 'catalogo') res = await fetch(`${TAPTAG_API}?catalog=1`, { headers: cab });
else if (accion === 'saldo') res = await fetch(`${TAPTAG_API}?balance=1`, { headers: cab });
else if (accion === 'pedido') res = await fetch(`${TAPTAG_API}?order_id=${encodeURIComponent(arg)}`, { headers: cab });
else if (accion === 'cotizar') {
  // Prueba si Puerto Rico cobra el envío de EE. UU. ($8) o el internacional ($38).
  res = await fetch(TAPTAG_API, { method: 'POST', headers: cab, body: JSON.stringify({
    action: 'quote', country_code: 'US',
    items: [{ sku: process.env.SKU_STAND, quantity: 1 }, { sku: process.env.SKU_STICKER, quantity: 3 }],
  }) });
} else { console.error('Acciones: catalogo, saldo, cotizar, pedido <id>'); process.exit(1); }

const cuerpo = await res.json();
if (accion === 'catalogo' && cuerpo.ok) {
  // Productos listos de reseñas de Google (sin arte): los candidatos para SKU_STAND y SKU_STICKER.
  const buscar = (re) => cuerpo.products.filter((p) => p.type === 'google_review' && !p.artwork_required && re.test(`${p.product} ${p.option ?? ''}`));
  for (const [nombre, re] of [['SKU_STAND', /stand ?up/i], ['SKU_STICKER', /sticky tag/i]]) {
    console.log(`${nombre} (elige uno):`);
    for (const p of buscar(re)) console.log(`  ${p.sku}  ${p.product} · ${p.option ?? ''} · $${p.your_price}`);
  }
  console.log('Envío:', cuerpo.shipping);
} else console.log(JSON.stringify(cuerpo, null, 2));
