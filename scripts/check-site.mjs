// npm run check:site: después de `npm run build`, confirma que cada artículo y cada publicación de
// redes llegó a dist/ a todos los sitios donde tiene que estar (sitio/revisar-sitio.mjs).
import { revisarSitio } from '../sitio/revisar-sitio.mjs';

const { problemas, articulos, items } = revisarSitio();
for (const p of problemas) console.error(`✗ ${p}`);
console.log(
  problemas.length
    ? `\n${problemas.length} problema(s) en el sitio construido.`
    : `${articulos} artículos están en su página, el mapa del sitio, el índice del blog y su pilar; ${items} publicaciones de redes están en sus feeds con sus archivos.`,
);
process.exit(problemas.length ? 1 : 0);
