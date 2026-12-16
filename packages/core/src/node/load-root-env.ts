import { existsSync } from "node:fs";
import path from "node:path";
import { config } from "dotenv";

/**
 * Phase 4 renamed every RAKAZO_* variable to ZEYLUNA_*. Existing installs
 * still carry the old names in their .env or service environment, so each
 * legacy variable is accepted as a fallback: the new name always wins and
 * nothing an operator already configured stops working.
 */
export function aliasLegacyEnv(env: Record<string, string | undefined> = process.env) {
  for (const [key, value] of Object.entries(env)) {
    if (!key.startsWith("RAKAZO_") || value === undefined) continue;
    const renamed = `ZEYLUNA_${key.slice("RAKAZO_".length)}`;
    if (env[renamed] === undefined) env[renamed] = value;
  }
}

export function loadRootEnv(options: { allowInTests?: boolean } = {}) {
  // Test runners and verification CLIs supply their own isolated environment.
  // Loading a developer's credentials here also changes otherwise offline tests.
  if (process.env.NODE_ENV === "test" && !options.allowInTests) return;
  // A host that passes the whole environment itself (the desktop app) must not pick up a stray
  // `.env` from a parent directory such as the person's home.
  aliasLegacyEnv();
  if (process.env.ZEYLUNA_ENV_FILE === "none") return;
  let dir = process.cwd();
  for (let i = 0; i < 8; i += 1) {
    const candidate = path.join(dir, ".env");
    if (existsSync(candidate)) {
      config({ path: candidate, override: false });
      aliasLegacyEnv();
      if (process.env.DATA_DIR && !path.isAbsolute(process.env.DATA_DIR)) {
        process.env.DATA_DIR = path.resolve(dir, process.env.DATA_DIR);
      }
      return;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  config();
  aliasLegacyEnv();
}
