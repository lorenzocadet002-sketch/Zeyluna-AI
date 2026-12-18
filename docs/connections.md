# Connections and destinations

Zeyluna is local-first: your infrastructure, your models, your intelligence.
This page names every destination a default installation can reach, so nothing
is hidden.

## Local by default

- Web, API, worker, PostgreSQL, supervisor and Docker computers run on your
  machine or your server. The API paths are neutral: `/rpc`, `/api/v1` and
  `/api/mcp` on your own origin.
- Catalogues of MCP servers and integrations are embedded in the application
  and searched locally.
- Updates and container images come from the Zeyluna GitHub repository and
  its GHCR namespace, only when you install or update.
- Analytics, error reporting, billing, credits and hosted sandboxes are off
  unless an operator explicitly configures them.

## Outside only when you choose it

- A cloud model, voice, messaging, storage, email or sandbox provider is
  contacted only after you connect it with your own key or account. Prompts
  and files then go to that provider, named in the product before connection.
- Web search without a key uses a keyless public search endpoint; configure a
  local SearXNG instance to keep search on your infrastructure.
- Mobile push, when a device is registered, relays through Expo to Apple or
  Google push services. Closed-app push cannot work without them.
- The CLI accepts `ZEYLUNA_URL` and `ZEYLUNA_API_KEY`; the legacy
  `RAKAZO_URL` and `RAKAZO_API_KEY` names are still accepted, and conflicting
  values are rejected instead of silently chosen.
- Bridge headers: new clients send `x-zeyluna-*` alongside the legacy
  `x-rakazo-*` form; the server accepts either and rejects conflicts.
- Deep links: `zeyluna://` is accepted alongside the legacy scheme on
  receipt; generation switches only after installed-client proof.
