/*
 * Zeyluna integration of glassy-liquid 0.1.0 (MIT, thirtynine / 9und30).
 * Only the refraction engine is vendored in ./core and ./engine, with
 * LICENSE and NOTICE next to it. Removal: delete this folder, the import
 * + install call in src/main.tsx, and the capture assertion in
 * scripts/capture-installed-session.mjs. Phase 6 CSS bubbles remain
 * underneath as the fallback at all times.
 */
import "./zeyluna.css";
import { glass, type GlassSurface } from "./engine/surface";

/* Noble surfaces only: agents, settings sections, account, Channels,
 * composer attach (+) and microphone. Window controls are excluded. */
const SELECTOR = [
  ".sand-agent-item",
  ".sand-settings-nav__item",
  ".sand-agents-sidebar__account > button",
  '.sand-chat-header__controls [data-info-row="channels"]',
  '.sand-prompt-actions-row button[aria-label="Attach file"]',
  '.sand-prompt-actions-row button[aria-label="Start voice input"]',
  '.sand-prompt-actions-row button[aria-label="Stop dictation"]',
].join(",");

const instances = new Map<HTMLElement, GlassSurface>();
let installed = false;

function radiusFor(el: HTMLElement): number | "capsule" {
  if (el.matches(".sand-agent-item, .sand-settings-nav__item")) return 14;
  if (el.matches(".sand-agents-sidebar__account > button")) return 12;
  return "capsule";
}

function sync(): void {
  const wanted = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
    wanted.add(el);
    if (!instances.has(el)) {
      try {
        instances.set(
          el,
          glass(el, {
            material: "clear",
            appearance: "dark",
            radius: radiusFor(el),
            bezel: 14,
            blur: 2,
            refraction: 10,
            dispersion: 0.18,
            specular: 0.9,
            fill: "rgba(255,255,255,0.055)",
            shadow: false,
          }),
        );
        el.dataset.zeylunaGlassyLiquid = "true";
      } catch {
        /* Phase 6 CSS bubble stays as the fallback. */
      }
    }
  });
  for (const [el, surface] of instances) {
    if (!wanted.has(el) || !el.isConnected) {
      surface.destroy();
      delete el.dataset.zeylunaGlassyLiquid;
      instances.delete(el);
    }
  }
}

export function installGlassyLiquid(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      sync();
    });
  };
  new MutationObserver(queue).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-active", "aria-expanded", "aria-label"],
  });
  queue();
}
