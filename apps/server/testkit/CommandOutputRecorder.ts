import type { TurnItemId } from "@vibecodinger/contracts";
import {
  appendTerminalOutput,
  EMPTY_TERMINAL_OUTPUT,
  type TerminalOutputState,
} from "@vibecodinger/shared/terminalOutput";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

import * as CommandOutputHub from "../src/orchestration-v2/CommandOutputHub.ts";
import type * as EventSink from "../src/orchestration-v2/EventSink.ts";
import type * as ProjectionStore from "../src/orchestration-v2/ProjectionStore.ts";

export interface RecordedCommandOutput {
  readonly chunks: number;
  readonly output: TerminalOutputState;
}

export class CommandOutputRecorder extends Context.Service<
  CommandOutputRecorder,
  { readonly snapshot: Effect.Effect<ReadonlyMap<TurnItemId, RecordedCommandOutput>> }
<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1:apps/server/src/orchestration-v2/testkit/CommandOutputRecorder.ts
>()("vibecodinger/orchestration-v2/testkit/CommandOutputRecorder") {}
=======
>()("t3/testkit/CommandOutputRecorder") {}
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31:apps/server/testkit/CommandOutputRecorder.ts

export const layer: Layer.Layer<
  CommandOutputHub.CommandOutputHub | CommandOutputRecorder,
  never,
  EventSink.EventSinkV2 | ProjectionStore.ProjectionStoreV2
> = Layer.effectContext(
  Effect.gen(function* () {
    const hub = yield* CommandOutputHub.make;
    const recorded = new Map<TurnItemId, RecordedCommandOutput>();
    return Context.make(
      CommandOutputHub.CommandOutputHub,
      CommandOutputHub.CommandOutputHub.of({
        ...hub,
        append: Effect.fn("CommandOutputHub.append")(function (input) {
          if (input.chunk.length === 0) return hub.append(input);
          return Effect.sync(() => {
            const previous = recorded.get(input.itemId);
            recorded.set(input.itemId, {
              chunks: (previous?.chunks ?? 0) + 1,
              output: appendTerminalOutput(
                input.replace === true
                  ? EMPTY_TERMINAL_OUTPUT
                  : (previous?.output ?? EMPTY_TERMINAL_OUTPUT),
                input.chunk,
              ),
            });
          }).pipe(Effect.andThen(hub.append(input)));
        }),
      }),
    ).pipe(
      Context.add(CommandOutputRecorder, {
        snapshot: Effect.sync(() => new Map(recorded)),
      }),
    );
  }),
);
