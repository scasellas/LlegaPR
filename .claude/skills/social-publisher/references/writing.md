# Writing the day's post, for each channel

The reader owns a small business in Puerto Rico and is scrolling on a phone between customers.
They see the first line or two, the image, and "más". Each version earns the tap with its first
line and repays it with something they can use today. One idea, the same facts, a version written
natively for Instagram and one for Facebook, both in Puerto Rican Spanish with tú.

## Start from the reader

Before writing, read the top of `content-pipeline/audience-research.md` ("New this round"; while
the file is still the starter, its "Pain points"): use the owners' own way of saying it for the
hook, and answer the question the blog post came from. A post that sounds like something an owner
said this month beats a polished generic one. Phrases there that are in English are for
understanding, never to translate into a hook.

## What a post never says (`cfg.compliance.rules`; each one stops the post)

These hold for captions, cards, slides, a Reel's voice lines and alt text alike. The build
rejects some of them (a `$` amount, a few hollow words); the rest are yours, and the editor's.

- **No price.** No dollar amount, no "barato", "económico", "por menos de". The words are «un
  solo pago» and «sin mensualidad». The price shows only at checkout.
- **No promised result.** Never stars, a star average, a number of reviews, a ranking, a place on
  Google Maps, more customers or sales, said or implied: not «sube tus estrellas», «llénate de
  reseñas», «aparece primero», «más clientes». The honest verb is *pedir*: the stand asks; what
  the customer writes is theirs.
- **No results or testimonials.** There are no customer results yet. No "nuestros clientes", no
  before and after, no count of businesses, no quote from a buyer. A business on a card is made
  up and reads as an example.
- **Nothing in exchange for a review.** Never a discount, gift, raffle, free item or staff bonus,
  except to say Google doesn't allow it when that is the post's subject.
- **The same ask for everyone.** Never «si te gustó», «si quedaste contento», «tus clientes
  felices / satisfechos / contentos» as the ones to ask, and never sending an unhappy customer
  somewhere else instead. A line for the counter is «¿Nos dejas tu reseña? Es aquí mismo.»
- **Never ask for Yelp reviews**, and don't tag or name Yelp in a caption.
- **No statistic** unless the blog post carries it with its source; then say whose it is.
- **The guarantee only in its words** (`cfg.brand.guarantee.short`), never «garantizado».
- **The stand:** never that its printed text is in Spanish, never that it's made in Puerto Rico,
  never "pídelo hoy" or a delivery time.
- **Stars on a card** are a drawing of Google's screen (the five a customer picks from, a row in
  a made-up listing), never a score the reader is told they'll get. A review box is drawn with no
  stars chosen yet (`stars: 0`) unless the post is about a specific kind of review. No rating
  number as a result, no "before 3.9, after 4.8".

## Every version

- **First line: the hook, alone on its line** (under the channel's limit below). A plain
  statement or a real question the reader has. Not a teaser, not the brand's name.
- **Short paragraphs**, one idea each, a blank line between them.
- **Plain text only.** No Markdown, no headings; at most a simple "•" list of four lines.
- **Close on the next step**, in the voice's words (read the rest on the blog), without pressure.
- **Hashtags last**, on their own line, from `cfg.channels.<c>.hashtags.es` plus at most one or
  two on the topic.
- No long dashes, no ellipses, at most one exclamation mark, «comillas latinas» for words people
  say, sentence case. «Reseñas», never "reviews", except in the name ReviewsPR.

Never: engagement bait («comenta SÍ», «etiqueta a», «dale like si»), fake urgency, invented
numbers, tagging people or companies, naming competitors.

## Per channel

**Instagram** (`cfg.channels.instagram`): the image does the work; the caption backs it up.
200-600 characters, first line under 125. No links in the caption (they aren't clickable, and
the check rejects any https:// address): end with "link en la bio" (the profile's link is
`cfg.channels.instagram.link_in_bio`; the address may be named as plain text, like
reviewspr.com/blog). 3-6 hashtags in all, on the last line. The image carries the headline, so
the caption's first line shouldn't just repeat it.

**Facebook** (`cfg.channels.facebook`): local owners, often on their phone after closing; the
most conversational of the two. 250-700 characters, first line under 140: the hook, the one
useful point, the link. One emoji that carries meaning is fine; no hashtags, or one local tag.
The link is the blog post's full address (`https://reviewspr.com/blog/<slug>/`), on its own last
line (or the line before the tag); the build stops a blog share without it. It goes out with the
media Instagram gets (a photo, the slides or the Reel), and the image carries the headline, so
the first line shouldn't just repeat it. The text never says "link en la bio": the link is right
there.

## The blog share

A new blog post, retold for each channel, not an ad for it. Hook: the moment the post is about,
as the owner lives it («Tu cliente te dice que todo estuvo buenísimo. Y se va.»), never the
topic («Hablemos de reseñas») and never the post's title. Middle: the single most useful point
from the post, stated in full, so it's worth reading even without clicking. Then where the rest
is: on Facebook the post's address; on Instagram «La guía completa está en el blog: link en la
bio.» (the bio link opens the blog with the new post at the top).

The stand is not the subject of a share. It may appear in one closing sentence only when the
blog post's own closing mentions it, saying what it does (it asks every customer, at the
counter), never what the owner will get. Most shares don't mention it at all: the logo is on the
card.

Card: a `cover` or a `scene` (see "The card"): the hook as the headline and the one picture or
device that shows it. Never «Nuevo en el blog» or any label: nobody stops for a category.

## Instagram formats (`cfg.channels.instagram.formats`)

Blog shares rotate through three formats, so the feed doesn't look the same three times a week.
Whatever the format, the caption stays under the limits above and ends with "link en la bio".
Every card, slide and beat is built the same way: see "The card" below.

**photo**: one card at 4:5, a `cover` (the headline and a picture) or a `scene` (the headline and a
device), and a caption that carries the one useful point in full.

**carousel**: 4 to 7 slides (1080 × 1350) worth saving. `cards:` in order: the cover (a `cover` or
a `scene`: the hook, and the picture or the device), then one slide per point, each in the layout
that fits it: `message` (the exact words to say or send, as the bubble they'd go in), `rows` (a
short list, each row with its mark), or `verdict` (one finding, with a status badge above it),
and last a `close` (what to do next; its button says "Link en la bio"). Every slide stands alone,
because people land mid-carousel. The caption is short: the hook, one line on what the slides
hold, «Desliza.», then "link en la bio" and the hashtags. It never repeats the slides.

**reel**: 15 to 35 seconds of the same cards in motion, with a voice over a synthesized
soundtrack, cut for a feed that moves fast. `reel.beats:` in order: the hook (`scene`: the
headline and the device, both on screen from the first frame), then two to four beats of `rows`,
`verdict` or `message`, and last a `close`. Give the turn its own beat: a `verdict` with a title
of one or two words («Pídela.») fills the screen. `dur` per beat: about 4.5 s for the hook, 5 s
for three rows, 3 to 3.5 s for a verdict or the close; a beat with a voice line lasts at least as
long as the line. The caption is short: the hook, one or two lines, "link en la bio", hashtags.

What the renderer does with a script, so write for it (`brand/render-reel.mjs`; its header lists the
fields):
- **Captions follow the voice**, a few words at a time, the word being said marked in the
  brand's accent colour. They come from the `say` lines, so every word there is read on screen
  too: spell it right, and keep each word short enough to fit (a long compound or an address
  won't).
- **A list's rows land as the voice reaches them**: each row on the sentence of the line that
  names it (the one that shares its words). So a `rows` beat's line has a sentence per row, in
  the rows' order, using the row's own words; it can open with one more sentence that sets the
  scene. A chat's messages follow the same rule. The close's button jumps when the voice names
  it.
- **The camera goes to what the voice is on**: in close on each message of a chat as it is
  quoted, onto each row as it is named, in on the line under a `verdict`, then back out. So put
  what matters in those places: the message that stings last, the row worth reading, a `body`
  under the verdict that says the concrete thing.
- **Two or three short sentences per beat** cut better than one long one. `pace: steady` (in the
  config, or under a post's `reel:`) gives a calmer cut.
- **The captions need the band under the card**: a rows beat holds three rows of one line or two
  of three; a device shows two or three short lines. The renderer stops if something sits under
  the captions or leaves the safe zone.

**The voice** (`say:` on each beat): what a person says while that card is up, spoken by
ElevenLabs in the voice set in `cfg.channels.instagram.formats.reel.voice`. The cards have to work
alone, because most Reels start muted; the voice is for everyone who turns the sound on. The card
shows, the voice tells: it doesn't read the card word for word, and it never says anything the
blog post doesn't.
- Written for the ear, in Puerto Rican Spanish with tú: short sentences, the words an owner uses
  out loud. Read each line aloud once; rewrite anything you stumble on.
- The first line is the hook, said in under five seconds: about 12 words on this voice, fewer
  when it quotes a question. The renderer times it and stops when it runs over, so count before
  you render. The last line says where the rest is
  («La guía completa está en el blog. El link, en la bio.»).
- One line per beat, 8 to 22 words, and 60 to 80 words in all: at the voice's `words_per_second`
  that is 25 to 30 seconds. A list beat's line names the rows in the order they appear.
- Numbers and symbols as words («catorce días»); no «», %, / or abbreviations. Names the voice
  knows (Google, Maps, WhatsApp) as they are. «ReviewsPR» is hard to say: leave the name to the
  logo on the close, and let the voice say «el blog» or «el stand».
- The voice reads the whole script as one take, so its tone carries from line to line; write the
  lines so they follow one another when heard in a row.
- Every line is also the captions: no word in it that shouldn't be read on screen.
- Every line passes "What a post never says". A spoken promise is still a promise.
- A render spends the account's characters for the whole script, so settle it before rendering; a
  re-render of an unchanged script is free (it's cached).
- A script isn't done when it's written. It goes through adversarial revisions
  (`content-pipeline/review/adversarial.md`): expect to rewrite the hook and cut a line.

## Other kinds (off while `cfg.mix.only` is `[blog]`)

**tip**: one thing about asking for or answering Google reviews that the owner can do this week
with nothing bought. Hook states the problem in the owner's words. Middle: why it matters, then
the single most important step. End: the link to the blog post that goes one step further
(`blog:<file>` in the idea), or to the home page when none does.

**myth**: a belief owners really hold (from `audience-research.md`), answered calmly: «Si doy un
descuento por la reseña, todos ganan.» Hook quotes the belief as owners say it. Middle: why it
sounds right, what Google's rule actually is (as the linked blog post states it), what to do
instead. No mocking the belief.

Both use the same cards as a blog share and obey the same rules. Kinds the build also accepts
(`launch`, `work`) are not used: there is no launch post and there are no customer projects to
show.

## Language

One language: Puerto Rican Spanish with tú (celular, counter, caja, reseña, negocio, enlace or
link). Written, never translated: think each line the way an owner here says it across the
counter. `content-pipeline/feedback.md` has the phrases Salvador has already thrown out.

## The card: a headline and one picture or device

A card is not a title on a colored square. It is one idea, shown the way it looks in an owner's
day: the counter with the customer walking out, the review box open on a phone, the listing on
the map with nothing under it. The reader recognizes the scene before reading a word; that is
what stops the thumb. Fields: `brand/templates/compose.js` (cards, devices) and
`brand/templates/art.js` (pictures), in the comment above each one. Those files are the
authority on names: if a name below isn't in them, use what they have and say so in the report.
The square `card:`, a carousel's `cards:` and a Reel's `beats:` all use the same fields.

**The headline** (`title`, then its turn, `title_em`) is the subject itself, in two or three
lines, the way an owner would say it: «Todos dicen que les encantó.» / «Nadie lo escribe.» It is
never the blog post's title, a question to the void («¿Sabías que…?») or a label. No kicker or
eyebrow above it, ever. The renderer makes it as big as fits. Write `\n` in `title` to choose
where a line ends.

**One picture, on a cover** (`layout: cover`, `art: { type, … }`): the headline, its turn
smaller under it, and one flat illustration of the subject in the brand's colours. It is the
first choice for a photo post and for a carousel's cover; take a `scene` instead when the point
is the exact thing on the screen (the words of a message, what a review says).

| Picture | Shows | Reach for it when the post is about |
|---|---|---|
| `counter` | the counter where they pay, with the stand beside the register | the moment to ask, where to ask, the staff |
| `tap` | a phone coming up to the stand | how asking can be one step, the QR and the chip |
| `storefront` | the shop under the map pin, beside its listing (`stars`: how many of the listing's five are drawn full) | being found, what a customer sees on the map |
| `review` | a review being written (`stars`: how many are filled; `0`, none chosen yet, is the default to use) | writing a review, what the customer sees |
| `empty` | the review box with nothing in it yet (`title`, `text`) | few or no reviews, reviews that vanish |
| `checklist` | a checklist and a date (`done`: boxes ticked, 0 to 4) | steps, what to have ready, rules to follow |

A cover's headline is a statement or a question in two or three lines, and its turn is what the
reader gets («Pídela antes de que salga por la puerta.»). Its `ground` is `night`, `flamboyan`,
`sol` or `paper`. No other company's logo in a picture. If no picture fits the post, use a
`scene`, and say in the report which picture was missing so it can be drawn.

**Or one device, chosen for this idea** (`layout: scene`, `device: { type, … }`):

| Device | Shows | Reach for it when the post is about |
|---|---|---|
| `chat` | a message thread, the owner's words and the customer's; a `{ day: "lunes" }` entry labels the day between messages, when time passing is the point | asking by message, the customer who said yes and forgot |
| `review` | the review box that opens for the business (`name`, `stars`, `text` being typed or the placeholder, `button`) | what opens when a customer taps or scans, how short a review can be |
| `reviews` | the reviews a customer reads (`title`, `count`, `reviews: [{ name, stars, text, time, flag }]`) | answering reviews, a bad review, a fake one (a `flag` marks it) |
| `place` | the listing on the map: name, category, open or closed, and its reviews line (without `rating` it reads `reviews` alone, like «Sin reseñas») | what a stranger sees before coming in |
| `notice` | a notice that takes over the screen, with its button | a review removed, a warning from a platform |
| `call` | a call coming in and what the recording says | calls that sell "reseñas" or offer to remove one |
| `receipt` | a slip of paper, rows with a value or a status | the receipt as a place to ask; a list of what's allowed (never a price on it) |

Over a device: `sign: { text, sub }` hangs the door's sign on it; `badge: { status, text }` stamps
a verdict on it. If no device fits, lead with a `verdict` and say so in the report, so a device
can be added; don't force the wrong one.

**Make it real, and made up.** A device is drawn like the real thing, with believable invented
details: a business that doesn't exist («Café La Central», Caguas), a first name and an initial
for a reviewer, a 555 number. Never a real business, person or review; no platform logos. An
invented review on a card is about the invented business (the coffee, the haircut), never about
ReviewsPR or the stand, and never there to show what the reader will get. A `place` without
`rating`, or with a modest one, is the honest picture; don't draw a "before" and "after".

**Status is a mark and a word** (`good`, `fix`, `missing`, `unknown`): on a badge, on a row, on a
line of a slip. Color is the third signal, never the only one. For a rules post: `good` on what
Google allows, `missing` on what it doesn't.

**The other layouts** (a carousel's inner slides, a Reel's beats): `message` (`bubble`: the exact
words, in a bubble in the brand's colours; `ground: chat` only when those words are sent in a chat
app, like a message to a customer after the visit. A reply to a review, a line said at the
counter or a sign is not a chat message: it goes on `paper`), `rows`
(`rows: [{ status, text }]`, three or four, each a full thought of up to 8 words), `verdict` (one
line as big as it goes; with `badge`, a finding), `close` (`button`, default "Link en la bio";
the address under it is reviewspr.com, with the tagline).

**Five posts, five looks.** Never the device or the picture the last two posts used, and never the
ground of the last post: `ground` is `night`, `flamboyan`, `sol`, `paper` or `map` for a scene and
`night`, `flamboyan`, `sol` or `paper` for a cover, and a carousel opens and closes on a strong
ground with its inner slides on `paper` (`chat` only for a `message` slide whose words go in a
chat app). One accent per card: the headline's turn, or the close's button.

**The logo comes from the template** (`brand/templates/logo.js`: the pin with its tap waves and
the name, "Reviews" with "PR" in italic). It sits alone in a card's top corner in the right
colours for the ground. Never write "ReviewsPR" beside it, and never redraw or recolour it in a
picture.

**Before it goes on:** could a competitor post this card by swapping the logo? Is its main element
a slogan or a vague benefit instead of a scene, a stance or the exact words? Does it sell before it
teaches? Does anything on it only decorate? Would a hurried owner read it as a promise of stars
or reviews? Any yes: redo it.

The renderer stops if the headline leaves the device too little room or text runs off the card:
shorten, don't shrink.
