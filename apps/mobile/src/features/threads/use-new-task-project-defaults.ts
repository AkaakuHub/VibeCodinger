import { resolveFilesystemReadAccess } from "@vibecodinger/client-runtime/state/filesystem";
import { isScratchProject } from "@vibecodinger/client-runtime/state/projects";
import type { EnvironmentProject } from "@vibecodinger/client-runtime/state/shell";
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
import type { ProjectReadFileResult } from "@vibecodinger/contracts";
import { DEFAULT_SERVER_SETTINGS, VIBECODINGER_PROJECT_FILE_NAME } from "@vibecodinger/contracts";
import {
  resolveNewThreadEnvMode,
  resolveProjectSettings,
} from "@vibecodinger/shared/projectSettings";
import { parseVibeCodingerProjectFile } from "@vibecodinger/shared/vibeCodingerProjectFile";
=======
import type { ProjectReadFileResult } from "@vibecodinger/contracts/project";
import { DEFAULT_SERVER_SETTINGS } from "@vibecodinger/contracts/settings";
import { T3_PROJECT_FILE_NAME } from "@vibecodinger/contracts/t3ProjectFile";
import { resolveNewThreadEnvMode, resolveProjectSettings } from "@vibecodinger/shared/projectSettings";
import { parseT3ProjectFile } from "@vibecodinger/shared/t3ProjectFile";
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

import { useMessages } from "gt-react-native";

import { useEnvironmentServerConfig } from "../../state/entities";
import { useEnvironmentConnection } from "../../state/presentation";
import { useProjectHasThreads } from "../../state/project-has-threads";
import { projectEnvironment } from "../../state/projects";
import { useEnvironmentQuery } from "../../state/query";
import { environmentSession } from "../../state/session";

/**
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
 * A project's new-task defaults: server settings merged with its vibecodinger.json. The
 * new-task flow and the home pending-drafts list both read the default
 * workspace mode here, so a draft that never picked one shows what it sends.
 * Every read is a shared per-environment or per-project atom.
=======
 * A project's new-task defaults: server settings merged with its t3.json, from shared atoms. The
 * new-task flow and the home pending-drafts list both read the default workspace mode here, so a
 * draft that never picked one shows what it sends. Without `load`, nothing is requested yet.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
 */
export function useNewTaskProjectDefaults(project: EnvironmentProject | null, load = true) {
  const m = useMessages();
  const serverConfig = useEnvironmentServerConfig(project?.environmentId ?? null);
  const isScratch =
    project !== null && isScratchProject(project, serverConfig?.scratchWorkspaceRoot);
  const hasWorkspace = project !== null && project.workspaceRoot !== "";
  const fileAccessSession = useEnvironmentQuery(
    hasWorkspace && load ? environmentSession.sessionStateAtom(project.environmentId) : null,
  );
  const fileEnvironment = useEnvironmentConnection(project?.environmentId ?? null);
  const fileAccess = resolveFilesystemReadAccess(
    {
      isCatalogReady: fileEnvironment.isReady,
      connection: fileEnvironment.connection,
      session: fileAccessSession.data,
      sessionError: fileAccessSession.error,
    },
    m,
  );
  const fileAccessPending = hasWorkspace && fileAccess.isPending;
  const vibeCodingerProjectFileQuery = useEnvironmentQuery(
    fileAccess.canReadFiles && hasWorkspace
      ? projectEnvironment.readFile({
          environmentId: project.environmentId,
          input: {
            cwd: project.workspaceRoot,
            relativePath: VIBECODINGER_PROJECT_FILE_NAME,
            allowMissing: true,
          },
        })
      : null,
  );
  const vibeCodingerProjectFileData =
    vibeCodingerProjectFileQuery.data as ProjectReadFileResult | null;
  const vibeCodingerProjectFile =
    vibeCodingerProjectFileData === null ||
    vibeCodingerProjectFileData.exists === false ||
    vibeCodingerProjectFileData.truncated
      ? null
      : parseVibeCodingerProjectFile(vibeCodingerProjectFileData.contents);
  const projectSettings = resolveProjectSettings(
    serverConfig?.settings ?? DEFAULT_SERVER_SETTINGS,
    project?.id ?? null,
    project,
    vibeCodingerProjectFile,
  );
  const projectHasThreads = useProjectHasThreads(project);
  const defaultWorkspaceMode = isScratch
    ? "local"
    : resolveNewThreadEnvMode({
        projectId: project?.id ?? null,
        projectSettings,
        workspaceRoot: project?.workspaceRoot ?? null,
        newProjectsRoot: serverConfig?.newProjectsRoot,
        projectHasThreads,
      });
  // While vibecodinger.json loads, the environment default is provisional; vibecodinger.json may replace it.
  const defaultWorkspaceModeSettled =
    projectSettings.sources.defaultThreadEnvMode !== "environment" ||
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
    (!vibeCodingerProjectFileQuery.isPending && !fileAccessPending);
=======
    (!t3ProjectFileQuery.isPending && !fileAccessPending);
  const retryFailedProjectFile = () => {
    if (t3ProjectFileQuery.error !== null && !t3ProjectFileQuery.isPending) {
      t3ProjectFileQuery.refresh();
    }
  };
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
  return {
    serverConfig,
    isScratch,
    projectSettings,
    defaultWorkspaceMode,
    defaultWorkspaceModeSettled,
    retryFailedProjectFile,
  };
}
