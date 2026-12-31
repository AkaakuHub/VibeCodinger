<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
import type {
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind, ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { ServerProvider } from "@vibecodinger/contracts/server";
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
import type * as Stream from "effect/Stream";
import type { ManagedServerProvider } from "@vibecodinger/provider-core/server/snapshot";

export type ProviderSnapshotSource = {
  readonly instanceId: ProviderInstanceId;
  readonly driverKind: ProviderDriverKind;
  readonly getSnapshot: ManagedServerProvider["getSnapshot"];
  readonly refresh: ManagedServerProvider["refresh"];
  readonly streamChanges: Stream.Stream<ServerProvider>;
};
