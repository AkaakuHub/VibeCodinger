import * as NodeCrypto from "@effect/platform-node/NodeCrypto";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import { KiroSettings } from "@vibecodinger/provider-kiro/settings";
import { resolveSelfInvocation } from "@vibecodinger/shared/nodeRuntime";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as Path from "effect/Path";
import * as Schema from "effect/Schema";
import * as ChildProcessSpawner from "effect/process/ChildProcessSpawner";

import * as TestProviderHost from "@vibecodinger/provider-testing/TestProviderHost";
import * as IdAllocator from "@vibecodinger/provider-core/server/IdAllocator";
import * as ProviderAdapterRegistry from "../ProviderAdapterRegistry.ts";
import type { ProviderReplayGate } from "@vibecodinger/provider-testing/replayGate";
import type { OrchestratorV2ProviderReplayHarness } from "../../../testkit/ProviderReplayHarness.ts";
import {
  type AcpReplayTranscript,
  AcpReplayTranscriptDecodeError,
  decodeAcpReplayTranscript,
  makeAcpReplayCompletenessAssertion,
  makeAcpReplayRuntime,
} from "./AcpAdapter.testkit.ts";
import { KIRO_PROVIDER, makeKiroAdapter } from "@vibecodinger/provider-kiro/testing";

const KIRO_REPLAY_SETTINGS = Schema.decodeSync(KiroSettings)({ enabled: true });

function layerKiroProviderAdapterRegistryReplay(
  transcript: AcpReplayTranscript,
  options: { readonly replayGate?: ProviderReplayGate } = {},
) {
  const layerHost = TestProviderHost.layer().pipe(
    Layer.provide(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer)),
  );

  return ProviderAdapterRegistry.layerFromAdaptersEffect(
    Effect.gen(function* () {
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const replayDir = yield* fileSystem
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065:apps/server/src/orchestration-v2/Adapters/KiroAdapterV2.testkit.ts
        .makeTempDirectory({
          prefix: `vibecodinger-orchestration-v2-kiro-replay-${transcript.scenario}-`,
=======
        .makeTempDirectoryScoped({
          prefix: `t3-orchestration-v2-kiro-replay-${transcript.scenario}-`,
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446:apps/server/src/orchestration-v2/Adapters/KiroAdapter.testkit.ts
        })
        .pipe(Effect.orDie);
      const statusPath = path.join(replayDir, "status.json");
      const scriptPath = yield* path
        .fromFileUrl(new URL("../../../scripts/acp-replay-agent.ts", import.meta.url))
        .pipe(Effect.orDie);
      const adapter = yield* makeKiroAdapter({
        instanceId: ProviderInstanceId.make("kiro"),
        settings: KIRO_REPLAY_SETTINGS,
        environment: {},
        selfInvocation: yield* resolveSelfInvocation(),
        makeRuntime: makeAcpReplayRuntime({
          transcript,
          statusPath,
          scriptPath,
          childProcessSpawner,
          fileSystem,
          ...(options.replayGate === undefined ? {} : { replayGate: options.replayGate }),
        }),
        assertComplete: makeAcpReplayCompletenessAssertion(fileSystem, statusPath, transcript),
      });
      return [adapter];
    }),
  ).pipe(
    Layer.provide(
      Layer.mergeAll(layerHost, IdAllocator.layer).pipe(
        Layer.provideMerge(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer)),
      ),
    ),
    // Held inbound lines must not outlive the scenario and wedge teardown.
    Layer.merge(
      Layer.effectDiscard(
        Effect.addFinalizer(() => Effect.sync(() => options.replayGate?.releaseAll())),
      ),
    ),
  );
}

export const KiroOrchestratorReplayHarness: OrchestratorV2ProviderReplayHarness<
  AcpReplayTranscript,
  AcpReplayTranscriptDecodeError
> = {
  driver: KIRO_PROVIDER,
  decodeTranscript: (transcript) => decodeAcpReplayTranscript(transcript, KIRO_PROVIDER),
  makeProviderAdapterRegistryLayer: layerKiroProviderAdapterRegistryReplay,
};
