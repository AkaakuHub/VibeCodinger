<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import type { EnvironmentId } from "@vibecodinger/contracts";
=======
import { useAtomValue } from "@effect/atom-react";
import {
  RelayConnectionRegistration,
  RelayConnectionTarget,
} from "@vibecodinger/client-runtime/connection";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type {
  RelayClientEnvironmentRecord,
  RelayEnvironmentStatusResponse,
} from "@vibecodinger/contracts/relay";
import { errorDisplayMessage } from "@vibecodinger/client-runtime/errors";
import { useMessages } from "gt-react-native";
import * as Option from "effect/Option";
import { useMemo } from "react";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

import { environmentCatalog } from "../../connection/catalog";
import { updateBearerConnection } from "../../connection/onboarding";
import { useAtomCommand } from "../../state/use-atom-command";

export function useConnectionController() {
  const updateBearer = useAtomCommand(updateBearerConnection, { reportFailure: false });
  const removeEnvironment = useAtomCommand(environmentCatalog.remove, "environment remove");
  const setEnvironmentEnabledMutation = useAtomCommand(
    environmentCatalog.setEnabled,
    "environment toggle",
  );
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
=======
  const setEnvironmentPinnedMutation = useAtomCommand(
    environmentCatalog.setPinned,
    "environment pin",
  );
  const refreshRelayEnvironments = useAtomCommand(
    relayEnvironmentDiscovery.refresh,
    "relay environment refresh",
  );
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

  const setEnvironmentEnabled = (environmentId: EnvironmentId, enabled: boolean) =>
    setEnvironmentEnabledMutation({ environmentId, enabled });
  const setEnvironmentPinned = (environmentId: EnvironmentId, pinned: boolean) =>
    setEnvironmentPinnedMutation({ environmentId, pinned });
  const updateEnvironment = (
    environmentId: EnvironmentId,
    updates: { readonly displayUrl: string },
  ) =>
    updateBearer({
      environmentId,
      httpBaseUrl: updates.displayUrl,
    });

<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
  return { removeEnvironment, setEnvironmentEnabled, updateEnvironment };
=======
  return {
    connectedEnvironments,
    relayEnvironments,
    availableRelayEnvironments,
    relayDiscovery: {
      isRefreshing: discovery.refreshing,
      isOffline: discovery.offline,
      error: errorDisplayMessage(Option.getOrNull(discovery.error), messages),
      errorTraceId: Option.getOrNull(discovery.error)?.traceId ?? null,
    },
    connectPairingUrl,
    connectRelayEnvironment,
    removeEnvironment,
    setEnvironmentEnabled,
    setEnvironmentPinned,
    updateEnvironment,
    refreshRelayEnvironments,
  };
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
}
