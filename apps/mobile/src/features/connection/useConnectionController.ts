<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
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
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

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
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
=======
  const setEnvironmentPinnedMutation = useAtomCommand(
    environmentCatalog.setPinned,
    "environment pin",
  );
  const refreshRelayEnvironments = useAtomCommand(
    relayEnvironmentDiscovery.refresh,
    "relay environment refresh",
  );
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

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

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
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
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
}
