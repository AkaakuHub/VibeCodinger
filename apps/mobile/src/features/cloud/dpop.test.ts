/// <reference types="node" />

import * as NodeCrypto from "node:crypto";

import { vi } from "vite-plus/test";
import { describe, expect, it } from "@effect/vitest";
import { DpopProof } from "@vibecodinger/client-runtime/relay";
import { verifyDpopProof } from "@vibecodinger/shared/dpop";
import * as Effect from "effect/Effect";

import { loadOrCreateDpopProofKeyPair, loadOrCreateProofKey } from "./dpop";
import * as Dpop from "./dpop";

vi.mock("expo-crypto", () => ({
  CryptoDigestAlgorithm: {
    SHA1: "SHA-1",
    SHA256: "SHA-256",
    SHA384: "SHA-384",
    SHA512: "SHA-512",
  },
  getRandomBytes: (byteCount: number) => new Uint8Array(NodeCrypto.randomBytes(byteCount)),
  getRandomBytesAsync: (byteCount: number) =>
    Promise.resolve(new Uint8Array(NodeCrypto.randomBytes(byteCount))),
  digest: (algorithm: string, data: unknown) => {
    if (!(data instanceof Uint8Array)) {
      return Promise.reject(new TypeError("expo-crypto digest data must be a typed array."));
    }
    return Promise.resolve(
      new Uint8Array(NodeCrypto.createHash(algorithm).update(data).digest()).buffer,
    );
  },
}));

const secureStore = new Map<string, string>();
vi.mock("expo-secure-store", () => ({
  getItemAsync: (key: string) => Promise.resolve(secureStore.get(key) ?? null),
  setItemAsync: (key: string, value: string) => {
    secureStore.set(key, value);
    return Promise.resolve();
  },
}));

vi.mock("expo", async () => {
  const { createNodeDpopKeysModule } = await import("./dpop.testing");
  const dpopKeys = createNodeDpopKeysModule();
  return { requireNativeModule: () => dpopKeys };
});

describe("mobile DPoP", () => {
  it.effect("persists and reuses the installation proof key", () =>
    Effect.gen(function* () {
      secureStore.clear();
      const first = yield* loadOrCreateDpopProofKeyPair();
      const second = yield* loadOrCreateDpopProofKeyPair();

      expect(second.privateJwk).toEqual(first.privateJwk);
    }).pipe(Effect.provide(Dpop.layer)),
  );

  it.effect("uses the key read at launch, and creates one on first use when none was stored", () =>
    Effect.gen(function* () {
<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
      secureStore.set("vibecodinger.cloud.dpop-proof-key", `{"kty":"EC","crv":"P-256","d":42}`);
=======
      secureStore.clear();
      Dpop.prewarmDpopProofKeyPair();
      const created = yield* loadOrCreateDpopProofKeyPair();
      expect(secureStore.has("t3code.cloud.dpop-proof-key")).toBe(true);
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8

      Dpop.prewarmDpopProofKeyPair();
      yield* Effect.promise(() => Promise.resolve());
      // The launch read already holds the key, so the load does not read storage again.
      secureStore.clear();
      const reused = yield* loadOrCreateDpopProofKeyPair();
      expect(reused.privateJwk).toEqual(created.privateJwk);
    }).pipe(Effect.provide(Dpop.layer)),
  );

<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
  it.effect("rejects a persisted key whose public half belongs to another key", () =>
    Effect.gen(function* () {
      secureStore.clear();
      const { privateJwk } = yield* loadOrCreateDpopProofKeyPair();
      secureStore.clear();
      const other = yield* loadOrCreateDpopProofKeyPair();
      secureStore.set(
        "vibecodinger.cloud.dpop-proof-key",
        JSON.stringify({ ...privateJwk, x: other.publicJwk.x, y: other.publicJwk.y }),
      );

      const error = yield* loadOrCreateDpopProofKeyPair().pipe(Effect.flip);

      expect(error.message).toBe("Stored DPoP proof key is invalid.");
    }),
  );

  // X ends in 0x00, so a zero-filled 31-byte X, or a 33-byte X whose extra byte Y overwrites,
  // still names the same point.
  const privateJwkWithZeroEndedX = {
    kty: "EC",
    crv: "P-256",
    x: "TCE1CTXQ3-B54Fwv9yDlkE3rgcWsJsuGIv2Q9QHcZAA",
    y: "zL4Eewo43mYmVjtqh597_dGnKa7lkxxB5XaQk32V9UM",
    d: "mzWsJz_1-NerI3_NPtF_hcQhQrXnEITcNEmu5BzaDK4",
  };
  const xBytes = Buffer.from(privateJwkWithZeroEndedX.x, "base64url");
  it.effect.each([
    { length: "short", x: xBytes.subarray(0, 31) },
    { length: "long", x: Buffer.concat([xBytes, Buffer.of(7)]) },
  ])("rejects a persisted key with a $length coordinate", ({ x }) =>
    Effect.gen(function* () {
      secureStore.set(
        "vibecodinger.cloud.dpop-proof-key",
        JSON.stringify({ ...privateJwkWithZeroEndedX, x: x.toString("base64url") }),
      );

      const error = yield* loadOrCreateDpopProofKeyPair().pipe(Effect.flip);

      expect(error.message).toBe("Stored DPoP proof key is invalid.");
    }),
  );

=======
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8
  it.effect("signs proofs that the relay's verifier accepts", () =>
    Effect.gen(function* () {
      secureStore.clear();
      const key = yield* loadOrCreateProofKey();
      const url = "https://relay.t3.codes/v1/environments";
      const proof = yield* DpopProof.createProof({
        method: "GET",
        url,
        accessToken: "access-token",
        key,
      });

      // The proof's `iat` comes from the TestClock, which starts at 0.
      expect(
        verifyDpopProof({
          proof,
          method: "GET",
          url,
          nowEpochSeconds: 0,
          expectedAccessToken: "access-token",
        }),
      ).toMatchObject({ ok: true });
    }).pipe(Effect.provide(Dpop.layer)),
  );
});
