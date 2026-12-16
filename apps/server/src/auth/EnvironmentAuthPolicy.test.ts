import * as NodeCrypto from "@effect/platform-node/NodeCrypto";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

import * as ServerConfig from "../config.ts";
import * as ServerEnvironment from "../environment/ServerEnvironment.ts";
import * as EnvironmentAuthPolicy from "./EnvironmentAuthPolicy.ts";

const layerEnvironmentAuthPolicy = (overrides?: Partial<ServerConfig.ServerConfig["Service"]>) =>
  EnvironmentAuthPolicy.layer.pipe(
    Layer.provide(ServerEnvironment.layerIdentity),
    Layer.provide(
      Layer.effect(
        ServerConfig.ServerConfig,
        Effect.gen(function* () {
          const config = yield* ServerConfig.ServerConfig;
          return {
            ...config,
            ...overrides,
          } satisfies ServerConfig.ServerConfig["Service"];
        }),
      ).pipe(
        Layer.provide(
          ServerConfig.layerTest(process.cwd(), { prefix: "vibecodinger-auth-policy-test-" }),
        ),
      ),
    ),
  );

it.layer(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer))(
  "EnvironmentAuthPolicy.layer",
  (it) => {
<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f
    it.effect("keeps desktop cookies port-scoped on the port a second instance lands on", () =>
      Effect.gen(function* () {
        const policy = yield* EnvironmentAuthPolicy.EnvironmentAuthPolicy;
        const descriptor = yield* policy.getDescriptor();

        expect(descriptor.sessionCookieName).toBe("vibecodinger_session_3774");
      }).pipe(
        Effect.provide(
          layerEnvironmentAuthPolicy({
            mode: "desktop",
            port: 3774,
          }),
        ),
      ),
    );

=======
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621
    it.effect("uses remote-reachable policy for desktop mode when bound beyond loopback", () =>
      Effect.gen(function* () {
        const policy = yield* EnvironmentAuthPolicy.EnvironmentAuthPolicy;
        const descriptor = yield* policy.getDescriptor();

        expect(descriptor.policy).toBe("remote-reachable");
        expect(descriptor.bootstrapMethods).toEqual(["desktop-bootstrap", "one-time-token"]);
      }).pipe(
        Effect.provide(
          layerEnvironmentAuthPolicy({
            mode: "desktop",
            host: "0.0.0.0",
          }),
        ),
      ),
    );

    it.effect("uses loopback-browser policy for loopback web hosts", () =>
      Effect.gen(function* () {
        const policy = yield* EnvironmentAuthPolicy.EnvironmentAuthPolicy;
        const descriptor = yield* policy.getDescriptor();

        expect(descriptor.policy).toBe("loopback-browser");
        expect(descriptor.bootstrapMethods).toEqual(["one-time-token"]);
        expect(descriptor.serverUpdateScope).toBe("environment:maintain");
        expect(descriptor.sessionCookieName).toMatch(/^vibecodinger_session_3773_[a-f0-9]{12}$/);
      }).pipe(
        Effect.provide(
          layerEnvironmentAuthPolicy({
            mode: "web",
            host: "127.0.0.1",
            port: 3773,
          }),
        ),
      ),
    );
  },
);
