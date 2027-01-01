<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
import type {
  ProviderDriverKind,
  ServerProviderCompatibilityAdvisory,
} from "@vibecodinger/contracts";
=======
import type { ProviderDriverKind } from "@vibecodinger/contracts/providerInstance";
import type { ServerProviderCompatibilityAdvisory } from "@vibecodinger/contracts/server";
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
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
