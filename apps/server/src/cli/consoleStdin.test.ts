import { describe, expect, it } from "vite-plus/test";

import { attachConsoleStdin, interactiveStdin } from "./consoleStdin.ts";

function makeFixture(overrides?: Parameters<typeof attachConsoleStdin>[0]) {
  const env: NodeJS.ProcessEnv = { T3CODE_DESKTOP_CLI_LAUNCHER: "1" };
  let opened = 0;
  let attachedStdin: { readonly isTTY?: boolean } | undefined;
  const io: Parameters<typeof attachConsoleStdin>[0] = {
    platform: "win32",
    env,
    fstatSync: () => ({ isCharacterDevice: () => true }),
    openSync: () => {
      opened += 1;
      return 42;
    },
    closeSync: () => {},
    isatty: (fd) => fd !== 0,
    createReadStream: () => ({ isTTY: true, on: () => {} }),
    setStdin: (stdin) => {
      attachedStdin = stdin;
    },
    ...overrides,
  };
<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
});
vi.mock("@vibecodinger/shared/HostProcess", () => ({ Platform: { defaultValue: io.platform } }));

const originalStdin = Object.getOwnPropertyDescriptor(process, "stdin")!;

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.stubEnv("VIBECODINGER_DESKTOP_CLI_LAUNCHER", "1");
});

afterEach(() => {
  Object.defineProperty(process, "stdin", originalStdin);
  vi.unstubAllEnvs();
});
=======
  return {
    io,
    env,
    openedCount: () => opened,
    attachedStdin: () => attachedStdin,
  };
}
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f

describe("attachConsoleStdin", () => {
  it("reopens the console when Node replaces missing Windows stdin with NUL", () => {
    const fixture = makeFixture();

    expect(attachConsoleStdin(fixture.io)).toBe(42);
    expect(fixture.attachedStdin()?.isTTY).toBe(true);
    expect(interactiveStdin()).toBe(42);
<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
    expect(process.env.VIBECODINGER_DESKTOP_CLI_LAUNCHER).toBeUndefined();
=======
    expect(fixture.env.T3CODE_DESKTOP_CLI_LAUNCHER).toBeUndefined();
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f
  });

  it("preserves redirected pipe input", () => {
    const fixture = makeFixture({
      fstatSync: () => ({ isCharacterDevice: () => false }),
    });

    expect(attachConsoleStdin(fixture.io)).toBeUndefined();
    expect(fixture.attachedStdin()).toBeUndefined();
    expect(interactiveStdin()).toBe("inherit");
    expect(fixture.openedCount()).toBe(0);
  });

  it.each(["console input", "non-Windows"] as const)("leaves %s alone", (scenario) => {
    const fixture = makeFixture(
      scenario === "console input" ? { isatty: () => true } : { platform: "darwin" },
    );

<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
  it.each(["console input", "redirected output", "unmarked process", "non-Windows"])(
    "leaves %s alone",
    async (scenario) => {
      if (scenario === "console input") io.isatty.mockReturnValue(true);
      if (scenario === "redirected output") io.isatty.mockReturnValue(false);
      if (scenario === "unmarked process") delete process.env.VIBECODINGER_DESKTOP_CLI_LAUNCHER;
      if (scenario === "non-Windows") io.platform.mockReturnValue("darwin");
      const { attachConsoleStdin, interactiveStdin } = await import("./consoleStdin.ts");
      expect(attachConsoleStdin()).toBeUndefined();
      expect(interactiveStdin()).toBe("inherit");
      expect(io.open).not.toHaveBeenCalled();
      expect(process.env.VIBECODINGER_DESKTOP_CLI_LAUNCHER).toBeUndefined();
    },
  );

  it("keeps inherited input when CONIN$ cannot be opened", async () => {
    io.open.mockImplementation(() => {
      throw new Error("ENOENT");
    });
    const { attachConsoleStdin, interactiveStdin } = await import("./consoleStdin.ts");
    expect(attachConsoleStdin()).toBeUndefined();
=======
    expect(attachConsoleStdin(fixture.io)).toBeUndefined();
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f
    expect(interactiveStdin()).toBe("inherit");
    expect(fixture.openedCount()).toBe(0);
    expect(fixture.env.T3CODE_DESKTOP_CLI_LAUNCHER).toBeUndefined();
  });
});
