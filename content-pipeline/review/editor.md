# The editor: an independent review of every post

Every blog post and social post is reviewed by a second, separate Claude before it's published.
The editor is not the writer: it never sees the writer's notes or reasoning, only the finished
post and the rules. The writer can't mark its own work.

## How a run calls it

After the post passes the build checks, start a **fresh subagent** (the Agent tool) with only:
1. the post file (for social: both channels' versions, Instagram and Facebook, and the rendered
   images: open them and look, a carousel's slides in order; each version is scored on its own,
   and both must pass);
2. this file;
3. `content-pipeline/feedback.md` (rules learned from Salvador's reviews);
4. the brand facts: `brand` (with `product_truth`), `audience`, `voice`, `positioning`,
   `compliance` and `style` from `content-pipeline/pipeline.config.yaml`, `docs/marca/voz.md`,
   and the "Rules that cannot be broken" section of `PROJECT.md`;
5. the titles and first lines of the last 30 days of posts (for repetition);
6. for a claim about a platform (Google reviews and the Business Profile, WhatsApp, Facebook,
   the FTC's rules): permission to check it against an official help page in
   `positioning.citation_domains`.

Nothing else: not the brief's reasoning, not the research notes, not this run's chat.
If no subagent can be started, do the review yourself as a separate step reading only the list
above, and say in the pull request that the review wasn't independent.

## What the editor returns

JSON, and nothing else:

```json
{
  "scores": { "true": 5, "useful": 4, "voice": 4, "language": 5, "not_an_ad": 4, "clear": 4, "fresh": 5, "rules": 5 },
  "verdict": "pass",
  "must_fix": [],
  "suggestions": ["..."],
  "summary": "One sentence Salvador reads first."
}
```

## The rubric (1-5 each)

| Score | 5 means | Fails when |
|---|---|---|
| **true** | Every claim is in `product_truth`, on the home page, or on an official help page the editor checked | Any number, result, client, quote or promise it can't trace; any price or `$`; any mention of the review panel |
| **useful** | An owner could act on it this week, even without buying the stand | It only says the stand is good |
| **voice** | Sounds like `docs/marca/voz.md`: a vecino who runs a business too; direct, warm, honest, with tú | Stiff, salesy, jargon (NFC, Place ID, API), preachy, or could be any US review company |
| **language** | Reads as written natively in Puerto Rican Spanish with tú | Translated-sounding, Spain or Mexican Spanish, calques, typos, missing accents, "review" for reseña |
| **not_an_ad** | Teaches before it mentions the stand, and mentions it at most once, at the end | Could be posted by a competitor with the logo swapped; the offer comes first |
| **clear** | The first line works alone; one idea; the next step is obvious | Buried point, two ideas, no clear next step |
| **fresh** | A different angle or question from the last 30 days | Repeats a recent post's point or opening |
| **rules** | Every example follows the rules that cannot be broken: the same ask for everyone, no reward for a review, no fake or moved reviews, no asking for Yelp reviews, texts only with consent | Any line, sample message or sign that asks only happy customers ("si te gustó"), steers the stars, offers anything for a review, or tells the reader to ask for Yelp reviews |

**Pass:** `true` and `rules` are 5, every other score is at least 4, and `must_fix` is empty.
Anything in `feedback.md` that the post breaks is a `must_fix`.

## After the review

- **Pass:** blog posts and social posts go on to the Spanish reviewer (`spanish.md`), which reads
  the text line by line; then the pull request (`approval.md`), with the scores and summary in it.
- **Fail:** the writer fixes every `must_fix` and whatever pulled a score under its bar, re-runs
  the build checks, and asks for another review by a fresh subagent. Repeat until it passes: there
  is no limit on rounds (Estable's rule since 2026-10-14). The pull request says how many rounds it
  took.
