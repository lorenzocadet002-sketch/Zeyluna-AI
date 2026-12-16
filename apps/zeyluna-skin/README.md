# Zeyluna AI visual interface

The visual design supplied for Zeyluna AI, connected to Zeyluna features.
Only the visible interface comes from that design; agents, conversations,
sending, approvals, options and computer remain Zeyluna's through
`src/zeyluna/adapter.ts`:

- valid session: same-origin RPC `/rpc` (cookies, Space header),
  `bootstrap`, `bots.list/create/duplicate/update/remove`,
  `threads.get/send/subscribe/answer`, real Usage data;
- no session and no reachable server: clearly labelled local demo mode
  (`window.__zeyluna.mode === "demo"`), example data, no fake
  success presented as real.

Build: `pnpm --filter @zeyluna/skin build` (output `dist/`).
