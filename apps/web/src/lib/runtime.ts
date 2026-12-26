import * as ManagedRuntime from "effect/ManagedRuntime";
import type * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Socket from "effect/socket/Socket";

import { ManagedRelay } from "@vibecodinger/client-runtime/relay";
import { layerRemoteHttpClient } from "@vibecodinger/client-runtime/rpc";
import * as PrimaryEnvironmentHttpClient from "../environments/primary/httpClient";
import * as PrimaryEnvironmentHttpLayer from "../environments/primary/httpLayer";

import * as Dpop from "../cloud/dpop";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import * as DpopSigner from "../cloud/dpopSigner";

const layerHttpClient = layerRemoteHttpClient((input, init) => globalThis.fetch(input, init));
=======
import * as ManagedRelayLayer from "../cloud/managedRelayLayer";
import {
  relayTracingConsent,
  resolveCloudPublicConfig,
  resolveRelayTracingConfig,
} from "../cloud/publicConfig";
import * as ClientTracer from "../observability/clientTracer";

function configuredRelayUrl(): string {
  return resolveCloudPublicConfig().relayUrl ?? "http://relay.invalid";
}

const layerHttpClient = layerRemoteHttpClient((input, init) => globalThis.fetch(input, init));
const layerRelayTracing = RelayTracing.layer(
  resolveRelayTracingConfig(),
  {
    serviceName: "t3code-web",
    serviceVersion: import.meta.env.APP_VERSION,
    runtime: "browser",
    serviceInstanceId: ClientTracer.serviceInstanceId,
    client: typeof window !== "undefined" && window.desktopBridge ? "desktop" : "web",
  },
  { consent: relayTracingConsent },
).pipe(Layer.provide(layerHttpClient));

>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
type RuntimeLayerSource =
  | typeof layerHttpClient
  | typeof Dpop.layer
  | typeof Socket.layerWebSocketConstructorGlobal
  | typeof ManagedRelay.layer
  | typeof DpopSigner.layer;

// A ManagedRuntime keeps a failed build forever. Provide this layer directly where a later attempt
// must recover, such as after the desktop app had no address for its server yet.
export const primaryHttpLayer = PrimaryEnvironmentHttpClient.layer.pipe(
  Layer.provide(PrimaryEnvironmentHttpLayer.layer),
);

const primaryHttpRuntime = ManagedRuntime.make(primaryHttpLayer);

export type PrimaryHttpEffectRunner = <A, E>(
  effect: Effect.Effect<A, E, PrimaryEnvironmentHttpClient.PrimaryEnvironmentHttpClient>,
) => Promise<A>;

const livePrimaryHttpRunner: PrimaryHttpEffectRunner = (effect) =>
  primaryHttpRuntime.runPromise(effect);

let primaryHttpRunner = livePrimaryHttpRunner;

export const runPrimaryHttp = <A, E>(
  effect: Effect.Effect<A, E, PrimaryEnvironmentHttpClient.PrimaryEnvironmentHttpClient>,
) => primaryHttpRunner(effect);

export function __setPrimaryHttpRunnerForTests(runner?: PrimaryHttpEffectRunner): void {
  primaryHttpRunner = runner ?? livePrimaryHttpRunner;
}

const layerRuntime = Layer.mergeAll(
  layerHttpClient,
  Dpop.layer,
  Socket.layerWebSocketConstructorGlobal,
  ManagedRelay.layer,
  DpopSigner.layer.pipe(Layer.provide(Dpop.layer)),
);

const runtime: ManagedRuntime.ManagedRuntime<
  Layer.Success<RuntimeLayerSource>,
  Layer.Error<RuntimeLayerSource>
> = ManagedRuntime.make(layerRuntime);

export const layer: Layer.Layer<
  Layer.Success<RuntimeLayerSource>,
  Layer.Error<RuntimeLayerSource>
> = Layer.effectContext(runtime.contextEffect);
