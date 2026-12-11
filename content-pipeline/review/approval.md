# Approval: how a post goes out

`publish.approval` in `pipeline.config.yaml` (blog) and `social/social.config.yaml` decides who
merges. Today both are **`approval: none`** with **`auto_merge: true`**, the same as Estable
Studio since 2026-12-01: a run merges its own pull request (squash) once the editor
(`editor.md`) and the Spanish reviewer (`spanish.md`) have passed and the GitHub check named
**Checks** is green, then confirms the site deployed (`Workers Builds: reviewspr`; the blog
skill's `references/git-storage.md`, "Step 7A"). The pull request is still written as an approval
card, so Salvador can read what went out and why.

## The pull request is the approval card

Title: `Blog: <title>` or `Social: <Instagram first line>`. Body, in this order, so it reads on a
phone:

1. **What to do:** with `approval: none`, "Merged by the run once Checks was green. To pull it,
   revert this pull request; a comment saying why teaches the next run." With `approval: each`,
   "Merge to publish. Close to reject; a comment saying why teaches the next run."
2. **The editor's summary and scores** (`editor.md`), and the Spanish review's result and how many
   fixes it led to (`spanish.md`), with the number of rounds each took. If the post had adversarial
   revisions (`adversarial.md`), how many rounds, what changed and the attacks that stood.
3. **Preview:**
   - Blog: the title, the excerpt, the first paragraph, and the address it goes to,
     `https://reviewspr.com/blog/<slug>`. If the pull request's `Workers Builds: reviewspr`
     check posted a preview address, link it; otherwise say "no preview".
   - Social: each channel's version (Instagram, then Facebook) exactly as it will appear, each
     under its channel's name, then a link to each image as the site will serve it
     (`https://reviewspr.com/social/<file>`, live once merged) or on the branch's preview if
     Workers Builds made one. Never a `github.com/…/blob/…?raw=true` address if the repository is
     private: it asks for a login. The card can't show a picture itself (the tool that writes pull
     requests from a cloud session turns an image into a link).
4. **When it goes out:** blog, as soon as `main` deploys; social, on Instagram and Facebook at
   Make's next check after the merge (weekdays 12:00 and 15:00 Puerto Rico time).

The run's report (the push and email notification) links to the pull request.

## SEO title changes

Once ReviewsPR has an OpenSEO project with Search Console, every 28 days the research Routine may
open a pull request titled `SEO: new Google titles for N posts`, changing only the Google title and
description of a few published posts (git-storage.md, RESEARCH step 3B). With `approval: none` it
merges the same way; with `approval: each`, merge to apply, close to reject, and a comment teaches
the next check. It never blocks a blog run, and only one is open at a time.

## Waiting for approval

- A pending post pull request (a check still running, a failed check, or `approval: each`) blocks
  the next run of the same pipeline (preflight "already published today" treats an open post pull
  request as a post): nothing piles up, nothing double-posts. The report says "waiting on #N".
- A post pull request open longer than `publish.stale_after_days` (with `approval: each`): the
  next run closes it with the comment "Closed unapproved after N days; a fresh post follows",
  returns its brief or idea to the backlog, and writes a new one.
- A post merged a day or two after it was written keeps the date the run gave it.

## Learning from reviews

At the start of every run (after preflight), read Salvador's comments and review notes on post
pull requests closed, merged or reverted in the last 14 days (GitHub). For each new note:
1. Restate it as a general rule ("too salesy" → "no more than one sentence about the stand, at the
   end").
2. Add it to `content-pipeline/feedback.md` under today's date, with the pull request number.
3. A closed pull request with no comment counts as "not this one", not as a rule.
These rules apply to every later post, blog and social alike, and the editor enforces them.
Salvador can also add a rule by saying it to Claude in any session.

## Switching modes

- `approval: none` (now): runs merge their own posts when the reviews pass and Checks is green.
- `approval: each`: every post waits for Salvador's merge.
- `approval: veto`: posts are prepared ahead and merged at posting time unless the pull request
  has a "hold" label or comment.
Only Salvador changes this.
