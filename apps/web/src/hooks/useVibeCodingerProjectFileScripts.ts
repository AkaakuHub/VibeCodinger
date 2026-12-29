import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import {
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f:apps/web/src/hooks/useVibeCodingerProjectFileScripts.ts
  VIBECODINGER_PROJECT_FILE_NAME,
  type EnvironmentId,
  type VibeCodingerProjectFile,
  type VibeCodingerProjectFileScript,
} from "@vibecodinger/contracts";
import { parseVibeCodingerProjectFile } from "@vibecodinger/shared/vibeCodingerProjectFile";
=======
  T3_PROJECT_FILE_NAME,
  type T3ProjectFile,
  type T3ProjectFileScript,
} from "@vibecodinger/contracts/t3ProjectFile";
import { parseT3ProjectFile } from "@vibecodinger/shared/t3ProjectFile";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f:apps/web/src/hooks/useT3ProjectFileScripts.ts

import { useProjectFileQuery } from "~/components/files/projectFilesQueryState";

const NO_SCRIPTS: ReadonlyArray<VibeCodingerProjectFileScript> = [];

export interface VibeCodingerProjectFileState {
  status: "loading" | "missing" | "invalid" | "valid";
  file: VibeCodingerProjectFile | null;
  scripts: ReadonlyArray<VibeCodingerProjectFileScript>;
  refresh: () => void;
}

export function useVibeCodingerProjectFileState(
  environmentId: EnvironmentId,
  cwd: string | null,
): VibeCodingerProjectFileState {
  const query = useProjectFileQuery(
    environmentId,
    cwd ?? "",
    VIBECODINGER_PROJECT_FILE_NAME,
    cwd !== null,
  );
  const contents = query.data && !query.data.truncated ? query.data.contents : null;
  const isPending = query.isPending;
  const refresh = query.refresh;
  if (contents === null) {
    return {
      status: isPending ? "loading" : "missing",
      file: null,
      scripts: NO_SCRIPTS,
      refresh,
    } as const;
  }
  const file = parseVibeCodingerProjectFile(contents);
  if (file === null) {
    return { status: "invalid", file: null, scripts: NO_SCRIPTS, refresh } as const;
  }
  return { status: "valid", file, scripts: file.scripts ?? NO_SCRIPTS, refresh } as const;
}
