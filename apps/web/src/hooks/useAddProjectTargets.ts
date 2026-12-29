import { canCreateProjectInEnvironment } from "@vibecodinger/client-runtime/operations/projects";
import type { EnvironmentProject } from "@vibecodinger/client-runtime/state/shell";
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
import {
  AuthSourceControlWriteScope,
  resolveEnvironmentMachineKind,
} from "@vibecodinger/contracts";
=======
import { AuthSourceControlWriteScope } from "@vibecodinger/contracts/auth";
import { resolveEnvironmentMachineKind } from "@vibecodinger/contracts/server";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f

import type { EnvironmentOption } from "../components/BranchToolbar.logic";
import { useEnvironments } from "../state/environments";
import { useEnvironmentsWithScope } from "../state/session";

export type AddProjectTarget = Pick<EnvironmentOption, "environmentId" | "label" | "machine">;

/**
 * Connected machines that do not have the project yet and can clone it.
 * `projectEnvironments` is the project's current machine list, from
 * `useLogicalProjectEnvironments`. Projects without a git remote get none.
 */
export function useAddProjectTargets(
  project: EnvironmentProject | null,
  projectEnvironments: readonly Pick<EnvironmentOption, "environmentId">[] | undefined,
): readonly AddProjectTarget[] {
  const { environments } = useEnvironments();
  const canClone = useEnvironmentsWithScope(environments, AuthSourceControlWriteScope);
  if (!project?.repositoryIdentity?.locator.remoteUrl) return [];
  const hasProject = new Set([
    project.environmentId,
    ...(projectEnvironments ?? []).map((env) => env.environmentId),
  ]);
  return environments
    .filter(
      (environment) =>
        !hasProject.has(environment.environmentId) &&
        canClone.has(environment.environmentId) &&
        canCreateProjectInEnvironment(environment.connection.phase) &&
        environment.serverConfig !== null,
    )
    .map((environment) => ({
      environmentId: environment.environmentId,
      label: environment.label,
      pinned: environment.pinned,
      machine: resolveEnvironmentMachineKind(environment.serverConfig),
    }))
    .toSorted((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return a.label.localeCompare(b.label) || a.environmentId.localeCompare(b.environmentId);
    });
}
