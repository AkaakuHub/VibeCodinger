import {
  pullRequestStackMergeLabel as sharedPullRequestStackMergeLabel,
  pullRequestStackMergeScope,
} from "@vibecodinger/client-runtime/pull-request-stack";
import type { ChangeRequestTerminology } from "@vibecodinger/client-runtime/source-control-clients";
<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react-native";
=======
import type { PullRequestStack } from "@vibecodinger/contracts/pullRequest";
import { mSource, msg, select } from "gt-react-native";
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f

import type { MessageResolver } from "../../i18n/messages";
import { changeRequestTermKind } from "../../lib/changeRequestTerm";

export {
  pullRequestLayerParams,
  savedPullRequestStack,
  singlePullRequestMergeAllowed,
} from "@vibecodinger/client-runtime/pull-request-stack";

export function pullRequestStackMerge(
  stack: PullRequestStack,
  number: number,
  terminology: ChangeRequestTerminology,
  resolve: MessageResolver = mSource,
) {
  const term = changeRequestTermKind(terminology);
  const { blocker, ...scope } = pullRequestStackMergeScope(stack, number);
  const reason =
    blocker === "not-in-stack"
      ? resolve(
          msg`This ${select({ term }, { mr: "merge request", cr: "change request", other: "pull request" })} is no longer in the stack. Refresh it.`,
        )
      : blocker === "no-open-layers"
        ? resolve(
            msg`There are no open layers to merge through this ${select({ term }, { mr: "merge request", cr: "change request", other: "pull request" })}.`,
          )
        : blocker === "closed-layers"
          ? resolve(msg("Reopen the closed layers before merging this stack."))
          : blocker === "draft-layers"
            ? resolve(msg("Mark every layer being merged ready for review."))
            : blocker === "missing-revisions"
              ? resolve(msg("Refresh the stack to load its latest revisions before merging."))
              : null;
  return { ...scope, reason };
}

export function pullRequestStackMergeLabel(
  label: string,
  count: number,
  number: number,
  resolve: MessageResolver = mSource,
) {
  return sharedPullRequestStackMergeLabel(label, count, number, resolve);
}
