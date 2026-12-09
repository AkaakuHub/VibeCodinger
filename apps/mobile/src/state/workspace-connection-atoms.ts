<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
import type {
  EnvironmentPresentation,
  NetworkStatus,
} from "@vibecodinger/client-runtime/connection";
import type { EnvironmentCatalogState } from "@vibecodinger/client-runtime/state/connections";
import type { EnvironmentId } from "@vibecodinger/contracts";
import { createEnvironmentSummaryAtoms } from "@vibecodinger/client-runtime/state/presentation";
import { Atom } from "effect/reactivity";

import { projectWorkspaceConnectionState } from "./workspaceModel";

export function createWorkspaceConnectionAtoms(input: {
  readonly catalogValueAtom: Atom.Atom<EnvironmentCatalogState>;
  readonly networkStatusValueAtom: Atom.Atom<NetworkStatus>;
  readonly presentationAtom: (
    environmentId: EnvironmentId,
  ) => Atom.Atom<EnvironmentPresentation | null>;
}) {
  const { environmentsAtom } = createEnvironmentSummaryAtoms(input);
  const isReadyAtom = input.catalogValueAtom.pipe(Atom.map((catalog) => catalog.isReady));
  const stateAtom = Atom.make((get) =>
    projectWorkspaceConnectionState({
      isReady: get(isReadyAtom),
      networkStatus: get(input.networkStatusValueAtom),
      environments: get(environmentsAtom),
    }),
  ).pipe(Atom.withLabel("mobile:workspace-connection-state"));
  return { environmentsAtom, stateAtom, isReadyAtom };
}
=======
export { createWorkspaceConnectionAtoms } from "@vibecodinger/client-runtime/state/workspace";
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740
