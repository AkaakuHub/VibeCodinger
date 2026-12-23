<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { PullRequestStack } from "@vibecodinger/contracts";
import { mSource, msg } from "gt-react";
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f

import type { MessageResolver } from "~/i18n/messages";

export function pullRequestStackView(
  query: {
    data: PullRequestStack | null;
    isSuccess: boolean;
    isPending: boolean;
    error: string | null;
  },
  saved: PullRequestStack | null,
  resolve: MessageResolver = mSource,
) {
  const data = query.isSuccess ? query.data : (query.data ?? saved);
  return {
    data,
    // A settled read: one still out may be showing an answer restored from the device.
    isFresh: query.isSuccess && !query.isPending,
    notice:
      data === null
        ? null
        : query.error
          ? resolve(msg("Stack data may be stale. We couldn’t refresh it."))
          : !query.isSuccess || query.isPending
            ? resolve(msg("Refreshing stack… Showing saved data."))
            : null,
  };
}
