// npm run check:social: revisa las publicaciones de redes (sitio/social.mjs), lista todos los
// problemas y dice qué publicaría hoy el feed de cada red. La construcción corre la misma revisión.
import { hoyPR } from '../sitio/reglas.mjs';
import { CHANNELS, cargarSocial, itemsDe, leerConfig, reglasCon } from '../sitio/social.mjs';

try {
  const config = leerConfig();
  const posts = cargarSocial(undefined, { config });
  const hoy = hoyPR();
  for (const p of posts) {
    const v = p.versions.map((x) => `${x.channel} ${x.text.length}`).join(', ');
    console.log(`ok  ${p.date}  ${p.kind.padEnd(6)}  ${p.key}  (${v})${p.date > hoy ? '  espera su fecha' : ''}`);
  }
  const reglas = reglasCon(config);
  const largos = CHANNELS.map((c) => `${c} ${reglas[c].min}-${reglas[c].max}`).join(', ');
  const cuenta = CHANNELS.map((c) => `${c} ${itemsDe(c, posts, hoy).length}`).join(', ');
  console.log(`\n${posts.length} publicaciones pasan la revisión (caracteres: ${largos}${config ? '' : '; sin social.config.yaml'}). En los feeds de hoy: ${cuenta}.`);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
