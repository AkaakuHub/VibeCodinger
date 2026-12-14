<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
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
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
