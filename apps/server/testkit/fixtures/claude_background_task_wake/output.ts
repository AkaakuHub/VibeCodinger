import { assert } from "@effect/vitest";
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6:apps/server/src/orchestration-v2/testkit/fixtures/claude_background_task_wake/output.ts
import type {
  OrchestrationV2ThreadProjection,
  ProviderReplayTranscript,
} from "@vibecodinger/contracts";
=======
import type { ProviderReplayTranscript } from "@vibecodinger/contracts/orchestrationV2";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97:apps/server/testkit/fixtures/claude_background_task_wake/output.ts

import type { OrchestratorV2ScenarioResult } from "../../OrchestratorScenario.ts";
import {
  assertBaseProjection,
  assertSemanticProjectionIntegrity,
  assertUserMessagesInclude,
  backgroundNotifications,
  projectionFor,
  runTexts,
} from "../shared.ts";
import {
  CLAUDE_BACKGROUND_TASK_WAKE_FOLLOW_UP_PROMPT,
  CLAUDE_BACKGROUND_TASK_WAKE_PROMPT,
} from "./input.ts";

const BACKGROUND_TASK_ID = "bdqirlcyw";
const WAKE_SUMMARY = 'Background command "Background sleep test" completed (exit code 0)';

export function assertClaudeBackgroundTaskWakeOutput(
  result: OrchestratorV2ScenarioResult,
  transcript: ProviderReplayTranscript,
) {
  assertBaseProjection({
    result,
    transcript,
    runCount: 3,
    runStatuses: ["completed", "completed", "completed"],
  });
  const projection = projectionFor(result, transcript.scenario);
  assertSemanticProjectionIntegrity(projection);
  assertUserMessagesInclude(projection, [
    CLAUDE_BACKGROUND_TASK_WAKE_PROMPT,
    CLAUDE_BACKGROUND_TASK_WAKE_FOLLOW_UP_PROMPT,
  ]);

  const [rootRun, wakeRun, userRun] = projection.runs;
  assert.deepEqual(runTexts(projection, rootRun?.id), ["STARTED"]);
  assert.deepEqual(runTexts(projection, wakeRun?.id), ["WAKE_DONE"]);
  assert.deepEqual(runTexts(projection, userRun?.id), ["USER_REPLY"]);

  const creators = projection.runs.map((run) => {
    const message = projection.messages.find((candidate) => candidate.id === run.userMessageId);
    return `${message?.createdBy}:${message?.creationSource}`;
  });
  assert.deepEqual(creators, ["user:web", "agent:provider", "user:web"]);
  const wakeMessage = projection.messages.find((message) => message.id === wakeRun?.userMessageId);
  assert.equal(wakeMessage?.text, WAKE_SUMMARY);

  const rosterIndex = result.domainEvents.findIndex(
    (event) =>
      event.type === "provider-thread.updated" &&
      event.payload.pendingBackgroundTasks?.some((task) => task.taskId === BACKGROUND_TASK_ID),
  );
  const clearedIndex = result.domainEvents.findIndex(
    (event, index) =>
      index > rosterIndex &&
      event.type === "provider-thread.updated" &&
      (event.payload.pendingBackgroundTasks?.length ?? 0) === 0,
  );
  assert.isAtLeast(rosterIndex, 0, "the running background task must reach the roster");
  assert.isAbove(clearedIndex, rosterIndex, "the completed task must leave the roster");
  assert.deepEqual(projection.providerThreads[0]?.pendingBackgroundTasks ?? [], []);

  const rosterTask = result.domainEvents
    .flatMap((event) =>
      event.type === "provider-thread.updated" ? (event.payload.pendingBackgroundTasks ?? []) : [],
    )
    .find((task) => task.taskId === BACKGROUND_TASK_ID);
  assert.deepEqual(rosterTask, {
    taskId: BACKGROUND_TASK_ID,
    description: "Background sleep test",
    kind: "command",
  });
  assert.deepEqual(backgroundNotifications(projection), [
    {
      summary: 'Command "Background sleep test" finished',
      outcome: "completed",
      source: { kind: "command", commandCount: 1 },
    },
  ]);

  assert.lengthOf(projection.subagents, 0);
  assert.isFalse(projection.nodes.some((node) => node.kind === "subagent"));
}
