import * as NodeServices from "@effect/platform-node/NodeServices";
import { expect, it } from "@effect/vitest";
import * as HostProcess from "@vibecodinger/shared/HostProcess";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";

import packageJson from "../../package.json" with { type: "json" };
import { posixLauncherScript } from "../cloud/pinnedRuntime.ts";
import { resolveRootCliCommand, resolveServerInstallation } from "./invocation.ts";

it.layer(NodeServices.layer)("root CLI commands", (it) => {
  const rootCommand = (input: {
    readonly node: string;
    readonly entry: string;
    readonly path?: string;
    readonly env?: Record<string, string>;
    readonly executable?: boolean;
    readonly args?: ReadonlyArray<string>;
  }) =>
    resolveRootCliCommand("browser setup", input.args).pipe(
      Effect.provideService(HostProcess.ExecutablePath, input.node),
      Effect.provideService(HostProcess.Arguments, [input.node, input.entry]),
      Effect.provideService(HostProcess.IsExecutable, input.executable ?? false),
      Effect.provideService(HostProcess.Platform, "linux"),
      Effect.provideService(HostProcess.Environment, { PATH: input.path ?? "", ...input.env }),
    );

  const pathWithT3 = Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const bin = yield* fs.makeTempDirectoryScoped();
    yield* fs.writeFileString(path.join(bin, "vibecodinger"), "#!/bin/sh\n", { mode: 0o755 });
    return bin;
  });

  it.effect("keeps a user-installed Node reachable when the command runs under sudo", () =>
    Effect.gen(function* () {
      const npx = "/home/theo/.npm/_npx/abc/node_modules/vibecodinger/dist/bin.mjs";
      expect(yield* rootCommand({ node: "/usr/bin/node", entry: npx })).toBe(
        "sudo npx vibecodinger browser setup",
      );
      expect(
        yield* rootCommand({ node: "/home/theo/.nvm/versions/node/v24/bin/node", entry: npx }),
      ).toBe('sudo env "PATH=$PATH" npx vibecodinger browser setup');
      expect(
        yield* rootCommand({
          node: "/home/theo/.local/node/bin/node",
          entry: "/home/theo/.local/lib/node_modules/vibecodinger/dist/bin.mjs",
          path: yield* pathWithT3,
        }),
      ).toBe('sudo env "PATH=$PATH" vibecodinger browser setup');
    }),
  );

<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
  it.effect("keeps the arguments, so root runs setup on the same VibeCodinger data directory", () =>
    Effect.gen(function* () {
      const args = ["--base-dir", "/srv/vibecodinger home"];
      expect(
        yield* rootCommand({
          node: "/home/theo/.local/node/bin/node",
          entry: "/home/theo/.local/lib/node_modules/vibecodinger/dist/bin.mjs",
          path: yield* pathWithT3,
          args,
        }),
      ).toBe(
        `sudo env "PATH=$PATH" vibecodinger browser setup --base-dir '/srv/vibecodinger home'`,
      );
      expect(
        yield* rootCommand({
          node: "/opt/vibecodinger/vibecodinger",
          entry: "/opt/vibecodinger/vibecodinger",
          executable: true,
          args,
        }),
      ).toBe(
        "sudo /opt/vibecodinger/vibecodinger browser setup --base-dir '/srv/vibecodinger home'",
      );
    }),
  );

  it.effect("names this install's launcher when vibecodinger is not on PATH", () =>
=======
  it.effect("names this install's launcher when t3 is not on PATH", () =>
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const home = yield* fs.makeTempDirectoryScoped();
      const shim = path.join(home, ".local bin", "vibecodinger");
      yield* fs.makeDirectory(path.dirname(shim), { recursive: true });
      yield* fs.writeFileString(shim, "#!/bin/sh\n", { mode: 0o755 });
      const desktop = {
        node: "/tmp/.mount_T3abc/t3code",
        entry: "/tmp/.mount_T3abc/resources/app.asar/apps/server/dist/bin.mjs",
        env: { VIBECODINGER_CLI_PATH: shim },
      };

      expect(yield* rootCommand(desktop)).toBe(`sudo '${shim}' browser setup`);

      // An unrelated `vibecodinger` on PATH, such as an older npm global, is another install's CLI.
      expect(yield* rootCommand({ ...desktop, path: yield* pathWithT3 })).toBe(
        `sudo '${shim}' browser setup`,
      );

      // The link the app installs onto PATH leads to its own launcher, so plain `vibecodinger` is right.
      const linked = yield* fs.makeTempDirectoryScoped();
      yield* fs.symlink(shim, path.join(linked, "vibecodinger"));
      expect(yield* rootCommand({ ...desktop, path: linked })).toBe(
        'sudo env "PATH=$PATH" vibecodinger browser setup',
      );

      expect(
        yield* rootCommand({
          node: "/opt/vibecodinger/vibecodinger",
          entry: "/opt/vibecodinger/vibecodinger",
          executable: true,
        }),
      ).toBe("sudo /opt/vibecodinger/vibecodinger browser setup");

      // A standalone executable started directly (systemd, no launcher) is still this install.
      expect(
        yield* rootCommand({
          node: "/opt/vibecodinger/vibecodinger",
          entry: "/opt/vibecodinger/vibecodinger",
          executable: true,
          path: yield* pathWithT3,
        }),
      ).toBe("sudo /opt/vibecodinger/vibecodinger browser setup");

<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
      // A global npm launcher runs the downloaded executable; PATH's `vibecodinger` is that launcher.
=======
      // The POSIX install script execs the versioned runtime instead of symlinking it.
      const runtime = path.join(home, "data/runtime/versions/1.0.0/t3");
      const otherRuntime = path.join(home, "data/runtime/versions/0.9.0/t3");
      const runtimeAlias = path.join(home, ".t3/runtime/versions/1.0.0/t3");
      const installBin = path.join(home, "install-bin");
      yield* fs.makeDirectory(path.dirname(runtime), { recursive: true });
      yield* fs.makeDirectory(path.dirname(otherRuntime), { recursive: true });
      yield* fs.makeDirectory(installBin, { recursive: true });
      yield* fs.writeFileString(runtime, "", { mode: 0o755 });
      yield* fs.writeFileString(otherRuntime, "", { mode: 0o755 });
      yield* fs.symlink(path.join(home, "data"), path.join(home, ".t3"));
      const installLauncher = path.join(installBin, "t3");
      const installed = { node: runtime, entry: runtime, executable: true, path: installBin };
      yield* fs.writeFileString(installLauncher, posixLauncherScript(runtimeAlias), {
        mode: 0o755,
      });
      expect(yield* rootCommand(installed)).toBe('sudo env "PATH=$PATH" t3 browser setup');
      const launcherAlias = path.join(home, "launcher-alias");
      yield* fs.makeDirectory(launcherAlias, { recursive: true });
      yield* fs.symlink(installLauncher, path.join(launcherAlias, "t3"));
      expect(yield* rootCommand({ ...installed, path: launcherAlias })).toBe(
        'sudo env "PATH=$PATH" t3 browser setup',
      );
      yield* fs.writeFileString(installLauncher, posixLauncherScript(otherRuntime), {
        mode: 0o755,
      });
      expect(yield* rootCommand(installed)).toBe(`sudo ${runtime} browser setup`);
      yield* fs.writeFileString(installLauncher, posixLauncherScript("./t3"), { mode: 0o755 });
      expect(yield* rootCommand(installed)).toBe(`sudo ${runtime} browser setup`);

      // A global npm launcher runs the downloaded executable; PATH's `t3` is that launcher.
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
      const prefix = path.join(home, "npm");
      const npmLauncher = path.join(prefix, "lib/node_modules/vibecodinger/bin/vibecodinger.mjs");
      yield* fs.makeDirectory(path.dirname(npmLauncher), { recursive: true });
      yield* fs.makeDirectory(path.join(prefix, "bin"));
      yield* fs.writeFileString(npmLauncher, "", { mode: 0o755 });
      yield* fs.writeFileString(
        path.join(prefix, "lib/node_modules/vibecodinger/package.json"),
        `{"name":"vibecodinger","version":"${packageJson.version}"}`,
      );
      yield* fs.symlink(npmLauncher, path.join(prefix, "bin/vibecodinger"));
      expect(
        yield* rootCommand({
          node: "/home/theo/.vibecodinger/runtime/versions/1.0.0/vibecodinger",
          entry: "/home/theo/.vibecodinger/runtime/versions/1.0.0/vibecodinger",
          executable: true,
          path: path.join(prefix, "bin"),
          env: { VIBECODINGER_NPM_LAUNCHER_PATH: npmLauncher },
        }),
      ).toBe('sudo env "PATH=$PATH" vibecodinger browser setup');

      expect(
        yield* rootCommand({ ...desktop, env: { VIBECODINGER_CLI_PATH: path.join(home, "gone") } }),
      ).toBe('sudo env "PATH=$PATH" vibecodinger browser setup');
    }),
  );
});

<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
it.layer(NodeServices.layer)("host CLI commands", (it) => {
  it.effect("renders a PowerShell command line on Windows", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const home = yield* fs.makeTempDirectoryScoped();
      const shim = path.join(home, "vibecodinger.cmd");
      yield* fs.writeFileString(shim, "@echo off\r\n");
      const hostCommand = (platform: NodeJS.Platform, env: Record<string, string>) =>
        resolveHostCliCommand("doctor", ["--base-dir", "C:\\Users\\Jane Doe\\.vibecodinger"]).pipe(
          Effect.provideService(
            HostProcess.ExecutablePath,
            "C:\\Program Files\\VibeCodinger\\vibecodinger.exe",
          ),
          Effect.provideService(HostProcess.Arguments, [
            "C:\\Program Files\\VibeCodinger\\vibecodinger.exe",
            "C:\\Program Files\\VibeCodinger\\resources\\app.asar\\apps\\server\\dist\\bin.mjs",
          ]),
          Effect.provideService(HostProcess.IsExecutable, false),
          Effect.provideService(HostProcess.Platform, platform),
          Effect.provideService(HostProcess.Environment, { PATH: "", ...env }),
        );
      expect((yield* hostCommand("win32", { VIBECODINGER_CLI_PATH: shim })).command).toBe(
        `& "${shim}" doctor "--base-dir" "C:\\Users\\Jane Doe\\.vibecodinger"`,
      );
      expect((yield* hostCommand("win32", {})).command).toBe(
        'vibecodinger doctor "--base-dir" "C:\\Users\\Jane Doe\\.vibecodinger"',
      );
      expect(
        (yield* resolveHostCliCommand("doctor", ["--base-dir", "C:\\T3\\\u201CArchive\u201D"]).pipe(
          Effect.provideService(HostProcess.Platform, "win32"),
          Effect.provideService(HostProcess.Environment, { PATH: "" }),
          Effect.provideService(HostProcess.ExecutablePath, "C:\\vibecodinger.exe"),
          Effect.provideService(HostProcess.Arguments, ["C:\\vibecodinger.exe", "C:\\bin.mjs"]),
          Effect.provideService(HostProcess.IsExecutable, false),
        )).command,
      ).toBe('vibecodinger doctor "--base-dir" "C:\\T3\\\u201C\u201CArchive\u201D\u201D"');
      expect((yield* hostCommand("linux", { VIBECODINGER_CLI_PATH: shim })).command).toMatch(
        / doctor --base-dir 'C:\\Users\\Jane Doe\\\.vibecodinger'$/,
      );
    }),
  );

  it.effect.skipIf(HostProcess.Platform.defaultValue() === "win32")(
    "names the absolute path of a vibecodinger found through a relative PATH entry",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const bin = yield* fs.makeTempDirectoryScoped();
        yield* fs.writeFileString(path.join(bin, "vibecodinger"), "#!/bin/sh\n", { mode: 0o755 });
        const hostCommand = (searchPath: string) =>
          resolveHostCliCommand("doctor").pipe(
            Effect.provideService(HostProcess.ExecutablePath, "/usr/bin/node"),
            Effect.provideService(HostProcess.Arguments, [
              "/usr/bin/node",
              "/opt/vibecodinger/lib/node_modules/vibecodinger/dist/bin.mjs",
            ]),
            Effect.provideService(HostProcess.IsExecutable, false),
            Effect.provideService(HostProcess.Platform, "linux"),
            Effect.provideService(HostProcess.Environment, { PATH: searchPath }),
          );

        // A relative entry was searched from this process's directory, unlike the user's shell.
        expect(yield* hostCommand(path.relative(process.cwd(), bin))).toEqual({
          command: `${hostShellWord("linux", path.join(bin, "vibecodinger"))} doctor`,
          launcher: false,
        });
        // An empty entry makes the shell search its own directory first, wherever that is.
        expect(yield* hostCommand(`:${bin}`)).toEqual({
          command: `${hostShellWord("linux", path.join(bin, "vibecodinger"))} doctor`,
          launcher: false,
        });
        expect(yield* hostCommand(bin)).toEqual({
          command: "vibecodinger doctor",
          launcher: false,
        });
      }),
  );
});

=======
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
it.layer(NodeServices.layer)("manual server installation ownership", (it) => {
  it.effect("recognizes runner caches for script packages and the npm launcher", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const root = yield* fs.makeTempDirectoryScoped();
      const executable = path.join(root, ".vibecodinger/runtime/versions/1.0.0/vibecodinger");
      yield* fs.makeDirectory(path.dirname(executable), { recursive: true });
      yield* fs.writeFileString(executable, "");
      for (const [relative, kind] of [
        ["npm/_npx/hash/node_modules/vibecodinger/dist/bin.mjs", "npx"],
        ["npm/_npx/hash/node_modules/vibecodinger/bin/vibecodinger.mjs", "npx"],
        ["pnpm/dlx/hash/node_modules/vibecodinger/dist/bin.mjs", "pnpm-dlx"],
        [".bun/install/cache/vibecodinger/dist/bin.mjs", "bunx"],
      ] as const) {
        const entry = path.join(root, relative);
        yield* fs.makeDirectory(path.dirname(entry), { recursive: true });
        yield* fs.writeFileString(entry, "");
        yield* fs.writeFileString(
          path.join(path.dirname(entry), "../package.json"),
          `{"name":"vibecodinger","version":"${packageJson.version}","bin":{"vibecodinger":"./bin/vibecodinger.mjs"}}`,
        );
        const launchedBy = entry.endsWith("vibecodinger.mjs");
        const installation = yield* resolveServerInstallation.pipe(
          Effect.provideService(HostProcess.Arguments, [launchedBy ? executable : "node", entry]),
          Effect.provideService(HostProcess.ExecutablePath, executable),
          Effect.provideService(HostProcess.IsExecutable, launchedBy),
          Effect.provideService(
            HostProcess.Environment,
            launchedBy ? { VIBECODINGER_NPM_LAUNCHER_PATH: entry } : {},
          ),
        );
        expect(installation).toEqual({ kind });
      }
    }),
  );

  it.effect("requires the npm prefix's bin to point to the running package", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const root = yield* fs.realPath(yield* fs.makeTempDirectoryScoped());
      const prefix = path.join(root, "bunx-tools");
      const packageRoot = path.join(prefix, "lib/node_modules/vibecodinger");
      const entry = path.join(packageRoot, "dist/bin.mjs");
      const globalBin = path.join(prefix, "bin/vibecodinger");
      yield* fs.makeDirectory(path.dirname(entry), { recursive: true });
      yield* fs.makeDirectory(path.dirname(globalBin), { recursive: true });
      yield* fs.writeFileString(entry, "");
      yield* fs.writeFileString(
        path.join(packageRoot, "package.json"),
        '{"name":"vibecodinger","version":"0.0.45","bin":{"vibecodinger":"./dist/bin.mjs"}}',
      );
      const resolve = resolveServerInstallation.pipe(
        Effect.provideService(HostProcess.Arguments, ["node", entry]),
        Effect.provideService(HostProcess.IsExecutable, false),
        Effect.provideService(HostProcess.Platform, "linux"),
      );
      expect(yield* resolve).toBeNull();
      yield* fs.symlink(entry, globalBin);
      expect(yield* resolve).toEqual({ kind: "npm-global", prefix });
      yield* fs.remove(globalBin);
      yield* fs.writeFileString(globalBin, "an unrelated vibecodinger command");
      expect(yield* resolve).toBeNull();
      expect(yield* resolve.pipe(Effect.provideService(HostProcess.Platform, "win32"))).toBeNull();
    }),
  );

<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
  it.effect("proves the downloaded executable was started by a global npm launcher", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const root = yield* fs.makeTempDirectoryScoped();
      const prefix = path.join(root, "bunx-tools");
      const packageRoot = path.join(prefix, "lib/node_modules/vibecodinger");
      const launcher = path.join(packageRoot, "bin/vibecodinger.mjs");
      const executable = path.join(root, ".vibecodinger/runtime/versions/1.0.0/vibecodinger");
      yield* fs.makeDirectory(path.dirname(launcher), { recursive: true });
      yield* fs.makeDirectory(path.dirname(executable), { recursive: true });
      yield* fs.makeDirectory(path.join(prefix, "bin"));
      yield* fs.writeFileString(launcher, "");
      yield* fs.writeFileString(executable, "");
      yield* fs.symlink(launcher, path.join(prefix, "bin/vibecodinger"));
      const resolve = resolveServerInstallation.pipe(
        Effect.provideService(HostProcess.ExecutablePath, executable),
        Effect.provideService(HostProcess.Arguments, [executable, executable]),
        Effect.provideService(HostProcess.IsExecutable, true),
        Effect.provideService(HostProcess.Platform, "linux"),
        Effect.provideService(HostProcess.Environment, {
          VIBECODINGER_NPM_LAUNCHER_PATH: launcher,
        }),
      );
      for (const [version, expected] of [
        ["0.0.1", null],
        [packageJson.version, { kind: "npm-global", prefix }],
      ] as const) {
        yield* fs.writeFileString(
          path.join(packageRoot, "package.json"),
          `{"name":"vibecodinger","version":"${version}","bin":{"vibecodinger":"./bin/vibecodinger.mjs"}}`,
        );
        expect(yield* resolve).toEqual(expected);
      }
    }),
  );

=======
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
  it.effect("names the launcher that started a downloaded runtime", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const root = yield* fs.realPath(yield* fs.makeTempDirectoryScoped());
      // The install script's launcher names ~/.vibecodinger, which here links to a home elsewhere.
      const executable = path.join(root, "data/vibecodinger/runtime/versions/1.0.0/vibecodinger");
      const launcher = path.join(root, "bin/vibecodinger");
      const copy = path.join(root, "bin/t3-copy");
      yield* fs.makeDirectory(path.dirname(executable), { recursive: true });
      yield* fs.makeDirectory(path.dirname(launcher), { recursive: true });
      yield* fs.writeFileString(executable, "", { mode: 0o755 });
      yield* fs.writeFileString(copy, "", { mode: 0o755 });
      yield* fs.symlink(path.join(root, "data/vibecodinger"), path.join(root, ".vibecodinger"));
      yield* fs.symlink(
        path.join(root, ".vibecodinger/runtime/versions/1.0.0/vibecodinger"),
        launcher,
      );
      // Earlier PATH entries hold a directory and a non-executable file named t3.
      yield* fs.makeDirectory(path.join(root, "shadow-dir/vibecodinger"), { recursive: true });
      yield* fs.makeDirectory(path.join(root, "shadow-file"));
      yield* fs.writeFileString(path.join(root, "shadow-file/vibecodinger"), "");
      const resolve = (invokedAs: string, PATH = "shadow-dir:shadow-file:bin") =>
        resolveServerInstallation.pipe(
          Effect.provideService(HostProcess.ExecutablePath, executable),
          Effect.provideService(HostProcess.IsExecutable, true),
          Effect.provideService(HostProcess.InvokedAs, invokedAs),
          Effect.provideService(HostProcess.WorkingDirectory, root),
          Effect.provideService(HostProcess.Environment, { PATH }),
          Effect.provideService(HostProcess.HomeDirectory, root),
          Effect.provideService(HostProcess.Platform, "linux"),
        );
      const baseDir = path.join(root, ".vibecodinger");

      expect(yield* resolve("vibecodinger")).toEqual({ kind: "vc-launcher", launcher, baseDir });
      expect(yield* resolve(launcher)).toEqual({ kind: "vc-launcher", launcher, baseDir });
      expect(yield* resolve(executable)).toBeNull();
      expect(yield* resolve(copy)).toBeNull();

      // The script launcher execs the runtime by absolute path, so argv0 names the runtime.
      yield* fs.remove(launcher);
      yield* fs.writeFileString(
        launcher,
        posixLauncherScript(path.join(root, ".vibecodinger/runtime/versions/1.0.0/vibecodinger")),
        { mode: 0o755 },
      );
      expect(yield* resolve(executable, path.join(root, "bin"))).toEqual({
        kind: "vc-launcher",
        launcher,
        baseDir,
      });
    }),
  );

  it.effect("follows an alias that links to the launcher symlink", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
      const root = yield* fs.makeTempDirectoryScoped();
      for (const relative of [
        "project/node_modules/vibecodinger/dist/bin.mjs",
        "project/apps/server/dist/bin.mjs",
        ".vibecodinger/runtime/0.0.45/vibecodinger",
        "missing/dist/bin.mjs",
      ]) {
        const entry = path.join(root, relative);
        if (!relative.startsWith("missing")) {
          yield* fs.makeDirectory(path.dirname(entry), { recursive: true });
          yield* fs.writeFileString(entry, "");
        }
        expect(
          yield* resolveServerInstallation.pipe(
            Effect.provideService(HostProcess.Arguments, ["node", entry]),
            Effect.provideService(HostProcess.IsExecutable, false),
          ),
        ).toBeNull();
      }
=======
      const root = yield* fs.realPath(yield* fs.makeTempDirectoryScoped());
      const baseDir = path.join(root, ".t3");
      const executable = path.join(root, "data/t3/runtime/versions/1.0.0/t3");
      const launcher = path.join(root, "real/bin/t3");
      yield* fs.makeDirectory(path.dirname(executable), { recursive: true });
      yield* fs.makeDirectory(path.dirname(launcher), { recursive: true });
      yield* fs.makeDirectory(path.join(root, "alias"));
      yield* fs.makeDirectory(path.join(root, "loop"));
      yield* fs.writeFileString(executable, "", { mode: 0o755 });
      yield* fs.symlink(path.join(root, "data/t3"), baseDir);
      // `..` in a relative target counts from the link's real directory, not the one PATH named.
      yield* fs.symlink("../../.t3/runtime/versions/1.0.0/t3", launcher);
      yield* fs.symlink(path.dirname(launcher), path.join(root, "bin"));
      yield* fs.symlink("../bin/t3", path.join(root, "alias/t3"));
      yield* fs.symlink("b", path.join(root, "loop/a"));
      yield* fs.symlink("a", path.join(root, "loop/b"));
      const resolve = (invokedAs: string) =>
        resolveServerInstallation.pipe(
          Effect.provideService(HostProcess.ExecutablePath, executable),
          Effect.provideService(HostProcess.IsExecutable, true),
          Effect.provideService(HostProcess.InvokedAs, invokedAs),
          Effect.provideService(HostProcess.WorkingDirectory, root),
          Effect.provideService(HostProcess.Environment, { PATH: "alias" }),
          Effect.provideService(HostProcess.HomeDirectory, root),
          Effect.provideService(HostProcess.Platform, "linux"),
        );

      expect(yield* resolve("t3")).toEqual({ kind: "t3-launcher", launcher, baseDir });
      expect(yield* resolve(path.join(root, "loop/a"))).toBeNull();
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
    }),
  );
});
