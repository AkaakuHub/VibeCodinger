import * as HttpObservability from "@vibecodinger/shared/httpObservability";
import { makeLocalFileTracer, makeTraceSink } from "@vibecodinger/shared/observability";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as References from "effect/References";
import * as Tracer from "effect/Tracer";
import * as Statement from "effect/sql/Statement";

import * as ServerConfig from "../config.ts";
import * as ResourceAttribution from "../resourceTelemetry/ResourceAttribution.ts";
import * as ServerLogger from "../serverLogger.ts";
import * as HeapAttribution from "./HeapAttribution.ts";

export const layer = Layer.unwrap(
  Effect.gen(function* () {
    const config = yield* ServerConfig.ServerConfig;

    const attribution = yield* ResourceAttribution.ResourceAttribution;

    const layerTraceReferences = Layer.mergeAll(
      Layer.succeed(Tracer.MinimumTraceLevel, config.traceMinLevel),
      Layer.succeed(References.TracerTimingEnabled, config.traceTimingEnabled),
      // Preserve SQL spans while awaiting connections so lock waits can be recorded on them.
      Layer.succeed(Statement.SpanPropagationEnabled, true),
      HttpObservability.layer,
    );

    const layerTracer = Layer.unwrap(
      Effect.gen(function* () {
        const sink = yield* makeTraceSink({
          filePath: config.serverTracePath,
          maxBytes: config.traceMaxBytes,
          maxFiles: config.traceMaxFiles,
          batchWindowMs: config.traceBatchWindowMs,
          onFlush: (stats) =>
            attribution.record({
              component: "server-trace",
              operation: "append",
              logicalWriteBytes: stats.logicalWriteBytes,
              count: stats.count,
              durationMs: stats.durationMs,
            }),
        });
<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670
=======
        const delegate =
          config.otlpTracesUrl === undefined
            ? undefined
            : yield* OtlpTracer.make({
                url: config.otlpTracesUrl,
                exportInterval: `${traces.exportIntervalMs} millis`,
                headers: traces.headers,
                resource,
              }).pipe(Effect.provide(OtlpExportFailures.layer("traces")));

        const sampleRoutineSpans = ServerConfig.sampleRoutineSpans(config);
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c
        const tracer = yield* makeLocalFileTracer({
          filePath: config.serverTracePath,
          maxBytes: config.traceMaxBytes,
          maxFiles: config.traceMaxFiles,
          batchWindowMs: config.traceBatchWindowMs,
          sink,
<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670
=======
          sampleRoutineSpans,
          ...(delegate ? { delegate } : {}),
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c
        });

        const heapAttribution = yield* HeapAttribution.make(tracer);
        yield* heapAttribution.run;

<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670
        return Layer.succeed(Tracer.Tracer, heapAttribution.tracer);
=======
        return Layer.mergeAll(
          Layer.succeed(Tracer.Tracer, heapAttribution.tracer),
          BrowserTraceCollector.layer(sink, { sampleRoutineSpans }),
        );
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c
      }),
    );
    return Layer.mergeAll(ServerLogger.layer, layerTraceReferences, layerTracer);
  }),
);
