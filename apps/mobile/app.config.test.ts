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
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
  [undefined, "net.akaaku.vibecodinger"],
  ["development", "net.akaaku.vibecodinger.dev"],
  ["preview", "net.akaaku.vibecodinger.preview"],
  ["production", "net.akaaku.vibecodinger"],
=======
  [undefined, "com.t3tools.t3code"],
  ["production", "com.t3tools.t3code"],
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
])("keeps the iOS and Android identifiers for APP_VARIANT=%j", async (value, identifier) => {
  const config = await loadConfig(value);
  expect(config.ios?.bundleIdentifier).toBe(identifier);
  expect(config.android?.package).toBe(identifier);
  expect(config.ios?.appleTeamId).toBeUndefined();
  expect(config.ios?.associatedDomains).toBeUndefined();
  expect(config.android?.intentFilters).toBeUndefined();
  expect(config.updates).toEqual({ enabled: false });
});
