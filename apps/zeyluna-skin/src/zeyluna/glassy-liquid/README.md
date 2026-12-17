# glassy-liquid in Zeyluna

Vendored glassy-liquid 0.1.0 engine, MIT License, Copyright (c) 2026
thirtynine (9und30); see `LICENSE` and `NOTICE` in this folder. Source
archive supplied by Lorenzo on 2026-12-17 (`glassy-liquid-main`).
Only the refraction engine is vendored (`core/`: env, maps, optics,
png, shape, spring; `engine/`: appearance, materials, observe,
styles, surface, svg-filter). No runtime dependency, no network call
in the vendored engine. Chromium refracts the live page backdrop;
Safari/Firefox without a declared `glass-scene` get the documented
frosted fallback. This replaces the amazing-glass integration of
2026-12-16 at Lorenzo's request; phase 6 CSS bubbles remain underneath
as fallback either way.

## Exact locations touched

1. This folder: `apps/zeyluna-skin/src/zeyluna/glassy-liquid/`
   (`index.ts` wrapper, `zeyluna.css` dosing, vendored engine).
2. `apps/zeyluna-skin/src/main.tsx`: one import of
   `installGlassyLiquid` and one call before mounting.
3. `scripts/capture-installed-session.mjs`: one assertion logging the
   active agent refraction layer.
4. Removed: `apps/zeyluna-skin/src/zeyluna/amazing-glass/` and its
   import/call/assertion (documented replacement, nothing else).

Surfaces: agent items, settings nav items, account button, Channels
toggle, composer attach (+) and microphone. Window controls excluded.
The layer is invisible at rest; it appears on active/open/hover/focus/
press. Phase 6 CSS bubbles remain underneath as fallback.

## Removal procedure

Delete this folder, remove the import + call in `src/main.tsx`, remove
the capture assertion. Nothing else depends on it; phase 6 glass
bubbles keep working unchanged.
