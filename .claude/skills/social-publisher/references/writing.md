# Writing the day's post, for each channel

The reader is scrolling on a phone between other things. They see the first line or two, the
image, and "more". Each version earns the tap with its first line and repays it with something
they can use today. One idea, the same facts, a version written natively for each channel.

> **In this repository (ReviewsPR):** two channels, Instagram and Facebook, both in Puerto Rican
> Spanish; no LinkedIn and no English. Instagram's formats are `photo` and `carousel` (Reels are off
> until `brand/render-reel.mjs` is ported; their section stays for then). Never a price or `$`,
> never the review panel. The brand is ReviewsPR's (`docs/marca/voz.md`, `docs/marca/mensajes.md`):
> flamboyán `#FF4A1C`, tinta `#14110F`, sal `#F4EFE6`, sol `#FFC400` (stars), Bricolage Grotesque,
> DM Mono, the pin logo. The ported template (`brand/templates/social-post.html`) has five
> layouts, `cover`, `point`, `quote`, `list` and `close`, on four grounds, `sal`, `tinta`,
> `flamboyan` and `sol`, and no devices or pictures yet: the card sections below that describe
> `scene`, devices, `art` pictures and the grounds `night`, `cobalt`, `paper`, `map` are Estable's,
> kept for when the templates grow. Until then: the headline idea is the same (the moment as the
> owner lives it, never a topic or a label), the cover carries it alone with no `kicker`, exact
> words go in a `quote`, a short list in a `list`, one finding in a `point`. `references/run.md`
> step 5 has the fields. Any example business is made up, never a real one.

## Start from the reader

Before writing, read the top of `audience-research.md` ("New this round"): use the owners' own
phrases for the hook, and answer the pain point or question the idea came from. A post that sounds
like something an owner said this month beats a polished generic one.

## Every version

- **First line: the hook, alone on its line** (under the channel's limit below). A plain
  statement or a real question the reader has. Not a teaser, not the brand's name.
- **Short paragraphs**, one idea each, a blank line between them.
- **Plain text only.** No Markdown, no headings; at most a simple "•" list of four lines.
- **Close on the next step**, in the voice's words (read the rest on the blog, see the stand),
  without pressure.
- **Hashtags last**, on their own line, from `cfg.channels.<c>.hashtags.<lang>` plus at most one
  or two on the topic.

Never: engagement bait ("comment YES", "tag someone", "agree?"), fake urgency, invented numbers,
"I'm excited to announce", tagging people or companies, naming competitors. On a review brand
also never: asking for reviews in exchange for anything, "si te gustó", "déjanos 5 estrellas", or
anything that asks only happy customers.

## Per channel

**LinkedIn** (`cfg.channels.linkedin`; not used in this repository): owners and professionals
reading at work. The fullest version: 600-1,300 characters, the reasoning spelled out, one link to
the site page (full address) near the end, 2-3 hashtags. First line under 140 characters.

**Facebook** (`cfg.channels.facebook`): local owners, often on their phone after hours; the most
conversational. Spanish. 250-700 characters: the hook, the one useful point, the link. One emoji
that carries meaning is fine; no hashtags, or one local tag. The link is a full address, on its
own last line (or the line before the tag). Where the post goes out with the media Instagram gets
(a photo or the slides, as in this repository), the image carries the headline, so the
first line shouldn't just repeat it, and the text never says "link en la bio": the link is right
there.

**Instagram** (`cfg.channels.instagram`): the image does the work; the caption backs it up.
Spanish. 200-600 characters, first line under 125. No links in the caption (they aren't
clickable, and the check rejects any https:// address): end with "link en la bio" (the profile's
link is `cfg.channels.instagram.link_in_bio`; the address may be named as plain text, like
reviewspr.com/blog). 3-6 hashtags plus 1-2 on the topic, on the last line. The 4:5 image
carries the headline, so the caption's first line shouldn't just repeat it.

## Instagram formats (`cfg.channels.instagram.formats`)

Blog shares rotate through the formats in `cfg.channels.instagram.formats.rotation` (here
carousel, then photo), so the feed doesn't look the same three times a week.
Whatever the format, the caption is Spanish, under the limits above, and ends with "link en la bio".
Every card, slide and beat is built the same way: see "The card" below.

**photo**: one card at 4:5, a `cover` (the headline and a picture) or a `scene` (the headline and a
device), and a caption that carries the one useful point in full.

**carousel**: 4 to 7 slides (1080 × 1350) worth saving. `cards:` in order: the cover (a `cover` or
a `scene`: the hook, and the picture or the device), then one slide per point, each in the layout that fits it: `message` (the
exact words to say or send, as the bubble they'd go in), `rows` (a short list, each row with its
mark), or `verdict` (one finding, with a status badge above it), and last a `close` (what to do
next; its gold button says "Link en la bio"). Every slide stands alone, because people land
mid-carousel. The caption is short: the hook, one line on what the slides hold, "Desliza.", then
"link en la bio" and the hashtags. It never repeats the slides.

**reel** (off in this repository until `brand/render-reel.mjs` is ported): 15 to 35 seconds of the same cards in motion, with a voice over a synthesized
soundtrack. The same file goes to Instagram and to TikTok, so it is cut for a feed that moves
fast. `reel.beats:` in order: the hook (`scene`: the headline and the device, both on screen from
the first frame; `fx: ring` makes a call ring), then two to four beats of `rows`, `verdict` or
`message`, and last a `close`. Give the turn its own beat: a `verdict` with a title of one or two
words ("Cuelga.") fills the screen. `dur` per beat: about 4.5 s for the hook, 5 s for three rows,
3 to 3.5 s for a verdict or the close; a beat with a voice line lasts at least as long as the
line. The caption is short: the hook, one or two lines, "link en la bio", hashtags.

What the renderer does with a script, so write for it:
- **Captions follow the voice**, a few words at a time, the word being said marked in gold. They
  come from the `say` lines, so every word there is read on screen too: spell it right, and keep
  each word short enough to fit (a long compound or an address won't).
- **A list's rows land as the voice reaches them**: each row on the sentence of the line that
  names it (the one that shares its words). So a `rows` beat's line has a sentence per row, in
  the rows' order, using the row's own words; it can open with one more sentence that sets the
  scene ("¿Ya diste el código?"). A chat's messages follow the same rule. The close's button
  jumps when the voice names it.
- **The camera goes to what the voice is on**: in close on each message of a chat as it is
  quoted (the headline steps aside for the close-up), onto each row as it is named, in on the line
  under a `verdict`, then back out. So put what matters in those places: the message that stings
  last, the row worth reading, a `body` under the verdict that says the concrete thing.
- **Cards change with a push or a wipe** of three slanted bands (gold, violet, night), and a
  `verdict` punches in with a flash; the card nudges closer on each new sentence, and sparks fly
  where a row's mark, a stamp or the button lands. Two or three short sentences per beat cut
  better than one long one. `pace: steady` (in the config, or under a post's `reel:`) keeps the
  pushes and the captions and drops the camera moves, the wipes and the sparks.
- **The captions need the band under the card**: a rows beat holds three rows of one line or two
  of three; a device shows two or three short lines. The renderer stops if something sits under
  the captions or leaves the safe zone (Instagram's, which also clears TikTok's buttons).

**The voice** (`say:` on each beat): what a person says while that card is up, spoken by
ElevenLabs in the voice set in `cfg.channels.instagram.formats.reel.voice`. The cards have to work
alone, because most Reels start muted; the voice is for everyone who turns the sound on. The card
shows, the voice tells: it doesn't read the card word for word, and it never says anything the
post doesn't.
- Written for the ear, in Puerto Rican Spanish with tú: short sentences, the words an owner uses
  out loud. Read each line aloud once; rewrite anything you stumble on.
- The first line is the hook, said in under five seconds: about 12 words on this voice, fewer
  when it quotes a question. The renderer times it and stops when it runs over, so count before
  you render. The last line says where the rest is
  ("La guía completa está en el blog. El link, en la bio.").
- One line per beat, 8 to 22 words, and 60 to 80 words in all: at the voice's `words_per_second`
  that is 25 to 30 seconds. A list beat's line names the rows in the order they appear.
- Numbers and symbols as words ("presione uno", "veinticuatro horas"); no «», %, / or
  abbreviations. Names the voice knows (Google, WhatsApp, Maps) as they are.
- The voice reads the whole script as one take, so its tone carries from line to line; write the
  lines so they follow one another when heard in a row.
- Every line is also the captions: no word in it that shouldn't be read on screen.
- A render spends the account's characters for the whole script, so settle it before rendering; a
  re-render of an unchanged script is free (it's cached).
- A script isn't done when it's written. It goes through adversarial revisions
  (`content-pipeline/review/adversarial.md`): expect to rewrite the hook and cut a line.

## Per kind

**launch**: the first post on every channel, prepared by the operator (`cfg.launch.post`). Use it
as written.

**tip**: one practical thing the owner can do this week, even without hiring anyone.
Hook states the problem in the owner's words. Middle: why it matters, then the how in two to four
steps (Instagram and Facebook: the single most important step). End: how the brand's product
handles it, one sentence (here: the Stand ReviewsPR asks every customer at the counter), then the
link.
Card: `layout: tip`, `eyebrow: "Consejo · NN"` / `"Tip · NN"` (NN = count of tip posts + 1),
`title` + `title_em` (the point, turned in italic), optional one-sentence `body`.

**myth**: a belief owners really hold (from `audience-research.md` or the blog's objections),
answered calmly. Hook quotes the belief as owners say it. Middle: why it sounds right, what's
actually true, what to do. No mocking the belief.
Card: `layout: myth`, `eyebrow: "Mito vs realidad"` / `"Myth vs reality"`, `labels: ["Mito",
"Realidad"]` / `["Myth", "Reality"]`, `myth` (≤ 8 words), `reality` (≤ 14 words).

**blog**: a new blog post, retold for each channel, not an ad for it. Hook: the moment the post
is about, as the owner lives it ("El cliente se fue contento. Nadie le pidió la reseña."),
never the topic ("Hablemos de estafas") and never the post's title. Middle: the single most useful point from the post, stated in full (so it's worth
reading even without clicking). Then the link to the post, as a full address on Facebook (Instagram:
the bio link opens the blog with the new post at the top, so say so: "La guía completa está en el
blog: link en la bio."). Front matter `link:` is the post's address (`es:` only here).
Card: a `scene` (see "The card"): the hook as the headline and the one device that shows it.
Never "Nuevo en el blog" or any label: nobody stops for a category.

**work** (not used in this repository: no case studies): one of the case studies. Hook: what the project had to do, in plain words. Middle: two
or three decisions and why, only from `site/content/cases.ts`. No results or numbers it doesn't
state. End: the case study link.
Card: `layout: work`, `eyebrow: "Trabajo reciente"` / `"Recent work"`, `title` (the name and a
colon) + `title_em` (what it is), `shot:` the project's desktop screenshot in
`src/assets/work/`, `shot_url:` its domain.

**palabra** (the "Palabra del día" series, `cfg.series.palabra`; not configured in this
repository): a Puerto Rico word as a
dictionary card. Definition 1 is what the word means (the joke owners recognize); definition 2 is
the punchline: what it means for their business, and the one claim, so it must be something the
site says. Card: `layout: palabra`, `word` (syllables split with ·), `pos` ("verbo · Puerto
Rico"), `def` and `def2` as [plain, italic]; the italic part of `def2` is highlighted, so put the
payoff there. The rest of the idea's `episode:` is the script for the optional video (fields:
`brand/render-palabra.mjs`). Keep it:
- **Really Puerto Rican.** Only words people on the island use, confirmed in two sources listed in
  the idea's `sources:` (never general Latin American or Mexican Spanish: no "ahorita"). See
  `feedback.md`.
- **Local and kind.** Everyday Puerto Rico that owners recognize and laugh at themselves about
  (el tapón, el IVU, ATH Móvil). Never mock a person, a town or an accent; no politics, no
  disasters or outages as jokes.
- **Short.** Stickers 1-3 words, each a real thing owners deal with. The twist's first part fits
  the pause label (about 16 characters).
- **True at the end.** The answer is the only claim, and it must be something the site says
  (`site/facts.ts`, the home page, the business-type pages). Prices only from `site/facts.ts`.
Captions: Spanish on every channel. Hook with the word and its joke ("Bregar: lo que haces todos
los días."), then one or two lines on the point the answer makes, then the next step (LinkedIn and
Facebook: the link; Instagram: "link en la bio"). Add `cfg.series.palabra.hashtags` to the
channel's usual ones. `alt:` describes the video in one or two sentences.

## Language

Write each version's language from scratch. Spanish is Puerto Rican Spanish with tú (celular,
página web, email); English is simple American English. Same facts, different words. Hashtags in
the version's language. In this repository every version is Spanish: write each channel's from
scratch all the same.

## The card: a headline and one device or picture

A card is not a title on a colored square. It is one idea, shown the way it looks on an owner's
phone: the call coming in, the notice on the screen, the listing that says "Abierto" beside the
sign that says "Cerrado". The reader recognizes the scene before reading a word; that is what
stops the thumb. Fields: `brand/templates/compose.js`. The square `card:`, a carousel's `cards:`
and a Reel's `beats:` all use them.

**The headline** (`title`, then its turn in italic, `title_em`) is the subject itself, in two or
three lines, the way an owner would say it: "Google dice que abres hasta las 8." / "Tú cierras a
las 5." It is never the blog post's title, a question to the void ("¿Sabías que…?") or a label. No
kicker above it, ever (the No Kicker Rule). The renderer makes it as big as fits.

**One device, chosen for this idea** (`layout: scene`, `device: { type, … }`):

| Device | Shows | Reach for it when the post is about |
|---|---|---|
| `call` | a call coming in, what the recording says, the key it asks for struck out | scam calls, missed calls, who is calling |
| `chat` | a message thread, the owner's words and the Customer's; a `{ day: "lunes" }` entry labels the day between messages, when time passing is the point | what to write to a Customer, answering fast, WhatsApp |
| `notice` | a notice that takes over the screen, with its button | an account blocked, a warning from a platform |
| `inbox` | three emails and who they're from; one row can carry a status | business email, how a business looks to a stranger |
| `place` | the listing on the map: name, stars, "Abierto" or "Cerrado" | Google Maps, hours, reviews, being found |
| `receipt` | a quote on paper, rows with a value or a status | prices, what's included, what a quote leaves out |

Over a device: `sign: { text, sub }` hangs the door's sign on it; `badge: { status, text }` stamps
a verdict on it. If no device fits, lead with a `verdict` and say so in the report, so a device
can be added; don't force the wrong one.

**Or one picture, on a cover** (`layout: cover`, `art: { type, … }`): the headline, its turn
smaller under it, and one flat illustration of the subject in the brand's colors
(`brand/templates/art.js` where the templates have it). Salvador's own cover ideas for Estable
Studio (2026-11-12) were built this way, so it is the first choice for a photo post and for a carousel's cover; take a `scene` instead when the point
is the exact thing on the screen (the words of a message, what a notice says).

| Picture | Shows | Reach for it when the post is about |
|---|---|---|
| `https` | two browser windows, one with a closed lock and one open (`host`: the address shown) | a site without https, trust, "not secure" |
| `messages` | a phone with messages waiting and a clock running | answering late, messages piling up |
| `storefront` | the shop under a map pin, beside its listing | hours, Google Maps, being found |
| `email` | a letter leaving a personal address for the business's own | business email, moving off a free address |
| `call` | a call coming in from a name you know, with a warning (`caller`, `line`) | scam calls, who is really calling |
| `backup` | a chat app locked out, beside a page that still takes messages | an account blocked, depending on one app |
| `checklist` | a checklist and a calendar (`done`: boxes ticked, 0 to 4) | what to have ready, how long something takes |

A cover's headline is a statement or a question in two or three lines, and its turn is what the
reader gets ("Revisa el https:// en dos minutos."). Write `\n` in `title` to choose where a line
ends ("¿Llamada de Google?\nCuelga y busca tú."). Its `ground` is `night`, `ink` or `paper`. On a
cover the picture may carry one gold accent besides the italic turn. No other company's logo in a
picture: a caller is a name and an initial, a chat app is a green bubble. If no picture fits the
post, use a `scene`, and say in the report which picture was missing so it can be drawn.

**Make it real.** A device is drawn like the real thing, with made-up but believable details: a
business that doesn't exist ("Café La Central", Caguas), a 555 number, an address that reads like
one. Never a real business, person or review; no platform logos.

**Status is a mark and a word** (`good` ✓, `fix` !, `missing` ✕, `unknown` ?): on a badge, on a
row, on a line of the quote. Color is the third signal, never the only one.

**The other layouts** (a carousel's inner slides, a Reel's beats): `message` (`bubble`: the exact
words, in a bubble in the brand's colours; `ground: chat` only when those words are sent in a chat
app, like a WhatsApp answer to a Customer, and then the bubble and the wallpaper are the app's.
A reply to a review, an email or a sign is not a chat message: it goes on `paper`), `rows` (`rows: [{ status, text }]`, three or four, each a full thought of
up to 8 words), `verdict` (one line as big as it goes; with `badge`, a finding), `close` (`button`).

**Five posts, five looks.** Never the device or the picture the last two posts used, and never the
ground of the last post: `ground` is `night`, `cobalt`, `paper` or `map` for a scene and `night`,
`ink` or `paper` for a cover, and a carousel opens and closes dark with its inner slides on `paper`
(`chat` only for a `message` slide whose words go in a chat app). The mark and the headline's turn
are always the brand's colours, on every ground. (The ground names here are Estable's; use the
ones the ported templates define.) One gold thing per card: the italic turn on
a dark ground, or the close's button.

**The logo is the template's** (in this repository the ReviewsPR pin: a map pin with tap waves,
next to "Reviews" bold and "PR" italic; files in `docs/marca/logo/`). It comes from the template:
never redraw or recolour it in a picture, and never draw another brand's logo beside it. Star
ratings, when a device shows them, are sol `#FFC400`.

**Before it goes on:** could a competitor post this card by swapping the logo? Is its main element
a slogan or a vague benefit instead of a scene, a stance or the exact words? Does it sell before it
teaches? Does anything on it only decorate? Any yes: redo it.

The renderer stops if the headline leaves the device too little room or text runs off the card:
shorten, don't shrink.
