import type { ProviderUsageLimitsUpdate } from "@vibecodinger/contracts/providerUsageLimits";
import type { ServerProvider } from "@vibecodinger/contracts/server";
import type { ServerSettingsError } from "@vibecodinger/contracts/settings";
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
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
  readonly refreshUsage?: Effect.Effect<void, ServerSettingsError>;
  readonly refreshUsageOnDemand?: Effect.Effect<void>;
=======
  /** `fresh` marks a user's refresh, which skips a provider's own limit on how often it reads. */
  readonly refreshUsage?: (options?: {
    readonly fresh?: boolean;
  }) => Effect.Effect<void, ServerSettingsError>;
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
  readonly streamChanges: Stream.Stream<ServerProvider>;
  /**
   * Merge windows by ID and set any authLabel; an update with no window leaves the snapshot
   * untouched unless it sets `needsUsageAccess`.
   */
  readonly applyUsageLimits: (update: ProviderUsageLimitsReport) => Effect.Effect<void>;
}
