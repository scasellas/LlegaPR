# Hub and spoke

> **Generic reference.** In this repository the site generates the links between a pillar and its
> spokes from each post's `cluster` and `pillar` front matter, so nothing here that edits an
> older post or runs a query applies (`cfg.hub_spoke.max_link_edits_per_run: 0`;
> `references/git-storage.md`, Steps 0f and 7C). Use this file for how to design a cluster, what
> a pillar covers, the planning order and what a spoke links to in its own body.

A **hub** (pillar) is one broad article per cluster that covers the whole topic at
overview depth and links down to every spoke. A **spoke** is a focused article on
one long-tail question that links up to its hub and across to 2-3 siblings. The
`cluster` tag is the hub key: every brief and article has exactly one cluster, and
each cluster has exactly one pillar (`is_pillar = true`).

Search engines read the link structure to decide the site is an authority on the
topic, so the links matter as much as the articles. The weak spot in most
automated pipelines is that spokes link up but the hub never links back down.
This pipeline closes that loop on every publish (Step 7C).

Settings: `cfg.hub_spoke`.

---

## 1. Designing hubs (RESEARCH mode, `research.md` E)

- Each hub targets a broad head term ("team capacity planning"). Spokes target the
  long-tail questions under it ("capacity planning for agencies with freelancers",
  "how to plan capacity around public holidays").
- A cluster needs at least `cfg.hub_spoke.min_spokes` viable spoke briefs to
  justify a hub. Fewer than that: fold the topic into a neighbouring cluster.
- Target `cfg.hub_spoke.spokes_per_hub` spokes per hub over time.
- Write a hub outline when the hub brief is created: one H2 section per spoke
  topic (planned or published), in reading order. Store it in the pillar brief's
  `notes` under `HUB OUTLINE:`. The spokes' briefs point to their section by name
  in `notes` under `HUB SECTION:`.
- Existing sites: map published articles to clusters first. If a cluster already
  has a strong broad article, mark it the pillar rather than writing a new one.

## 2. Planning order (RUN Step 1c)

After the category is chosen:

1. **Hub first.** If the top brief's cluster has no published pillar and its
   pillar brief is available, take the pillar brief instead (same guards apply).
2. **Depth before breadth.** Within the category, prefer briefs from clusters
   whose hub is published and that have fewer than `spokes_per_hub` spokes, and
   limit clusters "under construction" (hub published, fewer than `min_spokes`
   spokes) to `cfg.hub_spoke.max_open_hubs` per category. Only start a new hub
   when the open ones reach `min_spokes`. Priority still orders briefs inside
   these rules.
3. If `publish_hub_first` is false, spokes may run before the hub; they then get
   their up-link when the hub publishes (Step 7C, hub case).

Useful query:
```sql
select a.cluster,
       bool_or(a.is_pillar) hub_live,
       count(*) filter (where not a.is_pillar) spokes_live,
       (select count(*) from T.briefs b
         where b.cluster = a.cluster and b.status in ('idea','briefed')) briefs_left
  from T.articles a
 where a.status = 'published' and a.category_id = :cat
 group by a.cluster;
```

## 3. Writing (RUN Step 3)

**Hub (pillar):**
- Length `cfg.hub_spoke.pillar_words`. Broad overview, the reader's full journey
  through the topic, one H2 per spoke section from the hub outline.
- Each section: a short summary (enough to be useful on its own) and, if the spoke
  is published, a contextual link to it. For spokes not yet published, write the
  section without a link; Step 7C adds it later.
- A short "start here" orientation near the top and a table of contents if the
  site renders one from H2s.

**Spoke:**
- Normal length (`cfg.article.words`), goes deep on one question.
- Link up to the hub within the first ~150 words and again near the end, using
  descriptive anchor text built on the hub's topic, not "click here" or "this
  article".
- Link across to `cfg.hub_spoke.sibling_links` published siblings where they are
  genuinely relevant.
- Don't re-explain what the hub covers; summarize in a sentence and link.

**Anchor text:** descriptive and varied. Use the target's primary keyword or a
natural variant, never the same exact anchor from every page. Translations link
to translated routes (`cfg.brand.routes.translations`).

## 4. Closing the loop after publishing (RUN Step 7C)

Editing a live article is riskier than inserting a new one, so the rules are tight:
edit one paragraph, add links only, remove nothing, verify.

**When a spoke publishes:**
1. Load the hub's `content` (and each translated body). Save copies to
   `<pipeline home>/backups/<hub-slug>-<YYYY-MM-DD>.md`. Never create a backup
   table in the database: a backup table left in the public schema once exposed
   every draft.
2. Find the hub section named in the spoke's `HUB SECTION:` note (else the best
   fitting H2). Pick one sentence in it and add the link to the new spoke, or
   append one sentence that introduces it. Do the same in each translation.
3. Apply with an exact replace that must match once:
   ```sql
   update T.articles
      set content = replace(content, $o$<exact old paragraph>$o$, $n$<new paragraph>$n$)
    where id = :hub_id and (length(content) - length(replace(content, $o$<exact old paragraph>$o$, ''))) = length($o$<exact old paragraph>$o$);
   ```
   (The where clause makes the update a no-op unless the old paragraph occurs
   exactly once.) Check rows affected = 1 and that the new length = old length +
   the added characters. If not, change nothing further and report it.
4. Optionally add a link to the new spoke from ONE older sibling in the same
   cluster, with the same method, if it fits naturally.
5. Do not change `published_at`. Updating `updated_at` is fine.

**When a hub publishes:** add the up-link to every already-published spoke in the
cluster that lacks one (one short sentence near the top, same exact-replace
method), and make sure the hub links down to all of them.

**Budget:** at most `cfg.hub_spoke.max_link_edits_per_run` existing articles edited
per run. Leftovers are reported and picked up by the next run's orphan check.

## 5. Orphan check (RUN Step 0e, SOFT) and link audit (RESEARCH mode)

```sql
select s.slug spoke, h.slug hub
  from T.articles s
  join T.articles h on h.cluster = s.cluster and h.is_pillar and h.status = 'published'
 where s.status = 'published' and not s.is_pillar
   and position('/' || s.slug || ')' in h.content) = 0;   -- hub doesn't link down
```
And the reverse (spoke doesn't link up):
`position(h.slug in s.content) = 0`. Run both for translated bodies too. Fix up to
the edit budget in Step 7C and report the rest. Adapt the link pattern to the
site's routes if they're not `/…/<slug>)` Markdown links.

RESEARCH mode also reports per cluster: hub live or not, spokes live vs target,
briefs left, orphans, and clusters whose hub is weak or outdated (refresh
candidates).

## 6. Revalidate

After Step 7C, revalidate every edited article too, not just the new one.
