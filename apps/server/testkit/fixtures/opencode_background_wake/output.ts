import { assert } from "@effect/vitest";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb:apps/server/src/orchestration-v2/testkit/fixtures/opencode_background_wake/output.ts
import type {
  OrchestrationV2ThreadProjection,
  ProviderReplayTranscript,
} from "@vibecodinger/contracts";
=======
import type { ProviderReplayTranscript } from "@vibecodinger/contracts/orchestrationV2";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd:apps/server/testkit/fixtures/opencode_background_wake/output.ts

import type { OrchestratorV2ScenarioResult } from "../../OrchestratorScenario.ts";
import {
  assertBaseProjection,
  assertSemanticProjectionIntegrity,
  assertUserMessagesInclude,
  OPENCODE_BACKGROUND_WAKE_PROMPT,
  projectionFor,
  runTexts,
} from "../shared.ts";

export function assertOpenCodeBackgroundWakeOutput(
  result: OrchestratorV2ScenarioResult,
  transcript: ProviderReplayTranscript,
) {
  assertBaseProjection({
    result,
    transcript,
    runCount: 2,
    runStatuses: ["completed", "completed"],
  });
  const projection = projectionFor(result, transcript.scenario);
  assertSemanticProjectionIntegrity(projection);
  assertUserMessagesInclude(projection, [OPENCODE_BACKGROUND_WAKE_PROMPT]);
  const [rootRun, wakeRun] = projection.runs;

  assert.lengthOf(projection.subagents, 1);
  const subagent = projection.subagents[0]!;
  assert.deepInclude(subagent, {
    origin: "provider_native",
    status: "completed",
    runId: rootRun!.id,
  });
  const child = result.projections.get(subagent.childThreadId!);
  assert.isTrue(
    child?.turnItems.some((item) => item.type === "assistant_message" && item.text === "CHILD_OK"),
    "the child's answer stays on the child thread",
  );

  const wakeMessage = projection.messages.find((message) => message.id === wakeRun?.userMessageId);
  assert.equal(`${wakeMessage?.createdBy}:${wakeMessage?.creationSource}`, "agent:provider");
  assert.deepEqual(runTexts(projection, rootRun?.id), ["PARENT_OK"]);
  assert.deepEqual(
    runTexts(projection, wakeRun?.id),
    ["The background task returned CHILD_OK."],
    "OpenCode's own turn lands on the run that admitted it",
  );
}
