# The three Routines

Claude Code Routines run the pipelines in the cloud on a schedule; no computer needs to be on.
Each starts a fresh session with the repository checked out and a prompt. All the real
instructions live in this repository (the skills in `.claude/skills/` and the settings in
`content-pipeline/`), so the prompts stay short and never need editing when the rules change.

Every Routine needs:
- the repository **scasellas/LlegaPR** (default branch `main`) selected on the Routine itself,
  with permission to **push branches, open pull requests and merge them** (every Routine merges
  its own pull request once "Checks" is green). It is a setting of the Routine, not of the prompt:
  at claude.ai/code/routines, open the Routine, the menu beside its name, **Edit**, **Advanced
  settings**, **Repository**. A Routine that Claude creates with its own scheduling tool comes
  without one, and Claude can't add it afterwards. The sign: a run that ends in under a minute
  saying it has no GitHub access to the repository (it happened to Estable's social Routine on its
  first run). Select the repository and run it again;
- no secrets in the repository or the prompt, and no connectors except **OpenSEO** on the research
  Routine once ReviewsPR has an OpenSEO project (`README.md`, "OpenSEO"; without it, research ranks
  demand from free signals);
- a cloud environment with Chromium for the social images and network access to npm and
  reviewspr.com (for the live checks after a merge). No ElevenLabs key: Reels are off.

Times are Puerto Rico time (AST, UTC−4 all year). A schedule written with
`CRON_TZ=America/Puerto_Rico` is in Puerto Rico time, the other is in UTC. The odd minutes are on
purpose: runs set for the top of the hour queue behind everyone else's, and these are offset from
Estable's Routines (9:21, 6:51 and 8:30) so the two businesses' runs never start together.

| Routine | When | Schedule | What it does |
|---|---|---|---|
| ReviewsPR: research pain points | Sundays 9:37 (acts every other week) | `37 13 * * 0` | Reads what owners say about reviews, refreshes `audience-research.md`, tops up blog briefs (each with a target keyword: from OpenSEO once there is a project, else free signals, and the pages it links to). Merges its own pull request (planning files only). Once there is an OpenSEO project with Search Console, every 28 days it also opens a separate `SEO:` pull request with new Google titles for posts stuck on page 2 or 3, merged the same way. |
| ReviewsPR blog: publish a post | Mon, Wed, Fri 6:43 | `CRON_TZ=America/Puerto_Rico 43 6 * * 1,3,5` | Writes one post in Spanish; checks; editor; Spanish reviewer; opens the pull request and merges it when "Checks" is green; checks it's live. |
| ReviewsPR social: share the blog post | Weekdays 8:47 | `CRON_TZ=America/Puerto_Rico 47 8 * * 1-5` | Shares the newest blog post that has no social post yet. **Instagram**, in Spanish, in the day's format, in turn: a carousel or a photo with its cover. **Facebook**, in Spanish: its own text with the link, on the Page with the media Instagram gets. Build checks, the editor, the Spanish reviewer, then the pull request, merged when "Checks" is green. A day with nothing new to share does nothing. |

## Prompts (paste exactly)

The blog Routine needs no connector for SEO: research writes each post's target keyword and links
into `briefs.yaml`, and the blog run reads them from there.

**ReviewsPR: research pain points**
```
Run the daily-article-publisher skill in RESEARCH mode for the ReviewsPR blog in the scasellas/LlegaPR repository (pipeline home: content-pipeline/), following the "RESEARCH mode in this repository" section of .claude/skills/daily-article-publisher/references/git-storage.md. Work from the latest main; if the repository isn't checked out, add and clone it first. First read research.last_research in content-pipeline/pipeline.config.yaml: if it is less than 10 days ago, change nothing and report that research isn't due yet. The blog is Spanish only. Use OpenSEO only if its connector is attached and research.openseo.project_id is set; otherwise use free signals and say so. Publish through a claude/research-<date> branch and a pull request into main, never a direct push, changing only the planning files that section names, and merge it yourself (squash) once the "Checks" GitHub check is green. Unattended: ask no questions. End with the report that section describes.
```

**ReviewsPR blog: publish a post**
```
Run the daily-article-publisher skill in RUN mode for the ReviewsPR blog in the scasellas/LlegaPR repository (pipeline home: content-pipeline/). Work from the latest main; if the repository isn't checked out, add and clone it first. The blog is Spanish only: no English version, no translation. Follow .claude/skills/daily-article-publisher/references/git-storage.md for storage and publishing: publish through a claude/blog-<date>-<key> branch and a pull request into main, never a direct push; with approval none and auto_merge true, merge it yourself (squash) once the "Checks" GitHub check is green, then confirm the post is live at https://reviewspr.com/blog/<slug>. Unattended: ask no questions. If the pipeline files are missing from main or a preflight check fails, publish nothing and report why. End with the skill's report.
```

**ReviewsPR social: share the blog post**
```
Run the social-publisher skill in RUN mode for ReviewsPR on Instagram and Facebook in the scasellas/LlegaPR repository (pipeline home: content-pipeline/social/). Work from the latest main; if the repository isn't checked out, add and clone it first. The config's mix.only is [blog]: share the newest blog post on main that no social post links to yet, as an Instagram post in Spanish in the day's format from the config's rotation (a carousel of slides or a 4:5 photo; Reels are off) and a Facebook version in Spanish with the link to the post in it (it goes out with Instagram's media and needs no files of its own); if there is none, stop and report "nothing to share". There is no LinkedIn and no English version. Follow .claude/skills/social-publisher/references/run.md step by step, including every review it names. Publish through a claude/social-<date>-<slug> branch and a pull request into main, never a direct push; with approval none and auto_merge true, merge it yourself (squash) once the "Checks" GitHub check is green. Unattended: ask no questions. If the pipeline files are missing from main or a preflight check fails, publish nothing and report why. End with the skill's report.
```

## First runs, supervised, in this order

1. **Research** (Run now). Opens and merges its own pull request. Check the new "New this round"
   section at the top of `content-pipeline/audience-research.md`, which replaces the starter
   notes.
2. **Blog** (Run now). Opens a pull request titled `Blog: …`, merges it when "Checks" is green,
   and checks the post is live on `https://reviewspr.com/blog`.
3. **Social** (Run now), and only once Make is on (`.claude/skills/social-publisher/README.md`,
   section 2): Make's feed watch starts "from now on", so anything merged before it's on is never
   posted. The run shares the newest unshared blog post (the four launch posts count, one a day,
   while they are within 14 days), merges its pull request (the Instagram caption, the Facebook
   post and the images), then in the Make scenario click **Run once** to post right away (or wait
   for the 12:00 or 15:00 check).

Then add the schedules above. If a run leaves a pull request open (a check failed, or approval is
switched back to `each`), the next run of that pipeline stops and says so; with `approval: each`,
one left three days is closed and its topic goes back in line.
