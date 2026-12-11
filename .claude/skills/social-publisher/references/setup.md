# SETUP, IDEAS and INSTALL

## 1. SETUP: before asking anything

Look first, ask second. Read the blog pipeline's config (brand, audience, voice, rules) if there
is one, the site's pages, and the accounts' current bios if the operator shares them. Most
answers are already there.

## 2. The interview (only what isn't already known)

Ask in one message, with a proposed answer for each, so the operator can reply "yes" or change one:
1. **Channels:** which accounts (LinkedIn company page, Facebook page, Instagram business account),
   their addresses, and the Instagram profile link (captions can't link).
2. **Languages per channel:** which, and alternate or fixed (e.g. LinkedIn alternating, Facebook
   and Instagram in the local language).
3. **Cadence:** days and time (default weekdays, 8:30 local, after the blog).
4. **Mix:** weights for tip, myth, work; how soon a new blog post gets shared.
5. **Review:** post automatically, or leave each one as a pull request to approve.
6. **Anything never to post about** beyond the blog's rules.

## 3. Write the config

From `assets/social.config.template.yaml`, into the pipeline home. Set `inherit.from` to the
blog config if there is one. Add a changelog line.

## 4. Seed ideas

`ideas.yaml`, about 8 tips and 6 myths to start, from: the blog's `audience-research.md` pain
points and objections, the site's FAQ, the business-type pages' "why" sections, and the blog's
briefs. Each: `id`, `kind`, `topic` (for cooldowns), `angle` (one line: the point), optional `link`
(a site page), `priority`, `status: idea`. No duplicates of each other or of blog posts' main point
(a tip can take one step from a post; it can't restate the post). Show the list, let the operator
strike or reword.

## 5. IDEAS mode (top up)

Same sources as 4, plus the blog's newest posts and the report's "ideas left" counts. Add enough to
get every kind back above `cfg.ideas.watch_threshold`. Mark each new idea `added: <date>`.

## 6. INSTALL: the automations (operator's clicks, your instructions)

Default method, `cfg.publish.method: feed`. The site publishes one feed per channel
(`cfg.channels.<c>.feed`); an automation service watches each and posts new items to that account.
The operator connects the accounts inside that service, so no access ever reaches Claude. Walk them
through `README.md` sections 2 (Make) or 3 (Zapier), channel by channel, then wait for confirmation.

Verify, in order:
1. Each feed is live and valid: fetch it, parse it, count items.
2. Each automation's first check didn't post old items (the "from now on" setting).
3. After the first real post merges: the operator confirms it appeared on every account with its
   image.

If a scheduler connector (Typefully, Metricool, Buffer) is enabled in the routine's session and the
operator prefers it, `cfg.publish.method: connector`: after approval, the next run creates each
version in that scheduler (text + image URL from the site). Check the connector's tools first; if
it can't attach an image by URL, stay on the feeds.

## 7. INSTALL: the routine

A scheduled Claude Code Routine that starts a fresh session with the repository and this prompt:

> Run the social-publisher skill in RUN mode for <brand> in the <owner/repo> repository
> (pipeline home: content-pipeline/social/). Work from the latest main. Unattended:
> ask no questions. If a preflight check fails, publish nothing and report why. End with the
> skill's report.

Schedule: `cfg.pipeline.schedule` (cron in UTC; convert from local time). The session needs
permission to push branches and merge pull requests in the repository (for `auto_merge`), and no
connectors (the feed method needs none). Create it without a schedule first, run it once by hand
while the operator watches, then add the schedule.

## 8. When a post doesn't appear

| Where it stopped | How to tell | Fix |
|---|---|---|
| The run | The report says preflight or a check failed | Fix that one thing; never loosen a check |
| The pull request | Open, not merged | Merge it, or check why the merge was refused (permissions) |
| The site | The feed doesn't list the post | Check the Cloudflare Pages build for that commit |
| The automation | The feed lists it, LinkedIn doesn't | Open the scenario's history in Make (or the Zap's in Zapier): usually a disconnected LinkedIn account or a changed page admin; reconnect it there |
| LinkedIn | The automation says it posted | Look under the page's "Posts" as an admin; LinkedIn sometimes delays images |
