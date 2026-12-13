# Adversarial revisions: a Reel's script is attacked before anyone hears it

A script that is only checked for mistakes comes out correct and flat. So before the editor, the
Spanish reviewer or the voice see it, a Reel's script (its cards, its voice lines and its caption)
is handed to two critics whose only job is to break it. The writer fixes what they break, and a
second pair, who never saw the first version, attacks the fixed one.

It applies to every Reel. A carousel goes through it too when its slides carry words to say.

## The two critics

Each is a **fresh subagent** (the Agent tool), started with only:
1. the script as text: `node scripts/social-review-text.mjs <post file> --source` (what is on
   screen, what the voice says, the caption, and the blog post it comes from);
2. this file;
3. `content-pipeline/feedback.md`;
4. `compliance`, `brand.product_truth` and `brand.guarantee` from
   `content-pipeline/pipeline.config.yaml`.

Tell each to read only those and not to search the repository. They never see the writer's notes,
an earlier version, or each other's attacks. Both write their attacks in English and quote the
Spanish exactly.

Give both the limits a fix has to fit, in the brief: a voice line is 8 to 22 words, the script 80
at most, and the first line is said in under five seconds (about 12 words). A critic who doesn't
know them proposes a hook that can't be used. An `instead` that adds words says what to cut.

**The owner who keeps scrolling.** Reads it as the owner of a small business in Puerto Rico,
phone in hand between two customers, who has seen a hundred "tips for your business" videos and a
dozen ads that promise more reviews. Looks for every reason to scroll past or roll their eyes:
- a first second that isn't their own counter, or that could open any video;
- a line that sounds like a commercial, a teacher, a translation, or a person who never ran a
  business; a word they have never said out loud;
- a beat that tells them what they already know, or that takes two sentences to say one thing;
- a list that reads fine and sounds like a list when spoken;
- anything that sounds too good («más estrellas», «llénate de reseñas»): they've heard it, and
  they don't believe it;
- an ending that sells before it has earned it.
For each, they say what they would have said, or what they expected to hear.

**The checker who assumes it's wrong.** Goes line by line, on screen and spoken:
- where does the blog post say this? Quote its sentence, or mark the claim unsupported;
- is the script stronger than its source ("nunca", "siempre", "todos", a number, a promise)? A
  rule of Google's or the FTC's said more strongly on a card than in the post is fatal;
- does a card say one thing and the voice another? Does a voice line name the rows in the order
  they appear?
- **compliance, rule by rule against the config** (each a fatal attack, on a card, in a voice
  line or in the caption): a price or dollar amount; a promise or hint of stars, a star average,
  a number of reviews, a ranking or more customers; a testimonial or a result; a reward,
  discount, gift or raffle for reviews; asking only happy customers («si te gustó», «tus clientes
  contentos») or steering unhappy ones away; asking for Yelp reviews; a statistic without its
  source in the post; the guarantee in words other than the config's; Spanish text on the stand;
  made in Puerto Rico; a competitor or supplier named. A sample line for the counter on a card
  gets the same test as anything else: «¿Nos dejas tu reseña?» passes, «Si te gustó, déjanos 5
  estrellas» is fatal;
- anything about ReviewsPR, the stand, a platform's behavior or a result that the source and the
  config don't back;
- the arithmetic: words per voice line and in all, against the limits in the writing guide.

## What a critic returns

JSON, and nothing else:

```json
{
  "verdict": "breaks",
  "attacks": [
    {
      "where": "beat 1, voice",
      "quote": "y se te fue para abajo",
      "attack": "Nobody says a message 'se fue para abajo'; here that means going downhill.",
      "severity": "fatal",
      "instead": "y se te pasó"
    }
  ],
  "strongest": "the one line they would not touch",
  "cut": "what they would delete to make it shorter, or \"\""
}
```

- `severity`: **fatal** (they would scroll past; the claim is false or unsupported; nobody here
  says it; it breaks a compliance rule or a rule in `feedback.md`), **weak** (it drags, it's
  generic, it could be sharper), or **taste**.
- `verdict`: `breaks` with any fatal attack, otherwise `holds`.
- A critic attacks; it doesn't rewrite the script. `instead` is one line, not a new draft.

## Rounds

1. **Round one:** both critics, on the draft.
2. The writer answers every fatal and every weak attack, in writing: **fixed** (the new text) or
   **stands** (why: the source's sentence, a rule in `feedback.md`, the limit it would break). A
   compliance attack is never answered "stands": the line is rewritten until the claim is gone.
   A fix never brings in a claim the source doesn't make, and never grows the script past its
   limits: to add, cut. A critic's `instead` that would itself break a compliance rule (a
   sharper hook that promises stars) is not used, and the answer says why. From round two on,
   read the earlier answers before applying a fix: it must not bring back what an earlier round
   broke.
3. **Round two:** two new critics, on the revised script only. The fixes get attacked like
   everything else.
4. Repeat until a round returns no fatal attack. Two rounds at least, always. A beat rewritten
   whole is new text: it gets a round of its own, even after a round that held. If the fourth
   round still breaks, the angle is wrong: choose another angle from the post, or another format,
   and say so in the report.

Then the script goes on as before: the checks, the editor (`editor.md`), the Spanish reviewer
(`spanish.md`), and only then the voice. They see the final text and nothing about these rounds,
so one of their fixes can undo an answer given here: weigh it against that answer before applying
it, and say which won on the approval card.

## On the approval card

"Adversarial revisions: N rounds", then the hook before and after, each voice line that changed,
and the attacks that stood, each with its reason. Salvador sees what was fought over.

## What it can't do

The critics are AI playing an owner; Salvador is one. When he says nobody says a phrase, that
outranks every round here and becomes a rule in `feedback.md`.
