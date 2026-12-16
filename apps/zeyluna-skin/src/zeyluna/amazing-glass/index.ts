/*
 * Zeyluna integration of amazing-glass 0.1.0 (MIT, Ivan Tomac).
 * Vendored core lives in ./core with its LICENSE next to it.
 * Removal: delete this folder, the import + install call in
 * src/main.tsx, and the capture assertion in
 * scripts/capture-installed-session.mjs. Phase 6 CSS bubbles remain
 * underneath as the fallback at all times.
 */
import "./tokens.css";
import "./glass.css";
import "./zeyluna.css";
import { Glass } from "./core/glass";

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

const instances = new Map<HTMLElement, Glass>();
let installed = false;

function sync(): void {
  const wanted = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
    wanted.add(el);
    if (!instances.has(el)) {
      try {
        instances.set(
          el,
          new Glass(el, {
            variant: "clear",
            tone: "dark",
            params: { blur: 6, saturate: 1.4, dispersion: 0.35, rim: 0.9 },
          }),
        );
        el.dataset.zeylunaAmazingGlass = "true";
      } catch {
        /* Phase 6 CSS bubble stays as the fallback. */
      }
    }
  });
  for (const [el, glass] of instances) {
    if (!wanted.has(el) || !el.isConnected) {
      glass.destroy();
      delete el.dataset.zeylunaAmazingGlass;
      instances.delete(el);
    }
  }
}

export function installAmazingGlass(): void {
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
