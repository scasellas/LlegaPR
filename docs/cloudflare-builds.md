# Connecting Cloudflare Workers Builds to GitHub

Today ReviewsPR goes live when someone runs `npm run deploy` on their computer. Once this is done,
anything merged into `main` of `scasellas/LlegaPR` goes live on its own in a couple of minutes,
including blog and social posts from the pipeline (`content-pipeline/`). About 10 minutes, once.
Workers Builds is included in the Workers free plan (it has a monthly allowance of build minutes;
a build of this site takes well under a minute of it).

## 0. Before you connect

1. **The code is on `main`.** Cloudflare publishes the production branch. Merge the blog work
   into `main` first, and check that the "Checks" workflow is green on it.
2. **`wrangler.toml` says what you want live.** With Workers Builds every merge runs
   `wrangler deploy`, and the `[vars]` in `wrangler.toml` replace whatever was set by hand in the
   dashboard. Today the file has `TAPTAG_PRUEBA = "1"` and empty `SKU_*` values. If the live
   Worker has different values set in the dashboard, copy them into `wrangler.toml` (they aren't
   secrets) before the first automatic deploy. Secrets (`wrangler secret put …`) are not touched
   by a deploy and stay as they are, and so do the D1 database, the routes and the daily cron,
   which already come from `wrangler.toml`.
3. **The Worker's name is `reviewspr`** in `wrangler.toml` and in Cloudflare. They must match, or
   the build fails with a name mismatch.

## 1. Connect the repository (5 minutes)

1. Log in at dash.cloudflare.com and open **Workers & Pages → reviewspr** (the existing Worker;
   don't create a new one).
2. **Settings → Builds → Connect** (under "Git repository").
3. Choose **GitHub**, authorize the Cloudflare app if asked (give it access to
   `scasellas/LlegaPR` only), and pick the repository **`scasellas/LlegaPR`**.
4. Fill in the build settings:
   - Production branch: `main`
   - Build command: leave empty
   - Deploy command: `npx wrangler deploy`
   - Non-production branch deploy command: `npx wrangler versions upload`
   - Root directory: `/`
   - Builds for non-production branches: on, if you want a preview of every pull request (step 3)
5. **Save** (or "Connect").

Why the build command is empty: Cloudflare installs the dependencies itself (it sees
`package-lock.json` and runs `npm ci`), and `wrangler deploy` runs `npm run build` before
uploading because `wrangler.toml` has a `[build]` command. That one step checks every post and
makes `dist/` (the blog, `/sitemap.xml`, the social feeds); a post that breaks a rule stops the
build and nothing is published. The Node version comes from `.node-version` in the repository
(22).

## 2. Check the first build (3 minutes)

1. Merge any small change into `main` (or press **Retry build** / **Deploy** on the Builds tab).
2. In **Workers & Pages → reviewspr → Deployments** (or the "Builds" list) a build appears. Open
   it and read the log to the end: it should say the site was built ("dist/ listo …") and then
   that the Worker was deployed.
3. On GitHub, the commit on `main` gets a check named **`Workers Builds: reviewspr`**. That is
   the name `.github/workflows/retry-cloudflare.yml` waits for: if that build fails on `main`, the
   workflow asks Cloudflare to try again, up to twice, then fails so someone looks at it.
4. Open https://reviewspr.com/ (the sales page, unchanged), https://reviewspr.com/robots.txt
   (it names the sitemap), https://reviewspr.com/sitemap.xml and
   https://reviewspr.com/social/all.xml. Test one real short link (a stand's link) to confirm it
   still forwards.

## 3. Previews for pull requests (optional)

With "Builds for non-production branches" on, every push to a branch runs
`npx wrangler versions upload`: it builds the site and uploads a new version of the Worker
without sending visitors to it. Cloudflare comments the preview address on the pull request.
A preview address is a `*.workers.dev` URL, so it only works if preview URLs are on for the
Worker (**Settings → Domains & Routes → Preview URLs**). A preview uses the real database and
secrets: look at it, don't place test orders on it.

The pipelines do not depend on previews. They merge when "Checks" is green and then wait for
`Workers Builds: reviewspr` on `main`.

## 4. Protect main (recommended)

On GitHub: **Settings → Branches → Add branch ruleset** (or "Add rule") for `main`, require a
pull request and require the status check **`Checks`** (the job is called `build`). Then a post
that fails `npm test`, `check:posts`, `check:social`, the build or `check:site` can't be merged.

## 5. What changes and what stays

- `npm run deploy` from a computer still works (it also builds first). After connecting, prefer
  merging to `main`, so what is live is always what is on `main`.
- Going back: **Workers & Pages → reviewspr → Deployments →** an earlier version → **Rollback**.
  Then revert the commit on `main`, or the next merge publishes it again.
- To disconnect: **Settings → Builds → Disconnect**. Nothing else changes.
- The static files Cloudflare serves now come from `dist/` (a copy of `public/` plus the blog and
  the social feeds), not from `public/` directly. `dist/` is built every time and is not in git.
