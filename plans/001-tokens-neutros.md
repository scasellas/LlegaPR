# 001 · Off-token neutrals into design tokens

**Status:** TOUCHES-DS (token source: the `:root` block in `home.js`, line ~133). Not REQUIRES-APPROVAL: no visible change.
**Rule:** DS-2a (hardcoded value in a file that already uses tokens). Detector, red. Canon: unverified (no `unslop` MCP connected); detector findings only.

## Problem
Six neutrals are repeated as raw hex in `home.js` while the file already has a token block:

| Value | Uses | Where (home.js) |
|---|---|---|
| `#3A342E` | 5 | `.regla` border-top, `.regla:last-child`, `footer .fila` border-top, `.frenos-lista li`, `.frenos-lista li:last-child` |
| `#CFC8BC` | 3 | `.bt-app p:last-child`, `.regla dd`, `.pedido-ok p` |
| `#B9B1A6` | 2 | `.cierre .acciones p`, `.frenos-lista s` |
| `#8F877C` | 1 | `footer .fila` |
| `#E9E2D6` | 2 | `.bt`, `.vc` backgrounds |

## Target
Add to `:root` right after `--linea: #D9D0C2;`:
```
--superficie: #E9E2D6;   /* tarjetas sobre sal */
--linea-osc: #3A342E;    /* líneas sobre tinta */
--texto-osc: #CFC8BC;    /* texto secundario sobre tinta */
--tenue-osc: #B9B1A6;    /* texto apagado sobre tinta */
--pie-osc: #8F877C;      /* letra pequeña del footer */
```
Replace each raw value with `var(--…)`.

## Repo conventions
Tokens are Spanish nouns in `:root` (`--tinta`, `--sal`, `--linea`). Follow that.

## Steps
1. Add the five lines above to `:root` in `home.js`.
2. In `home.js` CSS only, replace `#3A342E` → `var(--linea-osc)`, `#CFC8BC` → `var(--texto-osc)`, `#B9B1A6` → `var(--tenue-osc)`, `#8F877C` → `var(--pie-osc)`, `#E9E2D6` → `var(--superficie)`. Keep the token definitions themselves as hex.

## Scope bounds
Do not touch `vitrina.js` (the stand illustration's colours are the drawing, incl. Google brand colours) or `docs/embudo/kit.html`.

## Verification
`grep -ciE "#(3A342E|CFC8BC|B9B1A6|8F877C|E9E2D6)" home.js` returns 5 (the definitions). `npm test` passes. Screenshots before/after of #recibes, #reglas, #frenos, footer at 1440 are pixel-identical.
