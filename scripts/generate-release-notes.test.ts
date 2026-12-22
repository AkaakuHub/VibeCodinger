import { assert, it } from "@effect/vitest";
import * as Option from "effect/Option";

import { formatReleaseSummary } from "./generate-release-notes.ts";

const commit = (subject: string) => ({ subject, authorName: "Ada" });

<<<<<<< bad6389c02cd65e66a65d0e906b61a4306cb4c48
it("counts each person once and leaves out bots", () => {
  const commits = [
    { subject: "fix(web): one (#1)", authorName: "Ada Lovelace" },
    { subject: "fix(web): two (#2)", authorName: "Ada Lovelace" },
    { subject: "chore: bump (#3)", authorName: "dependabot[bot]" },
    { subject: "fix: direct push by a PR author", authorName: "Ada Lovelace" },
    { subject: "fix: direct push by someone else", authorName: "Grace Hopper" },
    { subject: "chore: direct push by a bot", authorName: "vibe-codinger[bot]" },
    { subject: "fix(web): four (#4)", authorName: "Linus T" },
    { subject: "fix: direct push by a PR author with no profile name", authorName: "Linus T" },
    { subject: "fix(web): five, whose PR did not resolve (#5)", authorName: "Ken T" },
  ];
  const pullRequests = new Map([
    [1, pullRequest({ __typename: "User", login: "ada", name: "Ada Lovelace" })],
    [2, pullRequest({ __typename: "User", login: "ada", name: "Ada Lovelace" })],
    [3, pullRequest({ __typename: "Bot", login: "dependabot" })],
    [4, pullRequest({ __typename: "User", login: "linus", name: null })],
  ]);

  assert.equal(countContributors(commits, pullRequests), 4);
});

it("leaves mobile-only scopes out and keeps shared ones", () => {
  const subjects = {
    "fix(mobile): a": false,
    "feat(android): b": false,
    "fix(ios)!: c": false,
    "fix(web,mobile): d": true,
    "feat(mobile,web): f": true,
    "fix(server): e": true,
  };
  for (const [subject, kept] of Object.entries(subjects)) {
    assert.equal(isReleaseNoteCommit({ subject, authorName: "" }), kept, subject);
  }
});

it("reads highlights only from a completed JSON response", () => {
  const output = [
    { type: "message", content: [{ type: "output_text", text: ' {"highlights":[]} ' }] },
  ];
  assert.deepStrictEqual(readReleaseHighlights({ status: "completed", output }), Option.some([]));
  assert.deepStrictEqual(readReleaseHighlights({ status: "incomplete", output }), Option.none());
});

it("counts fixes and performance changes once, outside the selected highlights", () => {
  const commits = [
    "feat: schedule a task once",
    "fix: use the selected time",
    "perf(server): read less history",
    "fix(mobile): restore the chat position",
    "docs: update instructions",
  ].map((subject) => ({ subject, authorName: "" }));
  const selected = [
    { label: "One-time tasks", detail: "Schedule a task for a specific time.", commits: [1, 2] },
  ] as const;
  assert.deepStrictEqual(
    formatReleaseSummary(commits, selected),
    Option.some(
      "- **One-time tasks.** Schedule a task for a specific time.\n\n### Plus 2 more bug fixes and performance improvements.",
    ),
=======
it("leaves mobile-only fixes out of the remaining count", () => {
  const summary = formatReleaseSummary(
    [
      commit("feat(web): add thing (#1)"),
      commit("fix(mobile): mobile only (#2)"),
      commit("perf(ios,android): mobile only (#3)"),
      commit("fix(web,mobile): shared (#4)"),
      commit("fix: unscoped (#5)"),
    ],
    [{ label: "Thing", detail: "Users can do the thing.", commits: [1] }],
>>>>>>> 9cf869c40b1331173b1d6064860685f455bb76c3
  );

  assert.deepStrictEqual(
    summary,
    Option.some("- **Thing.** Users can do the thing.\n\n### Plus 2 more bug fixes."),
  );
});
