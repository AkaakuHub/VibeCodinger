<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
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
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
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

export function lastReviewTurnDiffsAtom(environmentId: EnvironmentId, threadId: ThreadId) {
  return lastTurnDiffsFamily(JSON.stringify([environmentId, threadId]));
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
    // Review shows one turn with whitespace changes; other ranges and whitespace-ignoring
    // reads are not what a review section displays.
    if (target.input.ignoreWhitespace === true || value.fromTurnCount !== value.toTurnCount - 1) {
      return;
    }
    const atom = lastReviewTurnDiffsAtom(target.environmentId, value.threadId);
    const current = registry.get(atom);
    const diff = reviewTurnDiffText(value);
    if (current[value.toTurnCount] === diff) return;
    registry.set(atom, { ...current, [value.toTurnCount]: diff });
  });
