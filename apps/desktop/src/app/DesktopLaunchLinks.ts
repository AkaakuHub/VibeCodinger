import * as NodeURL from "node:url";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
=======
import * as Path from "effect/Path";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts
import * as Scope from "effect/Scope";
import { msg } from "gt-i18n";

import { codexAuthDeliveryUrl, readCodexAuthHandoff } from "@vibecodinger/shared/codexAuthHandoff";
import { receiveCodexAuthCallback, CodexAuthCallbackError } from "./CodexAuthCallback.ts";
import * as ElectronDialog from "../electron/ElectronDialog.ts";
import * as ElectronShell from "../electron/ElectronShell.ts";
import { m } from "../i18n/messages.ts";
import { providerAuthReturnUrl } from "@vibecodinger/shared/providerAuthReturnUrl";
import { promptLinkAppPath } from "@vibecodinger/shared/promptLinks";
import { readPairingAppLink } from "@vibecodinger/shared/remote";
import * as HostProcess from "@vibecodinger/shared/HostProcess";
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
=======
import { isExecutableFileWithNode } from "@vibecodinger/shared/shell";
import { clerkFrontendApiHostnameFromPublishableKey } from "@vibecodinger/shared/relayAuth";
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts
import * as ElectronApp from "../electron/ElectronApp.ts";
import * as ElectronProtocol from "../electron/ElectronProtocol.ts";
import * as ElectronWindow from "../electron/ElectronWindow.ts";
import * as DesktopUserData from "./DesktopUserData.ts";
import * as DesktopEnvironment from "./DesktopEnvironment.ts";
import * as DesktopPreReadyPlatform from "./DesktopPreReadyPlatform.ts";
import * as DesktopState from "./DesktopState.ts";
import * as DesktopWebLinks from "./DesktopWebLinks.ts";

export class DesktopLaunchLinks extends Context.Service<
  DesktopLaunchLinks,
  {
    readonly configure: (options?: {
      readonly relaunch?: (
        reason: string,
        execPath: string,
        reportFailure: Effect.Effect<void>,
      ) => Effect.Effect<void>;
      readonly awaitLanguageReady?: Effect.Effect<void>;
    }) => Effect.Effect<
      void,
      never,
      | ElectronApp.ElectronApp
      | ElectronDialog.ElectronDialog
      | ElectronWindow.ElectronWindow
      | DesktopState.DesktopState
      | DesktopWebLinks.DesktopWebLinks
      | Scope.Scope
    >;
  }
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
>()("@vibecodinger/desktop/app/DesktopLaunchLinks") {}
=======
>()("@vibecodinger/desktop/app/DesktopClerk") {}

function resolveDesktopClerkFrontendApiHostname(
  publishableKey: string | undefined,
): string | undefined {
  const normalizedKey = publishableKey?.trim();
  if (!normalizedKey) return undefined;

  try {
    return clerkFrontendApiHostnameFromPublishableKey(normalizedKey);
  } catch {
    return undefined;
  }
}

export const desktopClerkFrontendApiHostname = resolveDesktopClerkFrontendApiHostname(
  typeof __T3CODE_BUILD_CLERK_PUBLISHABLE_KEY__ === "undefined"
    ? undefined
    : __T3CODE_BUILD_CLERK_PUBLISHABLE_KEY__,
);

const decodeLaunchInstanceMetadata = Schema.decodeUnknownOption(
  Schema.Struct({
    stageLabel: Schema.Literals(["Dev", "Beta", "Nightly"]),
    execPath: Schema.String,
  }),
);

function createDesktopClerkBridge(tokenDirectory: string, isDevelopment: boolean) {
  return createClerkBridge({
    storage: storage({ path: tokenDirectory }),
    manageSingleInstanceLock: false,
    passkeys: true,
    renderer: {
      scheme: ElectronProtocol.getDesktopScheme(isDevelopment),
      host: ElectronProtocol.DESKTOP_HOST,
    },
  });
}
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts

// Matches devSupervisedLaunchFlag in apps/desktop/scripts/dev-electron.mjs.
const DEV_SUPERVISED_LAUNCH_FLAG = "--t3code-dev-supervised";

/** @public */
export const make = Effect.gen(function* () {
  const environment = yield* DesktopEnvironment.DesktopEnvironment;
  const electronApp = yield* ElectronApp.ElectronApp;
  const shell = yield* ElectronShell.ElectronShell;
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
=======
  const path = yield* Path.Path;
  const preReady = yield* DesktopPreReadyPlatform.DesktopPreReadyElectronOptions;
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts

  const userDataPath = yield* DesktopUserData.resolveUserDataPath(environment);
  yield* electronApp.setPath("userData", userDataPath);

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
  // Quit is asynchronous; interrupt before constructing the application runtime.
  if (!(yield* electronApp.requestSingleInstanceLock)) {
=======
  const env = yield* HostProcess.Environment;
  const execPath =
    (environment.platform === "linux" ? env.APPIMAGE?.trim() : undefined) ||
    (yield* HostProcess.ExecutablePath);
  const { baseName, stageLabel } = environment.branding;
  // Clerk skips the profile lock on macOS. Interrupt before runtime construction because quit is asynchronous.
  if (!(yield* electronApp.requestSingleInstanceLock({ stageLabel, execPath }))) {
    yield* preReady.completeForwardedLaunch;
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts
    yield* electronApp.quit;
    return yield* Effect.interrupt;
  }
  yield* DesktopPreReadyPlatform.configureAfterSingleInstanceLock();
  // Chromium opens these caches at the first event-loop turn, before ready.
  yield* DesktopUserData.clearStaleGpuCaches({
    userDataPath,
    electronVersion: process.versions.electron,
  });

  const pendingSecondInstances: Array<readonly [readonly string[], unknown]> = [];
  let handleSecondInstance = (argv: readonly string[], additionalData?: unknown) => {
    pendingSecondInstances.push([argv, additionalData]);
  };
  yield* electronApp.on(
    "second-instance",
    (_event: unknown, argv: readonly string[], _cwd?: string, additionalData?: unknown) => {
      handleSecondInstance(argv, additionalData);
    },
  );
  // macOS hands a launch link to open-url, which can fire before configure runs.
  const pendingOpenUrls: Array<string> = [];
  let handleOpenUrl = (url: string) => {
    pendingOpenUrls.push(url);
    return true;
  };
  yield* electronApp.on("open-url", (event: { preventDefault: () => void }, url: string) => {
    if (handleOpenUrl(url)) event.preventDefault();
  });
  // open-file can too, and a remote managed policy can hold configure back for seconds.
  const pendingOpenFiles: Array<string> = [];
  let handleOpenFile = (file: string): void => {
    pendingOpenFiles.push(file);
  };
  yield* electronApp.on("open-file", (event: { preventDefault: () => void }, file: string) => {
    if (!DesktopWebLinks.isWebPageFile(file)) return;
    event.preventDefault();
    handleOpenFile(file);
  });

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
  return DesktopLaunchLinks.of({
    configure: Effect.gen(function* () {
=======
  yield* Effect.acquireRelease(
    Effect.try({
      try: () =>
        createDesktopClerkBridge(
          path.resolve(environment.stateDir, "clerk"),
          environment.isDevelopment,
        ),
      catch: (cause) =>
        new DesktopClerkBridgeInitializationError({
          stateDir: environment.stateDir,
          isDevelopment: environment.isDevelopment,
          cause,
        }),
    }),
    (bridge) =>
      Effect.try({
        try: () => bridge.cleanup(),
        catch: (cause) =>
          new DesktopClerkBridgeCleanupError({
            stateDir: environment.stateDir,
            isDevelopment: environment.isDevelopment,
            cause,
          }),
      }).pipe(Effect.orDie),
  );

  return DesktopClerk.of({
    configure: Effect.fn("desktop.clerk.configure")(function* (options) {
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts
      const electronApp = yield* ElectronApp.ElectronApp;
      const electronDialog = yield* ElectronDialog.ElectronDialog;
      const electronWindow = yield* ElectronWindow.ElectronWindow;
      const webLinks = yield* DesktopWebLinks.DesktopWebLinks;
      const { quitClosedWindows } = yield* DesktopState.DesktopState;
      const context = yield* Effect.context<ElectronWindow.ElectronWindow>();
      const runPromise = Effect.runPromiseWith(context);
      let channelSwitchPromptOpen = false;

      const promptChannelSwitch = (additionalData: unknown) => {
        const incoming = decodeLaunchInstanceMetadata(additionalData);
        if (
          Option.isNone(incoming) ||
          incoming.value.stageLabel === stageLabel ||
          !path.isAbsolute(incoming.value.execPath)
        )
          return false;
        if (channelSwitchPromptOpen) return true;
        channelSwitchPromptOpen = true;
        const requestedApp = `${baseName} (${incoming.value.stageLabel})`;
        const runningApp = environment.displayName;
        const targetExecPath = incoming.value.execPath;
        let switching = false;
        void runPromise(
          Effect.gen(function* () {
            yield* electronApp.whenReady;
            if (options?.awaitLanguageReady) yield* options.awaitLanguageReady;
            const mainWindow = yield* electronWindow.currentMainOrFirst;
            if (Option.isSome(mainWindow)) yield* electronWindow.reveal(mainWindow.value);
            const { response } = yield* electronDialog.showMessageBox(
              {
                type: "question",
                message: m(msg`Switch to ${{ requestedApp }}?`),
                detail: m(
                  msg`Switching will close ${{ runningApp }}. Commands in local terminals will stop, and running agents may be interrupted.`,
                ),
                buttons: [m(msg`Switch to ${{ requestedApp }}`), m(msg("Cancel"))],
                defaultId: 1,
                cancelId: 1,
              },
              Option.getOrUndefined(mainWindow),
            );
            if (response !== 0 || !options?.relaunch) return;
            const cannotSwitch = m(msg`Can't switch to ${{ requestedApp }}`);
            if (!(yield* Effect.promise(() => isExecutableFileWithNode(targetExecPath)))) {
              return yield* electronDialog.showErrorBox(
                cannotSwitch,
                m(msg("Check that the app is still installed and you have permission to open it.")),
              );
            }
            switching = true;
            yield* options.relaunch(
              `switch channel to ${requestedApp}`,
              targetExecPath,
              electronDialog.showErrorBox(
                cannotSwitch,
                m(
                  msg`${{ runningApp }} will close after this message. Open ${{ requestedApp }} yourself to continue.`,
                ),
              ),
            );
          }).pipe(
            Effect.catchCause((cause) =>
              Effect.logWarning("Could not prompt to switch desktop channel", cause),
            ),
            Effect.ensuring(
              Effect.sync(() => {
                if (!switching) channelSwitchPromptOpen = false;
              }),
            ),
          ),
        );
        return true;
      };

      const startProviderAuthHandoff = (value: string | undefined) => {
        if (!value) return false;
        const request = readCodexAuthHandoff(value, environment.isDevelopment);
        if (!request) return false;
        void runPromise(
          Effect.gen(function* () {
            yield* electronApp.whenReady;
            yield* Effect.tryPromise({
              try: (signal) =>
                receiveCodexAuthCallback(
                  request.authorizationUrl,
                  (url) => runPromise(shell.openExternal(url)),
                  (callbackUrl) => codexAuthDeliveryUrl(request, callbackUrl),
                  signal,
                ),
              catch: () =>
                new CodexAuthCallbackError({
                  detail:
                    "Could not receive hosted web ChatGPT sign-in. Retry or use the redirect URL in the web app.",
                }),
            });
          }).pipe(
            Effect.catch(() => Effect.logWarning("Could not complete ChatGPT desktop handoff.")),
          ),
        );
        return true;
      };
      const resumeProviderAuth = (value: string | undefined) => {
        const destination = providerAuthReturnUrl(value);
        const expectedOrigin = ElectronProtocol.getDesktopOrigin(environment.isDevelopment);
        if (!destination?.startsWith(`${expectedOrigin}/`)) return false;
        void runPromise(
          Effect.gen(function* () {
            const mainWindow = yield* electronWindow.currentMainOrFirst;
            if (Option.isNone(mainWindow)) return;
            yield* Effect.promise(() => mainWindow.value.loadURL(destination));
            yield* electronWindow.reveal(mainWindow.value);
          }).pipe(
            Effect.catchCause((cause) =>
              Effect.logWarning("Could not return to provider setup", cause),
            ),
          ),
        );
        return true;
      };
      const openAppLink = (value: string | undefined) => {
        if (!value || (promptLinkAppPath(value) === null && readPairingAppLink(value) === null))
          return false;
        void runPromise(webLinks.receive(value));
        return true;
      };
      const args = yield* HostProcess.Arguments;
      args.some((value) => startProviderAuthHandoff(value) || openAppLink(value));
      const openWebLink = (url: string) => {
        if (!DesktopWebLinks.isWebLink(url)) return false;
        void runPromise(webLinks.receive(url));
        return true;
      };
      handleOpenUrl = (url) =>
        startProviderAuthHandoff(url) ||
        resumeProviderAuth(url) ||
        openWebLink(url) ||
        openAppLink(url);
      for (const url of pendingOpenUrls.splice(0)) handleOpenUrl(url);
      handleOpenFile = (file) => {
        void runPromise(webLinks.receive(NodeURL.pathToFileURL(file).href));
      };
      for (const file of pendingOpenFiles.splice(0)) handleOpenFile(file);
      const appSchemePrefix = `${ElectronProtocol.getDesktopScheme(environment.isDevelopment)}://`;
      let relaunchAfterQuit = false;
      handleSecondInstance = (argv, additionalData) => {
        // dev-electron.mjs tags its launches. One that lost the single-instance lock to a
        // window still running must not pull that window forward.
        if (argv?.includes(DEV_SUPERVISED_LAUNCH_FLAG)) return;
        // Quit has closed every window but still holds the lock, so this launch already quit.
        // Electron starts it again once this process exits.
        if (Ref.getUnsafe(quitClosedWindows)) {
          if (relaunchAfterQuit) return;
          relaunchAfterQuit = true;
          const incoming = decodeLaunchInstanceMetadata(additionalData);
          void runPromise(
            electronApp.relaunch({
              execPath:
                Option.isSome(incoming) && path.isAbsolute(incoming.value.execPath)
                  ? incoming.value.execPath
                  : execPath,
              args: argv?.slice(1) ?? [],
            }),
          );
          return;
        }
        if (
          argv?.some(
            (value) =>
              startProviderAuthHandoff(value) || resumeProviderAuth(value) || openAppLink(value),
          )
        )
          return;
        // Clerk handles its own app-scheme OAuth callbacks; never treat them as a channel switch.
        const hasAppSchemeUrl = argv?.some((value) =>
          value.toLowerCase().startsWith(appSchemePrefix),
        );
        if (!hasAppSchemeUrl && promptChannelSwitch(additionalData)) return;
        void runPromise(
          Effect.gen(function* () {
            const mainWindow = yield* electronWindow.currentMainOrFirst;
            if (Option.isSome(mainWindow)) yield* electronWindow.reveal(mainWindow.value);
          }),
        );
      };
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:apps/desktop/src/app/DesktopLaunchLinks.ts
      for (const argv of pendingSecondInstances.splice(0)) handleSecondInstance(argv);
    }).pipe(Effect.withSpan("desktop.launchLinks.configure")),
=======
      for (const [argv, additionalData] of pendingSecondInstances.splice(0)) {
        handleSecondInstance(argv, additionalData);
      }
    }),
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:apps/desktop/src/app/DesktopClerk.ts
  });
});

export const layer = Layer.effect(DesktopLaunchLinks, make);
