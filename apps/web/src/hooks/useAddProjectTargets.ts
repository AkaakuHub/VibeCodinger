import { canCreateProjectInEnvironment } from "@vibecodinger/client-runtime/operations/projects";
import type { EnvironmentProject } from "@vibecodinger/client-runtime/state/shell";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import {
  AuthSourceControlWriteScope,
  resolveEnvironmentMachineKind,
} from "@vibecodinger/contracts";
=======
import { AuthSourceControlWriteScope } from "@vibecodinger/contracts/auth";
import { resolveEnvironmentMachineKind } from "@vibecodinger/contracts/server";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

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
