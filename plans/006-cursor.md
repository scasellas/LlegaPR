# 006 · The custom blend-mode cursor

**Status:** REQUIRES-APPROVAL
**Rule:** judgement (no detector). A white `mix-blend-mode: difference` dot that grows over links is one of the most common "creative-dev template" tells, and it hides the real pointer's affordances (text cursor, hand).

## Decision before Step 1 (owner)
- **Route A, remove it:** delete the `.cursor` element, its CSS and its JS; hover states already answer the pointer.
- **Route B, keep it:** it was added on request ("AWWWARDS"); record that here and close.

## Steps (Route A only)
Remove `.cursor` CSS rules, the cursor element, and its `pointermove` handler in `home.js`. Verify no JS errors and hover states unchanged.
