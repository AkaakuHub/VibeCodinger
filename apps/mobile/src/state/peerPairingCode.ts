import { createPeerPairingCodeCommand } from "@vibecodinger/client-runtime/state/peerPairingCode";
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
import {
  runAtomCommand,
  squashAtomCommandFailure,
} from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess, EnvironmentId } from "@vibecodinger/contracts";
=======
import { runAtomCommand, squashAtomCommandFailure } from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess } from "@vibecodinger/contracts/auth";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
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
