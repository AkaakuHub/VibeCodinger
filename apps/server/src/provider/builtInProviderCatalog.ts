<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
import type {
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind, ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { ServerProvider } from "@vibecodinger/contracts/server";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f
import type * as Stream from "effect/Stream";
import type { ManagedServerProvider } from "@vibecodinger/provider-core/server/snapshot";

export type ProviderSnapshotSource = {
  readonly instanceId: ProviderInstanceId;
  readonly driverKind: ProviderDriverKind;
  readonly getSnapshot: ManagedServerProvider["getSnapshot"];
  readonly refresh: ManagedServerProvider["refresh"];
  readonly streamChanges: Stream.Stream<ServerProvider>;
};
