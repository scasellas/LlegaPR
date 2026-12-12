# Stand ReviewsPR: strategy brief

Mode: REWRITE + AUDIT of the live page (`sticker.js`, served at `/`). Date: 2026-12-12.
Every stage was done by one editor in sequence. No subagents were used.

## 1. Evidence ledger

| Fact | Status | Source |
|---|---|---|
| Stand with NFC chip and QR, programmed with the buyer's Google review link | Observed | Tap Tag order flow, `pedidos.js` |
| $37 one-time price, no monthly fee | Owner decision | Chat, 2026-12 |
| Shipping $8.95, shown only at checkout | Owner decision | Chat |
| 14-day guarantee: refund of the products. Shipping and IVU are not refunded. Claim within 30 days | Owner decision | Chat + page |
| Account link: change the destination, see usage counts | Built and tested, **not deployed** | `cuenta.js`, tests 23/23 |
| Delivery "next business day, 1 to 2 weeks" | [VERIFY: Tap Tag ship time to PR] | Earlier Tap Tag notes |
| iPhone XR and later read NFC without an app | Public Apple spec (background tag reading) | General knowledge, [VERIFY before ads] |
| Printed design is in English | Observed in Tap Tag photos | Real photos |
| Customer quotes, review counts, results | **None exist** | The owner chose to show no proof yet |
| Google Business Profile offers a free review link and QR | Public Google feature | Main competing alternative |

## 2. Customer brief

- **Who:** owners of businesses with a counter in Puerto Rico: cafeterías, barberías, salones, colmados, talleres. They cash out in person and get verbal praise.
- **Awareness:** problem-aware. They know reviews matter and see competitors' stars. Few know NFC.
- **Traffic:** Meta ads (see `docs/copy-stand.md`), cold to lukewarm.
- **Main barriers:** "No sé de tecnología", "Google ya me da un QR", "¿y si me dejan una mala?", "$37 por un letrerito", "¿llega a mi pueblo?".

## 3. Offer card

- **Core:** a stand programmed with the buyer's business (chip + QR).
- **Included:** an account link for changing the destination and seeing usage counts.
- **Price:** $37 one time. Shipping and IVU are shown at checkout.
- **Risk reversal:** the guarantee above.
- **CTA:** "Quiero el stand" (now the same in every spot).
- No bonuses, no stacks, no deadlines. No real ones exist.

## 4. Angles (ranked)

| # | Angle | Insight | Risk | Rank |
|---|---|---|---|---|
| A | Problem reframe: "La reseña al cobrar" | Happy customers say yes and then forget. The four steps at home kill the review | Needs a demo to feel real | **1 (chosen, already live)** |
| B | Outcome: "Más reseñas en Google" | What they want | Can't promise a number. No proof yet | 3 |
| C | Mechanism: "Un toque y ya está escribiendo" | NFC feels new | Only a demo makes it credible | 2 (use in ads and video) |

**Big Idea:** The best moment to ask for a review is at the counter, while the customer is still there and still happy. The stand turns four steps into one tap at that moment.

**Lead type:** problem lead on the page. A demonstration lead (tap → Google review screen) is the strongest honest proof we can make, so use it in ads.

## 5. Belief ladder

1. *Reviews decide who gets picked.* → Competitor-stars paragraph.
2. *My customers like me but don't review.* → «Te dicen "¡qué bueno todo!" y se van.»
3. *The problem is the moment and the steps, not the customer.* → Four steps, hours later.
4. *One tap at the counter fixes that.* → «La reseña al cobrar» and the three steps. **Gap:** no visual demo yet.
5. *This offer is safe and simple.* → Programmed, one payment, the guarantee, the FAQ.
6. *Better than the free Google QR.* → **Was missing.** Now answered honestly in the FAQ.
7. *Next step is easy.* → "Quiero el stand". **Gap:** the checkout is not wired yet.
