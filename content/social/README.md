# Social posts

One file per day, `YYYY-MM-DD-words-with-dashes.md`: one idea, a version for each channel
(Instagram and Facebook, both in Spanish), and its media in `images/`. ReviewsPR does not post to
LinkedIn and writes nothing in English: a `<!-- linkedin en -->` section, any `en` version,
`alt.en` or `link.en` fails the check.

When a post is merged into main, the site lists each version in that channel's feed
(`/social/instagram.xml`, `/social/facebook.xml`) and in the one feed with every channel
(`/social/all.xml`, which the automation watches) on or after its date, with one JSON file per
item (`/social/items/<guid>.json`: the same post as data, named in the feed item's `<source>`),
and the automation reads that file and posts it. The item's id is `reviewspr-<channel>-<date>`
(for example `reviewspr-instagram-2026-12-15`). Each post also has a preview page,
`/social/preview/<file name>/`: every channel's text with its media, for an approval card to link
to (kept out of search results).

A post is one of three formats, told apart by its files: a **photo** (`image_portrait`, or the
square `image`), a **carousel** (`slides`) or a **Reel** (`video` and `poster`). Facebook goes out
in the same format with the same files, under its own text. A post without a version for a channel
isn't in that channel's feed.

Instagram's API takes **JPEG images only**. So the images a post sends are `.jpg` files: the 4:5
image, every slide, and the square image when it is the photo. The build stops on a PNG headed
there. (A Reel's `poster` may be a PNG.)

```markdown
---
date: 2026-12-15                    # must match the file name; one post a day
kind: blog                          # launch | blog | tip | myth | work
image: 2026-12-15-resena-mala.jpg                 # 1080 × 1080: the photo when there is no 4:5 one (optional otherwise)
image_portrait: 2026-12-15-resena-mala-4x5.jpg    # a photo post: 1080 × 1350, a JPEG
slides: [2026-12-15-resena-mala-1.jpg, ...]       # a carousel: 2 to 10 JPEGs, 1080 × 1350 or 1080 × 1080, all the same size
video: 2026-12-15-resena-mala.mp4                 # a Reel: 1080 × 1920, 3-90 s, H.264 + AAC
poster: 2026-12-15-resena-mala-poster.png         # the Reel's first frame, 1080 × 1920 (required with video)
alt:                                # what the image says, in Spanish (max 250 characters)
  es: "..."
link:                               # the site page the post points to (a blog share: the post)
  es: https://reviewspr.com/blog/como-contestar-una-resena-mala-en-google/
idea: tip-donde-va-el-letrero       # the idea it came from, if any (not checked)
card: { layout: scene, title, title_em, ... }     # what is drawn on the photo
cards: [ { layout: cover, ... }, { layout: rows, ... }, { layout: close, ... } ]   # a carousel: one card per slide
reel: { beats: [ { layout: scene, ..., say: "...", dur: 4.5 }, ..., { layout: close } ] }   # a Reel's script (required with video)
---
<!-- instagram es -->
The Instagram caption, in Spanish. No links: "link en la bio".

<!-- facebook es -->
The Facebook post, in Spanish, with the full link in it. Never "link en la bio".
```

At least one of `image`, `image_portrait`, `slides` or `video` is required. `images: { instagram:
..., facebook: ... }` gives one channel its own image (rarely needed).

The words on `card`, `cards` and `reel` (and each beat's `say:` voice line) are checked like the
captions. How the cards are drawn and rendered into the files in `images/` belongs to the
social-publisher skill and `brand/templates/`; see `content-pipeline/social/`.

## What the build checks

`npm run check:social` prints every problem; `npm run build` stops on any of them. `npm test`
runs the same checks on fixtures (`pruebas/social.test.mjs`). The rules are in `sitio/social.mjs`.

| | Instagram | Facebook |
|---|---|---|
| Language | Spanish | Spanish |
| Length | 150-2,200, or `chars` from the config (below) | 150-2,200, or `chars` from the config |
| First line (shown before "más") | ≤ 125 | ≤ 140 |
| Hashtags | 3-8 | 0-3 |
| Links | none; point to the link in the bio ("link en la bio") | reviewspr.com pages only, full address |
| Image | photo: 1080 × 1350 (`image_portrait`) or 1080² (`image`) | Instagram's photo |
| Carousel | 2-10 `slides`, 1080 × 1350 or 1080², all the same size | Instagram's slides, as a post with photos |
| File type | JPEG only (`.jpg`): the photo and every slide | whatever Instagram gets |
| Reel | `video` (1080 × 1920 MP4, 3-90 s, under 50 MB) + `poster` (1080 × 1920) + its script `reel:` | Instagram's Reel |

**Length from the config:** if `content-pipeline/social/social.config.yaml` exists and gives
`channels.<channel>.chars: [min, max]` (for example Instagram `[200, 600]`), that range is the
limit for that channel (never above the 2,200 the networks take). Without the file, or without
`chars` for a channel, the 150-2,200 above applies.

Every version: plain text (no Markdown), **Spanish only**, **no price** (a `$` followed by a
number; brand rule), no em or en dashes, none of the hollow words in `docs/marca/voz.md`, no
engagement bait ("comenta sí", "etiqueta a…"), links only to reviewspr.com pages that exist
(blog addresses end with `/`), alt text in Spanish. The words on the cards, a Reel's voice lines
and the alt text follow the same rules. A blog share (`kind: blog`) needs `link.es`, the post's
address: Facebook's text must contain it, and Instagram's caption must point to the link in the
bio. A version for any other channel fails the check.

No double posting: no two posts on the same day (so each channel gets at most one item a day), one
version per channel in a file, no blog post shared twice, and no channel opening two posts with
the same line.

## The feeds and the item JSON

The feeds are RSS 2.0 with Media RSS. Each `<item>` has the first line as its title, the `link`,
its `<guid>`, a `pubDate` at 12:00 UTC of its date, its categories (`kind`, then the format:
`photo`, `carousel` or `reel`; in `all.xml` the channel comes first), its `<source url>` (the JSON
file), the full text as its description, and one `<enclosure>` per media file. A post dated after
today (Puerto Rico time) waits: it enters the feeds on the first build on or after its date.

`/social/items/<guid>.json`:

```json
{
  "guid": "reviewspr-instagram-2026-12-15",
  "channel": "instagram",
  "date": "2026-12-15",
  "kind": "blog",
  "format": "carousel",
  "lang": "es",
  "text": "…",
  "link": "https://reviewspr.com/blog/…/",
  "alt": "…",
  "media": [{ "url": "https://reviewspr.com/social/2026-12-15-…-1.jpg", "type": "image/jpeg" }],
  "poster": null,
  "publish": {
    "text": "…",
    "image_url": null,
    "images": [{ "media_type": "IMAGE", "image_url": "https://reviewspr.com/social/2026-12-15-…-1.jpg" }],
    "photos": [],
    "video_url": null
  }
}
```

`publish` is shaped the way the automation's posting steps take it: `image_url` is a photo post's
image (else null); `images` a carousel's slides in order (else empty); `photos` is Facebook only,
the photo or the slides in order (else empty); `video_url` a Reel's MP4 (else null). The media
files are served from `/social/<file name>`. `npm run check:site` (after `npm run build`) confirms
every item is in its feeds and that every file its JSON names is in `dist/`.
