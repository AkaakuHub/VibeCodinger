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
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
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
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        const tracer = yield* makeLocalFileTracer({
          filePath: config.serverTracePath,
          maxBytes: config.traceMaxBytes,
          maxFiles: config.traceMaxFiles,
          batchWindowMs: config.traceBatchWindowMs,
          sink,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
=======
          sampleRoutineSpans,
          ...(delegate ? { delegate } : {}),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });

        const heapAttribution = yield* HeapAttribution.make(tracer);
        yield* heapAttribution.run;

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        return Layer.succeed(Tracer.Tracer, heapAttribution.tracer);
=======
        return Layer.mergeAll(
          Layer.succeed(Tracer.Tracer, heapAttribution.tracer),
          BrowserTraceCollector.layer(sink, { sampleRoutineSpans }),
        );
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      }),
    );
    return Layer.mergeAll(ServerLogger.layer, layerTraceReferences, layerTracer);
  }),
);
