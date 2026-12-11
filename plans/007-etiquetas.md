# 007 · No label above every heading

**Status:** none. **Canon:** DEC-7 (hard), ST-5. 

## Problem
`home.js`: a `<span class="mono etiqueta">` (tracked mono capitals with a dot) above 10 section headings ("La razón", "Antes de comprar", "Qué recibes", …), mono labels above every bento card heading ("01 · El stand", "Chip", "QR", "Sin app", "Garantía"), and numbers "01–03" on the rules, which are not a sequence.

## Target
Delete those spans. Keep: the one hero kicker ("Stand ReviewsPR · para tu counter", allowed as the single brand kicker), the vitrina steps 01–05 and the guarantee days (real sequences). The four value-card labels are the questions themselves: turn them into normal-case text, `<p class="q">¿Qué gano?</p>`, `¿Y si no funciona?`, `¿Cuánto tarda?`, `¿Cuánto trabajo es?`, styled `.vc .q { font-size: 1rem; font-weight: 700; color: var(--flamboyan-osc); }`.
Also KR-7: headings use `text-wrap: pretty`, not `balance`.
When the rule numbers go, drop the `4.5rem` first column of `.regla`'s grid.

## Verification
Every section starts with its h2. `.regla` reads as title | text at 1440, stacked at 390.
