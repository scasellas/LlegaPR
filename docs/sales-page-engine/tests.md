# Test plan

- **Primary conversion:** a paid order at checkout.
- **Denominator:** unique visitors to `/` from paid traffic.
- **Events:** page view, click «Quiero el stand», checkout view, purchase.
- **Guardrails:**
  - refund rate (guarantee claims);
  - cost per purchase;
  - stands that never get a single use (from the account counts).
- **Baseline:** none, because the page is not live. Low traffic is expected at launch. Start with qualitative checks: five owners read the page on their phones, and we ask what it is, what it costs, and what holds them back. Run formal A/B tests only once there are about 100 purchases per variant. Don't call a winner while peeking at small numbers.

| # | Hypothesis | Control | Variant | Metric | Decision rule |
|---|---|---|---|---|---|
| 1 | A real demo (tap → Google review screen) makes belief 4 credible and lifts clicks | Hero photo | 10–15 s silent video loop of a real tap, labeled as a demonstration | Click-through to checkout | Keep it if clicks rise and purchases don't fall, at the planned sample size |
| 2 | The problem-first headline beats the mechanism headline for cold Meta traffic | «Tus clientes ya están contentos. Falta que lo digan en Google.» | «Un toque al cobrar y ya está escribiendo tu reseña.» | Purchases per visitor | Pick the winner only after the planned sample. If it's unclear, keep the control |
| 3 | A CTA after the guarantee catches readers who are ready | 2 CTAs | 3 CTAs (one after the guarantee) | Purchases per visitor | Keep it if it's not worse. Cosmetic, so test it last |
| 4 | Ad 1 that leads with the page headline (message match) lifts landing conversion | Current ad 1 | Ad 1 opening with the headline | Cost per purchase | Run it as an ad split, not a page split |
| 5 | Showing shipping earlier lowers checkout drop-off without hurting clicks | Shipping shown only at checkout (owner's choice) | — | Checkout drop-off | **Only if** checkout drop-off is high. It's the owner's decision, so don't run it by default |

Nothing is launched or spent by this plan.
