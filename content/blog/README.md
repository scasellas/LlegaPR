# Blog posts

One file per post, in Spanish only (Puerto Rico). The file name is the post's key
(`resena-mala-en-google.md`); lowercase words with dashes. ReviewsPR has no English pages: a post
with an `en:` block or an `<!-- en -->` section fails the check.

```markdown
---
date: 2026-12-15                       # publish date, YYYY-MM-DD; newest shows first
cluster: resenas-de-google             # topic group, lowercase-with-dashes
pillar: false                          # optional; true = the group's broad guide (one per group)
batch: guias-2026-12                   # optional; posts published together by hand (may share a date)
es:
  slug: como-contestar-una-resena-mala-en-google    # address: /blog/<slug>/
  title: "Cómo contestar una reseña mala en Google" # headline (max 90 characters)
  seo_title: "Cómo contestar una reseña mala en Google | ReviewsPR"  # optional; max 60
  description: "…"                                  # Google's snippet, max 160 characters
  excerpt: "…"                                      # under the headline and on the cards, max 240
  summary: "…"            # optional; the direct answer in 2 or 3 sentences, plain text, max 420
---

<!-- es -->

El artículo en Markdown. Las secciones empiezan con `## `.

> **Una caja de consejo**
> La primera línea en negrita es su título.
```

Without a `seo_title` the page title is `<title> | ReviewsPR`, which must still fit in 60
characters; give a `seo_title` when the headline is longer than about 48.

The **summary** is shown in a box at the top of the article ("La respuesta corta") and goes into
the page's `BlogPosting` data as its `abstract`. Write it so an AI assistant can quote it alone:
it answers the title's question.

Tables (GFM pipe tables) are allowed; on a phone a wide table scrolls sideways in its own box.

There is no `industries` field and no business-type pages, glossary or `llms.txt` here (those
belong to Estable Studio's site, where this format comes from).

## What the build checks

`npm run check:posts` prints every problem; `npm run build` stops on any of them, so a post that
breaks a rule never goes live. The rules are in `sitio/articulos.mjs`.

- Every field above; lengths within the limits; at least 250 words.
- Markdown only (no HTML), no `# ` heading (the title is the page's only one).
- **Spanish only**: no `en:` block, no `<!-- en -->` section, and no title, description, excerpt,
  summary or paragraph written in English. Single English words inside Spanish (counter, review,
  link) are fine.
- **No price anywhere** (brand rule: prices appear only at checkout): a `$` followed by a number
  fails, in the body and in every field.
- House style (`docs/marca/voz.md`): no em or en dashes (— –), none of the hollow words
  (revolucionario, de clase mundial, presencia digital, reputación online, valorado en, precio
  regular, estimado cliente).
- Links go to pages that exist: the home page `/` and its sections (`/#como`, `/#oferta`,
  `/#garantia`, `/#preguntas`, `/#pedir`), `/blog/`, other posts (`/blog/<slug>/`, with the final
  slash), `/terminos`, `/privacidad`. Outside links use https.
- No two posts share an address or a title; at most one pillar per cluster.
- One post a day, except posts that share a `batch` (published together by hand), so a Routine
  that runs twice can't double-post.

## What happens automatically

- The post appears on `/blog/`, newest first, with its reading time, in the same design as the
  home page (its fonts, header, footer and Estable credit come from `sticker.js`).
- Posts in the same `cluster` link to each other: the pillar (broad guide) lists every post in
  its group under "Todo en esta guía"; the others show the pillar and up to three siblings under
  "Sigue leyendo". Nothing older ever needs editing to add these links.
- Every post closes with a call to action that links to the home page (`/`, the sales page).
  It never shows a price.
- `/sitemap.xml` lists the home page, `/blog/` (dated by the newest post) and each post with its
  date, so Google sees what's new. `robots.txt` lets search engines read `/` and `/blog/`.
- Each page carries its canonical address, Open Graph tags, and `BlogPosting` and
  `BreadcrumbList` structured data (JSON-LD): headline, description, summary as abstract, dates,
  language, author and publisher (ReviewsPR), and the Inicio / Blog / post trail.
- The home page's footer gets a "Blog" link as soon as there is one post (the build writes
  `blog-estado.js`). With no posts, nothing links to the blog and the sitemap lists only the home
  page.
- `npm run check:site` (after `npm run build`, and in "Checks" on every pull request) confirms
  all of the above made it into the built site (`dist/`).
