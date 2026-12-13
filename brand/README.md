# brand/

The renderers that turn a social post file into its images and its Reel, in ReviewsPR's look: the
logo, flamboyán, tinta, sal and sol, Bricolage Grotesque with the Instrument Serif turn, and the
logo's tap waves on the ground. Spanish only. Nothing here is for LinkedIn.

| File | What it is |
| --- | --- |
| `render-post.mjs` | A post's images: the square `image`, the 4:5 `image_portrait`, a carousel's `slides` |
| `render-reel.mjs` | A post's Reel (`video`, `poster`) from its `reel:` script; `--check` tries the script without rendering |
| `reel-audio.mjs` | The Reel's soundtrack, synthesized (no samples, nothing to license) |
| `reel-captions.mjs` | Cuts the voice's words into captions and times a list's rows to it |
| `voice.mjs` | The voice: each beat's `say`, spoken by ElevenLabs |
| `card-rules.mjs` | The brand rules checked on every card and voice line |
| `templates/compose.js`, `compose.css` | The cards: layouts, grounds, devices |
| `templates/art.js` | The flat pictures a cover carries |
| `templates/logo.js` | The logo, drawn per ground (from `docs/marca/logo/`) |
| `templates/social-post.html`, `reel.html` | The pages the renderers screenshot |
| `templates/fonts.css`, `fonts/` | The three faces, in the repository so a render works offline (all OFL) |
| `*.test.mjs` | Tests for the captions and the rules (`node --test`) |

## Rendering

```
npm i --no-save playwright ffmpeg-static     # once. Or set CHROME_PATH and FFMPEG_PATH to ones you have
node brand/render-post.mjs content/social/<post>.md
node brand/render-reel.mjs content/social/<post>.md --check     # does the script fit? Nothing is recorded
node brand/render-reel.mjs content/social/<post>.md             # add --no-voice for the soundtrack alone
```

Everything goes to `content/social/images/`. `--out <folder>` sends it elsewhere, for a draft.
`yaml` comes with `npm install` (it is in `package.json`).

Sizes: `image` 1080 × 1080, `image_portrait` and each slide 1080 × 1350, the Reel 1080 × 1920 at
30 fps (H.264, AAC, 8 to 60 s). A file named `.jpg` is saved as a JPEG, the only kind Instagram's
API takes.

The voice is read from `content-pipeline/social/social.config.yaml`
(`channels.instagram.formats.reel.voice`); without that file or that block a Reel has its
soundtrack only. The key is never in the repository: on your computer it is `ELEVENLABS_API_KEY`,
in a cloud session it is the environment's network secret for `api.elevenlabs.io`. With a voice in
the config and no key, the Reel renders with its soundtrack, no voice and no captions, and the
renderer says so.

## A post file's fields

```yaml
image: 2026-12-15-nombre.jpg            # square, from card:
image_portrait: 2026-12-15-nombre-45.jpg  # optional: the same card at 4:5
card: { layout: …, … }
slides: [nombre-1.jpg, nombre-2.jpg]    # optional: a carousel, one card per slide
cards: [{ layout: cover, … }, { … }]
video: nombre.mp4                       # optional: a Reel
poster: nombre.png
reel:
  pace: fast | steady                   # optional
  voice: false                          # optional: this Reel without the voice
  captions: false                       # optional
  beats:                                # 3 to 9 cards; the last one is layout: close
    - { layout: …, …, dur: 4, say: "What the voice says on this card." }
```

Names are lowercase with dashes. `render-reel.mjs` has the rest of a beat's fields in its header.

## What a card can be

Every card: `layout`, `ground`, `title` (the headline) and `title_em` (its turn, in the serif
italic). A headline is two or three lines.

| Layout | Carries | Grounds |
| --- | --- | --- |
| `scene` | `body`, one `device`, optional `sign { text, sub }`, `badge { status, text }`, `fx: ring` | `night` `flamboyan` `sol` `paper` `map` |
| `cover` | one picture: `art { type }` | `night` `flamboyan` `sol` `paper` |
| `message` | `bubble` (the words to say), `time`, `note`, `body` | all, and `chat` to draw it as a chat app's message |
| `rows` | `rows [{ status, text }]`, `body` | all |
| `verdict` | `body`, optional `badge` | all |
| `close` | `body`, `button` ("Link en la bio"), `addr` ("reviewspr.com") | all |
| `tip` | `eyebrow`, `body`, `footer` (plain, on sal; stills only) | none |
| `myth` | `myth`, `reality`, `labels`, `eyebrow`, `footer` (stills only) | none |

Statuses: `good`, `fix`, `missing`, `unknown`.

Devices (`device: { type, … }`):

- `call`: `caller`, `line`, `says`, `says_label`, `key`
- `chat`: `name`, `status`, `messages [{ from: me | them, text, time } | { day }]`
- `notice`: `title`, `text`, `button`
- `reviews`: `title`, `count`, `reviews [{ name, stars, text, time, color, flag { status, text } }]`
- `review`: the box that opens when the stand is tapped. `name`, `sub`, `stars` (0: none chosen), `text` (what is being typed), `placeholder`, `button`
- `place`: `name`, `rating`, `reviews`, `stars`, `category`, `status`, `hours`, `closed`. Leave `rating` out and the line reads `reviews` alone ("Sin reseñas")
- `receipt`: `heading`, `sub`, `rows [{ label, value, status }]`, `total { label, value }`

Pictures (`art: { type }`): `counter` (the counter with the stand by the register), `tap` (a phone
coming up to the stand), `storefront` (the shop under the pin and its listing; `stars`), `review`
(a review being written; `stars`), `empty` (the review box with nothing in it; `title`, `text`),
`checklist` (`done`).

## The rules the cards keep

No price, no invented number or result, no promise of stars, nothing that offers a reward for a
review or asks only happy customers (`docs/marca/voz.md`). A device shows a made-up business, never
a real one, and a `place` shows a rating only when the post is about a rating that is really there.
`card-rules.mjs` stops a render on a price or a long dash, and prints for the editor any words that
read like gating, promised stars or a reward: those are right only on a card that quotes them as
what not to say. It catches the obvious slips. The editor still reads every card.

## Adding to it

A device: `DEVICES` in `compose.js`, its styles in `compose.css`. A picture: `ART` and `BOX` in
`art.js`, drawn from the ground's palette so it works on all four cover grounds. Then add it here.
