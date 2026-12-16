# amazing-glass in Zeyluna

Vendored amazing-glass 0.1.0, MIT License, Copyright (c) 2026 Ivan Tomac
(see `LICENSE` in this folder). Source archive supplied by Lorenzo on
2026-12-16 (`amazing-glass-main`). Only the refraction core is vendored
(`core/`: backdrop, fallback, filter, glass, looks, maps, optics,
params) plus `tokens.css` and `glass.css`. No runtime dependency, no
network call. Refraction is complete in Chromium; Safari/Firefox get
the documented frost/tint/rim fallback.

## Exact locations touched

1. This folder: `apps/zeyluna-skin/src/zeyluna/amazing-glass/`
   (`index.ts` wrapper, `zeyluna.css` dosing, vendored core + CSS).
2. `apps/zeyluna-skin/src/main.tsx`: one import of
   `installAmazingGlass` and one call before mounting.
3. `scripts/capture-installed-session.mjs`: one assertion logging the
   active agent refraction layer.

Surfaces: agent items, settings nav items, account button, Channels
toggle, composer attach (+) and microphone. Window controls excluded.
The layer is invisible at rest; it appears on active/open/hover/focus/
press. Phase 6 CSS bubbles remain underneath as fallback.

## Removal procedure

Delete this folder, remove the import + call in `src/main.tsx`, remove
the capture assertion. Nothing else depends on it; phase 6 glass
bubbles keep working unchanged.
