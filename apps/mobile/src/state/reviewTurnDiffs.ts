<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
import { turnDiffSections } from "@vibecodinger/client-runtime/state/thread-repositories";
import type {
  EnvironmentId,
  OrchestrationGetTurnDiffResult,
  ThreadId,
} from "@vibecodinger/contracts";
import { quoteGitPatchPath, unquoteGitPatchPath } from "@vibecodinger/shared/gitPatchPath";
=======
import { reviewTurnDiffText } from "@vibecodinger/client-runtime/state/thread-repositories";
import type { EnvironmentId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import type { OrchestrationGetTurnDiffResult } from "@vibecodinger/contracts/checkpointDiff";
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
import * as Effect from "effect/Effect";
import * as Atom from "effect/reactivity/Atom";
import type * as AtomRegistry from "effect/reactivity/AtomRegistry";

const EMPTY_TURN_DIFFS = Object.freeze<Readonly<Record<number, string>>>({});

// The last answered diff of each single turn, keyed by its turn count, so review keeps showing
// turns it already loaded while the environment is disconnected and no turn query is mounted.
const lastTurnDiffsFamily = Atom.family((key: string) =>
  Atom.make(EMPTY_TURN_DIFFS).pipe(
    Atom.keepAlive,
    Atom.withLabel(`mobile:review:turn-diffs:${key}`),
  ),
);

export function lastReviewTurnDiffsAtom(
  environmentId: EnvironmentId,
  threadId: ThreadId,
  ignoreWhitespace = false,
) {
  return lastTurnDiffsFamily(JSON.stringify([environmentId, threadId, ignoreWhitespace]));
}

export const recordReviewTurnDiffAnswer = (
  target: {
    readonly environmentId: EnvironmentId;
    readonly input: { readonly ignoreWhitespace?: boolean };
  },
  value: OrchestrationGetTurnDiffResult,
  registry: AtomRegistry.AtomRegistry,
) =>
  Effect.sync(() => {
    // A review section shows one turn, not other ranges.
    if (value.fromTurnCount !== value.toTurnCount - 1) return;
    const atom = lastReviewTurnDiffsAtom(
      target.environmentId,
      value.threadId,
      target.input.ignoreWhitespace === true,
    );
    const current = registry.get(atom);
    const diff = reviewTurnDiffText(value);
    if (current[value.toTurnCount] === diff) return;
    registry.set(atom, { ...current, [value.toTurnCount]: diff });
  });
