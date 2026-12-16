import { describe, expect, it } from "vitest";
import { launchedPageAppId, launcherExecutable, pageAppArgument } from "./page-app-launch.js";

describe("launchedPageAppId", () => {
  it("reads the app a launcher started on Windows and Linux", () => {
    const argv = ["C:\\Zeyluna\\Zeyluna.exe", pageAppArgument("app_1-B")];
    expect(launchedPageAppId(argv, "win32")).toBe("app_1-B");
    expect(launchedPageAppId(argv, "linux")).toBe("app_1-B");
  });

  it("starts Zeyluna itself on macOS and for an id that is not plain", () => {
    expect(launchedPageAppId(["Zeyluna", "--page-app=app1"], "darwin")).toBeNull();
    expect(launchedPageAppId(["zeyluna", "--page-app=../app1"], "linux")).toBeNull();
    expect(launchedPageAppId(["zeyluna", "--page-app="], "linux")).toBeNull();
    expect(launchedPageAppId(["zeyluna"], "win32")).toBeNull();
  });
});

describe("launcherExecutable", () => {
  it("runs the AppImage when there is one, otherwise Zeyluna's own executable", () => {
    expect(launcherExecutable({ APPIMAGE: "/home/a/Zeyluna.AppImage" }, "/tmp/.mount/zeyluna")).toBe(
      "/home/a/Zeyluna.AppImage",
    );
    expect(launcherExecutable({}, "/opt/zeyluna/zeyluna")).toBe("/opt/zeyluna/zeyluna");
  });
});
