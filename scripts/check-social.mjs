// npm run check:social: revisa los posts de redes (y los del blog, porque los enlazan).
import { loadPosts } from './blog/posts.mjs';
import { loadSocial } from './blog/social.mjs';
try {
  const social = loadSocial(loadPosts());
  console.log(`Social posts OK: ${social.length}`);
  for (const p of social) console.log(`  ${p.date}  ${p.key}  (${p.slides ? `carrusel de ${p.slides.length}` : 'foto'}; ${p.versions.map((v) => v.channel).join(', ')})`);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
