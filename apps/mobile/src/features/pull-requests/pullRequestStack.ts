import {
  pullRequestStackMergeLabel as sharedPullRequestStackMergeLabel,
  pullRequestStackMergeScope,
} from "@vibecodinger/client-runtime/pull-request-stack";
import type { ChangeRequestTerminology } from "@vibecodinger/client-runtime/source-control-clients";
<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react-native";
=======
import type { PullRequestStack } from "@vibecodinger/contracts";
import { mSource, msg, select } from "gt-react-native";
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f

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
