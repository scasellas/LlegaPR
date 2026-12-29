# Social pipeline: the blog on Instagram and Facebook

Every blog post, shared once it is live: one Instagram post and one Facebook post with the
post's images, with nobody touching anything but the approval. It is the `social-publisher` skill
(`.claude/skills/social-publisher/`) set up for this site, and it shares the blog pipeline's
brand, voice and rules (`../pipeline.config.yaml`), compliance rules included. Everything is in
Puerto Rican Spanish.

- **What gets shared:** blog posts only (`mix.only: [blog]` in `social.config.yaml`). A run looks
  for the newest blog post on `main` (dated within the last 14 days) that no social post links to
  yet. With none, it stops and reports "nothing to share": no install, no build, no post.
- **Every card is a headline and one picture or device:** the idea shown the way it looks in an
  owner's day (the counter with the stand beside the register, the review box open on a phone,
  the listing on the map with «Sin reseñas» under it, a message that never got an answer), drawn
  large and made real with a made-up business. No label above the headline, and never the same
  look twice in a row.
- **Instagram (@reviewspr):** three formats, taken in turn so the feed doesn't look the same
  three times a week (`channels.instagram.formats.rotation`): a **carousel** (4 to 7 slides worth
  saving: the cover, the exact words to say, short lists with their marks, a close), a **photo**
  (one 4:5 card) and a **Reel** (15 to 35 seconds of the same cards in motion, told by a Puerto
  Rican voice from ElevenLabs over a soft soundtrack). The caption ends with "link en la bio"
  (the profile's link is the blog, where the new post is at the top). Captions can't hold links,
  so the check rejects any address in one.
- **Facebook (the Page "Reviewspr"):** its own text, 250 to 700 characters, the more
  conversational of the two, with the full link to the post in it (never "link en la bio") and at
  most one local tag. It goes out on the Page with the media the day's Instagram format made: the
  4:5 photo, the slides as a post with photos, or the Reel. Instagram's "share to Facebook"
  setting doesn't cover posts Make publishes, which is why Facebook has its own version.
- **One blog post, one social post:** a post is never shared twice, and no two posts open with
  the same line.
- **What a post never says:** a price, a promise of stars, rankings or a number of reviews, a
  result or a testimonial, anything in exchange for a review, asking only happy customers, asking
  for Yelp reviews. The list is `compliance.rules` in `../pipeline.config.yaml`; the editor fails
  a post on any one of them.
- **Off, but still in the config:** tips and myths. Remove `only` from `mix` to get them on the
  days without a new blog post (`social.config.yaml` explains); the research Routine then fills
  `ideas.yaml`.

| File | What |
|---|---|
| `social.config.yaml` | The channels, what gets shared, the formats, the Reel's voice, publishing, review |
| `ideas.yaml` | Tips and myths, empty until those kinds are turned on |
| `../review/` | The adversarial revisions, the independent editor, the Spanish reviewer and the approval card |
| `../audience-research.md`, `../feedback.md` | Shared with the blog |

## One run

1. Finds the blog post to share, or stops ("nothing to share"). Then checks that the site builds,
   the image renderer works, and nothing is already waiting for approval.
2. Writes the Instagram caption and the Facebook post from the blog post, each natively, checks
   every claim against the post and the config, renders the square image and the day's Instagram
   format (the 4:5 image, the slides, or the Reel and its poster), and looks at every one.
3. A Reel's script is attacked first: two critics try to break it, the writer fixes it, and two
   new critics attack the fix (`../review/adversarial.md`). Then an independent editor reviews
   both versions, compliance first, and the Spanish reviewer reads them line by line. Then it
   opens a pull request (a preview link, both versions, the images, the reviews) and merges it once
   `Checks` is green (`publish.approval: none`; with `each`, it waits for Salvador to merge).
4. Once merged, the site lists the post in `/social/instagram.xml`, `/social/facebook.xml` and
   `/social/all.xml`, and writes each item's JSON file (`/social/items/<guid>.json`). One Make
   scenario, "ReviewsPR social", watches `/social/all.xml`, reads that file and posts from it at
   its next check: a photo, a carousel or a Reel, by the item's format.

If anything fails, nothing goes out, and the report says why.

## Timing

The blog Routine opens its pull request Mondays, Wednesdays and Fridays at 6:51; the post is live
a few minutes after it merges. This Routine runs every day at 8:30: if the post was
merged by then, it's shared the same day; if not, the next day's run picks it up (the 14-day
window leaves room). Make checks the feed every day at 12:00 and 15:00, so a social post approved
before noon is on both accounts at noon.

## The Routine

**ReviewsPR social: share the blog post**. Its prompt and schedule are in `../ROUTINES.md`.

## Before the first run

- [ ] The site builds from `main` on Cloudflare, so `/social/all.xml`, `/social/instagram.xml`
      and `/social/facebook.xml` exist.
- [ ] Instagram (@reviewspr) is a professional (business) account linked to the Facebook Page
      "Reviewspr", which Salvador admins (Make's Instagram module needs that); both addresses in
      `social.config.yaml` are right; the Instagram profile's link is https://reviewspr.com/blog/
      (`link_in_bio`).
- [ ] Make's one scenario, "ReviewsPR social", watches `/social/all.xml`
      (`.claude/skills/social-publisher/README.md`, section 2), is set to start "from now on",
      and is on before the first social post is merged.
- [ ] The Routine runs in the cloud environment that holds the ElevenLabs key (a network secret
      for api.elevenlabs.io). In any other environment its Reels come out without the voice.
- [ ] Salvador has looked at `social.config.yaml`, and has listened to the voice
      (`channels.instagram.formats.reel.voice`).
- [ ] At least one blog post is merged and live.
- [ ] One supervised run, then the schedule (`../ROUTINES.md`).

## Changing how posts come out

Anything you tell Claude about a post ("too salesy", "the Spanish sounds translated") becomes a
rule in `../feedback.md`, which every later run and the editor enforce. Hashtags, lengths and
formats are in `social.config.yaml`.
