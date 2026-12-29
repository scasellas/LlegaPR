# Blog pipeline

Writes one blog post per run for reviewspr.com/blog/, in Puerto Rican Spanish, with nobody
touching anything but the approval. It is the `daily-article-publisher` skill
(`.claude/skills/daily-article-publisher/`) set up for this site: posts are Markdown files in
`content/blog/`, and the Cloudflare Worker `reviewspr` publishes whatever is merged into `main`.

The blog exists to answer what owners in Puerto Rico ask about Google reviews (how to ask, what
Google allows, what to do with a bad one), honestly and usefully enough that they'd act on it
without buying anything. Each post links once to the home page, which sells the Stand ReviewsPR.

| File | What |
|---|---|
| `pipeline.config.yaml` | Brand, product facts, voice, the compliance rules, categories and clusters, SEO rules, review and research settings. Edit to change how posts are written |
| `briefs.yaml` | The backlog: planned posts, top priority first. Add a topic here to have it written |
| `audience-research.md` | Who reads the blog and what worries them, in their words. A starter until the first research run |
| `feedback.md` | Rules learned from Salvador's reviews; every run and the editor enforce them |
| `review/` | The editor, the Spanish reviewer, the adversarial revisions (Reels) and the approval card |
| `seo-retunes.md` | Log of Google titles changed by the ranking check |
| `notes/` | Drop questions you hear from owners here; research reads them first |
| `ROUTINES.md` | The three scheduled runs, their prompts and the order of the first runs |
| `social/` | The social pipeline: each post on Instagram and Facebook |

## What one run does

1. Checks the site builds (`npm test`, `npm run check:posts`, `npm run build`) before writing
   anything.
2. Picks the next brief (weighted by category, a cluster's broad guide before its spokes, never
   two similar posts close together).
3. Checks the topic against live Google results, opens today every official page it will cite,
   and writes the post in Puerto Rican Spanish; then humanizes it.
4. Checks it: the build (`check:posts`, `check:site`), then a search of the post for anything
   that looks like a price, a promised result, a reward for reviews or asking only happy
   customers.
5. An independent editor reviews it, compliance first (`review/editor.md`); then a Puerto Rican
   Spanish reviewer reads it line by line (`review/spanish.md`). It is fixed and reviewed again
   until both pass.
6. Opens a pull request with the reviews in it and merges it once the `Checks` GitHub check is
   green. The post is live a few minutes later.

If any step fails, nothing is published and the report says why.

## What a post never does

The full list is `compliance.rules` in `pipeline.config.yaml`. In short: never a price (the
words are «un solo pago»; the price shows only at checkout); never a promise or hint of stars,
rankings or a number of reviews; no invented results, numbers or testimonials (there are no
customer results yet); never a reward, discount or gift for reviews; never asking only happy
customers or sending unhappy ones elsewhere; never asking for Yelp reviews; never Spanish text
promised on the stand; statistics only from a primary source opened that day; the guarantee only
in its exact words.

## The Routines

Three Claude Code Routines, in `ROUTINES.md` with their prompts: research (Sundays 9:21, acting
when 10 or more days have passed), the blog (Monday, Wednesday and Friday at 6:51) and social
(every day at 8:30; `social/README.md`). Times are Puerto Rico time.

## Approving posts

Posts go out on their own since 2026-12-29 (`publish.approval: none`): a run merges its own pull
request once the reviews pass and `Checks` is green. A comment on any of them still becomes a rule
for every later post. To approve each one again, set `approval: each` and `auto_merge: false` in
both configs (`ROUTINES.md`, "Switching to automatic merging"). Then:

- The run's report links to a pull request that shows the post, its preview and the reviews.
  **Merge it to publish. Close it to reject**; a comment saying why becomes a rule for every
  later post (`feedback.md`).
- While a post waits, that pipeline doesn't start another, so nothing piles up or double-posts.
  After 3 days unapproved, the next run replaces it with a fresh one.

## Research

So posts are written from what owners are saying now, the research Routine reads forums, groups
and Google's help community (Firecrawl), measures searches in Puerto Rico and who ranks (OpenSEO),
rewrites `audience-research.md` with a "New this round" section on top, and keeps at least 12
briefs ready. It changes only these planning files, never the site. Steps:
`.claude/skills/daily-article-publisher/references/git-storage.md`, "RESEARCH mode in this
repository".

`audience-research.md` and the 13 briefs in `briefs.yaml` are starters written on 2026-12-13
from the brand's own documents, without research. The first research run replaces or confirms
them.

## Before the first run

- [ ] `main` has this pipeline, the site build and its checks, and the Cloudflare Worker
      `reviewspr` builds from the repository (a check named `Workers Builds: reviewspr` appears
      on commits).
- [ ] Salvador has read `pipeline.config.yaml`: the product facts, the guarantee's wording, the
      compliance rules and the home link's anchors.
- [ ] `research.openseo.project_id` in `pipeline.config.yaml` is filled in (it starts with
      `TODO` until then, and research works without OpenSEO).
- [ ] The three Routines exist, each with the repository selected (`ROUTINES.md`).
- [ ] The first runs, supervised, in the order `ROUTINES.md` gives, before adding the schedules.
