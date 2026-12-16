import {
  VIBECODINGER_PROJECT_FILE_NAME,
  type EnvironmentId,
  type ProjectReadFileResult,
  type VibeCodingerProjectFile,
} from "@vibecodinger/contracts";
import { parseVibeCodingerProjectFile } from "@vibecodinger/shared/vibeCodingerProjectFile";
import { executeAtomQuery } from "@vibecodinger/client-runtime/state/runtime";
import * as Option from "effect/Option";
import { AsyncResult } from "effect/reactivity";

import {
  getProjectFileQueryAtom,
  resolveProjectFileQueryData,
} from "~/components/files/projectFilesQueryState";
import { appAtomRegistry } from "~/rpc/atomRegistry";

function toVibeCodingerProjectFile(
  environmentId: EnvironmentId,
  workspaceRoot: string,
  result: ProjectReadFileResult | null,
): VibeCodingerProjectFile | null {
  const data = resolveProjectFileQueryData(
    environmentId,
    workspaceRoot,
    VIBECODINGER_PROJECT_FILE_NAME,
    result,
  );
  if (data === null || data.exists === false || data.truncated) return null;
  return parseVibeCodingerProjectFile(data.contents);
}

<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
export async function readVibeCodingerProjectFile(
  environmentId: EnvironmentId,
  workspaceRoot: string,
): Promise<VibeCodingerProjectFile | null> {
  const result = await executeAtomQuery(
    appAtomRegistry,
    getProjectFileQueryAtom(environmentId, workspaceRoot, VIBECODINGER_PROJECT_FILE_NAME),
    { reportDefect: false, reportFailure: false },
  );
  return toVibeCodingerProjectFile(
=======
// Matches the destination read bound used when a draft changes project or machine.
const REFRESH_WAIT_MS = 5_000;

export async function readT3ProjectFile(
  environmentId: EnvironmentId,
  workspaceRoot: string,
  signal?: AbortSignal,
): Promise<T3ProjectFile | null> {
  const query = getProjectFileQueryAtom(environmentId, workspaceRoot, T3_PROJECT_FILE_NAME);
  // A refresh that fails, or stalls on a reconnecting host, keeps the last file read.
  const lastRead = Option.getOrNull(AsyncResult.value(appAtomRegistry.get(query)));
  const refreshWait = AbortSignal.timeout(REFRESH_WAIT_MS);
  const result = await executeAtomQuery(appAtomRegistry, query, {
    reportDefect: false,
    reportFailure: false,
    signal:
      lastRead === null ? signal : AbortSignal.any(signal ? [signal, refreshWait] : [refreshWait]),
  });
  return toT3ProjectFile(
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621:apps/web/src/lib/t3ProjectFileDefaults.ts
    environmentId,
    workspaceRoot,
    result._tag === "Success" ? result.value : lastRead,
  );
}

<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
/** The project's vibecodinger.json from an earlier read, or `undefined` when none has loaded yet. */
export function peekVibeCodingerProjectFile(
=======
/** The project's settled t3.json, or `undefined` while none has loaded or a refresh is in flight. */
export function peekT3ProjectFile(
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621:apps/web/src/lib/t3ProjectFileDefaults.ts
  environmentId: EnvironmentId,
  workspaceRoot: string,
): VibeCodingerProjectFile | null | undefined {
  const result = appAtomRegistry.get(
    getProjectFileQueryAtom(environmentId, workspaceRoot, VIBECODINGER_PROJECT_FILE_NAME),
  );
<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
  return AsyncResult.isSuccess(result)
    ? toVibeCodingerProjectFile(environmentId, workspaceRoot, result.value)
=======
  return AsyncResult.isSuccess(result) && !result.waiting
    ? toT3ProjectFile(environmentId, workspaceRoot, result.value)
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621:apps/web/src/lib/t3ProjectFileDefaults.ts
    : undefined;
}
