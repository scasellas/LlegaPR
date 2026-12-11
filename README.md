# ReviewsPR

**ReviewsPR gets a business more Google reviews, and makes sure each one gets a reply.**

This repo is the link service behind it: `reviewspr.com/<business>/<use>` looks up a link, records the visit and forwards the visitor. The full brief, decisions and rules are in [PROJECT.md](PROJECT.md).

    reviewspr.com/cafe/resena   Google review box
    reviewspr.com/cafe/mapa     Google Maps directions
    reviewspr.com/cafe/wa       the business's own WhatsApp chat
    reviewspr.com/cafe/bb1      business website, counted as billboard 1

## Files

| File | What it does |
|---|---|
| `worker.js` | Cloudflare Worker: looks up the link, records the visit, forwards with campaign tags. |
| `home.js` | The home page, built around the 3D stand. `PEDIDO` at the top sets where the "Quiero mi stand" button goes. |
| `vitrina.js` | The 3D stand used by the home page. |
| `panel.js` | The owner's scans page (meant for a HighLevel menu link). Demo with sample data at `reviewspr.com/panel/demo`. |
| `resenas.js` | The owner's reviews page: star rating, new reviews per month, AI replies waiting for the owner's OK, recent reviews with their replies. Demo with sample data at `reviewspr.com/panel/demo/resenas`. |
| `schema.sql` | Cloudflare D1 tables: `links`, `visits`, `places` and `review_counts`. |
| `buscarNegocios.js` | `/api/negocios?q=`: business search for the order form (Google Places Autocomplete, Puerto Rico only). The buyer picks their business and we get its exact Place ID. The Google key stays on the server. |
| `resenasGoogle.js` | Daily job that records each business's Google review total (Places API), and `resenasNuevas()`: new reviews since the stand arrived. |
| `scripts/nuevo.js` | Makes a link and its print-ready QR (SVG). |
| `reporte.sql` | Monthly report queries. |
| `reviewspr.test.js` | `npm test`: runs the worker against the real schema in local SQLite. |
| `blog.js` | The blog at `/blog` and `/blog/<slug>`, plus `sitemap.xml`, `robots.txt`, `llms.txt` and `/blog/rss.xml`. Posts come from `content/blog/*.md`. |
| `redes.js` | Social feeds for Make: `/social/all.xml`, `/social/instagram.xml`, `/social/facebook.xml`, `/social/items/<guid>.json`, and a preview at `/social/preview/<key>`. Posts come from `content/social/*.md`, images from `public/social/`. |
| `scripts/build.mjs` | `npm run build`: checks every blog and social post and writes `generado/contenido.js`, which the Worker imports. Runs before each deploy. |
| `content/` | Blog posts (`content/blog/`, format in its README) and social posts (`content/social/`). |
| `content-pipeline/` | The automated writing pipeline: briefs, review rules, social config and the three scheduled Claude Routines (`ROUTINES.md`). |
| `brand/` | `npm run render:post -- <file>` renders a social post's cards to JPGs in `public/social/`. |
| `capturas/` | Screenshots of the home page. |

## Setup (once)

Needs Node 22.5 or newer.

1. Free Cloudflare account; add reviewspr.com; change the nameservers at the registrar.
2. Set `PEDIDO` at the top of `home.js` to the checkout link. Until then the button only scrolls to the bottom of the page.
3. Install and create the database:

   ```bash
   npm install
   ```
   ```bash
   npx wrangler login
   ```
   ```bash
   npx wrangler d1 create reviewspr
   ```
4. Paste the database id into `wrangler.toml`, then:

   ```bash
   npx wrangler d1 execute reviewspr --remote --file schema.sql
   ```
   ```bash
   npx wrangler deploy
   ```
5. Make a test link, scan it with a phone, and check the visit was recorded:

   ```bash
   npx wrangler d1 execute reviewspr --remote --command "SELECT * FROM visits ORDER BY id DESC LIMIT 5"
   ```

## Add a link

The business short name comes first, then the use. Lowercase letters, numbers and hyphens only.

```bash
node scripts/nuevo.js cafe --resena <Place ID>
```
```bash
node scripts/nuevo.js cafe --mapa <Place ID>
```
```bash
node scripts/nuevo.js cafe --wa 7875551234
```
```bash
node scripts/nuevo.js cafe bb1 https://cafe.com --fuente billboard --campana verano --vence 2027-03-31
```

Each command saves the link in the live database and writes the QR to `qr/cafe-resena.svg`, captioned "ReviewsPR.com/cafe/resena · Escanea y reseña."

| Option | Meaning |
|---|---|
| `--fuente`, `--medio`, `--campana` | Campaign tags added to the destination (`utm_source`, `utm_medium`, `utm_campaign`). |
| `--vence <date>` | The link stops at the end of that day, Puerto Rico time. |
| `--respaldo <URL>` | Where an expired link goes. Without it, the home page with "Este enlace no existe o ya terminó." |
| `--local` | Save to the local dev database (`npm run dev`) instead of the live one. |
| `--seco` | Save nothing: print the SQL and write the QR. |

Find a Place ID with Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).

To change or remove a link, edit the `links` table with `npx wrangler d1 execute reviewspr --remote --command "..."`.

## How visits are counted

- The QR carries `?qr`, an NFC chip carries `?nfc` (`urlNFC` from `scripts/nuevo.js`; write it to the tag with any NFC app), the printed text carries neither. That is how a visit is marked scanned (`qr`), tapped (`nfc`) or typed (`escrito`). The marker is never passed on to the destination.
- A visit stores link, time (UTC), city, device and scanned-or-typed. No IP addresses, no names, no cookies.
- Bots and link previews are forwarded but not counted. Expired links are not counted.
- Tags the visitor brings (an affiliate id, say) pass through to the destination. The link's own campaign tags win over the visitor's.

## Business search on the order form

The order form asks the buyer to pick their business from Google's list instead of typing it, so the stand is programmed with the right review page. The form calls `reviewspr.com/api/negocios?q=<text>`, and the Worker asks Google (Places API (New) Autocomplete, Puerto Rico only, Spanish).

- Uses the same `GOOGLE_PLACES_KEY` secret as the review count. Autocomplete has 10,000 free requests a month, then $2.83 per 1,000.
- Only reviewspr.com may call it. If the checkout runs on another domain (HighLevel), add it:
  ```bash
  npx wrangler secret put ORIGENES_PERMITIDOS
  ```
  with a value like `https://pago.tudominio.com` (comma-separated for more than one).
- `api` and `panel` can't be business names (`scripts/nuevo.js` refuses them).

## How reviews are counted

Internal only: nothing is sent to the buyer. We record each buyer's **total** Google reviews so a guarantee claim ("no new review in 14 days") can be checked in seconds. Google doesn't say which review came from a tap, so this is the rise in total reviews, not the reviews "from the stand".

1. Get a Places API key in Google Cloud (enable "Places API (New)"; restrict the key to that API). Save it as a secret, never in code:
   ```bash
   npx wrangler secret put GOOGLE_PLACES_KEY
   ```
2. Add each buyer once (the Place ID is the same one used for `--resena`). Set `desde` the day the stand is delivered:
   ```bash
   npx wrangler d1 execute reviewspr --remote --command "INSERT INTO places (business, place_id) VALUES ('cafe', 'ChIJ...')"
   ```
   ```bash
   npx wrangler d1 execute reviewspr --remote --command "UPDATE places SET desde = '2026-12-15T00:00:00Z' WHERE business = 'cafe'"
   ```
3. The daily cron (6:13 a.m. PR) checks a business only when needed: Mondays, every day during its first 15 days with the stand, or if it has no count yet.

Cost: `rating` and `userRatingCount` fall under Place Details Enterprise, which has 1,000 free calls a month, then $20 per 1,000. About 100 buyers come to roughly 600 calls a month, which is free.

Google's terms limit how long Places data (other than the Place ID) may be kept, so the job deletes counts older than 30 days. The 14-day guarantee fits inside that window; after 30 days, "new" means new in the last ~30 days. Check the current Google Maps Platform terms before launch.

## Monthly report

```bash
npm run reporte
```

Covers the previous calendar month in Puerto Rico time: visits per link, per week, top cities, device. Review counts are recorded in `review_counts` (see above); they are not in this report yet.

## Blog and social

Same setup as Estable Studio. Scheduled Claude Routines (see `content-pipeline/ROUTINES.md`) research, write and review a post, open a pull request, and it merges itself when the "Checks" workflow passes. Cloudflare redeploys from `main`, and Make posts each social item from `/social/all.xml` on its date.

```
npm run check:posts     # blog posts follow the rules
npm run check:social    # social posts follow the rules
npm run render:post -- content/social/2026-12-14-enlace-de-resenas.md
```

Posts never show a price, and never suggest incentives or review gating.

## Develop

```bash
npm test
```
```bash
npm run dev
```
