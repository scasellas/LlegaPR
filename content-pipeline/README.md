# Blog pipeline

Writes and publishes one blog post per run, in Puerto Rican Spanish (the blog's only language),
with no one touching anything. It is the `daily-article-publisher` skill
(`.claude/skills/daily-article-publisher/`) set up for ReviewsPR: posts are Markdown files in
`content/blog/` (format: `content/blog/README.md`), the build renders them into the Cloudflare
Worker, and Cloudflare Workers Builds deploys whatever is merged into `main`. Ported from Estable
Studio's pipeline on 2026-12-11 (same owner).

| File | What |
|---|---|
| `pipeline.config.yaml` | Product truth, voice, audience, rules, categories, schedule. Edit to change how posts are written |
| `briefs.yaml` | The backlog: planned posts, top priority first. Add a topic here to have it written |
| `audience-research.md` | Who reads the blog and what worries them, in their words. Starter notes until the first research run |
| `feedback.md` | Rules learned from Salvador's reviews; every run and the editor follow them |
| `seo-retunes.md` | Google titles changed by the research Routine's ranking check (empty until there is an OpenSEO project) |
| `notes/` | Call notes, customer questions, objections: research reads them first |
| `review/` | The editor, the Spanish reviewer, the approval card and the adversarial revisions |
| `social/` | The social pipeline: each new post shared on Instagram and Facebook |

## What one run does

1. Checks the site builds (`npm run check:posts`, `npm run build`) before writing anything.
2. Picks the next brief (weighted by category, never two similar posts close together).
3. Checks the topic against live Google results, then writes it in Puerto Rican Spanish and
   humanizes it.
4. Checks it against the rules: the build rejects a `$`, dashes, banned words, links outside the
   allowed pages and domains, and a missing field. `npm test` then proves the post is served at
   `/blog/<slug>`, listed in `/sitemap.xml` and on `/blog`, with its JSON-LD.
5. An independent editor reviews it, then a Puerto Rican Spanish copy editor reads it line by line
   (`review/`).
6. Opens a pull request with the post, merges it once the "Checks" GitHub check is green, and
   Cloudflare deploys it in a couple of minutes. The run checks
   `https://reviewspr.com/blog/<slug>` is live, and the notification links to it.

If any step fails, nothing is published and the notification says why.

## The Routines

The scheduled run is a Claude Code Routine named **ReviewsPR blog: publish a post**, Mondays,
Wednesdays and Fridays at 6:43 Puerto Rico time. Its prompt, the research Routine's, the social
Routine's and their schedules are in `ROUTINES.md`. The social Routine (`social/README.md`) runs
every weekday at 8:47 and shares each new post on Instagram and Facebook once it's merged.

## Approving posts

Today every Routine merges its own pull request (`publish.approval: none`, `auto_merge: true`, as
on Estable since 2026-12-01), but only after the reviews pass: every post (blog and social) is
reviewed first by an independent editor (a separate Claude that only sees the finished post and the
rules: `review/editor.md`), then by a Puerto Rican Spanish copy editor (`review/spanish.md`).

- The run's notification links to the merged pull request: the post, the editor's scores and the
  Spanish review. **To pull a post**, revert that pull request on GitHub (or ask Claude to).
- A comment on a post's pull request saying what was wrong becomes a rule for every later post
  (`feedback.md`).
- `approval` in the configs can switch back to `each` (Salvador merges every post) or `veto`
  (posts go out unless you say "hold"). See `review/approval.md`.

## Research (every other Sunday)

So posts stay fresh, a third Routine, **ReviewsPR: research pain points**, runs the blog skill's
RESEARCH mode on Sundays (it stops by itself when the last research is under 10 days old, so it
acts every other Sunday): it reads what owners in Puerto Rico are asking and complaining about
reviews, updates `audience-research.md` with a "New this round" section, and adds or re-scores
blog briefs until 12 are ready. It changes only these planning files, never the site. Steps:
`.claude/skills/daily-article-publisher/references/git-storage.md`, "RESEARCH mode". Social tips
and myths are off (`social/social.config.yaml`, `mix.only: [blog]`), so it adds none.

Got call notes, common questions from buyers, or objections? Drop them in
`content-pipeline/notes/` (a text file is fine). Research reads them first; they beat anything
found online.

## OpenSEO

Research can use the **OpenSEO** connector (the same self-hosted OpenSEO Estable uses; its setup is
`docs/openseo-setup.md` in the Estable Studio repository) for real keyword volumes in Puerto Rico,
who ranks, and, every 28 days, a Search Console ranking check that proposes new Google titles. But
ReviewsPR has **no OpenSEO project yet** (`research.openseo.project_id: null`), so until one exists
research ranks demand from free signals (how often a question shows up, People Also Ask,
autocomplete, who answers it today), writes `keyword_source: free-signals` and leaves volumes
`null`, and skips the ranking check. To turn it on:

1. In a Claude session with the OpenSEO connector, ask Claude to run the `seo-project-setup` skill
   for reviewspr.com: Puerto Rico (location 2630), Spanish only, small walk-in businesses
   (restaurants, cafés, salons, barberías, talleres, panaderías). Note the project's id.
2. Optional, free: verify reviewspr.com in Google Search Console (a Domain property; Cloudflare
   verifies it), submit `https://reviewspr.com/sitemap.xml`, and connect that property in the
   OpenSEO project (Integrations, Connect with Google). The ranking check needs it.
3. Save the keywords you want posts to target, and tag the ones that belong to the home page
   `page:home` (the stand) so posts link to them instead of competing with them.
4. Put the id in `pipeline.config.yaml` (`research.openseo.project_id`) and bump `config_version`.
5. Edit the Routine **ReviewsPR: research pain points** and attach the **OpenSEO** connector. Its
   spend per run is capped by `research.openseo.max_credits_per_run`. The other Routines don't
   need it.

## Before the first run

- [ ] The site is live: the Worker `reviewspr` deploys `main` from `scasellas/LlegaPR` with
      Workers Builds, and reports the check `Workers Builds: reviewspr` on GitHub.
- [ ] `npm run check:posts`, `npm run check:social`, `npm run build` and `npm test` pass on `main`,
      and the GitHub check **Checks** (`.github/workflows/checks.yml`) is green on `main` (runs
      merge only when it is green on their pull request).
- [ ] Salvador has read `pipeline.config.yaml` (product truth, voice, what it must never say).
- [ ] Optional: a first RESEARCH run, to replace the starter notes in `audience-research.md` and
      check the starter briefs against real searches.
- [ ] One supervised run, watched end to end, before turning on the schedule.
