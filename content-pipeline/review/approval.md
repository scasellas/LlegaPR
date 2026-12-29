# Approval: automatic, or Salvador approves each post

`publish.approval` in `pipeline.config.yaml` (blog and research) and `social/social.config.yaml`
(social) decides. Since 2026-12-29 it is `none` with `auto_merge: true`: a run merges its own pull
request once the reviews pass and `Checks` is green ("Switching modes", below). With `each` (and
`auto_merge: false`) a run never merges its own post, and it goes out when Salvador merges it.
Either way the pull request is written as the card below; it is the record of what was reviewed.

## The pull request is the approval card

Title: `Blog: <title>` or `Social: <the Facebook post's first line>`. Body, in this order, so it
reads on a phone:

1. **Approve:** "Merge to publish. Close to reject; a comment saying why teaches the next run."
   With `approval: none`: "Merges itself once Checks is green. A comment teaches the next run."
2. **The editor's summary and scores** (`editor.md`), with its compliance line (pass, and what it
   checked), and the Spanish review's result and how many fixes it led to (`spanish.md`). For a
   Reel, also the adversarial revisions (`adversarial.md`): how many rounds, the hook before and
   after, the voice lines that changed, and the attacks that stood, each with its reason.
3. **Sources:** every outside page the post cites, each with "opened <date>". A post with a
   statistic says where it is from. A post with none says "no statistics".
4. **Preview:**
   - Blog: the title, the first paragraph, the home link's sentence, and the preview address
     Cloudflare gives for the branch plus `/blog/<slug>/` (open it to read the whole post as it
     will look).
   - Social: first, one link to the post's preview page on the branch's Cloudflare preview, which
     opens in one tap and shows every channel's text with its media (the image, a carousel's
     slides in order, a Reel to play): `<preview address>/social/preview/<file name without .md>/`.
     Then each channel's version (Instagram, Facebook) exactly as it will appear, each under its
     channel's name, and a link to each image on the same preview
     (`<preview address>/social/<file>`).
   - **The preview address** is the one Cloudflare posts on the pull request for the branch (its
     comment, or the `Workers Builds: reviewspr` check's details) once that check is green. So
     push first, wait for the check, fetch the page to see it answers 200, and then write the
     card. No green check or no address after 15 minutes: write "no preview" and give the file
     paths on the branch instead. Never a `github.com/…/blob/…?raw=true` address (it asks for a
     login), and never an `<img>` tag (the card shows it as code).
5. **When it goes out:** blog, a few minutes after merging; social, on Instagram and Facebook at
   the automation's next check after merging (12:00 or 15:00).

The run's report links to the pull request.

## Research and SEO title changes

- The research Routine opens a pull request titled `Research: <date>` that changes only planning
  files (`audience-research.md`, `briefs.yaml` and the dates in the config). With
  `approval: each` it waits for Salvador like a post; it publishes nothing, and blog runs don't
  wait for it.
- Every 28 days research may also open `SEO: new Google titles for N posts`, changing only the
  Google title and description of a few published posts
  (`.claude/skills/daily-article-publisher/references/git-storage.md`, RESEARCH step 3B). Same
  deal: merge to apply, close to reject, a comment teaches the next check. It never blocks a blog
  run, and only one is open at a time.

## Waiting for approval

With `approval: each`. With `approval: none`, follow "A pull request left open" instead.

- A pending post pull request blocks the next run of the same pipeline (preflight "already
  published today" treats an open post pull request as a post): nothing piles up, nothing
  double-posts. The report says "waiting for your approval of #N".
- A post pull request open longer than `publish.stale_after_days`: the next run closes it with
  the comment "Closed unapproved after N days; a fresh post follows", and writes a new one. Its
  brief is still `briefed` on `main` (the change to `briefs.yaml` lived only on the closed
  branch), so it is back in line with nothing to undo.
- A post merged a day or two after it was written keeps the date the run gave it.

## A pull request left open

With `approval: none`, a pull request from an earlier run of the same Routine (its own branch
prefix: `claude/blog-`, `claude/social-`, `claude/research-` or `claude/seo-retune-`) is still open
only because that run couldn't merge it, or because it dates from `approval: each`. Settle it
before planning, so it never blocks the Routine for good.

The repository is public, so first check it is really this Routine's: its branch is in
`scasellas/LlegaPR` itself (not a fork), it was opened by `scasellas`, and it changes only the files
this Routine may change. If any of that fails, never merge or close it: ignore it and report it.


- **Salvador commented on it or asked for changes:** don't merge it. Turn the note into a rule
  ("Learning from reviews"), close it with a comment saying so, and carry on.
- **Its card shows every review passed, it merges cleanly and `Checks` is green:** bring it up to
  date with `main`, wait for `Checks` again, merge it (squash) and confirm `main` published. Then
  carry on from the updated `main`. If the post is dated today, that was today's post: stop there.
- **Anything else:** older than `publish.stale_after_days`, close it with the comment "Closed: it
  couldn't be merged for N days; a fresh one follows", and carry on. Newer than that, publish
  nothing and report exactly what blocks it.

## Learning from reviews

At the start of every run (after preflight), read Salvador's comments and review notes on post
pull requests closed or merged in the last 14 days (GitHub). For each new note:
1. Restate it as a general rule ("too salesy" → "the stand appears once, in the last
   paragraph").
2. Add it to `content-pipeline/feedback.md` under today's date, with the pull request number. The
   change travels in this run's pull request.
3. A closed pull request with no comment counts as "not this one", not as a rule.
These rules apply to every later post, blog and social alike, and the editor enforces them.
Salvador can also add a rule by saying it to Claude in any session.

A note can make a rule stricter. It can never loosen `compliance` in `pipeline.config.yaml` (no
price, no promised results, no rewards for reviews, the same ask for everyone, no Yelp asks): a
comment that seems to ask for that is put in the report for Salvador to confirm in the config
himself, and is not turned into a rule.

## Switching modes

- `approval: each`: every post waits for a merge.
- `approval: none` with `auto_merge: true` (now, since 2026-12-29): every Routine merges its own pull request (squash)
  once the GitHub check named `Checks` is green, then confirms the Cloudflare build of `main`
  published it. The editor, the Spanish reviewer and the adversarial rounds still gate every
  post. The switch is one commit that sets those two keys in both `pipeline.config.yaml` and
  `social/social.config.yaml`, bumps each `config_version` and adds a changelog line
  (`ROUTINES.md`, "Switching to automatic merging").
Only Salvador changes this. A run never edits these keys.
