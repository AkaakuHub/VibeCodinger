import type {
  ProviderUsageLimitsUpdate,
  ServerProvider,
  ServerSettingsError,
} from "@vibecodinger/contracts";
import type * as Effect from "effect/Effect";
import type * as Stream from "effect/Stream";
import type { ProviderMaintenanceCapabilities } from "./maintenance.ts";

/** authLabel names the plan, for drivers whose usage report carries it. */
export type ProviderUsageLimitsReport = ProviderUsageLimitsUpdate & {
  readonly checkedAt: string;
  readonly authLabel?: string;
  /** A full reading replaces sparse windows and clears a previous probe failure. */
  readonly complete?: boolean;
  /** The user withdrew usage access: drop every window and ask for access again. */
  readonly needsUsageAccess?: true;
};

export interface ManagedServerProvider {
  /** Cached; pass { fresh: true } before executing updates. */
  readonly resolveMaintenance: (options?: {
    readonly fresh?: boolean;
  }) => Effect.Effect<ProviderMaintenanceCapabilities>;
  readonly getSnapshot: Effect.Effect<ServerProvider>;
  /** True while getSnapshot still returns the placeholder from before the first completed check. */
  readonly isAwaitingFirstCheck?: Effect.Effect<boolean>;
  readonly refresh: Effect.Effect<ServerProvider>;
<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81
  readonly refreshUsage?: Effect.Effect<void, ServerSettingsError>;
  readonly refreshUsageOnDemand?: Effect.Effect<void>;
=======
  /** `fresh` marks a user's refresh, which skips a provider's own limit on how often it reads. */
  readonly refreshUsage?: (options?: {
    readonly fresh?: boolean;
  }) => Effect.Effect<void, ServerSettingsError>;
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412
  readonly streamChanges: Stream.Stream<ServerProvider>;
  /**
   * Merge windows by ID and set any authLabel; an update with no window leaves the snapshot
   * untouched unless it sets `needsUsageAccess`.
   */
  readonly applyUsageLimits: (update: ProviderUsageLimitsReport) => Effect.Effect<void>;
}
