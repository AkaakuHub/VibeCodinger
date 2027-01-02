---
name: test-vibecodinger-app
description: Test VibeCodinger's web and desktop UI through its built-in Browser panel against isolated development state. Use for browser verification, browser pairing recovery, and test fixtures. Use test-vibecodinger-mobile for native mobile verification.
---

# Test VibeCodinger web and desktop

Use VibeCodinger's built-in Browser panel for verification. Follow the recovery steps
below before declaring it unavailable. Do not install or switch to another
automation system. For native mobile testing, use
[test-vibecodinger-mobile](../test-vibecodinger-mobile/SKILL.md).

## Start the app

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:.agents/skills/test-vibecodinger-app/SKILL.md
Reuse this task's healthy dev server. Otherwise run `vp run dev` from the
repository root and retain its terminal session. Use the worktree's ignored
`.vibecodinger` state and read the actual ports and pairing URL from the dev-runner output.
Never run against `~/.vibecodinger/userdata` or set `VITE_HTTP_URL` or `VITE_WS_URL`.
=======
Reuse this task's healthy dev server if it uses the checkout's isolated `.t3`
home. Otherwise run `vp run dev --home-dir .t3` from the repo root and keep
its terminal session. Read the actual ports and pairing URL from the output.
Never run against `~/.t3/userdata` or set `VITE_HTTP_URL` or `VITE_WS_URL`.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:.agents/skills/test-t3-app/SKILL.md

Test with meaningful project and thread data. Read
[references/sqlite-fixtures.md](references/sqlite-fixtures.md) only when
inspecting or seeding SQLite. Stop the test server before direct fixture writes.

## Drive agent turns for free

Do not spend a paid model to see a turn render. `vp run dev` registers the
`Replay (dev)` provider, which replays recorded turns with simulated streaming
through the real adapter and orchestration. Its models are scenarios:
`showcase` covers thinking, a plan, tool calls, an approval, and markdown.
Press `Ctrl+Alt+Shift+R` for a picker (GNOME takes that key for screen
recording), call `window.vcdev.replay("showcase")`
with `preview_evaluate`, or run
`node apps/server/src/bin.ts thread start --base-dir .vibecodinger --provider devReplay --model showcase <project> "go"`.
When the test needs real provider behavior, use that provider's cheapest
model, such as Haiku for Claude or Luna for Codex.

## Use the Browser panel

Call `preview_status`. If no tab can be automated, call `preview_open`, including
when status reports `available: false` or `tabId: null`. Status can report
unavailable simply because no tab exists yet; opening a tab needs no user action.
Stop verification and explain the blocker only if the tools are absent or
`preview_open` reports unavailable or fails.

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b:.agents/skills/test-vibecodinger-app/SKILL.md
Navigate to the complete startup pairing URL once with
`preview_navigate`, then use `preview_snapshot` and VibeCodinger's interaction tools.
If the token was consumed or expired, run `node apps/server/src/bin.ts pair`
for a fresh one. Keep using the same tab.
=======
Use the dev server's startup URL once unless it belongs to the user. Never open
the user's link. For a separate or replacement URL, run
`node apps/server/src/bin.ts pair --base-dir .t3` from the same repo root.
Omitting the base directory in a plain clone can target the live database.
Use `preview_navigate` once per link, then `preview_snapshot` and T3's interaction
tools in the same tab.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c:.agents/skills/test-t3-app/SKILL.md

## Verify and retain

Exercise the affected flow and capture the state that proves it works. Actually
look at the rendered result and think as a user using the feature—check layout,
visual hierarchy, alignment, and end-to-end flow—and iterate on anything that
feels awkward or unfinished until you are satisfied before handing back. Keep
the server, state, and panel available while the user inspects or iterates.
An assistant turn ending is not teardown. Stop only processes you started,
using retained terminal sessions or captured PIDs.

For sharing, follow [Working locally](../../../AGENTS.md#working-locally).
Keep other credentials out of screenshots, commits, and replies.
