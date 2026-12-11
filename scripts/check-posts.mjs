// npm run check:posts: revisa los posts del blog sin generar nada.
import { loadPosts } from './blog/posts.mjs';
try {
  const posts = loadPosts();
  console.log(`Blog posts OK: ${posts.length}`);
  for (const p of posts) console.log(`  ${p.date}  ${p.path}  (${p.words} palabras)`);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
