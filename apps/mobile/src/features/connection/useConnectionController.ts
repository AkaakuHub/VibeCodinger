import type { EnvironmentId } from "@vibecodinger/contracts";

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
<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
=======
  const setEnvironmentPinnedMutation = useAtomCommand(
    environmentCatalog.setPinned,
    "environment pin",
  );
  const refreshRelayEnvironments = useAtomCommand(
    relayEnvironmentDiscovery.refresh,
    "relay environment refresh",
  );
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740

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

<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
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
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740
}
