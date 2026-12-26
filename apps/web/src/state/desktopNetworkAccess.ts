import type { DesktopBridge, DesktopServerExposureState } from "@vibecodinger/contracts/ipc";
import type { AdvertisedEndpoint } from "@vibecodinger/contracts/remoteAccess";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import { AsyncResult, Atom } from "effect/reactivity";
=======
import * as Atom from "effect/reactivity/Atom";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

import { appAtomRegistry } from "~/rpc/atomRegistry";
import { msg } from "gt-react";

import { markedTextEnglish, type MarkedText } from "@vibecodinger/client-runtime/errors";

const DESKTOP_NETWORK_ACCESS_STALE_TIME_MS = 30_000;

export function isTailscaleHttpsEndpoint(endpoint: AdvertisedEndpoint): boolean {
  return endpoint.id.startsWith("tailscale-magicdns:");
}

type DesktopNetworkAccessBridge = Pick<
  DesktopBridge,
  "getAdvertisedEndpoints" | "getServerExposureState"
>;

export interface DesktopNetworkAccessSnapshot {
  readonly advertisedEndpoints: ReadonlyArray<AdvertisedEndpoint>;
  readonly serverExposureState: DesktopServerExposureState;
}

class DesktopNetworkAccessUnavailableError extends Schema.TaggedError<DesktopNetworkAccessUnavailableError>()(
  "DesktopNetworkAccessUnavailableError",
  {},
) {
  override get message(): string {
    return markedTextEnglish(this.i18nMessage);
  }

  get i18nMessage(): MarkedText {
    return [msg("Desktop network access is unavailable.")];
  }
}

class DesktopServerExposureStateLoadError extends Schema.TaggedError<DesktopServerExposureStateLoadError>()(
  "DesktopServerExposureStateLoadError",
  { cause: Schema.Defect() },
) {
  override get message(): string {
    return markedTextEnglish(this.i18nMessage);
  }

  get i18nMessage(): MarkedText {
    return [msg("Failed to load desktop server exposure state.")];
  }
}

class DesktopAdvertisedEndpointsLoadError extends Schema.TaggedError<DesktopAdvertisedEndpointsLoadError>()(
  "DesktopAdvertisedEndpointsLoadError",
  { cause: Schema.Defect() },
) {
  override get message(): string {
    return markedTextEnglish(this.i18nMessage);
  }

  get i18nMessage(): MarkedText {
    return [msg("Failed to load advertised desktop endpoints.")];
  }
}

function getDesktopNetworkAccessBridge(): DesktopNetworkAccessBridge | undefined {
  return typeof window === "undefined" ? undefined : window.desktopBridge;
}

function createDesktopNetworkAccessStateAtom(
  getBridge: () => DesktopNetworkAccessBridge | undefined,
) {
  const loadDesktopNetworkAccess = Effect.fn("loadDesktopNetworkAccess")(function* () {
    const bridge = getBridge();
    if (!bridge) {
      return yield* new DesktopNetworkAccessUnavailableError();
    }
    const [serverExposureState, advertisedEndpoints] = yield* Effect.all(
      [
        Effect.tryPromise({
          try: () => bridge.getServerExposureState(),
          catch: (cause) => new DesktopServerExposureStateLoadError({ cause }),
        }),
        Effect.tryPromise({
          try: () => bridge.getAdvertisedEndpoints(),
          catch: (cause) => new DesktopAdvertisedEndpointsLoadError({ cause }),
        }),
      ],
      { concurrency: "unbounded" },
    );
    return {
      advertisedEndpoints,
      serverExposureState,
    } satisfies DesktopNetworkAccessSnapshot;
  });

  return Atom.make(loadDesktopNetworkAccess()).pipe(
    // Retain the snapshot, but let the SWR wrapper revalidate when Settings remounts.
    Atom.keepAlive,
    Atom.swr({
      staleTime: DESKTOP_NETWORK_ACCESS_STALE_TIME_MS,
      revalidateOnMount: true,
    }),
    Atom.withLabel("desktop:network-access"),
  );
}

const desktopNetworkAccessStateAtom = createDesktopNetworkAccessStateAtom(
  getDesktopNetworkAccessBridge,
);

export const retryingDesktopNetworkAccessStateAtom = Atom.make((get) => {
  const result = get(desktopNetworkAccessStateAtom);
  const snapshot = AsyncResult.getOrElse(result, () => null);
  if (
    snapshot?.serverExposureState.tailscaleServeEnabled &&
    !snapshot.advertisedEndpoints.some(
      (endpoint) => isTailscaleHttpsEndpoint(endpoint) && endpoint.status === "available",
    )
  ) {
    const timer = setTimeout(() => get.refresh(desktopNetworkAccessStateAtom), 5_000);
    get.addFinalizer(() => clearTimeout(timer));
  }
  return result;
});

export function refreshDesktopNetworkAccessState(): void {
  appAtomRegistry.refresh(desktopNetworkAccessStateAtom);
}
