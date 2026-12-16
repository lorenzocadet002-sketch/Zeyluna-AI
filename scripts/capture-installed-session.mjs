// Capture the installed interface AFTER sign-in, with the real session
// cookie issued by the installation test. Proves the friend visual
// architecture (dark, multi-agent sidebar) in a real installation,
// not demo mode. Usage:
//   node scripts/capture-installed-session.mjs <cookie-file> <out-prefix>
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const [cookieFile, outPrefix = "zeyluna-session"] = process.argv.slice(2);
if (!cookieFile) throw new Error("cookie file argument required");
const origin = "http://127.0.0.1:5173";

const cookies = readFileSync(cookieFile, "utf8")
  .split("\n")
  .map((line) => line.replace(/^#HttpOnly_/, ""))
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => line.split("\t"))
  .filter((parts) => parts.length >= 7)
  .map((parts) => ({ name: parts[5], value: parts[6], url: origin }));

const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--remote-debugging-port=9222",
    "--user-data-dir=/tmp/zeyluna-capture-profile",
    "--window-size=1920,1200",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function waitForDebugger() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:9222/json/list");
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      /* chrome not up yet */
    }
    await sleep(500);
  }
  throw new Error("Chrome DevTools endpoint never came up");
}

const ws = new WebSocket(await waitForDebugger());
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});
let seq = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(String(event.data));
  const waiter = pending.get(message.id);
  if (waiter) {
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(JSON.stringify(message.error)));
    else waiter.resolve(message.result);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    seq += 1;
    pending.set(seq, { resolve, reject });
    ws.send(JSON.stringify({ id: seq, method, params }));
  });
const evaluate = async (expression) => {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result?.value;
};
const screenshot = async (path) => {
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(path, Buffer.from(data, "base64"));
  console.log(`captured ${path}`);
};

try {
  await send("Page.enable");
  await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1920,
    height: 1200,
    deviceScaleFactor: 1,
    mobile: false,
  });
  for (const cookie of cookies) await send("Network.setCookie", cookie);
  await send("Page.navigate", { url: `${origin}/` });

  let text = "";
  for (let attempt = 0; attempt < 60; attempt += 1) {
    await sleep(1000);
    text = String(await evaluate("document.body ? document.body.innerText : ''"));
    if (text.includes("Research") && text.includes("Operations")) break;
  }
  console.log(`url: ${await evaluate("location.href")}`);
  console.log(text.slice(0, 2000));
  await screenshot(`${outPrefix}-sidebar.png`);
  if (text.includes("Local demo mode")) throw new Error("capture fell back to demo mode");
  for (const name of ["Research", "Code", "Operations"]) {
    if (!text.includes(name)) throw new Error(`sidebar agent missing after sign-in: ${name}`);
  }
  const background = await evaluate(
    "getComputedStyle(document.body).backgroundColor + '|' + document.documentElement.dataset.theme",
  );
  console.log(`background/theme: ${background}`);

  // Phase 6 glass bubbles: the active agent carries a translucent bubble,
  // and hovering another agent grows its bubble slightly.
  const glass = await evaluate(`(() => {
    const active = document.querySelector('.sand-agent-item[data-active]');
    if (!active) return 'missing-active-agent';
    const style = getComputedStyle(active);
    return [active.getAttribute('aria-label'), style.backgroundColor, style.backdropFilter].join('|');
  })()`);
  console.log(`active agent glass: ${glass}`);
  if (!String(glass).includes("blur"))
    throw new Error(`active agent glass bubble missing: ${glass}`);
  const amazing = await evaluate(`(() => {
    const active = document.querySelector('.sand-agent-item[data-active]');
    const layer = active?.querySelector(':scope > .ag-refract');
    if (!layer) return 'missing-amazing-glass-layer';
    const style = getComputedStyle(layer);
    return [active.dataset.zeylunaAmazingGlass, style.opacity, style.backdropFilter].join('|');
  })()`);
  console.log(`active agent amazing-glass: ${amazing}`);
  if (!String(amazing).startsWith("true|1|"))
    throw new Error(`amazing-glass refraction layer missing: ${amazing}`);
  const hoverRect = await evaluate(`(() => {
    const item = document.querySelector('.sand-agent-item[aria-label="Code"]');
    if (!item) return null;
    const rect = item.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  })()`);
  if (hoverRect) {
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: hoverRect.x,
      y: hoverRect.y,
    });
    await sleep(600);
    const hoverTransform = await evaluate(
      "getComputedStyle(document.querySelector('.sand-agent-item[aria-label=\"Code\"]')).transform",
    );
    console.log(`hover agent transform: ${hoverTransform}`);
    await screenshot(`${outPrefix}-hover.png`);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 900, y: 600 });
    await sleep(300);
  }

  // Account menu: open it from the sidebar account button and capture it.
  await evaluate("document.querySelector('.sand-agents-sidebar__account > button')?.click()");
  await sleep(800);
  await screenshot(`${outPrefix}-account.png`);
  await evaluate("document.querySelector('.sand-agents-sidebar__account > button')?.click()");
  await sleep(400);

  // Settings: use the interface's own global settings shortcut. Clicking a
  // generic "Settings" control opens the active agent's settings instead.
  await evaluate(
    "document.dispatchEvent(new KeyboardEvent('keydown', { key: ',', ctrlKey: true, bubbles: true, cancelable: true }))",
  );
  let settingsText = "";
  for (let attempt = 0; attempt < 30; attempt += 1) {
    await sleep(1000);
    settingsText = String(await evaluate("document.body ? document.body.innerText : ''"));
    if (settingsText.includes("Router") && settingsText.includes("Usage & Billing")) break;
  }
  console.log(settingsText.slice(0, 2000));
  await screenshot(`${outPrefix}-settings.png`);
  if (!settingsText.includes("General")) throw new Error("General section missing in settings");
  if (!settingsText.includes("Router")) throw new Error("Router section missing in settings");
  if (!settingsText.includes("Usage & Billing"))
    throw new Error("Usage & Billing section missing in settings");
} finally {
  ws.close();
  chrome.kill("SIGTERM");
}
