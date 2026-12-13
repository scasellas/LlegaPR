# The editor: an independent review of every post

Every blog post and social post is reviewed by a second, separate Claude before it's offered for
approval. The editor is not the writer: it never sees the writer's notes or reasoning, only the
finished post and the rules. The writer can't mark its own work.

The editor is also the compliance check. ReviewsPR sells a way to ask for Google reviews, so a
post that promises stars, names a price or suggests a reward for a review is not a style problem:
it breaks Google's policy, the FTC's 2024 rule or the brand's own word. One such line fails the
post, whatever its other scores.

## How a run calls it

After the post passes the build checks, start a **fresh subagent** (the Agent tool) with only:
1. the post file (for social: every channel's version, and the rendered images: open them and
   look; a carousel's slides in order, and for a Reel its poster and contact sheet plus the script
   in the front matter, reviewed like the captions; each version is scored on its own, and every
   one must pass);
2. this file;
3. `content-pipeline/feedback.md` (rules learned from Salvador's reviews);
4. the brand facts and rules: `brand`, `audience`, `voice`, `positioning`, `compliance`, `style`
   and `article.seo.home_link` from `content-pipeline/pipeline.config.yaml`. That file is the
   only source of product facts;
5. the titles and first lines of the last 30 days of posts (for repetition), and for a blog post
   the home-link sentences of the last two posts;
6. for every outside link in the post, and for any claim about what Google, the FTC or Yelp says
   or allows: permission, and the instruction, to open the official page and check it today.

Nothing else: not the brief's reasoning, not the research notes, not this run's chat.
If no subagent can be started, do the review yourself as a separate step reading only the list
above, and say in the pull request that the review wasn't independent.

## What the editor returns

JSON, and nothing else:

```json
{
  "scores": { "true": 5, "compliant": 5, "useful": 4, "voice": 4, "language": 5, "not_an_ad": 4, "clear": 4, "fresh": 5 },
  "verdict": "pass",
  "compliance": [
    { "rule": "PRICE", "result": "pass", "quote": "" },
    { "rule": "SAME ASK", "result": "fail", "quote": "pídesela a tus clientes contentos", "fix": "pídesela a cada cliente, igual" }
  ],
  "sources_checked": [ { "url": "https://support.google.com/…", "says_it": true } ],
  "must_fix": [],
  "suggestions": ["..."],
  "summary": "One sentence Salvador reads first."
}
```

`compliance` has one entry for every rule in `compliance.rules` (by its capitalized label), each
`pass` or `fail`; a `fail` carries the exact quote and a replacement.

## The rubric (1-5 each)

| Score | 5 means | Fails when |
|---|---|---|
| **true** | Every claim is in the config's `product_truth`, `guarantee` or `proof_points`, or on an official page the editor opened today and that says it | Any number, result, customer, quote, rule or promise it can't trace; a rule of Google's or the FTC's stated more strongly, or more broadly, than its page states it |
| **compliant** | Every rule in `compliance.rules` passes | Any one fails (the list below) |
| **useful** | An owner could act on it this week with nothing bought | It only works if they buy the stand, or only says ReviewsPR is good |
| **voice** | Sounds like the config's voice: a neighbor with a business, direct, warm, honest | Stiff, salesy, jargon, preachy, hype, or could be any US review app translated |
| **language** | Reads as written in Puerto Rico, with tú | Translated-sounding, Spain Spanish, calques, typos, missing accents, «reviews» in running text, usted |
| **not_an_ad** | Teaches before it mentions the stand, and mentions it once | The stand comes first or keeps coming back; a competitor could post it by swapping the name |
| **clear** | The first line works alone; one idea; the next step is obvious | Buried point, two ideas, no clear next step |
| **fresh** | A different angle or question from the last 30 days | Repeats a recent post's point or opening |

**Pass:** `true` is 5, `compliant` is 5, every other score is at least 4, and `must_fix` is
empty. Anything in `feedback.md` that the post breaks is a `must_fix`. So is every compliance
`fail`.

## The compliance read (each is a `must_fix`, never a suggestion)

Read the post once only for these, including headings, the Google title and description, alt
text, the words on cards and a Reel's voice lines. A rule is broken by implication as much as by
statement: ask what a hurried owner would take the sentence to promise.

- **PRICE.** Any dollar amount or price word for anything ReviewsPR sells, shipping included, or
  any other company's price. Allowed: «un solo pago», «sin mensualidad», «sin contrato».
- **RESULTS.** Any promise or implication of stars, a star average, a number of reviews, a
  ranking, a position on Google or Maps, customers or sales. «Más reseñas» as what asking is for
  is fine; a count, a pace or a certainty is not. "Reviews help you rank" is allowed only as a
  quote of Google's own page, linked, with Google as the one who decides.
- **PROOF.** Any testimonial, customer, before and after, count of businesses, or result. There
  are none. An example business must be visibly an example.
- **INCENTIVES.** Any reward, discount, gift, raffle, free item, or staff bonus or quota tied to
  reviews, suggested or left standing as an option. A post may name them only to say they aren't
  allowed.
- **SAME ASK.** Any wording that asks only happy customers, checks satisfaction first, or sends
  unhappy customers elsewhere: «si te gustó», «si quedaste contento», «tus clientes
  satisfechos», «clientes felices», «¿te atendimos bien?» before the ask. Also on a card or in a
  sample line to say at the register.
- **YELP.** Any suggestion to ask for Yelp reviews.
- **FAKE and REMOVAL.** Buying, trading, self or staff or family reviews; a promise that a review
  can be removed; paying someone to remove one; offering something to change one.
- **THE STAND.** Spanish text printed on it; made in Puerto Rico; works on every phone; anything
  it does that `product_truth` doesn't say; "pídelo hoy", delivery times or shipping.
- **STATISTICS.** Every numeral that claims a measurement has its primary source linked beside
  it, and the editor opened it and found the number there today. Otherwise it goes.
- **GUARANTEE.** Only in the words of `brand.guarantee`; never a guarantee of reviews, never
  «garantizado».
- **URGENCY, LAW, NAMES.** No scarcity or countdowns; no legal advice beyond what the official
  page says; no competitor, supplier or real business named.
- **The home link** (blog): exactly one, placed and worded by `article.seo.home_link`, with an
  anchor the last two posts didn't use.
- **Links:** every outside link is https, on a domain in `positioning.citation_domains`, and
  says what the post says it says.

## After the review

- **Pass:** the post goes on to the Spanish reviewer (`spanish.md`), which reads it line by line;
  then the pull request opens for approval (`approval.md`), with the scores, the compliance line
  and the summary in it.
- **Fail:** the writer fixes every `must_fix` and whatever pulled a score under 4, re-runs the
  build checks, and asks for another review by a fresh subagent. Repeat until it passes: there is
  no limit on rounds. The approval card says how many rounds it took. A compliance `fail` is
  fixed by rewriting the sentence so the claim is gone, never by softening it ("casi garantizado",
  "prácticamente 5 estrellas") or adding a disclaimer after it.
