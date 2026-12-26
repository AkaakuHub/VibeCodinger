import { createPeerPairingCodeCommand } from "@vibecodinger/client-runtime/state/peerPairingCode";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import {
  runAtomCommand,
  squashAtomCommandFailure,
} from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess, EnvironmentId } from "@vibecodinger/contracts";
=======
import { runAtomCommand, squashAtomCommandFailure } from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess } from "@vibecodinger/contracts/auth";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
import * as Result from "effect/Result";

import { connectionAtomRuntime } from "../connection/runtime";
import { appAtomRegistry } from "./atom-registry";

const mintPairingCode = createPeerPairingCodeCommand(connectionAtomRuntime);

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
