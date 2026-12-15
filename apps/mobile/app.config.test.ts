import { afterEach, expect, it, vi } from "vite-plus/test";

// Keep config parsing independent of local env files and build credentials.
vi.mock("../../scripts/lib/public-config.ts", () => ({
  loadRepoEnv: () => ({ APP_VARIANT: process.env.APP_VARIANT }),
}));

afterEach(() => {
  vi.unstubAllEnvs();
});

async function loadConfig(variant: string | undefined) {
  vi.resetModules();
  vi.stubEnv("APP_VARIANT", variant);
  return (await import("./app.config.ts")).default;
}

it.each(["prod"])("rejects APP_VARIANT=%j before selecting production IDs", async (value) => {
  await expect(loadConfig(value)).rejects.toThrow(
    "APP_VARIANT must be development, preview, or production.",
  );
});

it.each([
<<<<<<< 3cc3cea5dcc21c622fc2abaa657655776f38e256
  [undefined, "net.akaaku.vibecodinger"],
  ["development", "net.akaaku.vibecodinger.dev"],
  ["preview", "net.akaaku.vibecodinger.preview"],
  ["production", "net.akaaku.vibecodinger"],
=======
  [undefined, "com.t3tools.t3code"],
  ["production", "com.t3tools.t3code"],
>>>>>>> 2f9ae2b53519644bab0ded6339300db33c8cf7ed
])("keeps the iOS and Android identifiers for APP_VARIANT=%j", async (value, identifier) => {
  const config = await loadConfig(value);
  expect(config.ios?.bundleIdentifier).toBe(identifier);
  expect(config.android?.package).toBe(identifier);
  expect(config.ios?.appleTeamId).toBeUndefined();
  expect(config.ios?.associatedDomains).toBeUndefined();
  expect(config.android?.intentFilters).toBeUndefined();
  expect(config.updates).toEqual({ enabled: false });
});
