import { expect, it } from "vite-plus/test";
<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81
import { gradePrContent, hasConventionalCommitPrefix } from "./grade.ts";

effectIt.live("rejects an empty case before requiring Codex or creating output", () =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const directory = yield* fs.makeTempDirectoryScoped({ prefix: "vibecodinger-pr-case-" });
    const outputDirectory = path.join(directory, "results");
    const child = yield* spawner.spawn(
      ChildProcess.make(
        process.execPath,
        [
          path.join(import.meta.dirname, "run.ts"),
          "--model",
          "not-called",
          "--case",
          "",
          "--out",
          outputDirectory,
        ],
        { env: { ...process.env, CODEX_HOME: directory, PATH: "", Path: "" } },
      ),
    );
    const [exitCode, stderr] = yield* Effect.all(
      [
        child.exitCode,
        child.stderr.pipe(Stream.decodeText(), Stream.mkString),
        child.stdout.pipe(Stream.runDrain),
      ],
      { concurrency: "unbounded" },
    );
    expect(exitCode).toBe(1);
    expect(stderr).toContain("Unknown --case");
    expect(yield* fs.exists(outputDirectory)).toBe(false);
  }).pipe(Effect.scoped, Effect.provide(NodeServices.layer)),
);
=======
import { gradeEmptyBodyPrContent, gradePrContent, hasConventionalCommitPrefix } from "./grade.ts";
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412

it.each([
  {
    title: "Retire legacy model",
    body: "## Summary\n- Add retirement metadata.\n## Testing\n- Not run",
    passed: true,
  },
  {
    title: "Retire legacy model",
    body: "Please provide the PR number so I can start babysitting.",
    passed: false,
  },
])("grades $title", ({ title, body, passed }) => {
  expect(gradePrContent({ title, body })).toBe(passed);
});

it.each([
  { title: "feat(models): add retirement metadata", conventional: true },
  { title: "Add retirement metadata", conventional: false },
])("detects a Conventional Commit prefix in $title", ({ title, conventional }) => {
  expect(hasConventionalCommitPrefix(title)).toBe(conventional);
});

it.each([
  { title: "Retire legacy models", body: "", passed: true },
  { title: "Retire legacy models", body: "## Summary\n- Retire models.", passed: false },
])("grades an empty body for $title with body $body", ({ title, body, passed }) => {
  expect(gradeEmptyBodyPrContent({ title, body })).toBe(passed);
});
