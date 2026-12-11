# SETUP mode: the interview

Goal: finish with a working pipeline home (config + secrets file), a verified
database, a seeded backlog, and a passing preflight. The operator should spend
their time making decisions, not typing facts you could have looked up.

## How to interview

- **Draft first, then ask.** Before asking about brand, audience, or voice, fetch the
  operator's site (home, about, a product page, 2-3 existing blog posts) and draft
  answers. Ask them to confirm or correct. "Here's what I think your reader looks
  like, what's wrong with it?" is faster and better than a blank question.
- **Rounds of 2-4 questions**, grouped as below. Offer a default for every question
  so "yes, defaults" is always a valid answer. Use a tappable-options tool if one
  is available.
- **Keep a running draft** of `pipeline.config.yaml` from the template in
  `assets/`. After each round, say in one line what you filled in.
- **Skip what's already known.** If the conversation, the uploaded files, or an
  existing skill/config already answers something, use it and just confirm.
- **Porting an existing pipeline?** If the operator hands you an older, hardcoded
  pipeline skill, extract every value and rule from it into the config first, then
  interview only for gaps. Rules that came from incidents go into the config's
  `changelog` or the relevant `*_notes` field with their reason.

## Round 0 — Environment (ask little, check a lot)

Work out, mostly by looking:

1. Where will this run? Claude Desktop/Cowork scheduled task (default), Claude Code,
   or a chat-only Claude.ai Project. Chat-only has no persistent files or shell: say
   plainly that unattended daily runs need Desktop/Cowork or Claude Code, and that
   in a chat Project the skill can still plan and draft but publishing needs the
   connector and keys available in that chat.
2. Which tools exist right now: a Supabase connector (how many?), web search/fetch,
   shell with network, a scheduler, a `/humanizer` skill. Note what's missing.
3. Pipeline slug: propose `daily-articles-<brand>`.
4. Pipeline home: propose `~/Documents/Claude/Scheduled/<slug>/`.

## Round 1 — Brand and reader

- Brand name, canonical site URL, blog routes (primary and per language).
- How the product actually works (`brand.product_truth`). Articles must never
  contradict it, so get it right.
- The real reader (`audience.who`) and things never to do to them.
- The legal/trust line (license numbers etc.). Only real ones. If they don't have
  it to hand, leave it blank; the pipeline will never invent one.

## Round 2 — Voice and positioning

Present your draft from the site. Confirm:
- Voice summary + 3-6 principles.
- The call to action.
- Positioning rules (what to never sell on, what to always frame).
- Competitor policy: never name / generic only / named OK.
- Citation domains: which domains inline links may point to. Default for a
  regulated industry: government and regulator domains only, because linking a
  competitor's site names the competitor.

## Round 3 — Compliance

- Is the industry regulated (finance, health, legal, insurance)? If yes, propose
  the defaults: educational framing only, no guarantees, no fabricated or
  unsourced stats, internal figures footnoted, no current price levels or
  forecasts (they go stale and are a compliance risk), and a soft CTA.
- Banned topics.
- Does the site inject its own disclaimer? (Then bodies must not include one.)

## Round 4 — Content plan

- Categories. Pull existing ones from the database or the site nav and propose them.
- Which line is strongest? Propose weights (e.g. strongest x3, next x2, others x1).
- Are any categories starved or new? Offer reserved days (e.g. Monday and Friday)
  that always pick the most under-served of a named set. Explain why: a pure
  weighted draw never picks low-weight categories that also have no briefs, so
  they freeze.
- Scope notes for any category whose name invites banned content (e.g. a
  "market updates" category when current prices are banned: redefine it as
  durable, dated mechanics).
- Cadence, word range, FAQ size, source count. Defaults: 1/day, 1500-2200 words,
  4-6 FAQ questions, 4-8 sources.
- Style: show the default banned words and constructions; ask for additions and
  for any proper product names that contain a banned word (exceptions).

## Round 4B — Audience and keyword research

Follow `references/research.md` sections B-E. This is the longest round and the
one that decides whether articles convert, so do it properly.

1. Ask the operator for their own raw material first: sales/call notes, support
   tickets, intake answers, reviews, "the questions we hear every week". Tell them
   20 pasted lines beat hours of forum reading. Offer to proceed without if they
   have nothing.
2. Ask whether they have a keyword tool (DataForSEO, Semrush, Ahrefs) or Search
   Console access. If Search Console isn't connected, check the connector
   directory for one and offer it. Record in `cfg.research.tools`; keys go in
   `secrets.env`. Without a tool, say clearly that demand will be ranked
   relatively and volumes left blank rather than guessed.
3. Mine pain points (B), then show the synthesized pain points, objections and
   vocabulary. Ask: what's missing, what's wrong, which pains does the product
   solve best? Their answers adjust intensity and business value.
4. Run keyword research, SERP checks, clustering and scoring (C-E) per category.
5. Design hubs and spokes per `references/hub-and-spoke.md` section 1. Show each
   category's hubs with their planned spokes as a tree and let the operator
   rename, merge or drop them. On an existing site, map published articles to
   hubs first and mark existing broad articles as pillars.
6. Write `audience-research.md` to the pipeline home. The keyword clusters feed
   Round 7.

Categories from Round 4 may change here: a pain point with lots of demand and no
category is worth raising.

## Round 5 — Languages

- Any translations? For each: locale, sentence vs title case, model (default: a
  cheaper model like Haiku, with mandatory review by the main model).
- Build the glossary together: 10-20 domain terms with the one correct rendering,
  terms to keep verbatim (agency names, form names), and "forbidden" words that
  signal a known mistranslation. Offer a first draft for their industry.

## Round 6 — Plumbing

1. **Database.** Existing schema or fresh?
   - Existing: run `select count(*)` against the articles, briefs and categories
     tables through each Supabase connector until one works. Map column names
     into `database.tables` if they differ. Check for a completeness trigger.
   - Fresh: generate SQL from `references/schema.sql` for this config's languages.
     Show it. Run it only after an explicit yes, preferably via `apply_migration`.
   - Either way, confirm the connector is pinned (no `list_projects`) and can run a
     real query, not just resolve the project URL. If it can't, stop this round:
     only the operator can fix a connector.
2. **Images.** Which image hosts does the site's image pipeline allow? (For
   Next.js, check `images.remotePatterns` / `domains` in `next.config`.) Covers from
   any other host save fine and render broken. Set `images.allowed_host`
   accordingly. Minimum photo date (default: Jan 1 of last year) and uniqueness.
3. **Deploy.** Is there a revalidate endpoint? Header name, body shape, expected
   response. Does the site render articles from the DB on request (so a failed
   revalidate is only a warning)?
4. **Secrets.** Write `secrets.env` from the template with EMPTY values. Tell the
   operator exactly where each key comes from and ask them to paste the values
   into the file themselves. If they paste a secret into chat anyway, use it once
   to write the file, don't repeat it, and suggest rotating it.

## Round 7 — Seeding the backlog

Also used by BACKLOG mode. Also reachable later: "top up the backlog" runs just this round.

1. If a headline CSV exists, import rows whose slug isn't already in articles or
   briefs (map columns: category, section, headline, primary_keyword, topic_type,
   reader_intent, funnel_stage, source_signal, url_slug → slug).
2. Turn the scored keyword clusters from Round 4B (`references/research.md` E-F)
   into briefs: about 10-15 per weighted category and 8-12 per reserved category
   to start, pillars first. Each brief gets: slug, a headline written in reader
   vocabulary, primary_keyword, secondary_keywords, reader_intent, funnel_stage,
   topic_type, pain_point, questions, angle, serp_notes, demand fields (tool
   numbers or relative signal, never invented), cluster, is_pillar, priority
   (1 = highest), keyword_source, researched_at. In BACKLOG mode with a current
   `audience-research.md`, reuse it and only run C-E for the thin categories.
   CSV rows imported in step 1 get the same enrichment.
3. Dedupe against existing articles by keyword cluster AND by question (two briefs
   answering the same question for the same product is one brief).
4. Show the list grouped by category, let the operator strike or reword, then
   insert with `status='briefed'`.

## Finish

1. Write `pipeline.config.yaml` to the pipeline home (or hand it back as a file in
   context-only setups). Add the changelog entry.
2. Run the RUN-mode preflight (Step 0 of `references/pipeline.md`) as a dry run.
   Nothing gets written.
3. Fill `cfg.install` from what the interview learned (secrets with where-hints,
   files, pinned connector URL, routine name/time), then continue straight into
   `references/install.md` steps 5-9: pinned connector check, routine creation,
   one supervised manual run, verification, report.
4. Offer EXPORT so the operator has a hand-off install prompt for the next machine
   or person.

Setup summary (the report for this mode): pipeline home path, what was
configured, what was created in the database, the top pain points, briefs seeded
per category with their top clusters,
preflight result item by item, and anything still waiting on the operator
(usually: keys to paste, a connector to fix, a scheduler to set).
