# Blog posts

One file per post, in Spanish. The file name is the post's key (`enlace-para-resenas-en-google.md`):
lowercase words with dashes, the same as its slug unless there is a reason not to.

```markdown
---
date: 2026-12-11                       # publish date, YYYY-MM-DD (Puerto Rico); newest shows first
cluster: pedir-resenas                 # topic group, lowercase-with-dashes (see "Clusters" below)
pillar: false                          # optional; true = the group's broad guide (one per group)
batch: lanzamiento-2026-12             # optional; posts published together by hand (may share a date)
slug: enlace-para-resenas-en-google    # address: reviewspr.com/blog/<slug>
title: "Cómo sacar el enlace para que te dejen reseñas en Google"   # headline, the page's H1 (max 90)
seo_title: "Enlace para reseñas de Google: cómo sacarlo | ReviewsPR" # Google's title (max 60)
description: "…"                       # Google's snippet (max 160)
excerpt: "…"                           # under the headline and on the cards (max 240)
summary: "…"                           # the short answer, 2 or 3 sentences, plain text (max 420)
---

El artículo en Markdown. Las secciones empiezan con `## `; dentro, `### `.

> **Un consejo**
> La primera línea en negrita es el título de la caja.

## Preguntas

### ¿Una pregunta que la gente busca?

La respuesta, corta.
```

The **summary** is shown in a box at the top of the article ("La respuesta corta"), goes into the
page's Article data as its `abstract`, and into `llms.txt`. Write it so an AI assistant can quote it
alone: it answers the title's question.

The **Preguntas** section (3 to 5 questions, each a `### `) becomes the page's FAQ data for Google.
It is the last section.

Tables (GFM pipe tables) are allowed; on a phone a wide table scrolls sideways in its own box.

## What the build checks

`npm run check:posts` prints every problem; `npm run build` (and so `npm test` and every deploy)
stops on any of them, so a post that breaks a rule never goes live.

- Every field present; lengths within the limits above; at least 250 words.
- Markdown only (no HTML), no `# ` heading (the title is the page's only one).
- House style: no em or en dashes (— –), none of the banned words (`scripts/blog/rules.mjs`).
- **No prices.** No `$` amount anywhere: ReviewsPR shows its price only at checkout.
- Links go to pages that exist: the home page (`/`) and its sections (`/#garantia`, `/#reglas`,
  `/#preguntas`, `/#recibes`), the blog (`/blog`) and other posts (`/blog/<slug>`). Outside links
  use https and only the domains in `scripts/blog/rules.mjs` (`CITATION_DOMAINS`).
- No two posts share a key or a slug; at most one pillar per cluster.
- One post a day, except posts that share a `batch`, so a scheduled run that runs twice can't
  double-post.

## What happens automatically

- The post appears on `/blog`, newest first, with its reading time.
- Posts in the same `cluster` link to each other: the pillar lists every post in its group under
  "Todo en esta guía"; the others show the pillar and up to three siblings under "Sigue leyendo".
  Nothing older ever needs editing to add these links.
- `/sitemap.xml` lists the post with its date; `/robots.txt` points to it.
- Each page carries Article, BreadcrumbList and FAQPage structured data (JSON-LD): headline,
  description, summary as abstract, dates, language, publisher, the Inicio / Blog / post trail and
  the questions.
- `/llms.txt` lists every post with its summary, for AI assistants.

## Clusters

| Cluster | What it covers |
|---|---|
| `pedir-resenas` | Getting more Google reviews: the link and QR, when and how to ask, what to say |
| `responder-resenas` | Answering reviews, good and bad; reporting the ones that break Google's rules |
| `reglas-resenas` | What Google and the FTC allow: incentives, filtering, family, fake reviews |
| `perfil-de-google` | The Google Business Profile itself, as far as it touches reviews |
