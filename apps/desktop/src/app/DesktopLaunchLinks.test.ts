<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
// @effect-diagnostics nodeBuiltinImport:off globalFetchInEffect:off - Hosted handoff test uses a real localhost listener without an OpenAI account.
=======
// oxlint-disable effecttsgo/node-builtin-import, effecttsgo/global-fetch-in-effect -- Hosted handoff test uses a real localhost listener without an OpenAI account.
import * as NodeFS from "node:fs";
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
import * as NodeHttp from "node:http";
import * as NodePathLayer from "@effect/platform-node/NodePath";
import { codexAuthHandoffUrl, readCodexAuthDelivery } from "@vibecodinger/shared/codexAuthHandoff";
import { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import { ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import * as HostProcess from "@vibecodinger/shared/HostProcess";
import { assert, describe, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
import { beforeEach, vi } from "vite-plus/test";

=======
import * as Ref from "effect/Ref";
import { afterAll, beforeEach, vi } from "vite-plus/test";

const clerkStateDir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-desktop-clerk-"));
afterAll(() => {
  NodeFS.rmSync(clerkStateDir, { recursive: true, force: true });
});

const {
  createClerkBridgeMock,
  requestSingleInstanceLockMock,
  setDesktopNameMock,
  storageAdapter,
  storageMock,
} = vi.hoisted(() => ({
  createClerkBridgeMock: vi.fn(),
  requestSingleInstanceLockMock: vi.fn((_additionalData?: Record<string, unknown>) => true),
  setDesktopNameMock: vi.fn(),
  storageAdapter: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
  },
  storageMock: vi.fn(),
}));

vi.mock("@clerk/electron", () => ({
  createClerkBridge: createClerkBridgeMock,
}));

vi.mock("@clerk/electron/storage", () => ({
  storage: storageMock,
}));

vi.mock("electron", () => ({
  app: {
    on: vi.fn(),
    once: vi.fn(),
    setDesktopName: setDesktopNameMock,
    getVersion: () => "0.0.37",
    isPackaged: false,
    getAppPath: () => "/tmp/.mount_T3/resources/app.asar",
    commandLine: {
      appendSwitch: vi.fn(),
      getSwitchValue: vi.fn(() => ""),
      hasSwitch: vi.fn(() => false),
    },
  },
  protocol: {
    registerSchemesAsPrivileged: vi.fn(),
  },
}));

>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
import * as Exit from "effect/Exit";
import * as FileSystem from "effect/FileSystem";
import * as ElectronApp from "../electron/ElectronApp.ts";
import * as ElectronDialog from "../electron/ElectronDialog.ts";
import * as ElectronShell from "../electron/ElectronShell.ts";
import * as ElectronWindow from "../electron/ElectronWindow.ts";
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
import * as DesktopLaunchLinks from "./DesktopLaunchLinks.ts";
import * as DesktopWebLinks from "./DesktopWebLinks.ts";
import * as DesktopEnvironment from "./DesktopEnvironment.ts";

const requestSingleInstanceLockMock = vi.fn(() => true);
=======
import * as DesktopClerk from "./DesktopClerk.ts";
import * as DesktopConfig from "./DesktopConfig.ts";
import * as DesktopState from "./DesktopState.ts";
import * as DesktopWebLinks from "./DesktopWebLinks.ts";
import * as DesktopEnvironment from "./DesktopEnvironment.ts";
import * as DesktopPreReadyFileSystem from "./DesktopPreReadyFileSystem.ts";
import * as DesktopPreReadyPlatform from "./DesktopPreReadyPlatform.ts";
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts

const ignoreWebLinks = DesktopWebLinks.DesktopWebLinks.of({
  receive: () => Effect.void,
  setRendererReady: () => Effect.void,
});

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
const layerDesktopLaunchLinks = (
=======
const ignoreDialog = {
  showMessageBox: () => Effect.succeed({ response: 1, checkboxChecked: false }),
} as unknown as ElectronDialog.ElectronDialog["Service"];

const layerDesktopClerk = (
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
  isDevelopment = true,
  events: string[] = [],
  platform: NodeJS.Platform = "darwin",
  fileSystemLayer: Layer.Layer<FileSystem.FileSystem> = FileSystem.layerNoop({
    exists: () => Effect.succeed(false),
  }),
  shell: ElectronShell.ElectronShell["Service"] = {
    openExternal: () => Effect.succeed(true),
    openSystemSettings: () => Effect.succeed(false),
    copyText: () => Effect.void,
    showItemInFolder: () => Effect.void,
  },
  listeners = new Map<string, (...args: unknown[]) => void>(),
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
=======
  stateDir = clerkStateDir,
  pathLayer = NodePathLayer.layerPosix,
  linux: DesktopPreReadyPlatform.DesktopPreReadyElectronOptions["Service"]["linux"] = null,
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
) => {
  const branding = DesktopEnvironment.resolveDesktopAppBranding({
    isDevelopment,
    appVersion: "0.1.15",
  });
  const environment = DesktopEnvironment.DesktopEnvironment.of({
    isDevelopment,
    appVersion: "0.1.15",
    branding,
    displayName: branding.displayName,
    appDataDirectory: "/tmp/app-data",
    platform,
  } as unknown as DesktopEnvironment.DesktopEnvironment["Service"]);

  const electronApp = {
    setPath: (name: string, value: string) =>
      Effect.sync(() => {
        events.push(`setPath:${name}:${value}`);
      }),
    requestSingleInstanceLock: (additionalData?: Record<string, unknown>) =>
      Effect.sync(() => {
        events.push("requestSingleInstanceLock");
        return requestSingleInstanceLockMock(additionalData);
      }),
    quit: Effect.sync(() => {
      events.push("quit");
    }),
    on: (name: string, listener: (...args: unknown[]) => void) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          events.push(`on:${name}`);
          listeners.set(name, listener);
        }),
        () =>
          Effect.sync(() => {
            listeners.delete(name);
          }),
      ).pipe(Effect.asVoid),
  } as unknown as ElectronApp.ElectronApp["Service"];

  return DesktopLaunchLinks.layer.pipe(
    Layer.provide(
      Layer.mergeAll(
        pathLayer,
        Layer.succeed(DesktopEnvironment.DesktopEnvironment, environment),
        Layer.succeed(ElectronApp.ElectronApp, electronApp),
        Layer.succeed(ElectronShell.ElectronShell, shell),
        Layer.succeed(DesktopPreReadyPlatform.DesktopPreReadyElectronOptions, {
          linux,
          linuxPasswordStoreCommandLine: null,
          completeForwardedLaunch: Effect.sync(() => {
            events.push("completeForwardedLaunch");
          }),
        }),
        Layer.succeed(HostProcess.HomeDirectory, clerkStateDir),
        DesktopConfig.layerTest({
          XDG_DATA_HOME: NodePath.join(clerkStateDir, "xdg-data"),
          T3CODE_HOME: NodePath.join(clerkStateDir, "t3-home"),
        }),
        fileSystemLayer,
      ),
    ),
  );
};

describe("DesktopLaunchLinks", () => {
  beforeEach(() => {
    requestSingleInstanceLockMock.mockReset().mockReturnValue(true);
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
=======
    setDesktopNameMock.mockReset();
    storageMock.mockReset();
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
  });

  it.each([
    {
      name: "packaged macOS",
      isDevelopment: false,
      platform: "darwin" as const,
      userData: "/tmp/app-data/vibecodinger",
    },
    {
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
      name: "packaged Linux",
      isDevelopment: false,
      platform: "linux" as const,
      userData: "/tmp/app-data/vibecodinger",
    },
    {
=======
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      name: "packaged Windows",
      isDevelopment: false,
      platform: "win32" as const,
      userData: "/tmp/app-data/vibecodinger",
    },
    {
      name: "development",
      isDevelopment: true,
      platform: "win32" as const,
      userData: "/tmp/app-data/vibecodinger-dev",
    },
    {
      name: "packaged Linux",
      isDevelopment: false,
      platform: "linux" as const,
      userData: "/tmp/app-data/t3code-v2",
      linux: {
        isDevelopment: false,
        linuxDesktopEntryName: "com.t3tools.T3Code.desktop",
        passwordStore: null,
      },
    },
  ])(
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
    "sets the profile and registers launch listeners synchronously ($name)",
    ({ isDevelopment, platform, userData }) => {
      const events: string[] = [];
      // oxlint-disable-next-line vibecodinger/no-manual-effect-runtime-in-tests -- This verifies the pre-ready layer builds synchronously.
      Effect.runSync(
        Effect.scoped(Layer.build(layerDesktopLaunchLinks(isDevelopment, events, platform))),
=======
    "creates the bridge before startup can yield to the event loop ($name)",
    ({ isDevelopment, platform, userData, linux = null }) => {
      const events: string[] = [];
      storageMock.mockReturnValue(storageAdapter);
      setDesktopNameMock.mockImplementation(() => {
        events.push("setDesktopName");
      });
      createClerkBridgeMock.mockImplementation(() => {
        events.push("createClerkBridge");
        return { cleanup: vi.fn(), isPrimaryInstance: true };
      });
      // oxlint-disable-next-line vibecodinger/no-manual-effect-runtime-in-tests -- The assertion IS that the layer builds synchronously; it.effect would mask a regression to async.
      Effect.runSync(
        Effect.scoped(
          Layer.build(
            layerDesktopClerk(
              isDevelopment,
              events,
              platform,
              DesktopPreReadyFileSystem.layer,
              undefined,
              undefined,
              undefined,
              undefined,
              linux,
            ),
          ),
        ),
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      );

      assert.deepEqual(events, [
        `setPath:userData:${userData}`,
        "requestSingleInstanceLock",
        ...(linux === null ? [] : ["setDesktopName"]),
        "on:second-instance",
        "on:open-url",
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
      ]);
=======
        "on:open-file",
        "createClerkBridge",
      ]);
      assert.deepEqual(storageMock.mock.calls, [
        [{ path: NodePath.posix.resolve(clerkStateDir, "clerk") }],
      ]);
      assert.strictEqual(createClerkBridgeMock.mock.calls[0]?.[0]?.storage, storageAdapter);
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
    },
  );

  it.effect.each(["before configure", "after configure"] as const)(
    "reveals the running window when a second instance launches %s",
    (entry) => {
      const quit = vi.fn();
      const listeners = new Map<string, (...args: unknown[]) => void>();
      const revealed = Promise.withResolvers<unknown>();
      const window = { id: 1 };
      const electronApp = {
        quit: Effect.sync(quit),
        on: (eventName: string, listener: (...args: unknown[]) => void) =>
          Effect.sync(() => {
            listeners.set(eventName, listener);
          }),
      } as unknown as ElectronApp.ElectronApp["Service"];
      const electronWindow = {
        currentMainOrFirst: Effect.succeedSome(window),
        reveal: (value: unknown) => Effect.sync(() => revealed.resolve(value)),
      } as unknown as ElectronWindow.ElectronWindow["Service"];

      return Effect.gen(function* () {
        const launchLinks = yield* DesktopLaunchLinks.DesktopLaunchLinks;
        if (entry === "before configure") listeners.get("second-instance")?.({}, ["t3"]);
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
        yield* launchLinks.configure;
=======
        yield* clerk.configure();
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts

        assert.equal(quit.mock.calls.length, 0);
        if (entry === "after configure") listeners.get("second-instance")!({}, ["t3"]);
        assert.strictEqual(yield* Effect.promise(() => revealed.promise), window);
      }).pipe(
        Effect.scoped,
        Effect.provide(
          layerDesktopLaunchLinks(true, [], "darwin", undefined, undefined, listeners),
        ),
        Effect.provideService(ElectronApp.ElectronApp, electronApp),
        Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
        Effect.provideService(ElectronWindow.ElectronWindow, electronWindow),
        Effect.provide(DesktopState.layer),
        Effect.provideService(DesktopWebLinks.DesktopWebLinks, ignoreWebLinks),
      );
    },
  );

  it.effect("reopens a launch that arrives while shutdown has closed every window", () => {
    storageMock.mockReturnValue(storageAdapter);
    createClerkBridgeMock.mockReturnValue({ cleanup: vi.fn(), isPrimaryInstance: true });
    const listeners = new Map<string, (...args: unknown[]) => void>();
    const relaunches: Array<unknown> = [];
    const reveal = vi.fn();
    const revealed = Promise.withResolvers<void>();
    const electronApp = {
      on: (eventName: string, listener: (...args: unknown[]) => void) =>
        Effect.sync(() => {
          listeners.set(eventName, listener);
        }),
      relaunch: (options: unknown) => Effect.sync(() => relaunches.push(options)),
    } as unknown as ElectronApp.ElectronApp["Service"];
    const electronWindow = {
      currentMainOrFirst: Effect.succeedSome({ id: 1 }),
      reveal: () =>
        Effect.sync(() => {
          reveal();
          revealed.resolve();
        }),
    } as unknown as ElectronWindow.ElectronWindow["Service"];
    const launcher = { stageLabel: "Dev", execPath: "/opt/T3 Code/t3code" };

    return Effect.gen(function* () {
      const clerk = yield* DesktopClerk.DesktopClerk;
      const state = yield* DesktopState.DesktopState;
      yield* clerk.configure();
      // A restart or update install also sets quitting, but keeps the window and owns the exit.
      yield* Ref.set(state.quitting, true);
      listeners.get("second-instance")!({}, ["t3code"], "/tmp", launcher);
      yield* Effect.promise(() => revealed.promise);
      assert.deepEqual(relaunches, []);
      assert.equal(reveal.mock.calls.length, 1);

      yield* Ref.set(state.quitClosedWindows, true);
      listeners.get("second-instance")!({}, ["t3code", "--flag"], "/tmp", launcher);
      listeners.get("second-instance")!({}, ["t3code", "--again"], "/tmp", launcher);

      assert.deepEqual(relaunches, [{ execPath: launcher.execPath, args: ["--flag"] }]);
      assert.equal(reveal.mock.calls.length, 1);
    }).pipe(
      Effect.scoped,
      Effect.provide(layerDesktopClerk(true, [], "darwin", undefined, undefined, listeners)),
      Effect.provideService(ElectronApp.ElectronApp, electronApp),
      Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
      Effect.provideService(ElectronWindow.ElectronWindow, electronWindow),
      Effect.provide(DesktopState.layer),
      Effect.provideService(DesktopWebLinks.DesktopWebLinks, ignoreWebLinks),
    );
  });

  it.effect("delivers each queued startup link once, before later links", () => {
    const listeners = new Map<string, (...args: unknown[]) => void>();
    const received: string[] = [];
    const first = "vibecodinger://new?prompt=first";
    const second = "vibecodinger://threads/env-1/thread-1";
    const later = "vibecodinger://new?prompt=later";
    const launchPair =
      "vibecodinger://pair?pairingUrl=https%3A%2F%2Fvps.example.com%2F%23token%3Dabc";
    const delivered = Promise.withResolvers<void>();
    const electronApp = {
      on: (name: string, listener: (...args: unknown[]) => void) =>
        Effect.sync(() => {
          listeners.set(name, listener);
        }),
    } as unknown as ElectronApp.ElectronApp["Service"];

    return Effect.gen(function* () {
      const launchLinks = yield* DesktopLaunchLinks.DesktopLaunchLinks;
      listeners.get("second-instance")?.({}, ["vibecodinger", first]);
      listeners.get("second-instance")?.({}, ["vibecodinger", second]);
      listeners.get("open-url")?.({ preventDefault: () => undefined }, launchPair);
      listeners.get("open-file")?.({ preventDefault: () => undefined }, "/tmp/page.html");
      assert.deepEqual(received, []);

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
      yield* launchLinks.configure;
      listeners.get("second-instance")!({}, ["vibecodinger", later]);
=======
      yield* clerk.configure();
      listeners.get("second-instance")!({}, ["t3", later]);
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      yield* Effect.promise(() => delivered.promise);

      assert.deepEqual(received, [launchPair, "file:///tmp/page.html", first, second, later]);
    }).pipe(
      Effect.scoped,
      Effect.provide(layerDesktopLaunchLinks(true, [], "darwin", undefined, undefined, listeners)),
      Effect.provideService(ElectronApp.ElectronApp, electronApp),
      Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
      Effect.provideService(
        ElectronWindow.ElectronWindow,
        {} as ElectronWindow.ElectronWindow["Service"],
      ),
      Effect.provide(DesktopState.layer),
      Effect.provideService(
        DesktopWebLinks.DesktopWebLinks,
        DesktopWebLinks.DesktopWebLinks.of({
          receive: (url) =>
            Effect.sync(() => {
              received.push(url);
              if (url === later) delivered.resolve();
            }),
          setRendererReady: () => Effect.void,
        }),
      ),
    );
  });

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
  it.effect.each(["darwin", "win32", "linux"] as const)(
    "quits a second launch before initializing the application runtime on %s",
    (platform) =>
=======
  it.effect.each([
    { platform: "darwin" as const, linux: null },
    {
      platform: "linux" as const,
      linux: {
        isDevelopment: false,
        linuxDesktopEntryName: "com.t3tools.T3Code.desktop",
        passwordStore: null,
      },
    },
  ])(
    "quits a second launch before initializing Clerk or the application runtime on $platform",
    ({ platform, linux }) =>
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      Effect.gen(function* () {
        requestSingleInstanceLockMock.mockReturnValueOnce(false);
        const events: string[] = [];
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
        const runtime = layerDesktopLaunchLinks(false, events, platform).pipe(
=======
        const runtime = layerDesktopClerk(
          false,
          events,
          platform,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          linux,
        ).pipe(
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
          Layer.flatMap(() =>
            Layer.effectDiscard(
              Effect.sync(() => {
                events.push("initializeApplicationRuntime");
              }),
            ),
          ),
        );
        const exit = yield* Effect.exit(Effect.scoped(Layer.build(runtime)));

        assert.isTrue(Exit.hasInterrupts(exit));
        assert.deepEqual(events, [
          "setPath:userData:/tmp/app-data/vibecodinger",
          "requestSingleInstanceLock",
          "completeForwardedLaunch",
          "quit",
        ]);
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
=======
        assert.equal(createClerkBridgeMock.mock.calls.length, 0);
        assert.equal(storageMock.mock.calls.length, 0);
        assert.equal(setDesktopNameMock.mock.calls.length, 0);
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      }),
  );

  it.effect("prompts to switch channels when another channel hits second-instance", () => {
    storageMock.mockReturnValue(storageAdapter);
    createClerkBridgeMock.mockReturnValue({ cleanup: vi.fn(), isPrimaryInstance: true });
    const listeners = new Map<string, (...args: unknown[]) => void>();
    const mainWindow = { id: 1 };
    const relaunched = Promise.withResolvers<string>();
    const relaunch = vi.fn((_reason: string, execPath: string) =>
      Effect.sync(() => relaunched.resolve(execPath)),
    );
    const messages: Array<[Electron.MessageBoxOptions, unknown]> = [];
    const responses = [1, 0, 0];
    const errorShown = Promise.withResolvers<void>();
    const electronApp = {
      whenReady: Effect.void,
      on: (name: string, listener: (...args: unknown[]) => void) =>
        Effect.sync(() => void listeners.set(name, listener)),
    } as unknown as ElectronApp.ElectronApp["Service"];
    const electronDialog = {
      showMessageBox: (options: Electron.MessageBoxOptions, owner?: unknown) =>
        Effect.sync(() => {
          messages.push([options, owner]);
          return { response: responses.shift() ?? 1, checkboxChecked: false };
        }),
      showErrorBox: () => Effect.sync(() => errorShown.resolve()),
    } as unknown as ElectronDialog.ElectronDialog["Service"];
    const electronWindow = {
      currentMainOrFirst: Effect.succeedSome(mainWindow),
      reveal: () => Effect.void,
    } as unknown as ElectronWindow.ElectronWindow["Service"];
    const nightly = {
      stageLabel: "Nightly",
      execPath: NodePath.join(clerkStateDir, "T3 Code (Nightly)"),
    };

    return Effect.gen(function* () {
      const clerk = yield* DesktopClerk.DesktopClerk;
      assert.deepEqual(requestSingleInstanceLockMock.mock.calls, [
        [{ stageLabel: "Beta", execPath: "/opt/T3-Beta.AppImage" }],
      ]);
      yield* clerk.configure({ relaunch });

      // Clerk OAuth callbacks on the app scheme never trigger a channel-switch prompt.
      listeners.get("second-instance")!(
        {},
        ["nightly", "t3code://app/?__clerk_oauth_attempt=abc"],
        "/tmp",
        nightly,
      );
      yield* Effect.yieldNow;
      assert.equal(messages.length, 0);

      // Cancel keeps the running channel open.
      listeners.get("second-instance")!({}, ["nightly"], "/tmp", nightly);
      yield* Effect.yieldNow;
      assert.equal(relaunch.mock.calls.length, 0);

      // A missing launcher keeps this channel running and lets the user retry.
      listeners.get("second-instance")!({}, ["nightly"], "/tmp", nightly);
      yield* Effect.promise(() => errorShown.promise);
      yield* Effect.yieldNow;
      assert.equal(relaunch.mock.calls.length, 0);
      NodeFS.writeFileSync(nightly.execPath, "", { mode: 0o755 });

      // Confirm relaunches into the requested channel and keeps the guard set while shutting down.
      listeners.get("second-instance")!({}, ["nightly"], "/tmp", nightly);
      assert.equal(yield* Effect.promise(() => relaunched.promise), nightly.execPath);
      listeners.get("second-instance")!({}, ["nightly"], "/tmp", nightly);
      yield* Effect.yieldNow;
      assert.equal(messages.length, 3);
      const [prompt, owner] = messages[0]!;
      assert.deepInclude(prompt, { defaultId: 1, cancelId: 1 });
      assert.equal(owner, mainWindow);
    }).pipe(
      Effect.scoped,
      Effect.provide(
        layerDesktopClerk(
          false,
          [],
          "linux",
          undefined,
          undefined,
          listeners,
          clerkStateDir,
          NodePathLayer.layer,
        ),
      ),
      Effect.provideService(HostProcess.Environment, { APPIMAGE: "/opt/T3-Beta.AppImage" }),
      Effect.provideService(ElectronApp.ElectronApp, electronApp),
      Effect.provideService(ElectronDialog.ElectronDialog, electronDialog),
      Effect.provideService(ElectronWindow.ElectronWindow, electronWindow),
      Effect.provide(DesktopState.layer),
      Effect.provideService(DesktopWebLinks.DesktopWebLinks, ignoreWebLinks),
    );
  });
});

it.effect(
  "provider auth deep links navigate and reveal the running desktop and ignore unrelated URLs",
  () => {
    const listeners = new Map<string, (...args: unknown[]) => void>();
    const revealed = Promise.withResolvers<void>();
    const loadURL = vi.fn(async (_url: string) => undefined);
    const window = { loadURL };
    const electronApp = {
      on: (name: string, listener: (...args: unknown[]) => void) =>
        Effect.sync(() => {
          listeners.set(name, listener);
        }),
    } as unknown as ElectronApp.ElectronApp["Service"];
    const electronWindow = {
      currentMainOrFirst: Effect.succeedSome(window),
      reveal: () => Effect.sync(() => revealed.resolve()),
    } as unknown as ElectronWindow.ElectronWindow["Service"];
    return Effect.gen(function* () {
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
      const launchLinks = yield* DesktopLaunchLinks.DesktopLaunchLinks;
      yield* launchLinks.configure;
=======
      const clerk = yield* DesktopClerk.DesktopClerk;
      yield* clerk.configure();
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      const event = { preventDefault: vi.fn() };
      listeners.get("open-url")!(event, "vibecodinger-dev://app/auth/callback?code=unrelated-code");
      listeners.get("open-url")!(event, "vibecodinger://app/welcome");
      assert.equal(loadURL.mock.calls.length, 0);
      assert.equal(event.preventDefault.mock.calls.length, 0);
      listeners.get("second-instance")!({}, [
        "vibecodinger",
        "vibecodinger-dev://app/settings/providers?instanceId=work&code=never-forward",
      ]);
      yield* Effect.promise(() => revealed.promise);
      assert.deepEqual(loadURL.mock.calls, [
        ["vibecodinger-dev://app/settings/providers?instanceId=work"],
      ]);
      listeners.get("open-url")!(event, "vibecodinger-dev://app/welcome#agents:machine-id");
      assert.equal(event.preventDefault.mock.calls.length, 1);
    }).pipe(
      Effect.scoped,
      Effect.provide(layerDesktopLaunchLinks(true, [], "darwin", undefined, undefined, listeners)),
      Effect.provideService(ElectronApp.ElectronApp, electronApp),
      Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
      Effect.provideService(ElectronWindow.ElectronWindow, electronWindow),
      Effect.provide(DesktopState.layer),
      Effect.provideService(DesktopWebLinks.DesktopWebLinks, ignoreWebLinks),
    );
  },
);

it.effect.each(["startup", "open-url", "early-second-instance"] as const)(
  "receives local web sign-in through the desktop %s handler",
  (entry) =>
    Effect.gen(function* () {
      const port = yield* Effect.promise(async () => {
        const server = NodeHttp.createServer();
        await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
        const address = server.address();
        if (!address || typeof address === "string") throw new Error("address");
        await new Promise<void>((resolve) => server.close(() => resolve()));
        return address.port;
      });
      const authorize = new URL("https://auth.openai.com/api/accounts/authorize");
      authorize.search = new URLSearchParams({
        client_id: "dynamic_agent_client",
        response_type: "code",
        redirect_uri: `http://127.0.0.1:${port}/auth/callback`,
        state: "a".repeat(43),
        code_challenge_method: "S256",
        code_challenge: "b".repeat(43),
      }).toString();
      const request = {
        authorizationUrl: authorize.toString(),
        returnUrl: "http://127.0.0.1:5173/welcome#agents:remote-one",
        environmentId: EnvironmentId.make("remote-one"),
        instanceId: ProviderInstanceId.make("work"),
        flowId: "flow-one",
      };
      const link = codexAuthHandoffUrl(request, true);
      const delivered = Promise.withResolvers<string>();
      const shell = ElectronShell.ElectronShell.of({
        openExternal: (value) =>
          Effect.promise(async () => {
            const url = new URL(String(value));
            const callback = new URL(url.searchParams.get("redirect_uri")!);
            callback.search = new URLSearchParams({
              state: url.searchParams.get("state")!,
              code: "test-code",
              client_id: "oaiapp_test",
            }).toString();
            const response = await fetch(callback, { redirect: "manual" });
            delivered.resolve(response.headers.get("location")!);
            return true;
          }),
        openSystemSettings: () => Effect.succeed(false),
        copyText: () => Effect.void,
        showItemInFolder: () => Effect.void,
      });
      const listeners = new Map<string, (...args: unknown[]) => void>();
      const electronApp = {
        whenReady: Effect.void,
        on: (name: string, listener: (...args: unknown[]) => void) =>
          Effect.sync(() => {
            listeners.set(name, listener);
          }),
      } as unknown as ElectronApp.ElectronApp["Service"];
      yield* Effect.gen(function* () {
        const launchLinks = yield* DesktopLaunchLinks.DesktopLaunchLinks;
        if (entry === "early-second-instance") {
          listeners.get("second-instance")?.({}, ["vibecodinger", link]);
        }
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
        yield* launchLinks.configure;
=======
        yield* clerk.configure();
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
        if (entry === "open-url") {
          const event = { preventDefault: vi.fn() };
          listeners.get("open-url")!(event, link);
          assert.strictEqual(event.preventDefault.mock.calls.length, 1);
        }
        const delivery = readCodexAuthDelivery(yield* Effect.promise(() => delivered.promise));
        assert.strictEqual(delivery?.environmentId, request.environmentId);
        assert.strictEqual(delivery?.instanceId, request.instanceId);
        assert.strictEqual(delivery?.flowId, request.flowId);
        assert.strictEqual(delivery?.returnUrl, request.returnUrl);
      }).pipe(
        Effect.provide(layerDesktopLaunchLinks(true, [], "darwin", undefined, shell, listeners)),
        Effect.provideService(
          HostProcess.Arguments,
          entry === "startup" ? ["vibecodinger", link] : ["vibecodinger"],
        ),
        Effect.provideService(ElectronApp.ElectronApp, electronApp),
        Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
        Effect.provideService(
          ElectronWindow.ElectronWindow,
          {} as ElectronWindow.ElectronWindow["Service"],
        ),
        Effect.provide(DesktopState.layer),
        Effect.provideService(DesktopWebLinks.DesktopWebLinks, ignoreWebLinks),
      );
    }),
);

it.effect("hands web and app links to the renderer and leaves other links alone", () =>
  Effect.gen(function* () {
    const listeners = new Map<string, (...args: unknown[]) => void>();
    const electronApp = {
      whenReady: Effect.void,
      on: (name: string, listener: (...args: unknown[]) => void) =>
        Effect.sync(() => {
          listeners.set(name, listener);
        }),
    } as unknown as ElectronApp.ElectronApp["Service"];
    const received: Array<string> = [];
    const pairLink =
      "vibecodinger://pair?pairingUrl=https%3A%2F%2Fvps.example.com%2F%23token%3Dabc";
    yield* Effect.gen(function* () {
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04:apps/desktop/src/app/DesktopLaunchLinks.test.ts
      const launchLinks = yield* DesktopLaunchLinks.DesktopLaunchLinks;
      yield* launchLinks.configure;
=======
      const clerk = yield* DesktopClerk.DesktopClerk;
      yield* clerk.configure();
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b:apps/desktop/src/app/DesktopClerk.test.ts
      const open = (url: string) => {
        const event = { preventDefault: vi.fn() };
        listeners.get("open-url")!(event, url);
        return event.preventDefault.mock.calls.length;
      };
      assert.strictEqual(open("https://example.com/page"), 1);
      assert.strictEqual(open("http://localhost:3000/"), 1);
      assert.strictEqual(open("vibecodinger://new?prompt=hi"), 1);
      assert.strictEqual(open("vibecodinger://threads/env-1/thread-1"), 1);
      assert.strictEqual(open(pairLink), 1);
      assert.strictEqual(open("vibecodinger://pair"), 0);
      assert.strictEqual(open("mailto:hello@example.com"), 0);
      assert.strictEqual(open("vibecodinger://somewhere-else"), 0);
      yield* Effect.yieldNow;
      assert.deepStrictEqual(received, [
        "https://example.com/page",
        "http://localhost:3000/",
        "vibecodinger://new?prompt=hi",
        "vibecodinger://threads/env-1/thread-1",
        pairLink,
      ]);
    }).pipe(
      Effect.provide(layerDesktopLaunchLinks(true, [], "darwin", undefined, undefined, listeners)),
      Effect.provideService(HostProcess.Arguments, ["t3"]),
      Effect.provideService(ElectronApp.ElectronApp, electronApp),
      Effect.provideService(ElectronDialog.ElectronDialog, ignoreDialog),
      Effect.provideService(
        ElectronWindow.ElectronWindow,
        {} as ElectronWindow.ElectronWindow["Service"],
      ),
      Effect.provide(DesktopState.layer),
      Effect.provideService(
        DesktopWebLinks.DesktopWebLinks,
        DesktopWebLinks.DesktopWebLinks.of({
          receive: (url) => Effect.sync(() => void received.push(url)),
          setRendererReady: () => Effect.void,
        }),
      ),
    );
  }),
);
