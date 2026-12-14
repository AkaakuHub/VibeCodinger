import { describe, expect, it } from "vite-plus/test";
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2:apps/mobile/src/features/pull-requests/pullRequestActivityFilter.test.ts
import {
  IsoDateTime,
  type PullRequestActivity,
  type PullRequestActor,
} from "@vibecodinger/contracts";
import { DEFAULT_ACTIVITY_FILTER, filterPullRequestActivity } from "./pullRequestActivityFilter";
=======
import { IsoDateTime, type PullRequestActivity, type PullRequestActor } from "@vibecodinger/contracts";
import { DEFAULT_ACTIVITY_FILTER, filterPullRequestActivity } from "./pullRequestActivityFilter.ts";
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023:packages/client-runtime/src/pullRequestActivityFilter.test.ts

const date = IsoDateTime.make("2026-10-11T00:00:00.000Z");
const human: PullRequestActor = { login: "reader", name: null, avatarUrl: null };
const bot: PullRequestActor = { ...human, login: "reviewer[bot]", isBot: true };
const comment = (id: string, author = human, reviewState: string | null = null) => ({
  id,
  author,
  reviewState,
  kind: "issue-comment" as const,
  body: "A comment",
  createdAt: date,
  url: null,
  path: null,
});
const activity: PullRequestActivity = {
  comments: [
    comment("human"),
    comment("bot", bot),
    comment("dismissed", human, "DISMISSED"),
    comment("reply"),
  ],
  commentCount: 4,
  commentsTruncated: false,
  commits: [{ oid: "abcdef", messageHeadline: "A change", committedDate: date }],
  reviewThreads: [
    {
      id: "thread",
      path: "file.ts",
      line: 1,
      side: "right",
      isResolved: true,
      isOutdated: false,
      comments: [comment("reply")],
    },
  ],
};

describe("mobile activity filters", () => {
  it("keeps bot review verdicts when bot comments are hidden", () => {
    const result = filterPullRequestActivity(
      {
        ...activity,
        comments: [
          comment("approved", bot, "APPROVED"),
          comment("changes", bot, "CHANGES_REQUESTED"),
          comment("commented", bot, "COMMENTED"),
        ],
      },
      DEFAULT_ACTIVITY_FILTER,
    );
    expect(result.activity.comments.map((entry) => entry.id)).toEqual(["approved", "changes"]);
  });
});
