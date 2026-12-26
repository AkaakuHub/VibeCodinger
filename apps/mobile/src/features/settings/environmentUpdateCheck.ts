import {
  errorDisplayMessage,
  MarkedText,
  messageFromError,
  translatableMessage,
} from "@vibecodinger/client-runtime/errors";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import * as AsyncResult from "effect/reactivity/AsyncResult";
import * as Atom from "effect/reactivity/Atom";
import { type M, msg } from "gt-react-native";

<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import { m } from "../../i18n/messages";
import { findReleaseUpdate } from "../updates/release-updates";
=======
import { findEnvironmentUpdate } from "./environment-maintenance";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

export interface EnvironmentReleaseCheck {
  readonly fromVersion: string;
  readonly targetVersion: string | null;
}

export class EnvironmentUpdateCheckError extends Schema.TaggedError<EnvironmentUpdateCheckError>()(
  "EnvironmentUpdateCheckError",
  {
    message: Schema.String,
    i18nMessage: Schema.optionalKey(MarkedText),
    cause: Schema.optional(Schema.Defect()),
  },
) {}

const asError = (cause: unknown) =>
  new EnvironmentUpdateCheckError({
    ...(cause instanceof Error
      ? messageFromError(cause)
      : translatableMessage(msg("Could not check for updates."))),
    cause,
  });

/**
 * Looks up the newest VibeCodinger release for one environment. The atom is not
 * kept alive, so leaving the screen interrupts the lookup and aborts its fetch.
 * The argument reads the server version, which an outdated server only
 * reports through a separate description request.
 */
export const environmentReleaseCheckAtom = Atom.family((environmentId: EnvironmentId) =>
  Atom.fn((readServerVersion: () => Promise<string>) =>
    Effect.gen(function* () {
      const fromVersion = yield* Effect.tryPromise({ try: readServerVersion, catch: asError });
      const targetVersion = yield* Effect.tryPromise({
        try: (signal) => findReleaseUpdate(fromVersion, signal),
        catch: asError,
      }).pipe(
        Effect.timeoutOrElse({
          duration: "20 seconds",
          orElse: () =>
            Effect.fail(
              new EnvironmentUpdateCheckError({
                ...translatableMessage(msg("Checking for updates timed out. Try again.")),
              }),
            ),
        }),
      );
      return { fromVersion, targetVersion } satisfies EnvironmentReleaseCheck;
    }),
  ).pipe(Atom.withLabel(`mobile:environment-release-check:${environmentId}`)),
);

export function releaseCheckValue(
  result: AsyncResult.AsyncResult<EnvironmentReleaseCheck, Error>,
): EnvironmentReleaseCheck | null {
  return AsyncResult.getOrElse(result, () => null);
}

export function releaseCheckError(
  result: AsyncResult.AsyncResult<EnvironmentReleaseCheck, Error>,
  m: M,
): string | null {
  if (!AsyncResult.isFailure(result) || result.waiting) return null;
  return errorDisplayMessage(Option.getOrNull(AsyncResult.error(result)), m);
}
