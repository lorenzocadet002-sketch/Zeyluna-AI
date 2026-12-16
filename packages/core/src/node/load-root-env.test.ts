import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { aliasLegacyEnv, loadRootEnv } from "./load-root-env.js";

let root: string;
beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), "zeyluna-env-test-"));
  writeFileSync(path.join(root, ".env"), "ZEYLUNA_TEST_ENV_SENTINEL=fixture\nDATA_DIR=./data\n");
  vi.spyOn(process, "cwd").mockReturnValue(root);
  vi.stubEnv("ZEYLUNA_TEST_ENV_SENTINEL", undefined);
  vi.stubEnv("DATA_DIR", undefined);
  vi.stubEnv("VERIFY_PROVIDERS", undefined);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  rmSync(root, { recursive: true, force: true });
});

describe("root environment loading", () => {
  it("does not import local configuration into test processes", () => {
    vi.stubEnv("NODE_ENV", "test");
    loadRootEnv();
    expect(process.env.ZEYLUNA_TEST_ENV_SENTINEL).toBeUndefined();
    expect(process.env.DATA_DIR).toBeUndefined();
  });

  it("loads development configuration and anchors relative data paths to its directory", () => {
    vi.stubEnv("NODE_ENV", "development");
    loadRootEnv();
    expect(process.env.ZEYLUNA_TEST_ENV_SENTINEL).toBe("fixture");
    expect(process.env.DATA_DIR).toBe(path.join(root, "data"));
  });

  it("reads no file when the host supplies the whole environment", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ZEYLUNA_ENV_FILE", "none");
    loadRootEnv();
    expect(process.env.ZEYLUNA_TEST_ENV_SENTINEL).toBeUndefined();
  });

  it("preserves configuration supplied by the caller", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("ZEYLUNA_TEST_ENV_SENTINEL", "caller");
    loadRootEnv();
    expect(process.env.ZEYLUNA_TEST_ENV_SENTINEL).toBe("caller");
  });

  it("loads configuration when a live verification explicitly opts in", () => {
    vi.stubEnv("NODE_ENV", "test");
    loadRootEnv({ allowInTests: true });
    expect(process.env.ZEYLUNA_TEST_ENV_SENTINEL).toBe("fixture");
  });
});

describe("legacy environment names", () => {
  it("accepts RAKAZO_* as a fallback and lets ZEYLUNA_* win", () => {
    const env: Record<string, string | undefined> = {
      RAKAZO_HOST: "legacy-host",
      RAKAZO_IMAGE_TAG: "legacy-tag",
      ZEYLUNA_IMAGE_TAG: "new-tag",
    };
    aliasLegacyEnv(env);
    expect(env.ZEYLUNA_HOST).toBe("legacy-host");
    expect(env.ZEYLUNA_IMAGE_TAG).toBe("new-tag");
  });
});
