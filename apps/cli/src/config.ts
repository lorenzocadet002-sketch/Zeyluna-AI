import { chmod, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

export type CliConfig = { url: string; key: string };

export function configPath(env: NodeJS.ProcessEnv = process.env): string {
  const base = env.XDG_CONFIG_HOME || path.join(homedir(), ".config");
  return path.join(base, "rakazo", "config.json");
}

function aliased(env: NodeJS.ProcessEnv, zeyluna: string, legacy: string): string | undefined {
  const current = env[zeyluna];
  const old = env[legacy];
  if (current && old && current.replace(/\/+$/, "") !== old.replace(/\/+$/, "")) {
    throw new Error(`${zeyluna} and ${legacy} differ; set only one of them.`);
  }
  return current || old;
}

/** The server and key to use: environment first, then what `zeyluna login` saved. */
export async function loadConfig(env: NodeJS.ProcessEnv = process.env): Promise<CliConfig | null> {
  const fromEnv = (url: string, key: string) => ({ url: url.replace(/\/+$/, ""), key });
  const envUrl = aliased(env, "ZEYLUNA_URL", "RAKAZO_URL");
  const envKey = aliased(env, "ZEYLUNA_API_KEY", "RAKAZO_API_KEY");
  // The environment alone is enough; a broken saved file must not stand in its way.
  if (envUrl && envKey) return fromEnv(envUrl, envKey);
  let saved: Partial<CliConfig> = {};
  try {
    saved = JSON.parse(await readFile(configPath(env), "utf8")) as Partial<CliConfig>;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  const url = envUrl || saved.url;
  // A saved key goes only to the server it was saved for, never to one the environment names.
  const sameServer = !envUrl || envUrl.replace(/\/+$/, "") === saved.url?.replace(/\/+$/, "");
  const key = envKey || (sameServer ? saved.key : undefined);
  return url && key ? { url: url.replace(/\/+$/, ""), key } : null;
}

/** Saved readable by this user only, since the key acts as them. */
export async function saveConfig(
  config: CliConfig,
  env: NodeJS.ProcessEnv = process.env,
): Promise<string> {
  const file = configPath(env);
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  // A mode given on creation leaves an existing folder or file as open as it was.
  await chmod(path.dirname(file), 0o700);
  // A new file replaces the old one, so the key never sits in a file others can read.
  const fresh = `${file}.${process.pid}.tmp`;
  await writeFile(fresh, `${JSON.stringify(config, null, 2)}\n`, { mode: 0o600, flag: "wx" });
  await rename(fresh, file);
  return file;
}
