<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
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
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407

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
<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
=======
  const setEnvironmentPinnedMutation = useAtomCommand(
    environmentCatalog.setPinned,
    "environment pin",
  );
  const refreshRelayEnvironments = useAtomCommand(
    relayEnvironmentDiscovery.refresh,
    "relay environment refresh",
  );
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407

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

<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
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
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407
}
