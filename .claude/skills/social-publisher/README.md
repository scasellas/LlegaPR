# Social Publisher: setup guide (for you)

How it works: a scheduled Claude session writes the day's post, a version for Instagram (a
carousel, a photo or a Reel, in turn) and one for Facebook, with their images, and sends it to
you for approval. When you approve it, reviewspr.com publishes each version in a feed
(`/social/instagram.xml`, `/social/facebook.xml`, and both together in `/social/all.xml`) and
lists each item's media as JSON (`/social/items/<guid>.json`). An automation service, Make,
watches that feed and posts each new item to the right account. You connect your accounts to Make
once, there. Claude never gets your logins, and nothing touches your accounts except Make.

The runs share blog posts only (`content-pipeline/social/README.md`), in Puerto Rican Spanish.

App and website menus change often. If a button below doesn't match what you see, look for the
nearest equivalent.

## 1. Checklist

| # | Thing | Who | Once |
|---|---|---|---|
| 1 | The site builds from GitHub on Cloudflare (the feeds live there): `.claude/skills/daily-article-publisher/README.md`, section 1 | You | Yes |
| 2 | Instagram (@reviewspr) is a **professional (business) account linked to the Facebook Page "Reviewspr"**, which you admin (Instagram app: Settings → Account type and tools; then link it from the Page's settings). Make's Instagram module only works with one | You | Yes |
| 3 | The Instagram profile's website link: https://reviewspr.com/blog/ (captions can't hold links, and the new post is at the top of the blog) | You | Yes |
| 4 | Make connected to both accounts, and the one scenario on (section 2) | You, with these steps | Yes |
| 5 | The Claude Routine (`content-pipeline/ROUTINES.md`), every day at 8:30, in the cloud environment that holds the ElevenLabs key. It needs the repository selected in its settings (Edit, Advanced settings, Repository); without it a run stops in seconds | You | Yes |
| 6 | One supervised run | Both | Yes |

Instagram's own "share to Facebook" setting only covers posts made in the Instagram app, not the
ones Make publishes, so Facebook is a channel of its own with its own text.

## 2. Make

One scenario in your Make account, **ReviewsPR social**, posts to both channels. It watches the
feed that carries every channel's items, `https://reviewspr.com/social/all.xml`. Claude can build
it through the Make connector (below).

1. RSS → Watch RSS feed items: `https://reviewspr.com/social/all.xml`, two items a run (a day's
   post is one item per channel).
2. HTTP → Make a request: GET the item's **Source: URL** (its JSON file), with "Parse response" on.
3. A **Router** on the JSON's `channel` and `format`, one route per posting step:
   - `instagram`, `photo`: Instagram for Business → Create a Photo Post: image URL =
     `publish.image_url`, caption = `publish.text`.
   - `instagram`, `carousel`: Instagram for Business → Create a Carousel Post: files =
     `publish.images`, mapped as a whole (each entry is already a slide the way the module takes
     one); caption = `publish.text`.
   - `instagram`, `reel`: Instagram for Business → Create a Reel Post: video URL =
     `publish.video_url`, caption = `publish.text`, share to feed on. Its cover is the video's
     first frame, which already shows the headline; you can pick another frame in the Instagram
     app afterwards.
   - `facebook`, `photo` or `carousel`: Facebook Pages → Create a Post with Photos: the Reviewspr
     Page, photos = `publish.photos`, mapped as a whole (one photo, or the slides in order), post
     caption = `publish.text`.
   - `facebook`, `reel`: Facebook Pages → Publish a Reel: upload method "URL", URL =
     `publish.video_url`, description = `publish.text`.
4. Every posting step has a **Retry** error handler with automatic retries off, and the scenario
   stores incomplete executions. So when one channel refuses a post, the other still goes out,
   the run ends with a warning, and the failed post waits under the scenario's **Incomplete
   executions** tab for you to look at. Without the handler, one failure would stop the run and
   the next run would post the day's other channel a second time.

A Facebook post has its own text, with the link in it, and goes out with the media the day's
Instagram format made. A post without a version for a channel has no item for it.

The per-channel feeds (`/social/instagram.xml`, `/social/facebook.xml`) are published too, with
the same items. Don't build scenarios on them beside "ReviewsPR social": a channel scenario and
"ReviewsPR social" both on would post that channel twice.

Why the scenario posts from `publish` and not from the feed's own fields:

- **Instagram takes JPEG images only**, fetched from a public address. The pipeline renders
  Instagram's images as `.jpg` and the site serves them; the build stops on a PNG headed there.
- **A carousel is a list**, and `publish.images` is that list in the module's own shape, so the
  scenario needs no extra steps to build it. `publish.photos` is the same idea for Facebook.

**Schedule:** every day at 12:00 and 15:00 Puerto Rico time, after the Claude Routine at 8:30.
Make runs on the clock of your Make organization (Organization settings, Time zone). If that is
New York, the checks are an hour earlier in Puerto Rico from March to November; set it to Puerto
Rico (America/Puerto_Rico) to avoid that. Two checks a day, plus two or three operations for each
item posted, stay well inside the free plan's monthly operations. Every run and any error shows
in the scenario's **History**.

**Where the scenario starts:** right-click its RSS module, "Choose where to start". "From now on"
skips whatever is already in the feed; "All" posts what is there, one item per run.

### Having Claude build the scenario (the Make connector)

1. In Claude, add the **Make** connector (claude.ai, Settings, Connectors) and sign in to Make.
2. In a Claude Code session on this repository, say: "Build the Make scenario from section 2
   of `.claude/skills/social-publisher/README.md`. Leave it off and post nothing until I say so."
3. Claude sends you one Make link to sign in to **Facebook** as an admin of the Reviewspr Page,
   which the Instagram account is linked to; tick that Page and the Instagram account, and allow
   posting to the Page. That sign-in is yours: Claude never sees a password or a token.
4. Claude builds the scenario switched off, looking up each module's real name and fields in
   Make first, and shows you what it built.
5. When the first social post is approved (its pull request merged), tell Claude to turn the
   scenario on, or flip its switch in Make. The first run is done with you watching.

What a feed item gives Make: the RSS item's **Source: URL** is the post's JSON file,
`/social/items/<guid>.json`, with a GUID like `reviewspr-instagram-2026-12-15`. In it: `channel`,
`format` (`photo`, `carousel`, `reel`), `text`, `alt`, `link`, `media` (each file's `url` and
`type`, in order), `poster` (a Reel's cover image, or null), and `publish`: `text`, `image_url`,
`images`, `photos` (Facebook's) and `video_url`, ready for the posting step.

## 3. The routine and approving posts

The Routine starts a fresh cloud session every day at 8:30 Puerto Rico time. It shares the
newest blog post that has no social post yet: an Instagram post that is a carousel, a photo or a
Reel in turn, and a Facebook post. Days with nothing new to share do nothing. It needs permission
to push branches and open pull requests in the repository. No connectors are needed.

Each post arrives as a pull request on GitHub (a notification on your phone): a link to a preview
page that shows both versions as they will look, then both texts, the images (a carousel's slides
in order; a Reel's poster and stills, with the video on the preview), and the editor's and the
Spanish reviewer's results. **Merge it to publish** on both channels. **Close it to reject**; a
comment saying why becomes a rule for every later post.

Since 2026-12-29 the Routine merges its own pull request once the checks pass, so nothing waits for
you; the merge instructions above apply only with `approval: each`
(`content-pipeline/ROUTINES.md`, "Switching to automatic merging").

## 4. The Reel's voice (ElevenLabs)

Reels are told by a voice from your ElevenLabs account: **Danny**, a Puerto Rican voice from
ElevenLabs' voice library, added to your voices. The routine writes what he says, one line per
card, and the script is attacked by two critics and rewritten at least twice before it's
recorded. The whole script is read as one take, so it sounds like one person talking, not five
clips. You hear it in the video on the approval card's preview.

- **The key** is saved once as a network secret for `api.elevenlabs.io` on the cloud environment
  the Routine runs in (the environment's settings, Network secrets). It is never in the repository
  or in a prompt, and Claude never sees it. To render a Reel on your own computer, set
  `ELEVENLABS_API_KEY` first.
- **Another voice:** in ElevenLabs, add a voice to your voices (or clone your own: Voices, Add a
  voice, Instant Voice Clone, with a minute or two of clean recording), copy its ID, and put it in
  `content-pipeline/social/social.config.yaml` under `channels.instagram.formats.reel.voice`.
- **What it uses:** about 400 characters a Reel. One Reel a week is under 2,000 a month.
- **A newer model:** when ElevenLabs releases one, change `model` in that same block. The models
  your account can use are listed in ElevenLabs under Models.
- **Off:** remove that `voice:` block (all Reels), or put `voice: false` under a post's `reel:`.
- **Captions:** the voice's words appear on screen a few at a time. To turn them off, set
  `captions: false` beside the `voice:` block.
- **How lively the cut is:** `pace: fast` beside the `voice:` block gives the moving camera and
  the quicker changes. Change it to `pace: steady` for a calmer cut.

## 5. When something doesn't post

| What you see | Likely cause | Fix |
|---|---|---|
| No new post, and the report says a check failed | The post broke a rule | Nothing went out; the next run tries again |
| No new post, and the report says "nothing to share" | The blog post isn't merged yet, or every recent post is already shared | Merge the blog pull request; the next day's run shares it |
| A pull request is open | It's waiting for your approval | Merge it, or close it |
| The pull request is merged, the feed doesn't have the post | The Cloudflare build of `main` failed or isn't connected | Open the commit's `Workers Builds: reviewspr` check → Details → Rerun |
| The feed has the post, the account doesn't | The automation | Make: open the scenario's History. Usually the account needs reconnecting (it expires, or admins changed). Reconnect it in Make's Connections |
| Instagram fails, Facebook works | Not a business account linked to the Facebook Page, the image address isn't reachable, or an image isn't a JPEG | Checklist item 2; open the item's JSON and its media URLs in a browser; Instagram's images end in `.jpg` |
| Facebook fails, Instagram works | The Facebook connection can't post to the Page, or the post has no Facebook version | Reconnect Facebook in Make's Connections with the Page ticked and posting allowed; a post with no `<!-- facebook es -->` section isn't in the Facebook feed at all |
| A Reel has no voice | The key isn't in the Routine's environment, or the month's characters ran out; the approval card says which | Add the network secret for api.elevenlabs.io to that environment, or wait for the quota to reset; the next Reel has its voice again |
| Photos post, carousels or Reels don't | The router's filter, or the module's mapping | Check the route's filter (`format` equals `carousel` / `reel`), that the carousel module's files are mapped to `publish.images`, and the Reel module's video URL to `publish.video_url` |
| A post went out twice on one channel | A second scenario is on beside "ReviewsPR social" | Turn the other one off |
| One channel is missing, the other posted | That channel refused the post | Open the scenario's Incomplete executions tab: the error is there. Fix the cause (usually the connection) and run it again from that tab |
| Something old got posted | The feed watch started from "All" | Right-click the RSS module, "Choose where to start", "From now on"; delete the extra post. Each run posts one item at most |

## Changing a post that's already up

Edit or delete it on the platform directly. Changing or renaming the file afterwards doesn't update
anything: each feed item's id is its channel and date, so the automation never posts a day twice.
