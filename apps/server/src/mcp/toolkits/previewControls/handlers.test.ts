import * as NodeCrypto from "@effect/platform-node/NodeCrypto";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { expect, it } from "@effect/vitest";
import { EnvironmentId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import { ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Stream from "effect/Stream";

import * as ServerConfig from "../../../config.ts";
import * as Preview from "../../../preview/Manager.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";
import * as McpToolAccess from "../../McpToolAccess.ts";
import * as McpToolAccessTestkit from "../../McpToolAccess.testkit.ts";
import * as PreviewAutomationBroker from "../../PreviewAutomationBroker.ts";
import * as PreviewControlsHandlers from "./handlers.ts";
import { PreviewControlsToolkit } from "./tools.ts";

it.effect("list and close require the preview capability before closing a tab", () =>
  Effect.gen(function* () {
    const threadId = ThreadId.make("preview-controls-thread");
    const makeScope = (
      capabilities: ReadonlyArray<McpInvocationContext.McpCapability>,
    ): McpInvocationContext.McpInvocationScope => ({
      environmentId: EnvironmentId.make("preview-controls-environment"),
      requestNamespace: "preview-controls-provider-session",
      thread: {
        threadId,
        providerSessionId: "preview-controls-provider-session",
        providerInstanceId: ProviderInstanceId.make("codex"),
      },
      client: undefined,
      capabilities: new Set(capabilities),
      issuedAt: 0,
    });
    const manager = yield* Preview.make.pipe(
      Effect.provide(
        Layer.merge(
          ServerConfig.layerTest(process.cwd(), { prefix: "vibecodinger-preview-controls-" }).pipe(
            Layer.provide(NodeServices.layer),
          ),
          NodeCrypto.layer,
        ),
      ),
    );
    const tab = yield* manager.open({ threadId, url: "http://localhost:3000" });
    const layerBase = Layer.mergeAll(
      PreviewAutomationBroker.layer.pipe(
        Layer.provide(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer)),
      ),
      Layer.succeed(Preview.PreviewManager, manager),
      McpToolAccessTestkit.liveThreadsLayer,
    );
    const toolkit = yield* PreviewControlsToolkit.pipe(
      Effect.provide(
        McpToolAccess.HandlersLayer.layer(PreviewControlsHandlers.layer).pipe(
          Layer.provide(layerBase),
        ),
      ),
    );
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
    const listed = yield* toolkit
      .handle("vc_preview_list", {})
      .pipe(Stream.unwrap, Stream.runCollect, Effect.provide(layerDependencies));
    const closed = yield* toolkit
      .handle("vc_preview_close", { tabId: tab.tabId })
      .pipe(Stream.unwrap, Stream.runCollect, Effect.provide(layerDependencies));
    if (projectAccess) {
      expect(listed.at(-1)?.result).toMatchObject({ sessions: [tab], nextCursor: null });
      expect(closed.at(-1)?.result).toEqual({});
      expect((yield* manager.list({ threadId })).sessions).toEqual([]);
    } else {
      for (const result of [listed, closed]) {
        expect(result.at(-1)?.result).toMatchObject({
          _tag: "PreviewAutomationUnavailableError",
          capability: "preview",
          threadId,
        });
      }
      expect((yield* manager.list({ threadId })).sessions).toEqual([tab]);
=======
    const call = <Name extends keyof typeof PreviewControlsToolkit.tools>(
      name: Name,
      params: Parameters<typeof toolkit.handle<Name>>[1],
      capabilities: ReadonlyArray<McpInvocationContext.McpCapability>,
    ) =>
      toolkit.handle(name, params).pipe(
        Stream.unwrap,
        Stream.runCollect,
        Effect.map((parts) => parts.at(-1)?.result),
        Effect.provideService(McpInvocationContext.McpInvocationContext, makeScope(capabilities)),
        Effect.provide(layerBase),
      );

    for (const result of [
      yield* call("t3_preview_list", {}, []),
      yield* call("t3_preview_close", { tabId: tab.tabId }, []),
    ]) {
      expect(result).toMatchObject({
        _tag: "PreviewAutomationUnavailableError",
        capability: "preview",
        threadId,
      });
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
    }
    expect((yield* manager.list({ threadId })).sessions).toEqual([tab]);

    expect(yield* call("t3_preview_list", {}, ["preview"])).toMatchObject({
      sessions: [tab],
      nextCursor: null,
    });
    expect(yield* call("t3_preview_close", { tabId: tab.tabId }, ["preview"])).toEqual({});
    expect((yield* manager.list({ threadId })).sessions).toEqual([]);
  }),
);
