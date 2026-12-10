import { describe, expect, it } from "vite-plus/test";

import { resolveDesktopAppControlAddress } from "./desktopAppControl.ts";

describe("resolveDesktopAppControlAddress", () => {
  it.each([
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
    ["linux", "/tmp", "/tmp/vibecodinger-1000", 107],
    ["linux", "/var/tmp/custom", "/var/tmp/custom/vibecodinger-1000", 107],
    ["linux", `/tmp/${"x".repeat(120)}`, "/tmp/vibecodinger-1000", 107],
    ["darwin", `/tmp/${"é".repeat(30)}`, "/tmp/vibecodinger-1000", 103],
    ["darwin", `/tmp/${"x".repeat(50)}`, `/tmp/${"x".repeat(50)}/vibecodinger-1000`, 103],
=======
    ["linux", "/tmp", "/tmp/t3code-1000", 107],
    ["linux", `/tmp/${"x".repeat(120)}`, "/tmp/t3code-1000", 107],
    ["darwin", `/tmp/${"x".repeat(56)}`, `/tmp/${"x".repeat(56)}/t3code-1000`, 103],
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
  ] as const)("keeps %s sockets short under %s", (platform, tempDir, directory, maxBytes) => {
    const first = resolveDesktopAppControlAddress({
      stateDir: `/home/user/${"long/".repeat(40)}userdata`,
      platform,
      tempDir,
      userId: 1000,
      joinPath: (...segments) => segments.join("/"),
    });
    const second = resolveDesktopAppControlAddress({
      stateDir: "/home/user/.vibecodinger/other/userdata",
      platform,
      tempDir,
      userId: 1000,
      joinPath: (...segments) => segments.join("/"),
    });

    expect(new TextEncoder().encode(first.address).byteLength).toBeLessThanOrEqual(maxBytes);
    expect(first.directory).toBe(directory);
    expect(first.address).not.toBe(second.address);
  });

  it("uses a Windows named pipe", () => {
    const result = resolveDesktopAppControlAddress({
      stateDir: "C:\\Users\\user\\.vibecodinger\\userdata",
      platform: "win32",
      tempDir: "C:\\Temp",
      userId: undefined,
      joinPath: (...segments) => segments.join("\\"),
    });

    expect(result.directory).toBeNull();
    expect(result.address).toMatch(/^\\\\\.\\pipe\\vibecodinger-app-[a-f0-9]{24}$/);
  });
});
