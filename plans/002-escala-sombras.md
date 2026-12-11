# 002 · Shadows only for real layers

**Status:** none (no fork). **Canon:** DEC-4 (hard), KR-5. **Detector:** E-8, 11 hits.

## Problem
`home.js`: `.cintas .cinta` (`0 18px 40px -18px …`), `.pildora` (`0 14px 30px -14px …`), `.bt:hover` (`0 30px 60px -30px …`), `.pedido` (`0 40px 80px -30px rgba(0,0,0,.6)`) put shadows on things that are not layers.

## Target
Remove those four `box-shadow` declarations. Keep: the header (`.barra.vidrio`, sticky = real layer), the hero stickers `.sk` (they float above the stand), and the stand illustration's own shadows (`.mini-cara`, `.mini-base`, `.vit-tel`, `.chip` glow), which are part of a drawing. Keep focus rings and inset hairlines.

## Verification
Ribbons, bento hover, `.pildora`, order form at 1440 and 390 have no drop shadow; nothing else changes.
