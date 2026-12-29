import {
  createMcpApprovalCodeCommand,
  createPeerPairingCodeCommand,
} from "@vibecodinger/client-runtime/state/peerPairingCode";
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
import {
  runAtomCommand,
  squashAtomCommandFailure,
} from "@vibecodinger/client-runtime/state/runtime";
import type {
  AuthMcpClientAccess,
  AuthPairingCredentialResult,
  EnvironmentId,
} from "@vibecodinger/contracts";
=======
import { runAtomCommand, squashAtomCommandFailure } from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess, AuthPairingCredentialResult } from "@vibecodinger/contracts/auth";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f
import * as Result from "effect/Result";

import { connectionAtomRuntime } from "../connection/runtime";
import { appAtomRegistry } from "../rpc/atomRegistry";

const mintPairingCode = createPeerPairingCodeCommand(connectionAtomRuntime);
const mintMcpApprovalCode = createMcpApprovalCodeCommand(connectionAtomRuntime);

/**
 * A fresh pairing code minted on `environmentId` with this client's session
 * there, for linking with `access`. Fails with `PeerPairingCodeError` when the
 * session may not create one.
 */
export async function mintPairingCodeOn(
  environmentId: EnvironmentId,
  access: AuthMcpClientAccess,
): Promise<Result.Result<string, unknown>> {
  const result = await runAtomCommand(
    appAtomRegistry,
    mintPairingCode,
    { environmentId, input: access },
    { reportFailure: false },
  );
  return result._tag === "Success"
    ? Result.succeed(result.value)
    : Result.fail(squashAtomCommandFailure(result));
}

/** A fresh code on `environmentId` that approves one app's sign-in at `access`. */
export async function mintMcpApprovalCodeOn(
  environmentId: EnvironmentId,
  access: AuthMcpClientAccess,
): Promise<Result.Result<AuthPairingCredentialResult, unknown>> {
  const result = await runAtomCommand(
    appAtomRegistry,
    mintMcpApprovalCode,
    { environmentId, input: access },
    { reportFailure: false },
  );
  return result._tag === "Success"
    ? Result.succeed(result.value)
    : Result.fail(squashAtomCommandFailure(result));
}
