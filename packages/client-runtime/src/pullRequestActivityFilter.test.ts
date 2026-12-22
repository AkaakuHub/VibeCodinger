import { describe, expect, it } from "vite-plus/test";
<<<<<<< bad6389c02cd65e66a65d0e906b61a4306cb4c48:apps/mobile/src/features/pull-requests/pullRequestActivityFilter.test.ts
import {
  IsoDateTime,
  type PullRequestActivity,
  type PullRequestActor,
} from "@vibecodinger/contracts";
import { DEFAULT_ACTIVITY_FILTER, filterPullRequestActivity } from "./pullRequestActivityFilter";
=======
import { IsoDateTime, type PullRequestActivity, type PullRequestActor } from "@vibecodinger/contracts";
import { DEFAULT_ACTIVITY_FILTER, filterPullRequestActivity } from "./pullRequestActivityFilter.ts";
>>>>>>> 9cf869c40b1331173b1d6064860685f455bb76c3:packages/client-runtime/src/pullRequestActivityFilter.test.ts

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

  it("counts hidden comments, threads, and commits", () => {
    expect(filterPullRequestActivity(activity, DEFAULT_ACTIVITY_FILTER).hiddenCount).toBe(3);
    expect(
      filterPullRequestActivity(activity, { ...DEFAULT_ACTIVITY_FILTER, kind: "comments" })
        .hiddenCount,
    ).toBe(4);
  });
});
