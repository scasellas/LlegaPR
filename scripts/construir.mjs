// npm run build: construye dist/ (sitio/construir.mjs). wrangler lo corre solo antes de
// `wrangler dev` y `wrangler deploy` (wrangler.toml, [build]).
import { construir } from '../sitio/construir.mjs';

try {
  const { articulos, social, salida } = construir();
  console.log(`dist/ listo en ${salida}: ${articulos.length} artículos en el blog, ${social.length} publicaciones de redes.`);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
