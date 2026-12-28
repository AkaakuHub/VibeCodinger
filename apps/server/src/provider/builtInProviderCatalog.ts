<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
import type {
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind, ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { ServerProvider } from "@vibecodinger/contracts/server";
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407
import type * as Stream from "effect/Stream";
import type { ManagedServerProvider } from "@vibecodinger/provider-core/server/snapshot";

export type ProviderSnapshotSource = {
  readonly instanceId: ProviderInstanceId;
  readonly driverKind: ProviderDriverKind;
  readonly getSnapshot: ManagedServerProvider["getSnapshot"];
  readonly refresh: ManagedServerProvider["refresh"];
  readonly streamChanges: Stream.Stream<ServerProvider>;
};
