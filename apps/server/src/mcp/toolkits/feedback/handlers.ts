import { OrchestratorMcpFailure } from "@vibecodinger/contracts";
import * as Effect from "effect/Effect";

import {
  automaticFeedbackNote,
  FEEDBACK_CLI_CLIENT_LABEL,
} from "../../../feedback/FeedbackReport.ts";
import * as Feedback from "../../../feedback/FeedbackService.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";
import * as McpToolAccess from "../../McpToolAccess.ts";
import { FeedbackToolkit } from "./tools.ts";

export const layer = McpToolAccess.toLayer(FeedbackToolkit, {
<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1
  vc_feedback: McpToolAccess.writes((input) =>
    Effect.gen(function* () {
      const scope = yield* McpInvocationContext.McpInvocationContext;
      const feedback = yield* Feedback.FeedbackService;
      return yield* feedback
        .submit(input, {
          source: scope.client?.label === FEEDBACK_CLI_CLIENT_LABEL ? "cli" : "mcp",
          ...(scope.thread === undefined ? {} : { threadId: scope.thread.threadId }),
        })
        .pipe(
          Effect.map((outcome) =>
            "status" in outcome
              ? outcome
              : {
                  ...outcome,
                  trace:
                    outcome.trace === null
                      ? null
                      : {
                          turns: outcome.trace.turns,
                          textTurns: outcome.trace.textTurns,
                          truncated: outcome.trace.truncated,
                        },
                },
          ),
          Effect.mapError(
            (error) =>
              new OrchestratorMcpFailure({
                code:
                  error._tag === "FeedbackStorageError" ? "orchestration_error" : "invalid_request",
                message: error.message,
              }),
          ),
        );
    }),
=======
  t3_feedback: McpToolAccess.writes(
    (input) =>
      Effect.gen(function* () {
        const scope = yield* McpInvocationContext.McpInvocationContext;
        const feedback = yield* Feedback.FeedbackService;
        return yield* feedback
          .submit(input, {
            source: scope.client?.label === FEEDBACK_CLI_CLIENT_LABEL ? "cli" : "mcp",
            ...(scope.thread === undefined ? {} : { threadId: scope.thread.threadId }),
          })
          .pipe(
            Effect.map((outcome) =>
              "status" in outcome
                ? outcome
                : {
                    ...outcome,
                    ...(outcome.source === "mcp"
                      ? { note: automaticFeedbackNote(outcome.sent) }
                      : {}),
                    trace:
                      outcome.trace === null
                        ? null
                        : {
                            turns: outcome.trace.turns,
                            textTurns: outcome.trace.textTurns,
                            truncated: outcome.trace.truncated,
                          },
                  },
            ),
            Effect.mapError(
              (error) =>
                new OrchestratorMcpFailure({
                  code:
                    error._tag === "FeedbackStorageError"
                      ? "orchestration_error"
                      : "invalid_request",
                  message: error.message,
                }),
            ),
          );
      }),
    { linkedCallers: { refused: "submit feedback" } },
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31
  ),
});
