# Audit of the live page (sticker.js)

The page was rendered with Playwright at 390 px and read in full; horizontal overflow at 390 px was 0. The scores are an editorial heuristic, not a predicted conversion rate.

## Score before fixes

| Criterion | Weight | 0–5 | Points |
|---|---:|---:|---:|
| Audience and message match | 15 | 4 | 12 |
| Headline and first screen | 10 | 4 | 8 |
| Offer clarity and value | 15 | 4 | 12 |
| Differentiation and mechanism | 10 | 2 | 4 |
| Evidence and credibility | 15 | 1 | 3 |
| Objection handling | 10 | 3 | 6 |
| CTA and friction | 10 | 3 | 6 |
| Readability and mobile | 10 | 4 | 8 |
| Claim and terms integrity | 5 | 3 | 3 |
| **Total** | 100 | | **62** |

## Publication blockers

1. **Broken CTA.** «DEMO · EL BOTÓN TODAVÍA NO LLEVA AL PAGO». The button is not connected to checkout yet. Fix: wire the GHL checkout URL (`pedido`). Still open.
2. **Short guarantee versions left out the exclusions.**
   - The facts row said «te devolvemos lo que pagaste por el stand.» and the P.D. said the same, with no mention of shipping or IVU.
   - The full guarantee says shipping and IVU are not refunded.
   - Impact: a buyer could expect a full refund, which makes the terms misleading.
   - **Fixed:** both now add «(no el envío ni el IVU)».
3. **Account feature not deployed.** The page promises the account link (change the destination, usage counts). The code works and is tested, but it is not deployed. Before launch: run `npx wrangler secret put CUENTA_SECRETO`, deploy, and add the slug column (ALTER TABLE). Still open.

## Weaknesses, by impact

| # | Passage | Impact | Fix | Status |
|---|---|---|---|---|
| 1 | (Nothing about Google's own free QR) | The most likely "why pay?" objection went unanswered | New FAQ «Google ya me da un código QR gratis. ¿Para qué el stand?». It admits the free QR works and lists what the stand adds | **Done** |
| 2 | The whole page has no proof | The weakest criterion (1/5), by the owner's choice | Make honest proof: a 10–15 s phone video of tap → Google review form opening. Real photos of the stand on a real counter. Inventing anything is not an option | Proposed |
| 3 | «Pedir el stand» (header) vs «Quiero el stand» (buttons) | Two names for one action | Header now says «Quiero el stand» | **Done** |
| 4 | Only two CTAs on a long page, the hero and the close | Readers convinced at the guarantee scroll a long way | Test a CTA after the guarantee (tests.md #3) | Proposed |
| 5 | «Sale el próximo día laborable y llega por correo en 1 a 2 semanas» | A material claim not confirmed with the supplier | [VERIFY with Tap Tag] before ads run | Open |
| 6 | The design is in English (FAQ) | Honest, but a friction point | Already handled with the Spanish phrase. Ask Tap Tag for a Spanish design | Open (Tap Tag list) |

## Claims check (after fixes)

- Facts given by the owner or confirmed in the code: $37 one time; programmed; chip + QR; account features (pending deploy); guarantee terms; "usos, no reseñas".
- Two claims are qualified and marked [VERIFY]: iPhone XR+ without an app, and ship time.
- No invented quotes, stats, scarcity or deadlines.
- Google policy: ask everyone, no incentives, no filtering. The page says this outright.

## Score after fixes

| Criterion | Before | After | Why |
|---|---:|---:|---|
| Differentiation | 2 | 3 | The free-QR comparison is now on the page |
| Objections | 3 | 4 | The main missing objection is answered |
| CTA | 3 | 3 | Same wording everywhere now, but still not wired |
| Integrity | 3 | 4 | Short guarantee versions now disclose the exclusions |
| **Total** | 62 | **69** | |

**Status:** not ready to publish until the checkout button and the account deploy are live. Evidence stays at 1/5 until a real demo video or photo exists.
