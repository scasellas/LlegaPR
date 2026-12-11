Set up the {{brand.name}} daily blog article routine on this machine. Work through
this end to end, ask me for what you need, and tell me exactly what I have to click.

WHAT THIS IS
A routine in the Claude desktop app that runs {{install.routine.cadence}} at about
{{install.routine.time}} and publishes {{pipeline.articles_per_run}} blog article(s)
({{languages_list}}) into {{brand.name}}'s {{database.provider}} database{{revalidate_clause}}.
It runs locally on this computer, not in the cloud. If this machine is asleep at
{{install.routine.time}}, there is no article that day.

WHAT YOU CAN DO, AND WHAT ONLY I CAN DO
You can: fetch the pipeline, write the support files, set up the paths, and run the
verification queries.
Only I can: add the {{database.provider}} connector, and create the routine. Both are
clicks in the Claude desktop app. Tell me precisely what to do when you reach them,
then wait for me to confirm.

STEP 1 — GET THE PIPELINE
{{source_instructions}}
That is the pipeline. Do not rewrite its logic. Only paths and plumbing change.

STEP 2 — COLLECT WHAT IT NEEDS
Ask me for these and wait. Write them straight into the file in STEP 3; do not echo
the values back to me, and do not put them in your replies.
{{secrets_list}}
{{files_list}}
{{plain_env_list}}

STEP 3 — WRITE THE SUPPORT FILES
Pick a folder on this machine for the routine (suggest
~/Documents/Claude/Scheduled/{{pipeline.slug}}/) and put these in it:
  - {{pipeline.secrets_file}}, one KEY=value per line, readable only by me
  - pipeline.config.yaml{{files_inline}}
Tell me the folder you chose.

STEP 4 — PATHS
If the pipeline reads anything by absolute path, point every path at the STEP 3
folder, and check nothing still points at another person's home directory. This is
the single most common reason a first run fails. Then show me the finished routine
prompt so I can paste it.

STEP 5 — THE {{database.provider_upper}} CONNECTOR (my click, your instructions)
The pipeline needs a {{database.provider}} MCP connector PINNED to project
{{database.project_ref}}. Pinned means the project ref is part of the connector's own
URL ({{install.connector.pinned_url}}), so it can only ever reach that one project.
Walk me through adding it, then verify it two ways and do not continue until both pass:
  a) it exposes no account-level project listing. If you can list projects through
     it, it is not pinned. Stop and tell me.
  b) it can actually query: run  select count(*) from {{database.tables.articles}};
     A connector can resolve to the correct project and still fail every query with
     "Unauthorized". Check the query, not just the project.
If a connector resolves to any project ref other than {{database.project_ref}}, do
not query it, do not name it, do not investigate it. Say only that the pinned
connector was unreachable.

STEP 6 — CREATE THE ROUTINE (my click, your instructions)
Tell me to create a routine in the Claude desktop app: {{install.routine.cadence}},
about {{install.routine.time}}, named {{install.routine.name}}, with the STEP 4
prompt as its instructions. If it asks for a connected folder, give it the STEP 3
folder or leave it empty, never a path that does not exist.

STEP 7 — ONE MANUAL RUN, THEN VERIFY
Have me run it once by hand. Then confirm:
  - the report names a published slug
{{routes_list}}
If the run aborts, the report names the exact preflight item that failed. Fix that
one thing and run again. Do not loosen the pipeline's checks to force a publish.

STEP 8 — REPORT BACK
Tell me: the folder you used, that the files are in place, that the connector is
pinned and queries successfully, that the routine exists with its schedule, and the
slug of the first article. Say plainly whatever is not done.
