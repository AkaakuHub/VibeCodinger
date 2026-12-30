<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
import type {
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind, ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { ServerProvider } from "@vibecodinger/contracts/server";
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
import type * as Stream from "effect/Stream";
import type { ManagedServerProvider } from "@vibecodinger/provider-core/server/snapshot";

export type ProviderSnapshotSource = {
  readonly instanceId: ProviderInstanceId;
  readonly driverKind: ProviderDriverKind;
  readonly getSnapshot: ManagedServerProvider["getSnapshot"];
  readonly refresh: ManagedServerProvider["refresh"];
  readonly streamChanges: Stream.Stream<ServerProvider>;
};
