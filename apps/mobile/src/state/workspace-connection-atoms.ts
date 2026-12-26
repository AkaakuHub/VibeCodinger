<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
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
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
