<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import type {
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind, ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { ServerProvider } from "@vibecodinger/contracts/server";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
import type * as Stream from "effect/Stream";
import type { ManagedServerProvider } from "@vibecodinger/provider-core/server/snapshot";

export type ProviderSnapshotSource = {
  readonly instanceId: ProviderInstanceId;
  readonly driverKind: ProviderDriverKind;
  readonly getSnapshot: ManagedServerProvider["getSnapshot"];
  readonly refresh: ManagedServerProvider["refresh"];
  readonly streamChanges: Stream.Stream<ServerProvider>;
};
