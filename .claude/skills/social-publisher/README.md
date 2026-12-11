# Social Publisher: setup guide (for you)

How it works: a scheduled Claude session writes the day's post, a version for Instagram (a
carousel or a photo, in turn) and one for Facebook, with their images, checks and reviews it, and
(with `approval: none`, as today) merges it itself once the checks are green. Your website then
publishes each version in a feed (`/social/all.xml`, `/social/instagram.xml`,
`/social/facebook.xml`) and lists each item's media as JSON (`/social/items/<guid>.json`). An
automation service watches the feed and posts each new item to the right account. You connect your
accounts to the automation once, there. Claude never gets your logins, and nothing touches your
accounts except that service.

In this repository (ReviewsPR) the runs share blog posts only, in Spanish, on Instagram and
Facebook (`content-pipeline/social/README.md`). There is no LinkedIn. Reels are off until
`brand/render-reel.mjs` is ported (section 5 is kept for then).

App and website menus change often. If a button below doesn't match what you see, look for the
nearest equivalent.

## 1. Checklist

| # | Thing | Who | Once |
|---|---|---|---|
| 1 | The website is live on Cloudflare (the Worker `reviewspr`, deployed from `main` by Workers Builds; the feeds live there) | You | Yes |
| 2 | Instagram @reviewspr is a **professional (business) account linked to the ReviewsPR Facebook Page** you admin (Instagram app: Settings → Account type and tools; then link it from the Facebook Page's settings). Make's Instagram module only works with one | You | Yes |
| 3 | The Instagram profile's website link: https://reviewspr.com/blog (captions can't hold links, and the new post is at the top of the blog) | You | Yes |
| 4 | Make connected to the two accounts, and the one scenario on (section 2) | You, with these steps | Yes |
| 5 | The Claude Routine **ReviewsPR social: share the blog post** (`content-pipeline/ROUTINES.md`), with the repository `scasellas/LlegaPR` selected in its settings (Edit, Advanced settings, Repository); without it a run stops in seconds | You, one field | Yes |
| 6 | One supervised run | Both | Yes |

You must be an admin of the Facebook Page, which is also the Page the Instagram account is linked
to. Instagram's own "share to Facebook" setting only covers posts made in the Instagram app, not
the ones Make publishes, so Facebook is a channel with its own text and its own route.

## 2. Make (recommended)

One scenario in your Make account, **ReviewsPR social**, posts to both channels. It watches the
feed with every channel's items, `https://reviewspr.com/social/all.xml`. Claude can build it
through the Make connector (below).

Make's free plan allows two active scenarios. If the same Make organization already runs
"Estable social", "ReviewsPR social" is the second; a third active scenario needs a paid plan or
another organization.

1. RSS → Watch RSS feed items: `https://reviewspr.com/social/all.xml`, two items a run
   (a day's post is one item per channel).
2. HTTP → Make a request: GET the item's **Source: URL** (its JSON file), with "Parse response" on.
3. A **Router** on the JSON's `channel` and `format`, one route per posting step:
   - `instagram`, `photo`: Instagram for Business → Create a Photo Post: image URL =
     `publish.image_url`, caption = `publish.text`.
   - `instagram`, `carousel`: Instagram for Business → Create a Carousel Post: files =
     `publish.images`, mapped as a whole (each entry is already a slide the way the module takes
     one); caption = `publish.text`.
   - `facebook`, `photo` or `carousel`: Facebook Pages → Create a Post with Photos: the ReviewsPR
     Page, photos = `publish.photos`, mapped as a whole (one photo, or the slides in order), post
     caption = `publish.text`.
   - Later, when Reels are on: `instagram`, `reel` (Instagram for Business → Create a Reel Post,
     video URL = `publish.video_url`, caption = `publish.text`, share to feed on) and `facebook`,
     `reel` (Facebook Pages → Publish a Reel, upload method "URL", URL = `publish.video_url`,
     description = `publish.text`). Not needed until then.
4. Every posting step has a **Retry** error handler with automatic retries off, and the scenario
   stores incomplete executions. So when one channel refuses a post, the other still goes out, the
   run ends with a warning, and the failed post waits under the scenario's **Incomplete
   executions** tab for you to look at. Without the handler, one failure would stop the run and
   the next run would post the day's other channel a second time.

A Facebook post has its own text, with the link in it, and goes out with the media the day's
Instagram format made. A post without a version for a channel has no item for it.

The per-channel feeds (`/social/instagram.xml`, `/social/facebook.xml`) are published too, with
the same items. Don't build a scenario on them beside "ReviewsPR social": that channel would post
twice.

Why the scenario posts from `publish` and not from the feed's own fields:

- **Instagram takes JPEG images only**, fetched from a public address. The pipeline renders
  Instagram's images as `.jpg` and the site serves them; the build stops on a PNG headed there.
- **A carousel is a list**, and `publish.images` is that list in the module's own shape, so the
  scenario needs no extra steps to build it. `publish.photos` is the same idea for Facebook.

**Schedule:** weekdays at 12:00 and 15:00 Puerto Rico time, after the Claude Routine at 8:47.
Make runs on the clock of your Make organization (Organization settings, Time zone). While that
is New York, the checks are an hour earlier in Puerto Rico from March to November. Two checks a
day, plus two or three operations for each item posted, stay well under the free plan's 1,000
operations a month (shared with any other scenario in the organization). Every run and any error
shows in the scenario's **History**.

**Where a scenario starts:** right-click its RSS module, "Choose where to start". "From now on"
skips whatever is already in the feed; "All" posts what is there, one item per run.

### Having Claude build the scenario (the Make connector)

1. In Claude, add the **Make** connector (claude.ai, Settings, Connectors) and sign in to Make.
2. In a Claude Code session on this repository, say: "Build the Make scenario from section 2
   of `.claude/skills/social-publisher/README.md`. Leave it off and post nothing until I say so."
3. Claude sends you one Make link to sign in to **Facebook** (as an admin of the ReviewsPR Page,
   which the Instagram account @reviewspr is linked to; tick that Page and the Instagram account,
   and allow posting to the Page). That sign-in is yours: Claude never sees a password or a token.
4. Claude builds the scenario switched off, looking up each module's real name and fields in
   Make first, and shows you what it built.
5. When the first social post is merged, tell Claude to turn the scenario on, or flip its switch
   in Make. The first run is done with you watching.

What a feed item gives Make: the RSS item's **Source: URL** is the post's JSON file,
`/social/items/<guid>.json`, with a GUID like `reviewspr-instagram-2026-12-14`. In it: `format`
(`photo` or `carousel`; `reel` once Reels are on), `text`, `alt`, `link`, `media` (each file's
`url` and `type`, in order), `poster` (a Reel's cover image, or null), and `publish`: `text`,
`image_url`, `images`, `photos` (Facebook's) and `video_url`, ready for the posting step.

## 3. Zapier (alternative)

One Zap per channel: RSS by Zapier → New item in feed (the channel's feed), then Instagram for
Business → publish photo, or Facebook Pages → create post, mapping the item's **Description** as
the text and its enclosure URL as the image. Check your plan allows the Zaps and polling you need.

## 4. The routine and approving posts

The Routine starts a fresh cloud session every weekday at 8:47 Puerto Rico time. It shares the
newest blog post that has no social post yet: an Instagram post that is a carousel or a photo in
turn, and a Facebook post with the link. Days with nothing new to share do nothing. It needs
permission to push branches, open pull requests and merge them in the repository. No connectors
are needed.

Each post arrives as a pull request on GitHub (a notification on your phone): both versions, the
images (a carousel's slides in order), and the editor's and the Spanish reviewer's results. With
`approval: none` (today) the run merges it itself once "Checks" is green; with `approval: each`,
**merge it to publish** and **close it to reject**. Either way, a comment saying what was wrong
becomes a rule for every later post (`content-pipeline/feedback.md`).

## 5. The Reel's voice (ElevenLabs; off until Reels are ported)

Not in use. When `brand/render-reel.mjs` is ported and `reel` goes back into
`channels.instagram.formats.rotation`, Reels can be told by a voice from an ElevenLabs account:

- **The key** is saved once as a network secret for `api.elevenlabs.io` on the cloud environment
  the Routine runs in (the environment's settings, Network secrets). It is never in the repository
  or in a prompt, and Claude never sees it.
- **The voice:** the commented `voice:` block in `content-pipeline/social/social.config.yaml`
  (`channels.instagram.formats.reel`). Uncomment it and set the voice's ID.
- **What it uses:** about 400 characters a Reel.
- **Off:** leave the block commented, or put `voice: false` under a post's `reel:`.

Reels would go to TikTok by hand from the approved MP4: Make has no step that uploads a video to a
TikTok account.

## 6. When something doesn't post

| What you see | Likely cause | Fix |
|---|---|---|
| No new post, and the report says a check failed | The post broke a rule | Nothing went out; the next run tries again |
| No new post, and the report says "nothing to share" | The blog post isn't merged yet, or every recent post is already shared | The next weekday's run shares it once it's merged |
| A pull request is open | It's waiting for its checks, or for your approval if `approval: each` | Look at its checks; merge it or close it |
| The feed has the post, the account doesn't | The automation | Make: open the scenario's History. Usually the account needs reconnecting (it expires, or admins changed). Reconnect it in Make's Connections |
| Instagram fails, Facebook works | Not a business account linked to the Facebook Page, the image address isn't reachable, or an image isn't a JPEG | Checklist item 2; open the item's JSON and its media URLs in a browser; Instagram's images end in `.jpg` |
| Facebook fails, Instagram works | The Facebook connection can't post to the Page, or the post has no Facebook version | Reconnect Facebook in Make's Connections with the Page ticked and posting allowed; a post with no `<!-- facebook es -->` section isn't in the Facebook feed at all |
| Photos post, carousels don't | The router's filter, or the module's mapping | Check the route's filter (`format` equals `carousel`) and that the carousel module's files are mapped to `publish.images` |
| A post went out twice on one channel | A second scenario watches a per-channel feed | Turn it off; only "ReviewsPR social" stays on |
| One channel is missing, the other posted | That channel refused the post | Open the scenario's Incomplete executions tab: the error is there. Fix the cause (usually the connection) and run it again from that tab |
| Something old got posted | The feed watch started from "All" | Right-click the RSS module, "Choose where to start", "From now on"; delete the extra post. Each run posts one item at most |

## Changing a post that's already up

Edit or delete it on the platform directly. Changing or renaming the file afterwards doesn't update
anything: each feed item's id is its channel and date, so the automation never posts a day twice.
