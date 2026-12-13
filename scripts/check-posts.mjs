// npm run check:posts: revisa los artículos del blog (sitio/articulos.mjs) y lista todos los problemas.
// La construcción corre la misma revisión; esta es la forma rápida de verlos todos juntos.
import { cargarArticulos } from '../sitio/articulos.mjs';

try {
  const articulos = cargarArticulos();
  for (const a of articulos) console.log(`ok  ${a.date}  ${a.key}  (${a.minutes} min)  ${a.path}`);
  console.log(`\n${articulos.length} artículos pasan la revisión.`);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
