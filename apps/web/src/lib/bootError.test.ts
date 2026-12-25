<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
import type {
  DesktopBridge,
  DesktopCliCommandState,
  DesktopUpdateState,
} from "@vibecodinger/contracts";
import { describe, expect, it, vi } from "vite-plus/test";
=======
import type { DesktopBridge, DesktopCliCommandState } from "@vibecodinger/contracts/ipc";
import { describe, expect, it } from "vite-plus/test";
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0

import { type BootErrorEnvironment, buildErrorReport, resolveTriageCommand } from "./bootError";

const desktopWith = (getState: () => Promise<DesktopCliCommandState>) =>
  ({ cliCommand: { getState } }) as unknown as DesktopBridge;

const notOnPath = (launcherPath: string | null): DesktopCliCommandState => ({
  supported: launcherPath !== null,
  installedPath: null,
  onPath: false,
  launcherPath,
});

describe("resolveTriageCommand", () => {
  it("prefers t3 on PATH, then the desktop launcher", async () => {
    const onPath = { ...notOnPath("/home/me/.vibecodinger/bin/vibecodinger"), onPath: true };
    await expect(resolveTriageCommand(desktopWith(async () => onPath))).resolves.toBe(
      "vibecodinger triage",
    );
    await expect(
      resolveTriageCommand(
        desktopWith(async () => notOnPath("/home/me/.vibecodinger/bin/vibecodinger")),
      ),
    ).resolves.toBe("/home/me/.vibecodinger/bin/vibecodinger triage");
  });

<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
  it("quotes launcher paths for the shell that runs them", async () => {
    await expect(
      resolveTriageCommand(
        desktopWith(async () => notOnPath("/Users/O'Neil/.vibecodinger/bin/vibecodinger")),
      ),
    ).resolves.toBe(`'/Users/O'"'"'Neil/.vibecodinger/bin/vibecodinger' triage`);
    await expect(
      resolveTriageCommand(
        desktopWith(async () => notOnPath("C:\\Users\\Me\\.vibecodinger\\bin\\vibecodinger.cmd")),
      ),
    ).resolves.toBe("C:\\Users\\Me\\.vibecodinger\\bin\\vibecodinger.cmd triage");
    await expect(
      resolveTriageCommand(
        desktopWith(async () =>
          notOnPath("C:\\Users\\Jo O'Neil\\.vibecodinger\\bin\\vibecodinger.cmd"),
        ),
      ),
    ).resolves.toBe("& 'C:\\Users\\Jo O''Neil\\.vibecodinger\\bin\\vibecodinger.cmd' triage");
  });

  it("falls back to npx without a usable desktop launcher", async () => {
    using _warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(resolveTriageCommand(undefined)).resolves.toBe("vibecodinger triage");
    await expect(resolveTriageCommand({} as DesktopBridge)).resolves.toBe("vibecodinger triage");
    await expect(resolveTriageCommand(desktopWith(async () => notOnPath(null)))).resolves.toBe(
      "vibecodinger triage",
    );
    const staleWindowsPathEntry = { ...notOnPath(null), supported: true, onPath: true };
    await expect(
      resolveTriageCommand(desktopWith(async () => staleWindowsPathEntry)),
    ).resolves.toBe("vibecodinger triage");
    await expect(
      resolveTriageCommand(desktopWith(() => Promise.reject(new Error("ipc closed")))),
    ).resolves.toBe("vibecodinger triage");
=======
  it("in WSL-only mode runs the Windows launcher whatever the distro's PATH says", async () => {
    const launcher = "C:\\Users\\me\\.t3\\bin\\t3.cmd";
    for (const onPath of [false, true]) {
      const state = { ...notOnPath(launcher), onPath, wslDistro: "Ubuntu" };
      await expect(resolveTriageCommand(desktopWith(async () => state))).resolves.toBe(
        `${launcher} triage`,
      );
    }
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
  });
});

const environment: BootErrorEnvironment = {
  version: "0.1.3-nightly.20261026.3707",
  channel: "nightly",
  surface: "web",
  platform: "MacIntel",
  userAgent: "Test",
  time: "2026-10-26T00:00:00.000Z",
};

describe("buildErrorReport", () => {
  it("drops hosts and tokens from URLs in the error", () => {
    const error = new TypeError(
      "Failed to fetch dynamically imported module: http://studio.tail1234.ts.net:3773/assets/a.js?pair=SECRET#token=SECRET",
      {
        cause: new Error(
          "ws://studio.tail1234.ts.net:3773/ws?token=SECRET closed, main-a.js?sig=SECRET",
        ),
      },
    );
    error.stack = `TypeError: ${error.message}\n    at http://studio.tail1234.ts.net:3773/src/main.tsx?t=1:10:5`;
    const report = buildErrorReport(error, environment);
    expect(report).not.toContain("SECRET");
    expect(report).not.toContain("tail1234");
    expect(report).toContain("module: /assets/a.js\n    at /src/main.tsx:10:5");
    expect(report).toContain("Caused by: Error: /ws closed, main-a.js");
    expect(report).toContain("Version: 0.1.3-nightly.20261026.3707");
  });
});
