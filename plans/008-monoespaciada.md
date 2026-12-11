# 008 · Monospace (DM Mono) in the interface

**Status:** REQUIRES-APPROVAL · TOUCHES-DS. **Canon:** KR-19 (hard): monospace only for code, commands and diffs; not for labels, numbers or interface elements.

## Decision before Step 1 (owner)
DM Mono is one of the three brand fonts in `docs/marca/`. After plan 007 it remains on: the hero kicker, vitrina step labels and progress rail, the bento spec chips, the guarantee days, the demo tag, the illustration note.
- **Route A, follow the canon:** replace `var(--mono)` in those roles with the text face (Bricolage) at 600, sentence case, no tracking; update the brand doc to two fonts.
- **Route B, keep DM Mono as a brand voice:** record here that it is a brand decision and close.
Tradeoff: A removes a widely recognised generated-UI tell; B keeps the current look.
