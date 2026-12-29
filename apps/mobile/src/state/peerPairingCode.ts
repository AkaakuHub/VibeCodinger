import { createPeerPairingCodeCommand } from "@vibecodinger/client-runtime/state/peerPairingCode";
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
import {
  runAtomCommand,
  squashAtomCommandFailure,
} from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess, EnvironmentId } from "@vibecodinger/contracts";
=======
import { runAtomCommand, squashAtomCommandFailure } from "@vibecodinger/client-runtime/state/runtime";
import type { AuthMcpClientAccess } from "@vibecodinger/contracts/auth";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f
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
