<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
import type {
  PullRequestRef,
  PullRequestStack,
  ThreadPullRequestLink,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { PullRequestStack } from "@vibecodinger/contracts/pullRequest";
import { mSource, msg } from "gt-react";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f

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
