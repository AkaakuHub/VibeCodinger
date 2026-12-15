import { Connection, type ConnectionTarget } from "@vibecodinger/client-runtime/connection";
import { ClientCapabilities } from "@vibecodinger/client-runtime/platform";
import type { ServerConfigSubscriptionOptions } from "@vibecodinger/client-runtime/state/server";
import { ShellSnapshotLoader } from "@vibecodinger/client-runtime/state/shell";
import {
  BoundedThreadSnapshotLoader,
  ThreadHistoryController,
} from "@vibecodinger/client-runtime/state/threads";
import { PullRequestDiffLoader } from "@vibecodinger/client-runtime/state/pull-requests";
import * as Layer from "effect/Layer";
import { Atom } from "effect/reactivity";

<<<<<<< 3cc3cea5dcc21c622fc2abaa657655776f38e256
=======
import { isGuestPage } from "../guestPage";
import { isLocalEnvironmentDisabled } from "../localEnvironment";

>>>>>>> 2f9ae2b53519644bab0ded6339300db33c8cf7ed
import * as Runtime from "../lib/runtime";
import * as BackgroundActivityReporter from "../lib/backgroundActivityReporter";
import * as ConnectionPlatform from "./platform";

/** Only the local machine's environment feeds theme palettes; skip remote theme streams unless local is off and host lookup runs asynchronously. */
export function shouldSubscribeEnvironmentThemes(target: ConnectionTarget): boolean {
  return target._tag === "PrimaryConnectionTarget" || isLocalEnvironmentDisabled();
}

export const WEB_SERVER_CONFIG_SUBSCRIPTION_OPTIONS = {
  keybindingsOverridesOnly: true,
  sparseSettings: true,
  environmentThemes: shouldSubscribeEnvironmentThemes,
  usageLimitSources: true,
  hostPressure: true,
  usageLimitsCommand: true,
  providerCatalogsOnDemand: true,
  providerCatalogDigests: true,
  providerStatusDeltas: true,
  modelCapabilityProfiles: true,
} satisfies ServerConfigSubscriptionOptions;

const layerProvidedConnectionPlatform = ConnectionPlatform.layer.pipe(Layer.provide(Runtime.layer));

const layerSnapshotLoader = Layer.mergeAll(
  BoundedThreadSnapshotLoader.layer,
  ShellSnapshotLoader.layer,
  ThreadHistoryController.layer,
  PullRequestDiffLoader.layer,
  Layer.succeed(ClientCapabilities.TimelineHistoryGaps, true),
);

type ConnectionLayerSource =
  | typeof Connection.layer
  | typeof layerSnapshotLoader
  | typeof Runtime.layer
  | typeof ConnectionPlatform.layer
  | typeof BackgroundActivityReporter.layerObserver
  | typeof BackgroundActivityReporter.layer;

const layerProvidedClientConnection = layerSnapshotLoader.pipe(
  Layer.provideMerge(
    Connection.layerWithOptions({
      ...WEB_SERVER_CONFIG_SUBSCRIPTION_OPTIONS,
      pingInterval: "10 seconds",
    }),
  ),
  Layer.provideMerge(
    Layer.mergeAll(
      Runtime.layer,
      layerProvidedConnectionPlatform,
      BackgroundActivityReporter.layerObserver,
    ),
  ),
);

const layerConnection = BackgroundActivityReporter.layer.pipe(
  Layer.provideMerge(layerProvidedClientConnection),
);

export const connectionAtomRuntime: Atom.AtomRuntime<
  Layer.Success<ConnectionLayerSource>,
  Layer.Error<ConnectionLayerSource>
> = Atom.runtime(layerConnection);
