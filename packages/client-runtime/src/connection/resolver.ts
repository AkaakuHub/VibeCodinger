import { msg } from "gt-i18n";
import { translatableDetail } from "../errors/translatable.ts";
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
import type {
  AuthClientPresentationMetadata,
  ExecutionEnvironmentDescriptor,
} from "@vibecodinger/contracts";
=======
import type { ExecutionEnvironmentDescriptor } from "@vibecodinger/contracts/environment";
import { withRelayClientTracing } from "@vibecodinger/shared/relayTracing";
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import * as HttpClient from "effect/http/HttpClient";

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
import { appendClientConnectionParams } from "../authorization/remote.ts";
=======
import {
  appendClientAnalyticsParams,
  currentClientAnalyticsParams,
  rpcSocketUrl,
} from "../authorization/remote.ts";
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
import * as RemoteEnvironmentAuthorization from "../authorization/service.ts";
import * as ClientCapabilities from "../platform/capabilities.ts";
import {
  BearerConnectionCredential,
  BearerConnectionProfile,
  type ConnectionCatalogEntry,
  SshConnectionProfile,
} from "./catalog.ts";
import * as ConnectionCredentialStore from "./credentialStore.ts";
import {
  credentialMissingError,
  environmentMismatchError,
  mapRemoteEnvironmentError,
  profileMissingError,
} from "./errors.ts";
import {
  PullRequestRoutingPermissions,
  pullRequestRoutingConnectionKey,
} from "./pullRequestRoutingPermissions.ts";
import type {
  BearerConnectionTarget,
  ConnectionTarget,
  PreparedConnection,
  PrimaryConnectionTarget,
  SshConnectionTarget,
} from "./model.ts";
import { ConnectionBlockedError, type ConnectionAttemptError } from "./model.ts";
import * as ConnectionProfileStore from "./profileStore.ts";
import {
  appendOrchestrationProtocol,
  orchestrationProtocolCompatibilityError,
} from "./compatibility.ts";
import { credentialConnectionId } from "./routes.ts";
import { fetchRemoteEnvironmentDescriptor } from "../environment/descriptor.ts";

const retiredRoute = new ConnectionBlockedError({
  reason: "configuration",
  ...translatableDetail(msg("This environment needs to be paired directly.")),
});

export class ConnectionResolver extends Context.Service<
  ConnectionResolver,
  {
    readonly prepare: (
      entry: ConnectionCatalogEntry,
    ) => Effect.Effect<PreparedSocket, ConnectionAttemptError>;
    /**
     * Authorizes a socket without the orchestration protocol gate, for hosts
     * too old to connect normally. Only update RPCs may run over it.
     */
    readonly prepareForUpdate: (entry: ConnectionCatalogEntry) => Effect.Effect<
      {
        readonly prepared: PreparedConnection;
        readonly descriptor: ExecutionEnvironmentDescriptor;
      },
      ConnectionAttemptError
    >;
  }
>()("@vibecodinger/client-runtime/connection/resolver/ConnectionResolver") {}

type HeadersOrTicketOr<A> = A | RemoteEnvironmentAuthorization.HeadersOrTicket<A>;
export type PreparedSocket = HeadersOrTicketOr<PreparedConnection>;

/** Prepares a socket the host is known to accept: its ticket request asks about the credential. */
export const withTicket = (socket: PreparedSocket) =>
  "withTicket" in socket ? socket.withTicket : Effect.succeed(socket);

const isBearerProfile = Schema.is(BearerConnectionProfile);
const isSshProfile = Schema.is(SshConnectionProfile);
const isBearerCredential = Schema.is(BearerConnectionCredential);

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
function primarySocketUrl(
  target: PrimaryConnectionTarget,
  clientMetadata: AuthClientPresentationMetadata | undefined,
): string {
  const url = new URL(target.wsBaseUrl);
  if (url.pathname === "" || url.pathname === "/") {
    url.pathname = "/ws";
  }
  appendClientConnectionParams(url, clientMetadata, "direct");
  return url.toString();
}

=======
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
const makePrimaryBroker = Effect.fn("clientRuntime.connection.broker.makePrimary")(function* () {
  const auth = yield* ClientCapabilities.PrimaryEnvironmentAuth;
  const presentation = yield* ClientCapabilities.ClientPresentation;
  const httpClient = yield* HttpClient.HttpClient;
  const remote = yield* RemoteEnvironmentAuthorization.RemoteEnvironmentAuthorization;

  return Effect.fn("clientRuntime.connection.broker.primary")(function* (
    target: PrimaryConnectionTarget,
  ) {
    const bearerToken = yield* auth.bearerToken;
    if (Option.isNone(bearerToken)) {
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
      const descriptor =
        new URL(target.httpBaseUrl).protocol === "https:"
          ? yield* fetchRemoteEnvironmentDescriptor({ httpBaseUrl: target.httpBaseUrl }).pipe(
              Effect.mapError(mapRemoteEnvironmentError),
              Effect.provideService(HttpClient.HttpClient, httpClient),
            )
          : undefined;
      if (descriptor && descriptor.environmentId !== target.environmentId) {
        return yield* environmentMismatchError({
          expected: target.environmentId,
          actual: descriptor.environmentId,
        });
      }
=======
      const url = rpcSocketUrl(target.wsBaseUrl);
      yield* appendClientAnalyticsParams(url, presentation.metadata, "direct");
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
      return {
        environmentId: target.environmentId,
        label: target.label,
        httpBaseUrl: target.httpBaseUrl,
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
        socketUrl: primarySocketUrl(target, presentation.metadata),
=======
        socketUrl: url.toString(),
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
        httpAuthorization: null,
        ...(descriptor === undefined ? {} : { descriptor }),
        target,
      } satisfies PreparedConnection;
    }

    const authorized = yield* remote.authorizeBearer({
      expectedEnvironmentId: target.environmentId,
      httpBaseUrl: target.httpBaseUrl,
      wsBaseUrl: target.wsBaseUrl,
      bearerToken: bearerToken.value,
      connectionMethod: "direct",
    });
    return {
      ...authorized,
      target,
    } satisfies PreparedConnection;
  });
});

const makeBearerBroker = Effect.fn("clientRuntime.connection.broker.makeBearer")(function* () {
  const credentials = yield* ConnectionCredentialStore.ConnectionCredentialStore;
  const remote = yield* RemoteEnvironmentAuthorization.RemoteEnvironmentAuthorization;

  return Effect.fn("clientRuntime.connection.broker.bearer")(function* (
    entry: ConnectionCatalogEntry & { readonly target: BearerConnectionTarget },
  ) {
    const target = entry.target;
    const profile = yield* Effect.fromOption(entry.profile, () =>
      profileMissingError(target.connectionId),
    );
    if (!isBearerProfile(profile)) {
      return yield* new ConnectionBlockedError({
        reason: "configuration",
        ...translatableDetail(
          msg`Connection profile ${{ connectionId: target.connectionId }} is not a bearer connection.`,
        ),
      });
    }
    if (profile.environmentId !== target.environmentId) {
      return yield* environmentMismatchError({
        expected: target.environmentId,
        actual: profile.environmentId,
      });
    }
    if (profile.authorization === "t3-connect") {
      return yield* retiredRoute;
    }
    const pin = profile.e2eeServerIdentityKey;
    if (
      pin !== undefined &&
      (new URL(profile.httpBaseUrl).protocol !== "https:" ||
        new URL(profile.wsBaseUrl).protocol !== "wss:")
    ) {
      return yield* new ConnectionBlockedError({
        reason: "configuration",
        ...translatableDetail(msg("This environment requires HTTPS.")),
      });
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
=======
      return authorized;
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
    }
    const credential = yield* credentials.get(credentialConnectionId(target.connectionId)).pipe(
      Effect.flatMap(
        Option.match({
          onNone: () => Effect.fail(credentialMissingError(target.connectionId)),
          onSome: Effect.succeed,
        }),
      ),
    );
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
    const authorized =
      credential._tag === "DpopConnectionCredential"
        ? yield* remote.authorizeDirectDpop({
            expectedEnvironmentId: target.environmentId,
            connectionId: credentialConnectionId(target.connectionId),
            httpBaseUrl: profile.httpBaseUrl,
            wsBaseUrl: profile.wsBaseUrl,
            ...(pin === undefined ? {} : { expectedE2eeIdentityKey: pin }),
          })
        : yield* remote.authorizeBearer({
            expectedEnvironmentId: target.environmentId,
            httpBaseUrl: profile.httpBaseUrl,
            wsBaseUrl: profile.wsBaseUrl,
            ...(pin === undefined ? {} : { expectedE2eeIdentityKey: pin }),
            bearerToken: credential.token,
            connectionMethod: "direct",
          });
    return {
      ...authorized,
      ...(pin === undefined ? {} : { e2eeServerIdentityKey: pin }),
      target,
    } satisfies PreparedConnection;
  });
});

=======
    return credential._tag === "DpopConnectionCredential"
      ? yield* remote.authorizeDirectDpop({
          expectedEnvironmentId: target.environmentId,
          connectionId: credentialConnectionId(target.connectionId),
          httpBaseUrl: profile.httpBaseUrl,
          wsBaseUrl: profile.wsBaseUrl,
        })
      : yield* remote.authorizeBearer({
          expectedEnvironmentId: target.environmentId,
          httpBaseUrl: profile.httpBaseUrl,
          wsBaseUrl: profile.wsBaseUrl,
          bearerToken: credential.token,
          connectionMethod: "direct",
        });
  });
});

const makeRelayBroker = Effect.fn("clientRuntime.connection.broker.makeRelay")(function* () {
  const remote = yield* RemoteEnvironmentAuthorization.RemoteEnvironmentAuthorization;

  return Effect.fnUntraced(
    function* (target: RelayConnectionTarget) {
      return yield* remote.authorizeDpop({ expectedEnvironmentId: target.environmentId });
    },
    Effect.withSpan("clientRuntime.connection.broker.relay"),
    withRelayClientTracing,
  );
});

>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
const makeSshBroker = Effect.fn("clientRuntime.connection.broker.makeSsh")(function* () {
  const profiles = yield* ConnectionProfileStore.ConnectionProfileStore;
  const credentials = yield* ConnectionCredentialStore.ConnectionCredentialStore;
  const ssh = yield* ClientCapabilities.SshEnvironmentGateway;
  const remote = yield* RemoteEnvironmentAuthorization.RemoteEnvironmentAuthorization;

  return Effect.fn("clientRuntime.connection.broker.ssh")(function* (
    entry: ConnectionCatalogEntry & { readonly target: SshConnectionTarget },
  ) {
    const target = entry.target;
    const profile = yield* Effect.fromOption(entry.profile, () =>
      profileMissingError(target.connectionId),
    );
    if (!isSshProfile(profile)) {
      return yield* new ConnectionBlockedError({
        reason: "configuration",
        ...translatableDetail(
          msg`Connection profile ${{ connectionId: target.connectionId }} is not an SSH connection.`,
        ),
      });
    }
    if (profile.environmentId !== target.environmentId) {
      return yield* environmentMismatchError({
        expected: target.environmentId,
        actual: profile.environmentId,
      });
    }
    // Each pairing adds a session on the host, so connects reuse the saved token.
    const saved = Option.getOrUndefined(yield* credentials.get(target.connectionId));
    const savedToken = saved !== undefined && isBearerCredential(saved) ? saved.token : undefined;
    const prepared = yield* ssh.prepare({
      connectionId: target.connectionId,
      expectedEnvironmentId: target.environmentId,
      target: profile.target,
      ...(savedToken === undefined ? {} : { bearerToken: savedToken }),
    });
    if (prepared.bearerToken !== savedToken) {
      yield* credentials.put(
        target.connectionId,
        new BearerConnectionCredential({ token: prepared.bearerToken }),
      );
    }
    const preparedProfile = new SshConnectionProfile({
      connectionId: profile.connectionId,
      environmentId: profile.environmentId,
      label: profile.label,
      target: prepared.bootstrap.target,
    });
    if (
      pullRequestRoutingConnectionKey(entry) !==
      pullRequestRoutingConnectionKey({ ...entry, profile: Option.some(preparedProfile) })
    ) {
      const permissions = yield* PullRequestRoutingPermissions;
      yield* permissions.forget(target.environmentId);
    }
    yield* profiles.put(preparedProfile);
    const authorized = yield* remote.authorizeBearer({
      expectedEnvironmentId: target.environmentId,
      httpBaseUrl: prepared.bootstrap.httpBaseUrl,
      wsBaseUrl: prepared.bootstrap.wsBaseUrl,
      bearerToken: prepared.bearerToken,
      connectionMethod: "ssh",
    });
    return {
      ...authorized,
      target,
    } satisfies PreparedConnection;
  });
});

/** @public */
export const make = Effect.gen(function* () {
  const primary = yield* makePrimaryBroker();
  const bearer = yield* makeBearerBroker();
  const ssh = yield* makeSshBroker();
  const httpClient = yield* HttpClient.HttpClient;

  const authorize = Effect.fn("clientRuntime.connection.broker.authorize")(function* (
    entry: ConnectionCatalogEntry,
  ): Effect.fn.Return<
    HeadersOrTicketOr<Omit<PreparedConnection, "target">>,
    ConnectionAttemptError
  > {
    const target: ConnectionTarget = entry.target;
    yield* Effect.annotateCurrentSpan({
      "connection.environment.id": target.environmentId,
      "connection.target.kind": target._tag,
    });
    return yield* (() => {
      switch (target._tag) {
        case "PrimaryConnectionTarget":
          return primary(target);
        case "BearerConnectionTarget":
          return bearer({ ...entry, target });
        case "RelayConnectionTarget":
          return retiredRoute;
        case "SshConnectionTarget":
          return ssh({ ...entry, target });
      }
    })();
  });

  const complete = Effect.fnUntraced(function* (
    target: ConnectionTarget,
    authorized: Omit<PreparedConnection, "target">,
  ) {
    const { descriptor: authorizedDescriptor, ...prepared } = authorized;
    const descriptor =
      authorizedDescriptor ??
      (yield* fetchRemoteEnvironmentDescriptor({
        httpBaseUrl: prepared.httpBaseUrl,
      }).pipe(
        Effect.mapError(mapRemoteEnvironmentError),
        Effect.provideService(HttpClient.HttpClient, httpClient),
      ));
    if (descriptor.environmentId !== target.environmentId) {
      return yield* environmentMismatchError({
        expected: target.environmentId,
        actual: descriptor.environmentId,
      });
    }
    // The descriptor fetch takes time, and the user can turn telemetry off during it.
    const socketUrl = yield* currentClientAnalyticsParams(prepared.socketUrl);
    return { prepared: { ...prepared, target, socketUrl }, descriptor };
  });

  const completeForOrchestration = Effect.fnUntraced(function* (
    target: ConnectionTarget,
    authorized: Omit<PreparedConnection, "target">,
  ) {
    const { prepared, descriptor } = yield* complete(target, authorized);
    const compatibilityError = orchestrationProtocolCompatibilityError(descriptor);
    if (compatibilityError !== null) {
      return yield* compatibilityError;
    }
    return {
      ...prepared,
      descriptor,
      socketUrl: appendOrchestrationProtocol(prepared.socketUrl),
    };
  });

  const prepare = Effect.fn("clientRuntime.connection.broker.prepare")(function* (
    entry: ConnectionCatalogEntry,
  ) {
    const authorized = yield* authorize(entry);
    const finish = (socket: Omit<PreparedConnection, "target">) =>
      completeForOrchestration(entry.target, socket);
    return "withTicket" in authorized
      ? {
          withHeaders: Effect.flatMap(authorized.withHeaders, finish),
          withTicket: Effect.flatMap(authorized.withTicket, finish),
        }
      : yield* finish(authorized);
  });

  return ConnectionResolver.of({
    prepare,
    // The updater opens one socket and has no second attempt for a refused upgrade.
    prepareForUpdate: Effect.fnUntraced(function* (entry) {
      const authorized = yield* authorize(entry);
      return yield* complete(
        entry.target,
        "withTicket" in authorized ? yield* authorized.withTicket : authorized,
      );
    }),
  });
});

export const layer = Layer.effect(ConnectionResolver, make);
