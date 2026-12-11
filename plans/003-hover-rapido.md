# 003 · Pointer feedback: short, pressable, only on clickable things

**Status:** none. **Canon:** KR-16 (direct feedback 100–160 ms), KR-10 (press = scale(.96)), KR-21 (hover highlight needs a click), KR-13. **Detector:** G-5, G-6.

## Target (home.js)
- `.boton` `transition: transform .15s var(--curva), color .15s`; `.boton::before` and `.boton i` `.16s`; nav underline `.16s`; FAQ `+` `.16s`; `.pastilla` `.15s` and transform.
- Add `.boton:active, .pastilla:active { transform: scale(.96); }`.
- `.bt` hover only for `a.bt` (the guarantee card, the only link): `translateY(-3px)`, `.16s`, no rotate, no shadow. Plain `article.bt` cards no longer react.
- `.regla` rows are not clickable: delete the `@media (hover: hover)` block that paints them orange and the `padding` transition (it also reflowed the row).
- Out of scope: scroll and entrance motion; the custom cursor (plan 006).

## Verification
Hover/press every button and nav link at 1440: starts at once, done in ≤ 160 ms, press squeezes to .96. Rule rows and non-link cards do not react. `last.mjs`: reduced motion static.
