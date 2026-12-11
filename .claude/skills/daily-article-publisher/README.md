# Daily Article Publisher: outside setup guide

This skill does most of the work itself, but a few things live outside Claude and
only you can set them up: accounts, keys, a database connector, your website, and
the scheduled routine. This guide covers each one, in the order you'll need them.

You don't have to do all of this before starting. Install the skill, say
**"set up my article pipeline"**, and Claude will stop at each step below and tell
you what to do. Use this guide to prepare ahead or to fix something later.

App menus change often. If a button name below doesn't match what you see, look
for the nearest equivalent, or ask Claude to check the current steps on
support.claude.com.

---

## Checklist

| # | Thing | Required? | Where the result goes |
|---|---|---|---|
| 1 | Claude desktop app, paid plan, skill installed | Yes | — |
| 2 | Supabase project + pinned connector | Yes | Connector in Claude |
| 3 | Unsplash access key | Yes | `secrets.env` |
| 4 | Website: reads from Supabase, allows Unsplash images | Yes | Your site's code |
| 5 | Website: revalidate endpoint + secret | Optional | Site env vars + `secrets.env` |
| 6 | The scheduled routine | Yes | Claude desktop app |
| 7 | Machine awake at run time | Yes | Your computer's settings |
| 8 | Google Search Console | Recommended | Connector or CSV export |
| 9 | Keyword tool API (DataForSEO, Semrush, Ahrefs) | Optional | `secrets.env` |
| 10 | Firecrawl (forum and review scraping) | Optional | Connector in Claude |

---

## 1. Claude desktop app

1. Install the Claude desktop app (Mac or Windows) and sign in on a paid plan
   (Pro, Max, Team or Enterprise). Scheduled tasks need a paid plan and the
   desktop app. A browser chat can plan and draft, but it can't run the pipeline
   on a schedule.
2. In **Settings**, turn on code execution / file creation and web search.
3. Install the skill: **Settings → Capabilities → Skills → Upload skill**, then pick
   `daily-article-publisher.skill`.
4. **Mac only:** when macOS asks whether Claude can access your Documents folder,
   click **Allow**. The pipeline keeps its files in
   `~/Documents/Claude/Scheduled/`, and scheduled runs fail with an
   "operation not permitted" error if this was denied. To fix it later:
   **System Settings → Privacy & Security → Files and Folders → Claude →
   Documents**.

## 2. Supabase (the database)

### 2a. The project

If you already have a Supabase project for your site, use it. Otherwise:

1. Go to supabase.com, sign in, click **New project**, and pick an organization,
   name, database password and region.
2. Find the **Project ID** (also called the project ref): **Project Settings →
   General → Project ID**. It's a string like `abcd1234efgh5678ijkl`. Claude will
   ask for it during setup. It isn't a secret.

The tables (`categories`, `content_briefs`, `articles`) can be created by Claude
during setup. It shows you the SQL first and runs it only after you say yes. The
SQL is in `references/schema.sql` if you'd rather paste it into **SQL Editor →
New query** yourself.

What the schema sets up:
- a check that refuses to mark an article "published" if any field is empty,
  including translations;
- Row Level Security (RLS) on every table, so the public key your website uses
  can only read published articles and categories, and can't write anything.

**Never give Claude your `service_role` key**, and don't put it in `secrets.env`.
It bypasses all security rules. The pipeline reaches the database only through
the connector below.

### 2b. The pinned connector (most important step)

The connector must be **pinned** to your one project. Pinned means the project ID
is part of the connector's web address, so it can never reach any other project
in your account.

The pinned address looks like this:

```
https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_ID&features=database,docs
```

- `project_ref=` pins it to one project.
- `features=database,docs` switches off tools the pipeline doesn't need (edge
  functions, branching, storage).
- Do **not** add `read_only=true`. The pipeline needs to write articles.

To add it in the Claude app:

1. **Settings → Connectors → Add custom connector.**
2. Name it something like `Supabase (my-blog)` and paste the address above with
   your project ID filled in.
3. Click **Add**, then **Connect**. Sign in to Supabase and approve access for the
   organization that owns the project.
4. If you already had a Supabase connector at the plain address
   `https://mcp.supabase.com/mcp` (no `project_ref`), turn it off for the
   pipeline's chats, or remove it. That one can see every project in your
   account.

Claude then checks two things, and won't continue until both pass:
- **No project listing.** A pinned connector has no `list_projects` or
  `list_organizations` tools. If it does, the address is wrong.
- **A real query works.** It runs `select count(*) from articles;`. A connector
  can point at the right project and still fail every query with "Unauthorized".
  If that happens, disconnect and reconnect it, and make sure you approved the
  correct organization at sign-in.

If sign-in fails with a message about the "resource" not being valid, remove the
`&features=...` part, add the connector again, and tell Claude. That is a
known quirk of some sign-in flows with extra parameters.

## 3. Unsplash (cover images)

1. Go to unsplash.com/developers, sign in, and click **Your apps → New
   Application**. Accept the API terms.
2. Give it a name and short description (e.g. "Blog cover images for my site").
3. Copy the **Access Key**. Not the Secret Key; the pipeline never needs that.
4. Put it in `secrets.env` as `UNSPLASH_ACCESS_KEY=...`. Claude creates the file
   and tells you where it is.

The free "demo" tier allows 50 requests an hour, which is plenty for one article a
day. The pipeline only uses free photos (no Unsplash+ premium ones), only from
`images.unsplash.com`, and never reuses a photo.

About credit: the Unsplash photo license doesn't require crediting the
photographer, but Unsplash's API guidelines ask apps using the API to credit
the photographer and Unsplash. If you want captions like "Photo by X on
Unsplash", tell Claude during setup and it will add a credit field.

## 4. Your website

The pipeline writes to the database. Your site then has to show those articles.
Check these three things with whoever built the site:

1. **The blog reads from Supabase** using the public `anon` key, and only shows
   rows where `status = 'published'`. The RLS rules enforce this anyway.
2. **Article routes match the config.** For example, `/blog/{slug}` for the main
   language and `/blog/fr/{slug}` for each translation. Tell Claude your real
   routes during setup.
3. **Unsplash images are allowed.** Many site frameworks block images from
   unknown domains. In Next.js, `next.config.js` needs:

   ```js
   images: {
     remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
   },
   ```

   If this is missing, articles publish fine but show a broken cover image. This is
   the most common "it worked but looks wrong" problem.

## 5. Revalidate endpoint (optional)

If your site caches pages, it needs a way to hear "a new article just
published". The pipeline can call a revalidate endpoint after each publish.

1. Add a secret to your hosting provider's environment variables (e.g. Vercel or
   Netlify → Project → Settings → Environment Variables):
   `REVALIDATE_SECRET=<a long random string>`. Redeploy the site so it picks up
   the variable.
2. Add an endpoint that checks that secret and refreshes the blog pages. A Next.js
   (App Router) example, at `app/api/revalidate/route.ts`:

   ```ts
   import { revalidatePath } from 'next/cache';

   export async function POST(req: Request) {
     if (req.headers.get('x-revalidate-secret') !== process.env.REVALIDATE_SECRET) {
       return Response.json({ revalidated: false }, { status: 401 });
     }
     const { record } = await req.json();
     revalidatePath('/blog');
     if (record?.slug) revalidatePath(`/blog/${record.slug}`);
     return Response.json({ revalidated: true });
   }
   ```
3. Put the same secret in `secrets.env` as `REVALIDATE_SECRET=...`, and your site
   address as `DEPLOY_URL=https://www.yoursite.com`.

If your site renders articles fresh from the database on every request, you can
skip this. Tell Claude during setup and a failed revalidate becomes a warning
rather than an error.

## 6. The scheduled routine

Claude walks you through this at the end of setup. It gives you the exact
instructions to paste. In the desktop app:

- **Cowork:** open the scheduled tasks area in the sidebar and create a new task,
  **or**
- **Code tab:** **Routines → New routine → Local**. Choose Local, not Cloud: the
  pipeline needs files on your computer.

Then fill in:
- **Name:** e.g. `daily-articles-mybrand`
- **Instructions:** exactly what Claude gives you (either one line that runs the
  skill, or a longer compiled prompt)
- **Schedule:** Daily, about 10:00 (runs start a few minutes late on purpose)
- **Folder:** the pipeline folder Claude created, or leave it empty. Never a folder
  that doesn't exist.

Then click **Run now** once while Claude watches, to confirm an article goes live.

## 7. Keep the machine awake

Local routines only run while the desktop app is open and the computer is awake.
If it's asleep at run time, that day is skipped, or it runs once when the
computer wakes.

- **Mac:** **System Settings → Energy** (or Battery → Options): prevent automatic
  sleeping when the display is off, on power adapter. To wake it just before run
  time: `sudo pmset repeat wakeorpoweron MTWRFSU 09:55:00`.
- **Windows:** **Settings → System → Power → Sleep: Never** (when plugged in).
- Keep the Claude desktop app open. Add it to your login items so it starts
  after a restart.

## 8. Google Search Console (recommended)

This is how the monthly research pass learns which articles are close to page one
and which searches you appear for without an article.

1. Verify your site at search.google.com/search-console if you haven't already.
2. In Claude, ask "connect Search Console". Claude checks the connector
   directory and offers one if it exists. If there isn't one, export
   **Performance → Search results** as a CSV once a month and drop it in the
   pipeline folder.

## 9. Keyword tools (optional)

Without one, the pipeline ranks search demand as strong, medium or weak from real
signals, and never makes up numbers. With one, you get real volumes and
difficulty.

- **DataForSEO:** pay-as-you-go, cheapest for this use. Put `DATAFORSEO_LOGIN` and
  `DATAFORSEO_PASSWORD` in `secrets.env`.
- **Semrush / Ahrefs:** only if you already pay for API access. Put
  `SEMRUSH_API_KEY` or `AHREFS_API_KEY` in `secrets.env`.

Then tell Claude which one you added, so it lists it in the config.

## 10. Firecrawl (optional)

Makes reading forums and review sites during research faster and more reliable.
Add it from **Settings → Connectors** if it's in the directory. The pipeline uses
it automatically when it's there.

---

## The secrets file

Claude creates `secrets.env` in the pipeline folder
(`~/Documents/Claude/Scheduled/<your-pipeline>/`). It looks like this:

```
UNSPLASH_ACCESS_KEY=...
REVALIDATE_SECRET=...
DEPLOY_URL=https://www.yoursite.com
```

- One `KEY=value` per line, no quotes, no spaces around `=`.
- You can paste values into the file yourself, or give them to Claude, which
  writes them without repeating them.
- Never commit it to Git or share it. If a key leaks, make a new one at the
  source (Unsplash, your hosting provider) and update the file.

---

## Troubleshooting

| What you see | Likely cause | Fix |
|---|---|---|
| Run stops at "preflight 0a" | Connector unreachable, "Unauthorized", or not pinned | Reconnect the pinned connector (2b); approve the right organization |
| Run stops at "preflight 0b" | Unsplash key missing or wrong, or hourly limit hit | Check `secrets.env`; wait an hour if it was a 403 after heavy testing |
| Article live but cover is broken | Site doesn't allow `images.unsplash.com` | Add it to the site's image allowlist (section 4) |
| Article in database but not on the site | Revalidate failed or cache not refreshed | Check `REVALIDATE_SECRET` matches on both sides; redeploy after adding it |
| "Operation not permitted" on Mac | Claude denied access to Documents | Allow it in Privacy & Security (section 1) |
| No article some days | Computer asleep or app closed at run time | Section 7 |
| "Cannot publish article: missing …" | A field or translation came out empty | The database check did its job. Nothing went live. Next run retries |
| Report warns about a table with RLS off | A table in `public` is readable or writable with the public key | Turn on RLS for it, or move it out of `public` (often an old backup table) |
| Everything worked, then broke after moving computers | Paths or connector from the old machine | Say "install the pipeline on this machine" |
