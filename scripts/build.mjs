// npm run build: revisa los posts del blog y las versiones de redes, y los deja listos para el Worker
// en generado/ (no se guarda en git; wrangler lo genera en cada deploy con [build] en wrangler.toml).
import { mkdirSync, writeFileSync } from 'node:fs';
import { loadPosts } from './blog/posts.mjs';
import { loadSocial } from './blog/social.mjs';

const salida = new URL('../generado/', import.meta.url);
mkdirSync(salida, { recursive: true });

try {
  const posts = loadPosts();
  const social = loadSocial(posts);
  writeFileSync(
    new URL('contenido.js', salida),
    `// Generado por scripts/build.mjs. No lo edites: edita content/blog/ y content/social/.\n` +
      `export const POSTS = ${JSON.stringify(posts, null, 1)};\n` +
      `export const SOCIAL = ${JSON.stringify(social, null, 1)};\n`,
  );
  console.log(`Blog: ${posts.length} posts. Redes: ${social.length} posts.`);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
