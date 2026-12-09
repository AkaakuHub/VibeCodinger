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
<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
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
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740
        const tracer = yield* makeLocalFileTracer({
          filePath: config.serverTracePath,
          maxBytes: config.traceMaxBytes,
          maxFiles: config.traceMaxFiles,
          batchWindowMs: config.traceBatchWindowMs,
          sink,
<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
=======
          sampleRoutineSpans,
          ...(delegate ? { delegate } : {}),
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740
        });

        const heapAttribution = yield* HeapAttribution.make(tracer);
        yield* heapAttribution.run;

<<<<<<< 2e8feec69211c83a16e3d96ccae810597b954ad1
        return Layer.succeed(Tracer.Tracer, heapAttribution.tracer);
=======
        return Layer.mergeAll(
          Layer.succeed(Tracer.Tracer, heapAttribution.tracer),
          BrowserTraceCollector.layer(sink, { sampleRoutineSpans }),
        );
>>>>>>> c800c24961bf00625185cc6dc7bba07d946d0740
      }),
    );
    return Layer.mergeAll(ServerLogger.layer, layerTraceReferences, layerTracer);
  }),
);
