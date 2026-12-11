# 004 · Order-form fine print at 14px

**Status:** none.
**Rule:** J-5 (body text below 14px). Detector, orange. Judgement: of 11 J-5 hits only this one is running body text; the rest are mono labels, stickers and the drawn phone.

## Problem
`home.js` `.pedido .consent { font-size: .85rem; color: var(--gris); }` = 13.6px, the sentence a buyer reads before pressing the button.

## Target
`.pedido .consent { font-size: .875rem; line-height: 1.45; color: var(--gris); }`

## Verification
Form at 390: consent reads at 14px, no wrap overflow; `form.mjs` 390 and 375 `ok:true`.
