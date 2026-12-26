<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
import type {
  ProviderDriverKind,
  ServerProviderCompatibilityAdvisory,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind } from "@vibecodinger/contracts/providerInstance";
import type { ServerProviderCompatibilityAdvisory } from "@vibecodinger/contracts/server";
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f
import * as Effect from "effect/Effect";

/** Rates a detected provider version against the host's compatibility policy. */
export type ProviderCompatibilityLookup = (
  driver: ProviderDriverKind,
  version: string,
) => Effect.Effect<ServerProviderCompatibilityAdvisory | undefined>;

export const noCompatibilityPolicy: ProviderCompatibilityLookup = () => Effect.undefined;

/** The one message for a version the policy rates `broken`; `action` names how it is updated. */
export function brokenVersionDetail(input: {
  readonly name: string;
  readonly version: string;
  readonly advisory: ServerProviderCompatibilityAdvisory | undefined;
  readonly action?: string;
}): string | undefined {
  if (input.advisory?.status !== "broken") return undefined;
  const target =
    input.advisory.recommendedVersion ?? input.advisory.recommendedRange ?? "a newer version";
  return `${input.name} ${input.version} does not work with this VibeCodinger release. ${input.action ?? `Update ${input.name}`} to ${target}, then retry.`;
}
