<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
import {
  VIBECODINGER_PROJECT_FILE_NAME,
  type EnvironmentId,
  type ProjectReadFileResult,
  type VibeCodingerProjectFile,
} from "@vibecodinger/contracts";
import { parseVibeCodingerProjectFile } from "@vibecodinger/shared/vibeCodingerProjectFile";
=======
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type { ProjectReadFileResult } from "@vibecodinger/contracts/project";
import { T3_PROJECT_FILE_NAME, type T3ProjectFile } from "@vibecodinger/contracts/t3ProjectFile";
import { parseT3ProjectFile } from "@vibecodinger/shared/t3ProjectFile";
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0:apps/web/src/lib/t3ProjectFileDefaults.ts
import { executeAtomQuery } from "@vibecodinger/client-runtime/state/runtime";
import * as Option from "effect/Option";
import * as AsyncResult from "effect/reactivity/AsyncResult";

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

<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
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
  const current = appAtomRegistry.get(query);
  // A refresh that fails, or stalls on a reconnecting host, keeps the last file read.
  const lastRead = Option.getOrNull(AsyncResult.value(current));
  const refreshWait = AbortSignal.timeout(REFRESH_WAIT_MS);
  const result = await executeAtomQuery(appAtomRegistry, query, {
    // This read settles on a cached failure and unmounts before revalidate-on-mount can retry it.
    refresh: AsyncResult.isFailure(current) && !current.waiting,
    reportDefect: false,
    reportFailure: false,
    signal:
      lastRead === null ? signal : AbortSignal.any(signal ? [signal, refreshWait] : [refreshWait]),
  });
  return toT3ProjectFile(
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0:apps/web/src/lib/t3ProjectFileDefaults.ts
    environmentId,
    workspaceRoot,
    result._tag === "Success" ? result.value : lastRead,
  );
}

<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
/** The project's vibecodinger.json from an earlier read, or `undefined` when none has loaded yet. */
export function peekVibeCodingerProjectFile(
=======
/** The project's settled t3.json, or `undefined` while none has loaded or a refresh is in flight. */
export function peekT3ProjectFile(
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0:apps/web/src/lib/t3ProjectFileDefaults.ts
  environmentId: EnvironmentId,
  workspaceRoot: string,
): VibeCodingerProjectFile | null | undefined {
  const result = appAtomRegistry.get(
    getProjectFileQueryAtom(environmentId, workspaceRoot, VIBECODINGER_PROJECT_FILE_NAME),
  );
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f:apps/web/src/lib/vibeCodingerProjectFileDefaults.ts
  return AsyncResult.isSuccess(result)
    ? toVibeCodingerProjectFile(environmentId, workspaceRoot, result.value)
=======
  return AsyncResult.isSuccess(result) && !result.waiting
    ? toT3ProjectFile(environmentId, workspaceRoot, result.value)
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0:apps/web/src/lib/t3ProjectFileDefaults.ts
    : undefined;
}
