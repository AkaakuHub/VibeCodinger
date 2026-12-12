<<<<<<< 63d1dee9e45638db9877fe552f11348195727cb8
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
>>>>>>> c4504b6e2426d7a08cc0ee2f666cee4f6763920e
