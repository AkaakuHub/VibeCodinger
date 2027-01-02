import {
  pullRequestStackMergeLabel as sharedPullRequestStackMergeLabel,
  pullRequestStackMergeScope,
} from "@vibecodinger/client-runtime/pull-request-stack";
import type { ChangeRequestTerminology } from "@vibecodinger/client-runtime/source-control-clients";
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react-native";
=======
import type { PullRequestStack } from "@vibecodinger/contracts/pullRequest";
import { mSource, msg, select } from "gt-react-native";
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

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
