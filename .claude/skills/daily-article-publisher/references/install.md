# INSTALL mode: put an existing pipeline on a machine

Use when the pipeline is already designed (a `pipeline.config.yaml` exists
somewhere, or an older hardcoded pipeline prompt exists) and it needs to run on
THIS computer: a new machine, a new owner, or a rebuild after something broke.
Designing a new pipeline is SETUP; this is only installation.

Settings: `cfg.install`. Work end to end, ask for what you need, and tell the
operator exactly what to click at the two points only they can act.

## 0. Division of labour (say this up front, briefly)

Claude can: fetch the pipeline and config, write the support files, resolve
paths, check tools, run verification queries, verify the live site.

Only the operator can: add or change a connector, and create the scheduled
routine. Both are clicks in the Claude desktop app. At each one, give precise
steps, then stop and wait for them to confirm.

Also say once: the routine runs locally, so if this machine is asleep or off at
`cfg.install.routine.time`, there is no article that day.

## 1. Get the pipeline (never rewrite its logic)

In order of preference:
1. This skill is installed and a config exists → use them.
2. `cfg.install.source` names a repo/path → clone or open it and read the skill
   and config from there.
3. The operator hands over an older, hardcoded pipeline prompt → keep it as is if
   they want it verbatim (then only step 4's path fix applies), or offer to port it
   to config first (SETUP, "Porting an existing pipeline").

Installation changes paths and plumbing only. Rules, checks and content logic stay
exactly as written. If something in them looks wrong, say so; don't edit it here.

## 2. Collect what it needs

For every entry in `cfg.install.secrets`, ask the operator and wait. Say where each
one comes from (the `where` hint). Also ask for every file in `cfg.install.files`
(e.g. the headline library CSV, filename unchanged).

- Write each value straight into the secrets file (step 3). Never echo a value back,
  never put one in a reply, a report, a commit, or the routine prompt.
- The operator may prefer to open the file and paste values in themselves; offer that.
- Plain, non-secret values (`cfg.install.plain_env`, e.g. `DEPLOY_URL`) are written
  without asking.

## 3. Pipeline home and support files

- Propose `~/Documents/Claude/Scheduled/<cfg.pipeline.slug>/` (or reuse an existing
  home). Create it.
- Write `cfg.pipeline.secrets_file` (one `KEY=value` per line, no quotes), restrict
  it (`chmod 600`), and copy in the config, the `cfg.install.files`, and
  `audience-research.md` if one exists.
- Verify: every expected key present and non-empty (check presence, never print
  values); every file present with a plausible size/row count.
- Tell the operator the folder you chose.

## 4. Paths (the most common first-run failure)

Old pipelines read files by absolute path into the previous owner's home
directory, so they fail on the new machine before doing anything.

- With this skill + config: no absolute paths are needed; the skill resolves the
  home (SKILL.md section 1). Nothing to rewrite.
- With a standalone routine prompt (compiled in step 6, or a legacy prompt): replace
  every file path with the step 3 folder, as an absolute path on THIS machine. Then
  scan the finished prompt for any remaining `/Users/`, `/home/`, `C:\Users\` or
  `~` path that isn't this machine's home, and fix it. Show the operator the
  finished prompt.

## 5. The database connector (operator's click, your instructions)

The pipeline needs a connector PINNED to `cfg.database.project_ref`. Pinned means
the project ref is part of the connector's own URL, so it can only ever reach that
one project.

1. Check what's already connected. A connector at a bare URL (for Supabase,
   `https://mcp.supabase.com/mcp` with no `project_ref`) is account-wide, not pinned.
2. Give the operator the pinned URL, `cfg.install.connector.pinned_url` (for
   Supabase: `https://mcp.supabase.com/mcp?project_ref=<ref>&features=database,docs`, not
   read-only, since the pipeline writes; if sign-in fails on the extra parameter,
   drop `&features=…`). The operator-facing walkthrough is in README.md section 2b. Confirm the current URL format against Supabase's MCP docs
   if unsure. For the click path in the Claude app (Settings > Connectors > add a
   custom connector, or the current equivalent), check support.claude.com rather
   than guessing labels, and give the steps in order.
3. Wait for confirmation, then verify both. Do not continue until both pass:
   - **a) Not account-level.** The connector exposes no project listing
     (`list_projects`, `list_organizations`). If it can list projects, it is not
     pinned: stop and say so.
   - **b) Actually queries.** Run `select count(*) from <T.articles>;`. A connector
     can resolve to the correct project and still fail every query with
     "Unauthorized". Check the query result, not the project URL.
4. If a connector resolves to any project other than `cfg.database.project_ref`:
   do not query it, name it, or investigate it. Say only that the pinned connector
   was unreachable.
5. If the old unpinned connector is still installed, recommend removing or
   disabling it after the pinned one works, so a run can't drift to it.

## 6. The routine (operator's click, your instructions)

Work out what the routine's instructions will be:
- If routines can use installed skills on this setup: a short prompt,
  `Run the daily-article-publisher skill for <cfg.pipeline.slug>. Pipeline home: <folder>.`
- Otherwise (or if unsure): a compiled standalone prompt (section 8), with the
  step 4 path rules applied.

Then tell the operator to create a routine in the Claude desktop app with:
- name `cfg.install.routine.name`, cadence `cfg.install.routine.cadence`, time about
  `cfg.install.routine.time`;
- the instructions above, pasted exactly;
- connected folder: the step 3 folder, or leave it empty. Never a path that doesn't
  exist on this machine.

Check support.claude.com for the current routine/scheduled-task steps rather than
guessing button names. Wait for confirmation.

## 7. One manual run, then verify

Have the operator run the routine once by hand. Then confirm:
- the report names a published slug;
- every route in `cfg.brand.routes` (primary and each translation) for that slug is
  live on `cfg.brand.site_url` and carries today's date.

If the run aborts, the report names the exact preflight item that failed. Fix that
one thing and run again. Never loosen, skip or comment out a pipeline check to
force a publish; a check that blocks is doing its job.

## 8. Compiling a standalone routine prompt (also used by EXPORT)

When a routine can't load the skill, build one self-contained prompt:
1. SKILL.md section 3 (principles).
2. The live config, inlined as a YAML block, minus nothing (it holds no secrets).
3. `references/pipeline.md` in full, with `cfg.…` references left as is (the YAML
   block above resolves them) and the pipeline home stated as an absolute path.
4. Only the sections the run uses: `research.md` H, `hub-and-spoke.md` 2-5.
5. A header: generated date, config_version, and "regenerate after any config
   change; edits made directly to this prompt are lost on regeneration".
Save it to the pipeline home as `routine-prompt.md` and show it.

## 9. Report back

Plainly, one line each:
- the folder used;
- secrets file present with all keys (names only) and support files present;
- connector pinned (no project listing) and querying successfully (row count);
- routine exists, with its schedule and connected folder;
- slug of the first article, and that each route is live with today's date;
- anything not done, and the one action that finishes it.

---

## EXPORT: generate a hand-off install prompt

When the operator wants someone else (or another machine) to install the
pipeline, fill `assets/install-prompt.template.md` from the config and give them
the result as a file. Fill every `{{…}}`; list secrets by name and `where` hint
only. Never include secret values, and never include this machine's paths.

Derived placeholders:
- `{{languages_list}}`: primary + translation language names ("English and French").
- `{{revalidate_clause}}`: if revalidate is enabled, ", then asks the live site to
  revalidate"; else empty.
- `{{source_instructions}}`: from `cfg.install.source` ("Clone or open <repo> and
  read <path>/SKILL.md and <path>/pipeline.config.yaml."), or "Install the
  daily-article-publisher skill and use the pipeline.config.yaml I give you."
- `{{secrets_list}}`: one line per secret, `  - KEY   (where hint)`.
- `{{files_list}}`: one line per file in `cfg.install.files`, "filename unchanged".
- `{{plain_env_list}}`: "KEY is not a secret and is always <value>" per plain value.
- `{{files_inline}}`: ", and " + the file names, or empty.
- `{{database.provider_upper}}`: provider name capitalized.
- `{{routes_list}}`: one line per route: `  - <site_url><route with <slug>> is live
  and carries today's date`.
