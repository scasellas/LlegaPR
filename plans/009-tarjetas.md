# 009 · Cards only for real objects

**Status:** none. **Canon:** DEC-3, DEC-8 (identical icon-tile grid), DEC-1.

## Problem
`#valor` showed four same-size cards, each a coloured box with an arrow in a coloured circle, a label, a heading and text. `#no-es` sat in a 2px bordered box and the P.D. in a dashed box, neither of which is an object.

## Target
`.vc` loses background, radius, padding, min-height and the arrow tiles (`.flecha`, `.sube-f`, `.baja-f` and their markup); `.valor-grid` gap `2.5rem 2rem`. `.no-caja` and `.pd-caja` lose border, radius and padding. The bento in `#recibes` stays (owner-chosen; cards there have different content and sizes) and the order form stays a card (a real object).

## Verification
Screens of `#valor`, `#no-es`, `.pd` at 1440 and 390 read by type and spacing alone; no overflow.
