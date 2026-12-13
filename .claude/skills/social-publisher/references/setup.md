# SETUP, IDEAS and INSTALL

In this repository the config already exists (`content-pipeline/social/social.config.yaml`).
SETUP is only for rebuilding it; most requests are EDIT (SKILL.md section 4) or INSTALL (6-8
below).

## 1. SETUP: before asking anything

Look first, ask second. Read the blog pipeline's config (`content-pipeline/pipeline.config.yaml`:
brand, product facts, audience, voice, compliance), the brand's documents (`docs/marca/`), and
the accounts' current bios if Salvador shares them. Most answers are already there.

## 2. The interview (only what isn't already known)

Ask in one message, with a proposed answer for each, so Salvador can reply "yes" or change one:
1. **Channels:** the Instagram business account and the Facebook Page, their addresses, and the
   Instagram profile link (captions can't link).
2. **Cadence:** days and time (now: every day at 8:30, after the blog).
3. **Mix:** blog shares only, or also tips and myths on days without a new post.
4. **Review:** leave each post as a pull request to approve, or merge automatically.
5. **Anything never to post about** beyond the blog's rules.

Language is not a question: Puerto Rican Spanish on both channels.

## 3. Write the config

From `assets/social.config.template.yaml`, into the pipeline home. `inherit.from` is the blog
config. Add a changelog line.

## 4. Seed ideas (only if tips and myths are turned on)

`ideas.yaml`, about 8 tips and 6 myths to start, from: `audience-research.md` pain points and
objections, the questions on the home page, and the blog's briefs. Each: `id`, `kind`, `topic`
(for cooldowns), `angle` (one line: the point), `link` (`blog:<file>` or `home`), `priority`,
`status: idea`. No duplicates of each other or of a blog post's main point (a tip can take one
step from a post; it can't restate the post). Every idea passes the config's
`compliance.rules` before it is added: no tip that offers something for a review, picks which
customers to ask, promises a result or names a price. Show the list, let Salvador strike or
reword.

## 5. IDEAS mode (top up)

Skipped while `cfg.mix.only` is `[blog]` or `cfg.paused` is true: say so and stop. Otherwise the
same sources as 4, plus the blog's newest posts and the report's "ideas left" counts. Add enough
to get every kind back above `cfg.ideas.watch_threshold`. Mark each new idea `added: <date>`.

## 6. INSTALL: the automation (Salvador's clicks, your instructions)

`cfg.publish.method: feed`. The site publishes one feed with both channels' items
(`https://reviewspr.com/social/all.xml`) and one per channel (`cfg.channels.<c>.feed`); one Make
scenario, "ReviewsPR social", watches `all.xml` and posts each new item to its account. Salvador
connects the accounts inside Make, so no access ever reaches Claude. Walk him through `README.md`
section 2, then wait for confirmation. If the Make connector is in the session, build the
scenario with it, switched off, as that section describes.

Verify, in order:
1. Each feed is live and valid: fetch it, parse it, count items.
2. The scenario's first check didn't post old items (the "from now on" setting).
3. After the first real post merges: Salvador confirms it appeared on both accounts with its
   image.

## 7. INSTALL: the routine

A scheduled Claude Code Routine that starts a fresh session with the repository. Its prompt and
schedule are in `content-pipeline/ROUTINES.md` ("ReviewsPR social: share the blog post"); paste
it exactly. The session needs permission to push branches and open pull requests in the
repository (and to merge them once `approval: none`), no connectors, and the cloud environment
that holds the ElevenLabs network secret. Create it without a schedule first, run it once by hand
while Salvador watches, then add the schedule.

## 8. When a post doesn't appear

| Where it stopped | How to tell | Fix |
|---|---|---|
| The run | The report says preflight or a check failed | Fix that one thing; never loosen a check or a compliance rule |
| Nothing to share | The report says so | The blog post isn't merged yet, or is already shared; the next day's run picks it up |
| The pull request | Open, not merged | Salvador merges it (`approval: each`), or check why the merge was refused (permissions) |
| The site | The feed doesn't list the post | Check the `Workers Builds: reviewspr` check on that commit (the blog skill's `references/git-storage.md`, "Step 7A") |
| The automation | The feed lists it, the account doesn't | Open the scenario's History and Incomplete executions in Make: usually a disconnected Facebook connection or a changed Page admin; reconnect it there |
| Instagram only | Facebook posted | The account isn't a business account linked to the Page, or an image isn't a JPEG reachable at its address |
