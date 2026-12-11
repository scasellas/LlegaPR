# Funnel review: Stand ReviewsPR (2026-12-11)

Run with the `funnel-review` skill on the draft funnel in `docs/embudo/`. Not live, so there are no conversion numbers yet; this grades the pages and the offer.

The skill's benchmark files (`playbooks/funnel/*.md`) were not installed with it, so every check below uses the skill's own tables only. There is no VSL; the VSL checks were applied to the sales letter (`kit.html`), the closest equivalent.

## Scorecard

```
FUNNEL REVIEW SCORECARD
=======================
Traffic-Funnel Match:    20/20
Offer Stack:              5/20
Proof Quality:            0/20
VSL Structure:           15/20  (applied to the sales letter)
Affiliate Readiness:     20/20  (not built for affiliates)
--------------------------
TOTAL:                   60/100
```

**Grade: 50–69, "do not launch at scale."** Fine for a small test budget, not for scaling spend.

## Domain by domain

**1. Traffic-funnel match: 20/20.** Cold Facebook and Instagram traffic in Puerto Rico goes to a long sales letter, then a self-serve order form. Cold traffic to a sales letter: pass. A $57 offer, fully automated: pass.

**2. Offer stack: 5/20.**
- Order bump exists: pass (5). Two bumps: Sticker ReviewsPR +$19, Las 50 Respuestas +$9.
- OTO1 at 51–100% of the front end: fail (0). Paquete Local is $127, 223% of $57. The $49 Paquete Mesas (86%) is the downsell, not OTO1.
- Continuity offer: fail (0). Nothing recurring in the funnel.
- Backend or ascension: fail (0). ReviewsPR's own review service exists, but this funnel never offers it.

**3. Proof quality: 0/20.**
- No proof point with a real number. The "23 vs 212" counter is illustrative, the story beats that would hold the first result are still highlighted as unconfirmed, and the review mockups say "No son reseñas reales".
- Nothing to match to the ideal customer, and nothing in the first half of the page.

**4. Sales letter structure: 15/20.**
- Hook in the first screen: pass (5). "Tú eres mejor. Google no lo sabe." with the counter, plus a hook per ad via `?a=`.
- Exactly three secrets: pass (5). Creencias 01–03.
- Guarantee only at the end of the close: fail (0). "Si no funciona, es gratis" sits under the hero button, in the stack and in one of the ad hooks.
- No YouTube embed on the order page: pass (5).

**5. Affiliate readiness: 20/20.** Not being built for affiliates.

## Update 2026-12-11: offer stack simplified

A first rebuild (Perfil ReviewsPR $47, the $127 sticker pack, Doble o Nada on the thank-you page) was replaced the same day because the owner found it confusing. The stack now:

- **Order bump: second Stand ReviewsPR, $37** (same box, no extra shipping). Pass (5).
- **OTO1: Paquete Mesas, 3 stickers, $49** (86% of $57). Pass (5). Downsell: 1 sticker, $19.
- **Continuity:** none, on purpose for now. Fail (0).
- **Backend:** Estable Studio and Doble o Nada exist but this funnel doesn't offer them. Fail (0).
- No digital bonuses: every add-on is a physical product (decided 2026-12-11). The stack is stand + link today + guarantee.

Offer stack **10/20**, so the total is **65/100** ("do not launch at scale"; fine for a small test). The P1 proof fixes below are worth 20 more. Adding a backend later (for example, Doble o Nada in the receipt email) would add 5.

| Fix | Why it matters | Effort | Priority |
|---|---|---|---|
| **Get one real result before ads.** Put stands in 5–10 Puerto Rico businesses. Count their Google reviews on day 0 and day 14 with the review counter already built (`resenasGoogle.js`). With permission, put one line near the top of the page: type of business + town + number + days (e.g. "Una cafetería en Caguas: de X a Y reseñas en 14 días"). Replace the highlighted story beat with it. | Proof scores 0. Cold traffic is being asked to trust a product nobody has seen work. | Med | P1 |
| **If pilot stands are free in exchange for a testimonial, disclose it** next to the quote (FTC endorsement rule). | A testimonial from a free stand without disclosure is deceptive. | Low | P1 |
| **Confirm or rewrite the three highlighted story beats** in Nº 03. | Unconfirmed beats can't go live. | Low | P1 |
| ~~**Fix the OTO1 ratio**~~ Done: OTO1 is now the $49 3-sticker pack (86% of $57); the $127 pack is gone. Original advice: test a digital OTO1 at $37–47 (65–82% of $57), for example the planned "Perfil ReviewsPR" guide to fixing a Google Business Profile, and move the sticker packs down a step. | $127 is 223% of the front end, a jump the skill flags as too large. Physical packs can't hit the ratio: 5 stickers cost Tap Tag about $59. A digital product is almost all margin. | Med | P2 |
| **Offer the ReviewsPR review service as the backend** (tried on the thank-you page, removed for simplicity; revisit after the first 100 buyers), on the thank-you page or in the receipt email, at its real price. | Buyers who got results from the stand are the warmest leads for the monthly service; right now none of them are offered it. | Med | P2 |
| **Then decide on continuity** (owner chose "not now", 2026-12-11): the review service is the natural one. | Without anything recurring, every month starts from zero ad spend. | Med | P2 |
| **Guarantee placement: keep, but watch it.** The skill says a guarantee before the stack looks defensive. Here it is the hook on purpose (risk reversal for owners who doubt it works), and it already has its own ad to test against the others. Compare the `?a=garantia` ad's cost per buyer with the rest; move it to the close only if it loses. | Follows the rule only if the data agrees. | Low | P3 |

## Outside the scorecard, still blocking launch

- ~~Confirm Tap Tag's shipping to Puerto Rico ($8 or $38).~~ Confirmed $8.95 per order (2026-12-11).
- Build the HighLevel order form with the second-stand bump, the sticker upsell and downsell, the business search, IVU, and `?placeid=&nombre=` passed to the thank-you page.
- The price is hidden until checkout. With cold traffic, watch the drop-off between the sales page and payment; if it is high, test showing the price on the page again.

## Next step

Fix the P1s, then run a small test (the skill's rule: launch when the score is 80 or higher). Under the skill's own tables, real proof alone takes the score to 80; the three P2 offer changes add up to 15 more (95). Keeping the guarantee where it is costs 5.
