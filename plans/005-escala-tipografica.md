# 005 · A type scale (71 distinct font sizes)

**Status:** REQUIRES-APPROVAL · TOUCHES-DS
**Rule:** J-10 (no type scale). Detector, orange.

## Decision before Step 1 (owner)
- **Route A, tokens only:** define ~7 steps (`--t-1` … `--t-7`, e.g. .875 / 1 / 1.25 / 1.6 / 2.2 / 3.4 / display clamp) and snap every `font-size` in `home.js` to the nearest step. Visible change: many headings move a few px; some sections tighten.
- **Route B, leave it:** the page is one hand-tuned landing page; per-block sizes are deliberate. Record that decision here and close.
Tradeoff: A makes the page read as one system and eases future pages; B keeps the current tuned look with zero risk.

## Steps (Route A only)
1. List all `font-size` values in `home.js` (`grep -o "font-size: [^;]*" home.js | sort | uniq -c`).
2. Define the steps in `:root`; map each value to the closest step; keep the vitrina stand drawing (`.arte`, `.vit-tel`) out of scope.
3. Screenshot every section at 1440 and 390 before/after; the owner signs off.
