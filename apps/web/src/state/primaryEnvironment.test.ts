import { isClientHostEnvironment } from "./clientHostEnvironment";
import {
  PrimaryConnectionTarget,
  SshConnectionTarget,
  RelayConnectionTarget,
} from "@vibecodinger/client-runtime/connection";
import { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import * as Atom from "effect/reactivity/Atom";
import * as AtomRegistry from "effect/reactivity/AtomRegistry";
import { describe, expect, it } from "vite-plus/test";

import { createLocalEnvironmentIdAtom } from "./primaryEnvironment";

const PRIMARY = EnvironmentId.make("primary");
const SERVICE = EnvironmentId.make("service");
const REMOTE = EnvironmentId.make("remote");

function localEnvironmentId(input: {
  primary: EnvironmentId | null;
  host: string | null;
  catalog: ReadonlyArray<EnvironmentId>;
}) {
  const atom = createLocalEnvironmentIdAtom({
    primaryEnvironmentIdAtom: Atom.make(input.primary),
    hostEnvironmentIdAtom: Atom.make(input.host),
    catalogValueAtom: Atom.make({ entries: new Map(input.catalog.map((id) => [id, null])) }),
  });
  return AtomRegistry.make().get(atom);
}

describe("localEnvironmentIdAtom", () => {
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
  it("prefers the primary environment over this machine's background service", () => {
    expect(
      localEnvironmentId({ primary: PRIMARY, host: "service", catalog: [PRIMARY, SERVICE] }),
    ).toBe(PRIMARY);
  });

  it("uses the connected background service sharing the app's VibeCodinger home when there is no primary", () => {
=======
  it("uses the connected background service sharing the app's T3 home when there is no primary", () => {
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
    expect(localEnvironmentId({ primary: null, host: "service", catalog: [REMOTE, SERVICE] })).toBe(
      SERVICE,
    );
  });
});

it("recognizes the desktop host service and direct browser loopback, excluding remote primaries", () => {
  const target = (httpBaseUrl: string) =>
    new PrimaryConnectionTarget({
      environmentId: PRIMARY,
      label: "Local",
      httpBaseUrl,
      wsBaseUrl: "ws://localhost/ws",
    });
  expect(isClientHostEnvironment(SERVICE, "service", null, true)).toBe(true);
  expect(isClientHostEnvironment(REMOTE, "service", target("https://remote.example"), false)).toBe(
    false,
  );
  expect(isClientHostEnvironment(PRIMARY, null, target("http://localhost:3000"), false)).toBe(true);
  expect(isClientHostEnvironment(PRIMARY, null, target("http://127.0.0.1:3000"), false)).toBe(true);
  expect(isClientHostEnvironment(PRIMARY, null, target("https://remote.example"), true)).toBe(true);
  expect(isClientHostEnvironment(REMOTE, null, null, true)).toBe(false);
  for (const target of [
    new SshConnectionTarget({ environmentId: REMOTE, label: "SSH", connectionId: "ssh-1" }),
    new RelayConnectionTarget({ environmentId: REMOTE, label: "Relay" }),
  ]) {
    expect(isClientHostEnvironment(REMOTE, "service", target, true)).toBe(false);
  }
});
