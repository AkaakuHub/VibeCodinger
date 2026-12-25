import * as NodeCrypto from "@effect/platform-node/NodeCrypto";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { expect, it } from "@effect/vitest";
import * as HostProcess from "@vibecodinger/shared/HostProcess";
import * as NetService from "@vibecodinger/shared/Net";
import * as Cause from "effect/Cause";
import * as ConfigProvider from "effect/ConfigProvider";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as Option from "effect/Option";
import * as Queue from "effect/Queue";
import * as Terminal from "effect/Terminal";
import * as TestConsole from "effect/testing/TestConsole";
import * as Command from "effect/cli/Command";

import packageJson from "../../package.json" with { type: "json" };
import * as BootService from "../cloud/bootService.ts";
import { upsertServiceEnv } from "./service.ts";
import { statusCommand, upCommand } from "./up.ts";

const SERVICE = {
  supported: true,
  installed: true,
  current: true,
  unitPath: "/home/me/.config/systemd/user/vibecodinger.service",
  logPath: "/home/me/.vibecodinger/userdata/logs/boot-service.log",
} as const;

<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
=======
it.each([
  {
    label: "a CLI managed link",
    cliDesired: true,
    cliMode: "managed",
    managedTunnel: false,
    revoked: false,
    on: true,
  },
  {
    label: "a link the app made",
    cliDesired: false,
    cliMode: "managed",
    managedTunnel: true,
    revoked: false,
    on: true,
  },
  {
    label: "a publish-only link with an old tunnel config",
    cliDesired: true,
    cliMode: "publish_only",
    managedTunnel: true,
    revoked: false,
    on: false,
  },
  {
    label: "a revoked link",
    cliDesired: true,
    cliMode: "managed",
    managedTunnel: true,
    revoked: true,
    on: false,
  },
] as const)("T3 Connect is on for $label: $on", ({ label: _, on, ...link }) => {
  expect(connectEnabled(link)).toBe(on);
});

>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
// Prompts run only when both streams are terminals.
const asTerminal = Effect.acquireRelease(
  Effect.sync(() =>
    [process.stdin, process.stdout].map((stream) => {
      const descriptor = Object.getOwnPropertyDescriptor(stream, "isTTY");
      Object.defineProperty(stream, "isTTY", { configurable: true, value: true });
      return { stream, descriptor };
    }),
  ),
  (saved) =>
    Effect.sync(() => {
      for (const { stream, descriptor } of saved) {
        if (descriptor === undefined) Reflect.deleteProperty(stream, "isTTY");
        else Object.defineProperty(stream, "isTTY", descriptor);
      }
    }),
);

const answering = (text: string) =>
  Terminal.make({
    columns: Effect.succeed(80),
    rows: Effect.succeed(24),
    size: Queue.unbounded<Terminal.Size, Cause.Done>(),
    readInput: Effect.gen(function* () {
      const input = yield* Queue.unbounded<Terminal.UserInput, Cause.Done>();
      yield* Queue.offer(input, {
        input: Option.some(text),
        key: { name: text, ctrl: false, meta: false, shift: false },
      });
      return input;
    }),
    readLine: Effect.succeed(text),
    display: () => Effect.void,
  });

<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
it.layer(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer, NetService.layer))(
  "vibecodinger up",
  (it) => {
    afterEach(() => vi.restoreAllMocks());

    it.effect.each<{
      readonly label: string;
      readonly installed: boolean;
      readonly status?: Partial<BootService.BootServiceStatus>;
      readonly installFails?: boolean;
      readonly restartFails?: boolean;
      readonly fails?: boolean;
      readonly reportStatus?: boolean;
      /** Runs as if in a terminal, answering each question with this text. */
      readonly answer?: string;
      /** Lines the run prints, with `<baseDir>` standing for the test's home. */
      readonly prints?: ReadonlyArray<string>;
      readonly omits?: string;
      readonly json?: object;
      readonly env: string;
      readonly args: ReadonlyArray<string>;
      readonly installs: number;
      readonly restarts: number;
      readonly envAfter: string;
    }>([
      {
        label: "nothing changed",
        installed: true,
        env: "VIBECODINGER_LAN=false\n",
        args: ["--no-lan"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "the local network opens",
        prints: ["Run `vibecodinger pair --base-dir <baseDir>`."],
        installed: true,
        env: "VIBECODINGER_LAN=false\n",
        args: ["--lan"],
        installs: 0,
        restarts: 1,
        envAfter: "VIBECODINGER_LAN=true\n",
      },
      {
        label: "a new service starts with its settings",
        installed: false,
        env: "",
        args: ["--lan"],
        installs: 1,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=true\n",
      },
      {
        label: "a route turns off with no service to run",
        prints: ["Run `vibecodinger --base-dir <baseDir>` to use VibeCodinger here."],
        installed: false,
        env: "VIBECODINGER_LAN=true\n",
        args: ["--no-lan"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "a stopped newer service starts as it is",
        installed: true,
        status: { current: false, installedVersion: "999.0.0", problems: ["service-stopped"] },
        env: "VIBECODINGER_LAN=false\n",
        args: ["--yes"],
        installs: 0,
        restarts: 1,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "a failed update keeps service.env matching the old service",
        // The old service still runs, so no foreground server is offered.
        prints: ["Fix that, then run `vibecodinger up --base-dir <baseDir>` again."],
        installed: true,
        status: { current: false },
        installFails: true,
        env: "",
        args: ["--no-lan"],
        installs: 0,
        restarts: 0,
        envAfter: "",
      },
      {
        label: "a failed restart puts service.env back and restarts on it",
        installed: true,
        restartFails: true,
        env: "VIBECODINGER_LAN=false\n",
        args: ["--lan"],
        installs: 0,
        restarts: 2,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "declining an update changes nothing",
        installed: true,
        status: { current: false },
        answer: "n",
        env: "VIBECODINGER_LAN=false\n",
        args: ["--lan"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "a service for another home is refused without a restart",
        installed: true,
        status: { current: false, otherBaseDir: "/srv/vibecodinger home" },
        fails: true,
        answer: "y",
        env: "VIBECODINGER_LAN=false\n",
        args: ["--lan"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=false\n",
      },
      {
        label: "another home's service supplies no local network default",
        installed: true,
        status: { current: false, otherBaseDir: "/srv/vibecodinger home" },
        reportStatus: true,
        json: {
          service: { otherBaseDir: "/srv/vibecodinger home" },
          lan: { enabled: false, inheritedDefault: false },
        },
        env: "",
        args: ["--json"],
        installs: 0,
        restarts: 0,
        envAfter: "",
      },
      {
        label: "status hints keep the caller's --base-dir",
        installed: true,
        reportStatus: true,
        prints: [
          "Turn it off: `vibecodinger up --base-dir <baseDir> --no-lan`.",
          "Change access: `vibecodinger up --base-dir <baseDir>`.",
        ],
        env: "",
        args: [],
        installs: 0,
        restarts: 0,
        envAfter: "",
      },
      {
        label: "a host override gets no --no-lan hint it would ignore",
        installed: true,
        reportStatus: true,
        prints: ["overridden · VIBECODINGER_HOST=0.0.0.0"],
        omits: "--no-lan",
        env: "VIBECODINGER_HOST=0.0.0.0\n",
        args: [],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_HOST=0.0.0.0\n",
      },
      {
        label: "no service manager still records the choice",
        installed: false,
        status: { supported: false },
        env: "",
        args: ["--lan"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=true\n",
      },
      {
        label: "the old default is kept",
        installed: true,
        env: "",
        args: ["--yes"],
        installs: 0,
        restarts: 0,
        envAfter: "VIBECODINGER_LAN=true\n",
      },
    ])("keeps service changes and access settings consistent: $label", (input) =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const baseDir = yield* fs.makeTempDirectoryScoped({ prefix: "vibecodinger-up-test-" });
        yield* fs.writeFileString(`${baseDir}/service.env`, input.env);
        let installs = 0;
        let restarts = 0;
        const status = {
          ...SERVICE,
          installed: input.installed,
          current: input.installed,
          ...input.status,
        };
        vi.spyOn(BootService, "layer").mockReturnValue(
          Layer.succeed(
            BootService.BootService,
            BootService.BootService.of({
              status: Effect.succeed(status),
              withStopped: (operation) => operation,
              restart: Effect.sync(() => restarts++).pipe(
                Effect.andThen(
                  input.restartFails === true
                    ? Effect.fail(new BootService.BootServiceCommandError({ step: "restart" }))
                    : Effect.succeed("restarted" as const),
                ),
              ),
              install: () =>
                status.otherBaseDir !== undefined
                  ? Effect.fail(
                      new BootService.BootServiceOtherBaseDirError({
                        installedBaseDir: status.otherBaseDir,
                        baseDir,
                      }),
                    )
                  : input.installFails === true
                    ? Effect.fail(
                        new BootService.BootServicePrerequisiteError({
                          problem: "linger-disabled",
                        }),
                      )
                    : Effect.sync(() => {
                        installs++;
                        return {
                          program: ["vibecodinger"],
                          baseDir,
                          unitPath: status.unitPath,
                          logPath: status.logPath,
                        };
                      }),
              uninstall: Effect.succeed(false),
            }),
=======
it.layer(
  Layer.mergeAll(NodeServices.layer, NodeCrypto.layer, NetService.layer, FetchHttpClient.layer),
)("t3 up", (it) => {
  it.effect.each<{
    readonly label: string;
    readonly installed: boolean;
    readonly status?: Partial<BootService.BootServiceStatus>;
    readonly installFails?: boolean;
    readonly restartFails?: boolean;
    readonly fails?: boolean;
    readonly reportStatus?: boolean;
    /** Runs as if in a terminal, answering each question with this text. */
    readonly answer?: string;
    /** Lines the run prints, with `<baseDir>` standing for the test's home. */
    readonly prints?: ReadonlyArray<string>;
    readonly omits?: string;
    readonly json?: object;
    readonly env: string;
    readonly args: ReadonlyArray<string>;
    readonly installs: number;
    readonly restarts: number;
    readonly envAfter: string;
  }>([
    {
      label: "nothing changed",
      installed: true,
      env: "T3CODE_LAN=false\n",
      args: ["--no-lan"],
      installs: 0,
      restarts: 0,
      envAfter: "T3CODE_LAN=false\n",
    },
    {
      label: "the local network opens",
      prints: ["Run `t3 pair --base-dir <baseDir>`."],
      installed: true,
      env: "T3CODE_LAN=false\n",
      args: ["--lan"],
      installs: 0,
      restarts: 1,
      envAfter: "T3CODE_LAN=true\n",
    },
    {
      label: "a new service starts with its settings",
      installed: false,
      env: "",
      args: ["--lan"],
      installs: 1,
      restarts: 0,
      envAfter: "T3CODE_LAN=true\n",
    },
    {
      label: "preserves multiline values under keys with punctuation",
      installed: false,
      env: 'build.profile="local\nT3CODE_LAN=false\n"\napp:mode="dev\nT3CODE_LAN=false\n"\n',
      args: ["--lan"],
      installs: 1,
      restarts: 0,
      envAfter:
        'build.profile="local\nT3CODE_LAN=false\n"\napp:mode="dev\nT3CODE_LAN=false\n"\nT3CODE_LAN=true\n',
    },
    {
      label: "a failed update keeps service.env matching the old service",
      // The old service still runs, so no foreground server is offered.
      prints: ["Fix that, then run `t3 up --base-dir <baseDir>` again."],
      installed: true,
      status: { current: false },
      installFails: true,
      env: "",
      args: ["--no-lan"],
      installs: 0,
      restarts: 0,
      envAfter: "",
    },
    {
      label: "a failed restart puts service.env back and restarts on it",
      installed: true,
      restartFails: true,
      env: "T3CODE_LAN=false\n",
      args: ["--lan"],
      installs: 0,
      restarts: 2,
      envAfter: "T3CODE_LAN=false\n",
    },
    {
      label: "declining an update changes nothing",
      installed: true,
      status: { current: false },
      answer: "n",
      env: "T3CODE_LAN=false\n",
      args: ["--lan"],
      installs: 0,
      restarts: 0,
      envAfter: "T3CODE_LAN=false\n",
    },
    {
      label: "no service manager still records the choice",
      installed: false,
      status: { supported: false },
      env: "",
      args: ["--lan"],
      installs: 0,
      restarts: 0,
      envAfter: "T3CODE_LAN=true\n",
    },
    {
      label: "the old default is kept",
      installed: true,
      env: "",
      args: ["--yes"],
      installs: 0,
      restarts: 0,
      envAfter: "T3CODE_LAN=true\n",
    },
  ])("keeps service changes and access settings consistent: $label", (input) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const baseDir = yield* fs.makeTempDirectoryScoped({ prefix: "t3-up-test-" });
      yield* fs.writeFileString(`${baseDir}/service.env`, input.env);
      let installs = 0;
      let restarts = 0;
      const status = {
        ...SERVICE,
        installed: input.installed,
        current: input.installed,
        ...input.status,
      };
      const bootService = BootService.BootService.of({
        status: Effect.succeed(status),
        withStopped: (operation) => operation,
        restart: Effect.sync(() => restarts++).pipe(
          Effect.andThen(
            input.restartFails === true
              ? Effect.fail(new BootService.BootServiceCommandError({ step: "restart" }))
              : Effect.succeed("restarted" as const),
          ),
        ),
        install: () =>
          status.otherBaseDir !== undefined
            ? Effect.fail(
                new BootService.BootServiceOtherBaseDirError({
                  installedBaseDir: status.otherBaseDir,
                  baseDir,
                }),
              )
            : input.installFails === true
              ? Effect.fail(
                  new BootService.BootServicePrerequisiteError({ problem: "linger-disabled" }),
                )
              : Effect.sync(() => {
                  installs++;
                  return {
                    program: ["t3"],
                    baseDir,
                    unitPath: status.unitPath,
                    logPath: status.logPath,
                  };
                }),
        uninstall: Effect.succeed(false),
      });

      if (input.answer !== undefined) yield* asTerminal;
      const run = input.reportStatus
        ? Command.runWith(statusCommand, { version: packageJson.version })
        : Command.runWith(upCommand, { version: packageJson.version });
      const { exit, lines } = yield* run(["--base-dir", baseDir, ...input.args]).pipe(
        Effect.provideService(BootService.BootService, bootService),
        Effect.provideService(HostProcess.Environment, {}),
        input.answer === undefined
          ? (effect) => effect
          : Effect.provideService(Terminal.Terminal, answering(input.answer)),
        Effect.exit,
        Effect.zipWith(TestConsole.logLines, (exit, lines) => ({
          exit,
          lines: lines.map(String),
        })),
        Effect.provide(
          Layer.mergeAll(
            ConfigProvider.layer(ConfigProvider.fromEnv({ env: {} })),
            Layer.fresh(TestConsole.layer),
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
          ),
        );

        if (input.answer !== undefined) yield* asTerminal;
        const run = input.reportStatus
          ? Command.runWith(statusCommand, { version: packageJson.version })
          : Command.runWith(upCommand, { version: packageJson.version });
        const { exit, lines } = yield* run(["--base-dir", baseDir, ...input.args]).pipe(
          Effect.provideService(HostProcess.Environment, {}),
          input.answer === undefined
            ? (effect) => effect
            : Effect.provideService(Terminal.Terminal, answering(input.answer)),
          Effect.exit,
          Effect.flatMap((exit) =>
            Effect.map(TestConsole.logLines, (lines) => ({ exit, lines: lines.map(String) })),
          ),
          Effect.provide(
            Layer.mergeAll(
              ConfigProvider.layer(ConfigProvider.fromEnv({ env: {} })),
              Layer.fresh(TestConsole.layer),
            ),
          ),
        );
        for (const line of input.prints ?? []) {
          expect(lines.join("\n")).toContain(line.replace("<baseDir>", baseDir));
        }
        if (input.omits !== undefined) {
          expect(lines.join("\n")).not.toContain(input.omits);
        }
        if (input.json !== undefined) {
          expect(JSON.parse(lines.join("\n"))).toMatchObject(input.json);
        }
        expect(exit._tag).toBe(
          input.restartFails === true || input.fails === true ? "Failure" : "Success",
        );
        expect({ installs, restarts }).toEqual({
          installs: input.installs,
          restarts: input.restarts,
        });
        expect(yield* fs.readFileString(`${baseDir}/service.env`)).toBe(input.envAfter);
      }),
    );
  },
);

it("rewrites only the named service.env keys and keeps the user's lines", () => {
  const before = [
    "# my settings",
    "VIBECODINGER_PORT=4000",
    "export VIBECODINGER_LAN=0",
    "VIBECODINGER_LAN=1",
    "",
  ];
  expect(
    upsertServiceEnv(before.join("\n"), { VIBECODINGER_LAN: "true", VIBECODINGER_HOST: undefined }),
  ).toBe(["# my settings", "VIBECODINGER_PORT=4000", "VIBECODINGER_LAN=true", ""].join("\n"));
  expect(upsertServiceEnv("", { VIBECODINGER_LAN: "false" })).toBe("VIBECODINGER_LAN=false\n");
  expect(
    upsertServiceEnv(
      'VIBECODINGER_LAN="a\nb"\nCUSTOM="x\nVIBECODINGER_LAN=y"\nVIBECODINGER_LAN=true\n',
      {
        VIBECODINGER_LAN: "false",
      },
    ),
  ).toBe('VIBECODINGER_LAN=false\nCUSTOM="x\nVIBECODINGER_LAN=y"\n');
  expect(
    upsertServiceEnv(
      'VIBECODINGER_LAN=\u00a0"unused\nCUSTOM=keep\nEND="\nVIBECODINGER_LAN=true\n',
      {
        VIBECODINGER_LAN: "false",
      },
    ),
  ).toBe('VIBECODINGER_LAN=false\nCUSTOM=keep\nEND="\n');
  const long = `CUSTOM="${"\n".repeat(130_000)}"\n`;
  expect(upsertServiceEnv(`${long}VIBECODINGER_LAN=true\n`, { VIBECODINGER_LAN: "false" })).toBe(
    `${long}VIBECODINGER_LAN=false\n`,
  );
});
