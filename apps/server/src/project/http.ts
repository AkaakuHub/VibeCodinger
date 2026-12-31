<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
import {
  AuthOrchestrationReadScope,
  AuthOrchestrationOperateScope,
  EnvironmentHttpApi,
  requiredScopesForProjectMutation,
} from "@vibecodinger/contracts";
=======
import { AuthOrchestrationReadScope } from "@vibecodinger/contracts/auth";
import { EnvironmentHttpApi } from "@vibecodinger/contracts/environmentHttp";
import { requiredScopesForProjectMutation } from "@vibecodinger/contracts/settings";
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
import * as Effect from "effect/Effect";
import * as HttpApiBuilder from "effect/http-api/HttpApiBuilder";

import {
  annotateEnvironmentRequest,
  failEnvironmentInternal,
  failEnvironmentInvalidRequest,
  requireEnvironmentScope,
} from "../auth/http.ts";
import * as ServerRuntimeStartup from "../serverRuntimeStartup.ts";
import * as ProjectCloneTracker from "./ProjectCloneTracker.ts";
import * as ProjectService from "./ProjectService.ts";
import * as AgentSessionImporter from "./AgentSessionImporter.ts";
import { mutateProjectWithClone } from "./ProjectMutation.ts";

const failProjectMutation = Effect.fn("environment.projects.failMutation")(function* (
  cause: ProjectService.ProjectServiceError | ServerRuntimeStartup.ServerRuntimeStartupError,
) {
  if (cause._tag === "ProjectNotEmptyError") {
    return yield* failEnvironmentInvalidRequest("project_not_empty");
  }
  if (cause._tag === "ProjectInvalidError") {
    return yield* failEnvironmentInvalidRequest("invalid_command", cause.detail);
  }
  if (cause._tag === "ProjectNotFoundError" || cause._tag === "ProjectConflictError") {
    return yield* failEnvironmentInvalidRequest("invalid_command");
  }
  return yield* failEnvironmentInternal("project_mutation_failed", cause);
});

export const layer = HttpApiBuilder.group(
  EnvironmentHttpApi,
  "projects",
  Effect.fnUntraced(function* (handlers) {
    const projects = yield* ProjectService.ProjectService;
    const agentSessionImporter = yield* AgentSessionImporter.AgentSessionImporter;
    const startup = yield* ServerRuntimeStartup.ServerRuntimeStartup;
    const projectClones = yield* ProjectCloneTracker.ProjectCloneTracker;

    return handlers
      .handle(
        "snapshot",
        Effect.fn("environment.projects.snapshot")(function* (args) {
          yield* annotateEnvironmentRequest(args.endpoint.identifier);
          yield* requireEnvironmentScope(AuthOrchestrationReadScope);
          return yield* projects.snapshot.pipe(
            Effect.catch((cause) => failEnvironmentInternal("project_snapshot_failed", cause)),
          );
        }),
      )
      .handle(
        "mutate",
        Effect.fn("environment.projects.mutate")(function* (args) {
          yield* annotateEnvironmentRequest(args.endpoint.identifier);
          for (const scope of requiredScopesForProjectMutation(args.payload)) {
            yield* requireEnvironmentScope(scope);
          }
          const operation = mutateProjectWithClone(projects, projectClones, args.payload);
          return yield* startup.enqueueCommand(operation).pipe(Effect.catch(failProjectMutation));
        }),
      )
      .handle(
        "importHistory",
        Effect.fn("environment.projects.importHistory")(function* (args) {
          yield* annotateEnvironmentRequest(args.endpoint.name);
          yield* requireEnvironmentScope(AuthOrchestrationOperateScope);
          return yield* agentSessionImporter.importRecentAgentThreads(args.payload);
        }),
      );
  }),
);
