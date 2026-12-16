import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { associatedPasskeyRpIds, passkeyEntitlements } from "./passkeys.js";

const root = path.resolve(import.meta.dirname, "../../..");
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as {
  build: { appId: string; mac: { entitlements: string; entitlementsInherit: string } };
};
const base = readFileSync(path.join(root, pkg.build.mac.entitlements), "utf8");

describe("associatedPasskeyRpIds", () => {
  const resourcesPath = "/Applications/Zeyluna.app/Contents/Resources";
  const profile = "/Applications/Zeyluna.app/Contents/embedded.provisionprofile";

  it("lists no domain without ZEYLUNA_PASSKEY_RP_ID, even packaged with a profile", () => {
    const exists = (file: string) => file === profile;
    expect(
      associatedPasskeyRpIds({ platform: "darwin", packaged: true, resourcesPath, exists }),
    ).toEqual([]);
    expect(
      associatedPasskeyRpIds({
        platform: "darwin",
        packaged: true,
        resourcesPath,
        exists: () => false,
      }),
    ).toEqual([]);
    expect(
      associatedPasskeyRpIds({ platform: "darwin", packaged: false, resourcesPath, exists }),
    ).toEqual([]);
    expect(
      associatedPasskeyRpIds({ platform: "win32", packaged: true, resourcesPath, exists }),
    ).toEqual([]);
  });
});

describe("passkeyEntitlements", () => {
  it("adds the application identifier and webcredentials domain to the base entitlements", () => {
    const plist = passkeyEntitlements(base, "ABCDE12345", pkg.build.appId, {
      rpId: "zeyluna.example.org",
    });
    expect(plist.startsWith(base.slice(0, base.lastIndexOf("</dict>")).trimEnd())).toBe(true);
    expect(plist).toContain(
      "<key>com.apple.application-identifier</key>\n    <string>ABCDE12345.dev.zeyluna.desktop</string>",
    );
    expect(plist).toContain(
      `<key>com.apple.developer.associated-domains</key>\n    <array>\n      <string>webcredentials:zeyluna.example.org</string>\n    </array>\n  </dict>\n</plist>`,
    );
  });

  it("marks a development build that fetches the association itself in developer mode", () => {
    const plist = passkeyEntitlements(base, "ABCDE12345", pkg.build.appId, {
      developerMode: true,
      rpId: "zeyluna.example.org",
    });
    expect(plist).toContain("<string>webcredentials:zeyluna.example.org?mode=developer</string>");
    expect(plist).toContain("<key>com.apple.security.get-task-allow</key>\n    <true/>\n  </dict>");
    expect(
      passkeyEntitlements(base, "ABCDE12345", pkg.build.appId, { rpId: "zeyluna.example.org" }),
    ).not.toContain("get-task-allow");
  });

  it("keeps helpers on the base entitlements", () => {
    expect(pkg.build.mac.entitlementsInherit).toBe(pkg.build.mac.entitlements);
    expect(base).not.toContain("associated-domains");
    expect(base).not.toContain("application-identifier");
  });

  it("rejects a malformed team or bundle identifier", () => {
    expect(() => passkeyEntitlements(base, "", pkg.build.appId)).toThrow();
    expect(() => passkeyEntitlements(base, "abcde12345", pkg.build.appId)).toThrow();
    expect(() => passkeyEntitlements(base, "ABCDE12345</string>", pkg.build.appId)).toThrow();
    expect(() => passkeyEntitlements(base, "ABCDE12345", "dev zeyluna")).toThrow();
    const derived = passkeyEntitlements(base, "ABCDE12345", pkg.build.appId, {
      rpId: "zeyluna.example.org",
    });
    expect(() =>
      passkeyEntitlements(derived, "ABCDE12345", pkg.build.appId, { rpId: "zeyluna.example.org" }),
    ).toThrow();
  });
});

describe("self-hosted passkey domain", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function load(rpId: string) {
    vi.stubEnv("ZEYLUNA_PASSKEY_RP_ID", rpId);
    vi.resetModules();
    return import("./passkeys.js");
  }

  it("defaults to no hosted domain", async () => {
    const passkeys = await load("");
    expect(passkeys.PASSKEY_RP_ID).toBe("");
    expect(
      passkeys.associatedPasskeyRpIds({
        platform: "darwin",
        packaged: true,
        resourcesPath: "/Applications/Zeyluna.app/Contents/Resources",
        exists: () => true,
      }),
    ).toEqual([]);
  });

  it("associates the build with ZEYLUNA_PASSKEY_RP_ID", async () => {
    const passkeys = await load(" Zeyluna.Example.org ");
    expect(passkeys.PASSKEY_RP_ID).toBe("zeyluna.example.org");
    expect(passkeys.passkeyEntitlements(base, "ABCDE12345", pkg.build.appId)).toContain(
      "<string>webcredentials:zeyluna.example.org</string>",
    );
  });

  it.each(["https://zeyluna.example.org", "localhost", "192.168.1.20", "zeyluna.example.org:8443"])(
    "refuses to sign entitlements for %s",
    async (rpId) => {
      const passkeys = await load(rpId);
      expect(() => passkeys.passkeyEntitlements(base, "ABCDE12345", pkg.build.appId)).toThrow(
        "ZEYLUNA_PASSKEY_RP_ID",
      );
    },
  );
});
