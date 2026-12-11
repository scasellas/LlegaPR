# Social pipeline: the blog on Instagram and Facebook

Every blog post, shared on a weekday after it goes live: one Instagram post and one Facebook post
with the post's images, both in Puerto Rican Spanish, with nobody touching anything. It is the
`social-publisher` skill (`.claude/skills/social-publisher/`) set up for ReviewsPR, and it shares
the blog pipeline's brand, voice and rules (`../pipeline.config.yaml`). Ported from Estable
Studio's on 2026-12-11 (same owner), without LinkedIn, English or Reels.

- **What gets shared:** blog posts only (`mix.only: [blog]` in `social.config.yaml`). A run looks
  for the newest blog post on `main` (dated within the last 14 days) that no social post links to
  yet. With none, it stops and reports "nothing to share": no install, no build, no post.
- **Every card stops the thumb:** the headline is the moment as the owner lives it ("Se fue
  contento. Nadie le pidió la reseña."), never the post's title or a label. The cards use
  ReviewsPR's template (`brand/templates/social-post.html`): layouts `cover`, `point`, `quote`
  (the exact words to say), `list` and `close`, on sal, tinta, flamboyán or sol, with the pin logo.
- **Instagram:** two formats, taken in turn (`channels.instagram.formats.rotation`): a
  **carousel** (4 to 7 slides worth saving: the cover, the exact words to say, short lists with
  their marks, a close) and a **photo** (one 4:5 card). The caption is in Spanish and ends with
  "link en la bio" (the profile's link is https://reviewspr.com/blog, where the new post is at the
  top). Captions can't hold links, so the check rejects any address in one. **Reels are off** until
  `brand/render-reel.mjs` is ported; the config keeps their settings, commented.
- **Facebook:** its own text in Spanish, 250 to 700 characters, the most conversational of the
  two, with the full link to the post in it (never "link en la bio") and at most one local tag.
  It goes out on the Page with the media the day's Instagram format made: the 4:5 photo or the
  slides as a post with photos.
- **Never:** a price or `$` (the check rejects it), the review panel, a reward for a review, or a
  line that asks only happy customers.
- **One blog post, one social post:** a post is never shared twice, and no two posts open with
  the same line (the check stops both).
- **Off, but still in the config:** tips and myths. Remove `only` from `mix` to get them back on
  the days without a new blog post; the research Routine then tops up `ideas.yaml` again.

| File | What |
|---|---|
| `social.config.yaml` | The channels (Instagram, Facebook), formats, what gets shared, schedule, publishing, review |
| `ideas.yaml` | Tips and myths, kept for when those kinds are turned back on (empty today) |
| `../review/` | The editor, the Spanish reviewer, the adversarial revisions and the approval card |
| `../audience-research.md`, `../feedback.md` | Shared with the blog |

Posts are files in `content/social/<YYYY-MM-DD>-<slug>.md` with an `<!-- instagram es -->` and a
`<!-- facebook es -->` version; their images are JPEGs in `public/social/`, served at
`https://reviewspr.com/social/<file>`. The build's checks are in `scripts/blog/social.mjs`.

## One run

1. Finds the blog post to share, or stops ("nothing to share"). Then checks that the site builds,
   the image renderer works, and nothing is already waiting.
2. Writes the Instagram caption and the Facebook post from the blog post, each natively, checks
   the facts against the post and the product truth, renders the day's Instagram format (the 4:5
   image or the slides) with `brand/render-post.mjs`, and looks at every image.
3. A carousel with words to say (what to tell a customer, a message, a reply) is attacked first:
   two critics try to break it, the writer fixes it, and two new critics attack the fix
   (`../review/adversarial.md`). Then an independent editor reviews both versions, and the Spanish
   reviewer reads them line by line.
4. Opens a pull request (the approval card: both versions, the images, the reviews) and, with
   `approval: none` as today, merges it once the "Checks" GitHub check is green.
5. Once merged, Cloudflare deploys the Worker and the site lists the post in
   `/social/instagram.xml`, `/social/facebook.xml` and `/social/all.xml`, with each item's JSON at
   `/social/items/<guid>.json` (guid `reviewspr-<channel>-<date>`). One Make scenario, **ReviewsPR
   social**, watches `/social/all.xml`, reads that file and posts from it at its next check: a photo
   or a carousel, by the item's format.

If anything fails, nothing goes out, and the report says why.

## Timing

The blog Routine runs Mondays, Wednesdays and Fridays at 6:43 and merges its post once its checks
pass; it's live a couple of minutes later. This Routine runs every weekday at 8:47: a post merged by
then is shared the same day; if not, the next weekday's run picks it up (the 14-day window leaves
room, which also lets the four launch posts go out one a day). Make checks the feed on weekdays at
12:00 and 15:00, so a social post merged before noon is on both accounts at noon.

## The Routine

**ReviewsPR social: share the blog post**. Its prompt and schedule are in `../ROUTINES.md`.

## Before the first run

- [ ] The site is live on Cloudflare (the Worker `reviewspr`), so
      `https://reviewspr.com/social/all.xml`, `/social/instagram.xml` and `/social/facebook.xml`
      answer.
- [ ] Instagram @reviewspr is a professional (business) account linked to the ReviewsPR Facebook
      Page that Salvador admins (Make's Instagram module needs that), and its profile link is
      https://reviewspr.com/blog (`link_in_bio`).
- [ ] Make's one scenario, "ReviewsPR social", watches `/social/all.xml`
      (`.claude/skills/social-publisher/README.md`, section 2), set to start "from now on", and is
      on before the first social post is merged. Make's free plan allows two active scenarios: with
      "Estable social" in the same organization, that's both.
- [ ] Salvador has looked at `social.config.yaml`.
- [ ] One supervised run, then the schedule (`../ROUTINES.md`).

## Changing how posts come out

Anything you tell Claude about a post ("too salesy", "the Spanish sounds translated") becomes a
rule in `../feedback.md`, which every later run and the editor enforce. Hashtags, lengths and
formats are in `social.config.yaml`.
