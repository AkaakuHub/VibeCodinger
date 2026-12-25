<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
import type { PreparedConnection } from "@vibecodinger/client-runtime/connection";
import { isLocalLoopbackHost } from "@vibecodinger/shared/hostClassification";
import { parseUrl } from "@vibecodinger/shared/url";

type McpGate =
  | { readonly kind: "disconnected" | "checking" | "update" | "unavailable" }
  | { readonly kind: "open"; readonly mcpUrl: string };

export function resolveMcpGate(input: {
  readonly connected: boolean;
  readonly approvalCodes: boolean | undefined;
  readonly connection: Pick<PreparedConnection, "target" | "httpBaseUrl"> | null;
}): McpGate {
  if (!input.connected) return { kind: "disconnected" };
  if (input.approvalCodes === undefined || input.connection === null) return { kind: "checking" };
=======
import type {
  EnvironmentCloudLinkStateResult,
  EnvironmentConnectReachability,
} from "@vibecodinger/contracts/environmentHttp";
import type { Discovery } from "@vibecodinger/client-runtime/relay";
import type { RelayManagedEndpoint } from "@vibecodinger/contracts/relay";

import { mSource, msg } from "gt-react";

import { isManagedTunnelActive, t3ConnectMcpUrl } from "@vibecodinger/client-runtime/t3-connect-state";
import type { MessageResolver } from "~/i18n/messages";

type Unreachable = Extract<EnvironmentConnectReachability, { readonly status: "unreachable" }>;

/**
 * What stands between the user and the wizard's steps. Only `open` lets them go on: cloud apps
 * need a public address, so the environment must answer on its T3 Connect tunnel.
 */
export type McpGate =
  | { readonly kind: "checking" }
  | { readonly kind: "sign-in" }
  /**
   * `relay`: T3 Connect reports the saved machine offline, or its list could not be read; both
   * keep a retry. Null when that list shows nothing wrong, so the user should reconnect.
   */
  | { readonly kind: "disconnected"; readonly relay: "offline" | "failed" | null }
  | { readonly kind: "update" }
  | { readonly kind: "no-relay-read" }
  | { readonly kind: "error"; readonly message: string }
  | { readonly kind: "turn-on" }
  | { readonly kind: "offline"; readonly reachability: Unreachable | null }
  | { readonly kind: "open"; readonly mcpUrl: string };

export function resolveMcpGate(
  input: {
    /** Undefined until T3 Connect sign-in has loaded. */
    readonly signedIn: boolean | undefined;
    readonly connected: boolean;
    /** The environment's `mcpApprovalCodes` capability; undefined until its config loads. */
    readonly approvalCodes: boolean | undefined;
    readonly canReadRelay: boolean;
    readonly linkState: EnvironmentCloudLinkStateResult | null;
    readonly linkStateError: string | null;
    /** A backend this device runs; its link state names its own tunnel. */
    readonly thisMachine: boolean;
    /** The account's machines on T3 Connect, where a saved machine's address and health come from. */
    readonly relay:
      | { readonly status: "loading" | "failed" }
      | {
          readonly status: "listed";
          readonly endpoint: RelayManagedEndpoint | undefined;
          readonly availability?: Discovery.RelayEnvironmentAvailability | undefined;
        };
    /** A check run for this gate: its answer, "checking" until it has one, or null if it failed. */
    readonly reachability: EnvironmentConnectReachability | "checking" | null;
  },
  resolve: MessageResolver = mSource,
): McpGate {
  if (input.signedIn === undefined) return { kind: "checking" };
  if (!input.signedIn) return { kind: "sign-in" };
  const { relay } = input;
  if (!input.connected) {
    if (input.thisMachine) return { kind: "disconnected", relay: null };
    // T3 Connect checks only its own tunnels; a publish-only link's check always fails.
    const availability =
      relay.status === "listed" && relay.endpoint?.providerKind === "cloudflare_tunnel"
        ? relay.availability
        : undefined;
    // A refresh empties the list first, so wait for it instead of flashing "Connect first".
    if (relay.status === "loading" || availability === "checking") return { kind: "checking" };
    if (relay.status === "failed" || availability === "error") {
      return { kind: "disconnected", relay: "failed" };
    }
    return { kind: "disconnected", relay: availability === "offline" ? "offline" : null };
  }
  if (input.approvalCodes === undefined) return { kind: "checking" };
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
  if (!input.approvalCodes) return { kind: "update" };
  const { target, httpBaseUrl } = input.connection;
  if (target._tag !== "PrimaryConnectionTarget" && target._tag !== "BearerConnectionTarget") {
    return { kind: "unavailable" };
  }
  const url = parseUrl(httpBaseUrl);
  if (
    url === null ||
    url.username ||
    url.password ||
    !/^[a-z0-9.:[\]-]+$/i.test(url.hostname) ||
    (url.protocol !== "https:" && !(url.protocol === "http:" && isLocalLoopbackHost(url.hostname)))
  ) {
    return { kind: "unavailable" };
  }
  return { kind: "open", mcpUrl: new URL("/mcp", url.origin).toString() };
}
