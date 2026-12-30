<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { PullRequestStack } from "@vibecodinger/contracts/pullRequest";
import { mSource, msg } from "gt-react";
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472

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
