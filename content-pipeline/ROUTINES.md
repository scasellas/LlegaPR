# The three Routines

Claude Code Routines run the pipelines in the cloud on a schedule; no computer needs to be on.
Each starts a fresh session with the repository checked out and a prompt. All the real
instructions live in this repository (the skills in `.claude/skills/` and the settings in
`content-pipeline/`), so the prompts stay short and never need editing when the rules change.

Every Routine needs:
- the repository **scasellas/LlegaPR** selected on the Routine itself, with permission to **push
  branches, open pull requests and merge them** ("Switching to automatic merging", below). It is a
  setting of the Routine, not of the prompt: at claude.ai/code/routines, open the Routine, the menu beside its name, **Edit**, **Advanced settings**, **Repository**. A Routine
  that Claude creates with its own scheduling tool may come without one. The sign: a run that
  ends in under a minute saying it has no GitHub access to the repository. Select the repository
  and run it again;
- no secrets in the repository or the prompt;
- connectors: **Firecrawl** and **OpenSEO** on the research Routine only (without them, research
  uses plain web search and ranks demand from free signals, and says so). The blog and social
  Routines need none;
- a cloud environment with Chromium for the images and network access to npm and reviewspr.com;
- for the social Routine, the cloud environment that holds the **ElevenLabs key** (a network
  secret for api.elevenlabs.io, saved once in that environment's settings). It voices the Reels.
  In an environment without it, Reels are posted with their soundtrack and no voice, and the
  report says so.

The OpenSEO project is "ReviewsPR" (reviewspr.com, Puerto Rico, Spanish); its id is in
`content-pipeline/pipeline.config.yaml` at `research.openseo.project_id`.

Times are Puerto Rico time (AST, UTC−4 all year). A schedule written with
`CRON_TZ=America/Puerto_Rico` is in Puerto Rico time; the other is in UTC. The odd minutes are on
purpose: runs set for the top of the hour queue behind everyone else's.

| Routine | When | Schedule | What it does |
|---|---|---|---|
| ReviewsPR: research pain points | Sundays 9:21 (acts only when 10 or more days have passed since the last research) | `21 13 * * 0` | Reads what owners in Puerto Rico are asking about Google reviews, rewrites `audience-research.md`, tops up blog topics (each with a target keyword from OpenSEO and the posts it links to). Opens a `Research: <date>` pull request with planning files only. Every 28 days, once posts are old enough and Search Console is connected, it also opens a separate `SEO:` pull request with new Google titles for posts stuck on page 2 or 3. |
| ReviewsPR blog: publish a post | Mon, Wed, Fri 7:51 (live around 8:40) | `CRON_TZ=America/Puerto_Rico 51 7 * * 1,3,5` | Writes one post in Puerto Rican Spanish; build checks; the editor (compliance first); the Spanish reviewer; opens a pull request and merges it once `Checks` is green. |
| ReviewsPR social: share the blog post | Every day 9:51 (merged around 10:40) | `CRON_TZ=America/Puerto_Rico 51 9 * * *` | Shares the newest blog post that has no social post yet. **Instagram**, in the day's format, in turn: a carousel, a photo, or a Reel. **Facebook**: its own text with the link, on the Page with the media Instagram gets. A Reel's script goes through adversarial revisions and is spoken by the ElevenLabs voice with captions that follow it. Build checks, the editor, the Spanish reviewer, then a pull request it merges once `Checks` is green. A day with nothing new to share does nothing. |

Make ("ReviewsPR social") checks the feed every day at 12:00 and 15:00
(`.claude/skills/social-publisher/README.md`, section 2).

## Prompts (paste exactly)

**ReviewsPR: research pain points**
```
Run the daily-article-publisher skill in RESEARCH mode for the ReviewsPR blog in the scasellas/LlegaPR repository (pipeline home: content-pipeline/), following the "RESEARCH mode in this repository" section of .claude/skills/daily-article-publisher/references/git-storage.md. Work from the latest main; if the repository isn't checked out, add and clone it first. First read research.last_research in content-pipeline/pipeline.config.yaml: if it is less than 10 days ago, change nothing and report that research isn't due yet. Use the Firecrawl and OpenSEO connectors only as that section says, within the credit cap in the config, and skip OpenSEO if research.openseo.project_id still starts with TODO. Every brief must stay inside the config's compliance rules. Publish through a claude/research-<date> branch and a pull request into main, never a direct push, changing only the planning files that section names; follow publish.approval in the config: with none and auto_merge true, merge it yourself (squash) once the "Checks" GitHub check is green and confirm main published; with each, leave it open and don't merge it. You have explicit permission to merge this routine's own pull requests, including one an earlier run of it left open; never merge any other. If Checks can't go green, leave the pull request open and report exactly why. Unattended: ask no questions. End with the report that section describes.
```

**ReviewsPR blog: publish a post**
```
Run the daily-article-publisher skill in RUN mode for the ReviewsPR blog in the scasellas/LlegaPR repository (pipeline home: content-pipeline/). Work from the latest main; if the repository isn't checked out, add and clone it first. Follow .claude/skills/daily-article-publisher/references/git-storage.md for storage and publishing: the post is in Puerto Rican Spanish only, with no translation step, and obeys every rule under compliance in content-pipeline/pipeline.config.yaml (no price, no promised stars, rankings or number of reviews, no invented results, no rewards for reviews, the same ask for every customer, never asking for Yelp reviews, statistics only from a primary source opened today). Publish through a claude/blog-<date>-<key> branch and a pull request into main, never a direct push; follow publish.approval in the config: with none and auto_merge true, merge it yourself (squash) once the "Checks" GitHub check is green and confirm main published; with each, leave it as the approval card and don't merge it. You have explicit permission to merge this routine's own pull requests, including one an earlier run of it left open; never merge any other. If Checks can't go green, leave the pull request open and report exactly why. Unattended: ask no questions. If the pipeline files are missing from main or a preflight check fails, publish nothing and report why. End with the skill's report.
```

**ReviewsPR social: share the blog post**
```
Run the social-publisher skill in RUN mode for ReviewsPR on Instagram and Facebook in the scasellas/LlegaPR repository (pipeline home: content-pipeline/social/). Work from the latest main; if the repository isn't checked out, add and clone it first. The config's mix.only is [blog]: share the newest blog post on main that no social post links to yet, in Puerto Rican Spanish, as an Instagram post in the day's format from the config's rotation (a carousel of slides, a 4:5 photo, or a Reel rendered with brand/render-reel.mjs) and a Facebook version with the link to the post in it (it goes out with Instagram's media and needs no files of its own); if there is none, stop and report "nothing to share". Follow .claude/skills/social-publisher/references/run.md step by step, including every review it names and the compliance rules inherited from content-pipeline/pipeline.config.yaml: a Reel's script goes through the adversarial revisions and the Spanish reviewer before its voice is recorded, and nothing is rendered with the voice until brand/render-reel.mjs --check says it fits. Publish through a claude/social-<date>-<slug> branch and a pull request into main, never a direct push; follow publish.approval in the config: with none and auto_merge true, merge it yourself (squash) once the "Checks" GitHub check is green and confirm main published; with each, leave it as the approval card and don't merge it. You have explicit permission to merge this routine's own pull requests, including one an earlier run of it left open; never merge any other. If Checks can't go green, leave the pull request open and report exactly why. Unattended: ask no questions. If the pipeline files are missing from main or a preflight check fails, publish nothing and report why. End with the skill's report.
```

## First runs, supervised, in this order

Before any of them: this pipeline, the site's build and its checks are on `main`, and a commit on
`main` shows the checks `Checks` and `Workers Builds: reviewspr`.

1. **Research** (Run now). Opens a pull request titled `Research: <date>`. Read the new "New this
   round" section at the top of `content-pipeline/audience-research.md` and the briefs it added or
   re-scored in `briefs.yaml`, then Merge. (Skipping this step is possible: the blog can write
   from the 13 starter briefs, which have no measured keywords.)
2. **Blog** (Run now). Opens an approval card (a pull request titled `Blog: …`). Read the post on
   its preview, check the compliance line and the sources, then Merge; the post is live a few
   minutes later at reviewspr.com/blog/.
3. **Social** (Run now), after the blog post is merged, and only once Make is on
   (`.claude/skills/social-publisher/README.md`): Make's feed watch starts "from now on", so
   anything merged before it's on is never posted. Merge its pull request (the Instagram caption,
   the Facebook post and the images or Reel), then in the Make scenario click **Run once** to
   post right away (or wait for the 12:00 or 15:00 check). Run before the blog post is merged, it
   reports "nothing to share" and stops; that's expected.

Then add the schedules above. How a run treats a pull request an earlier run left open is in
`review/approval.md`.

## Switching to automatic merging

**On since 2026-12-29.** The pipeline started with `approval: each` and `auto_merge: false`: every
pull request waited for Salvador. This is the change that makes every Routine
merge its own pull request (squash) once the GitHub check named `Checks` is green, and then
confirm that the Cloudflare build of `main` published it:

1. In `content-pipeline/pipeline.config.yaml` and in `content-pipeline/social/social.config.yaml`,
   under `publish:`, set `approval: none` and `auto_merge: true`.
2. In the same commit, bump each file's `config_version` and add a dated `changelog` line saying
   who asked and why.
3. Check each Routine's repository permission allows merging pull requests.

Nothing else changes: the build checks, the editor (compliance first), the Spanish reviewer and
the adversarial rounds still gate every post, and the research and `SEO:` pull requests merge the
same way. To go back, set `approval: each` and `auto_merge: false` in both files. Only Salvador
makes this change; a run never edits these keys.
