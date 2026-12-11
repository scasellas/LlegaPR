# Adversarial revisions: words to say are attacked before anyone reads them

A script that is only checked for mistakes comes out correct and flat. So before the editor and the
Spanish reviewer see it, a post's words to be said are handed to two critics whose only job is to
break them. The writer fixes what they break, and a second pair, who never saw the first version,
attacks the fixed one. Asked for by Salvador on Estable Studio's pipeline (2026-11-12), after a hook
nobody in Puerto Rico would say got through three ordinary reviews.

**When it applies here.** ReviewsPR has no Reels yet (they are off until `brand/render-reel.mjs` is
ported). Today it applies to a carousel whose slides carry the exact words to say or send (a
`quote` card with what to tell a customer at the counter, a WhatsApp message, a reply to a review).
When Reels come back it applies to every Reel's script too: its cards, its voice lines and its
caption.

## The two critics

Each is a **fresh subagent** (the Agent tool), started with only:
1. the words as text: `node scripts/social-review-text.mjs <post file> --source` if that script
   exists (what is on screen, what a voice says, the caption, and the blog post it comes from);
   otherwise the post file and the blog post's file, nothing else;
2. this file;
3. `content-pipeline/feedback.md`.

Tell each to read only those and not to search the repository. They never see the writer's notes,
an earlier version, or each other's attacks. Both write their attacks in English and quote the
Spanish exactly.

Give both the limits a fix has to fit, in the brief: a card's text fits its layout (the renderer
stops otherwise), and for a Reel, a voice line is 8 to 22 words, the script 80 at most, and the
first line is said in under five seconds (about 12 words). An `instead` that adds words says what
to cut.

**The owner who keeps scrolling.** Reads it as the owner of a small business in Puerto Rico,
phone in hand between two customers, who has seen a hundred "tips for your business" posts. Looks
for every reason to scroll past or roll their eyes:
- a first line that isn't their own life, or that could open any post;
- a line that sounds like a commercial, a teacher, a translation, or a person who never stood
  behind a counter; a word they have never said out loud;
- a sample line to a customer that would feel pushy or awkward to say at the register;
- a beat that tells them what they already know, or that takes two sentences to say one thing;
- an ending that sells before it has earned it.
For each, they say what they would have said, or what they expected to hear.

**The checker who assumes it's wrong.** Goes line by line:
- where does the blog post say this? Quote its sentence, or mark the claim unsupported;
- is it stronger than its source ("nunca", "siempre", "todos", a number, a promise of stars or
  reviews)?
- does a sample message or sign break a rule that cannot be broken (asks only happy customers,
  offers anything for a review, asks for Yelp reviews, messages someone who didn't agree)?
- anything about ReviewsPR, a price, the review panel, a platform's behavior or a result that the
  source, `product_truth` and `feedback.md` don't back.

## What a critic returns

JSON, and nothing else:

```json
{
  "verdict": "breaks",
  "attacks": [
    {
      "where": "slide 4, quote",
      "quote": "Si te gustó, déjanos 5 estrellas",
      "attack": "Asks only the happy ones and steers the stars; Google forbids it and so does feedback.md.",
      "severity": "fatal",
      "instead": "¿Nos dejas tu reseña? Es aquí mismo."
    }
  ],
  "strongest": "the one line they would not touch",
  "cut": "what they would delete to make it shorter, or \"\""
}
```

- `severity`: **fatal** (they would scroll past; the claim is false or unsupported; nobody here says
  it; it breaks a rule in `feedback.md` or PROJECT.md), **weak** (it drags, it's generic, it could
  be sharper), or **taste**.
- `verdict`: `breaks` with any fatal attack, otherwise `holds`.
- A critic attacks; it doesn't rewrite. `instead` is one line, not a new draft.

## Rounds

1. **Round one:** both critics, on the draft.
2. The writer answers every fatal and every weak attack, in writing: **fixed** (the new text) or
   **stands** (why: the source's sentence, a rule in `feedback.md`, the limit it would break). A
   fix never brings in a claim the source doesn't make, and never grows the text past its limits:
   to add, cut. From round two on, read the earlier answers before applying a fix: it must not
   bring back what an earlier round broke.
3. **Round two:** two new critics, on the revised text only.
4. Repeat until a round returns no fatal attack. Two rounds at least, always. A slide or beat
   rewritten whole is new text: it gets a round of its own. If the fourth round still breaks, the
   angle is wrong: choose another angle from the post, or another format, and say so in the report.

Then the post goes on as before: the checks, the editor (`editor.md`), the Spanish reviewer
(`spanish.md`). They see the final text and nothing about these rounds, so one of their fixes can
undo an answer given here: weigh it against that answer before applying it, and say which won on
the pull request.

## On the pull request

"Adversarial revisions: N rounds", then the lines before and after, and the attacks that stood,
each with its reason. Salvador sees what was fought over.

## What it can't do

The critics are AI playing an owner; Salvador is one. When he says nobody says a phrase, that
outranks every round here and becomes a rule in `feedback.md`.
