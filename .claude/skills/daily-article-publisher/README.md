# Daily Article Publisher: what lives outside Claude (ReviewsPR)

The skill writes the blog at reviewspr.com/blog/ on its own: it picks a topic from the backlog,
writes the post in Puerto Rican Spanish, has it reviewed twice, and opens a pull request. A few
things only you can set up, once. This guide covers them, and what to look at when a post doesn't
appear.

In this repository there is no database, no image key and no secrets file. Posts are Markdown
files in `content/blog/`, and the Cloudflare Worker `reviewspr` publishes whatever is merged into
`main`. The generic reference `references/pipeline.md` describes the run for a database-backed
site; here `references/git-storage.md` replaces those parts.

App and website menus change often. If a button below doesn't match what you see, look for the
nearest equivalent.

## Checklist

| # | Thing | Needed | Where |
|---|---|---|---|
| 1 | The site builds from GitHub: Workers Builds connected to `scasellas/LlegaPR`, branch `main`, Worker `reviewspr` | Yes | Cloudflare, Workers & Pages → reviewspr → Settings → Builds |
| 2 | The three Routines, each with the repository selected | Yes | claude.ai/code/routines; prompts in `content-pipeline/ROUTINES.md` |
| 3 | Firecrawl connector on the research Routine | Recommended | Claude, Settings → Connectors |
| 4 | OpenSEO connector on the research Routine, and its project id in the config | Recommended | Connector in Claude; `research.openseo.project_id` in `content-pipeline/pipeline.config.yaml` |
| 5 | Google Search Console verified for reviewspr.com and connected in OpenSEO | Later | search.google.com/search-console, then OpenSEO |
| 6 | You have read `content-pipeline/pipeline.config.yaml` | Yes | The rules every post follows |

## 1. The Cloudflare build

A post is live when the build of `main` finishes, a few minutes after its pull request is merged.
On GitHub the build shows as a check named `Workers Builds: reviewspr`; the tests and post checks
show as `Checks`. If `Workers Builds: reviewspr` never appears on a commit, the Worker isn't
connected to the repository, and merged posts stay unpublished until you connect it
(`docs/cloudflare-builds.md`). A failed build of `main` is retried twice on its own.

Every pull request also gets a preview build. Its address is on the pull request, in Cloudflare's
comment; the approval card links to it so you can read the post as it will look.

## 2. The Routines

Three scheduled cloud sessions: research (Sundays), the blog (Monday, Wednesday, Friday) and
social (every day). Their prompts, schedules and the order of the first supervised runs are in
`content-pipeline/ROUTINES.md`. No computer needs to be on.

## 3. Firecrawl

The research run reads what owners are asking in forums, groups and Google's help community.
With the Firecrawl connector attached to the research Routine it can search and open those pages
reliably. Without it, the run uses plain web search and says so in its report.

## 4. OpenSEO

OpenSEO gives the research run real search volumes for Puerto Rico and who ranks today for each
question. Without it, research ranks demand as strong, medium or weak from what it sees, and
never makes up a number.

1. Create a project for reviewspr.com in OpenSEO.
2. Copy its id into `content-pipeline/pipeline.config.yaml`, at `research.openseo.project_id`,
   in place of the value that starts with `TODO`. Until then every run skips OpenSEO.
3. Attach the OpenSEO connector to the research Routine only.
4. Optional: save the searches you want the home page to rank for (for example «stand de reseñas
   de Google») with the tag `page:home`. Research never gives those to a blog post; posts link to
   the home page with them instead.

A run stops paid calls at `research.openseo.max_credits_per_run`.

## 5. Search Console

Once reviewspr.com is verified in Google Search Console and connected in OpenSEO, the research
run checks every 28 days which posts sit on page 2 or 3 of Google and proposes new Google titles
for them, in a pull request titled `SEO: …`. Until then that step is skipped and the report says
so.

## Approving

Since 2026-12-29 `publish.approval` is `none`: each run merges its own post once the reviews and the
checks pass. When it is `each`, nothing goes out without you: each post is a pull request.
Merge to publish, close to reject; a comment saying why becomes a rule
(`content-pipeline/review/approval.md`).

## Troubleshooting

| What you see | Likely cause | Fix |
|---|---|---|
| A run ends in under a minute saying it has no access to the repository | The Routine has no repository selected | Routine → Edit → Advanced settings → Repository: `scasellas/LlegaPR`; run it again |
| "Preflight 0a failed" | `npm test`, `check:posts` or the build fails on `main` | The site is broken on `main`, not the post. Fix `main` first; the next run tries again |
| "Waiting for your approval of #N" | Yesterday's post is still an open pull request | Merge it or close it |
| "Already published today" | A post with today's date exists, or a blog pull request is open | Nothing to do |
| The pull request is merged but the post isn't on the site | The Cloudflare build of `main` failed or isn't connected | Open the commit's `Workers Builds: reviewspr` check → Details → Rerun; if there is no such check, see section 1 |
| The report says a brief was skipped for compliance | The topic can't be written without a price, a promise or an incentive | Reword or delete that brief in `content-pipeline/briefs.yaml` |
| The report says OpenSEO wasn't used | The project id is still `TODO…`, or the connector isn't attached | Section 4 |
| The post reads translated | The Spanish reviewer missed it | Say what's wrong in a comment on the pull request; it becomes a rule in `content-pipeline/feedback.md` |
