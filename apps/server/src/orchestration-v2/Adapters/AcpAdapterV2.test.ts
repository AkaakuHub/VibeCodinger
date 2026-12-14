// oxlint-disable effecttsgo/node-builtin-import -- Stop SSE test runs a loopback HTTP server.
import * as NodeHttp from "node:http";
import * as NodePath from "node:path";

import { assert, describe, it } from "@effect/vitest";
import {
  CheckpointId,
  EnvironmentId,
  type ModelSelection,
  type OrchestrationV2ProviderThread,
  type OrchestrationV2TurnItem,
  type OrchestrationV2UserInputQuestion,
  ProviderDriverKind,
  ProviderInstanceId,
  ProviderSessionId,
  type ProviderUserInputAnswers,
  type RuntimeMode,
  ThreadId,
} from "@vibecodinger/contracts";
import {
  ACP_EMPTY_OPTION_VALUE,
  ACP_LITERAL_EMPTY_OPTION_VALUE,
} from "@vibecodinger/provider-acp/server/sessionConfig";
import type * as AcpSessionRuntime from "@vibecodinger/provider-acp/server/AcpSessionRuntime";
import {
  AcpProviderCapabilitiesV2,
  type AcpAdapterV2ExtensionContext,
  type AcpAdapterV2Flavor,
  type AcpAdapterV2Options,
  type AcpPromptBackgroundActivity,
  acpPerTurnPromptUsage,
  acpPostSettleWakeEvidence,
  acpScopedNativeId,
  acpToolCallDiffPatch,
  makeAcpAdapterV2,
} from "@vibecodinger/provider-acp/server/adapter";
import {
  acpRequestError,
  acpTransportError,
  defaultAcpInitializeResult,
  makeFakeAcpRuntime,
  type FakeAcpRuntimeAttachment,
  type FakeAcpRuntimeController,
  type FakeAcpRuntimeOptions,
} from "@vibecodinger/provider-acp/testing";
import {
  acpRegistryPromptFailure,
  extractCopilotSubagentUpdate,
  extractDevinSubagentUpdate,
  makeCopilotSubagentRouting,
  normalizeDevinSessionUpdate,
  normalizeDevinToolCall,
  registerMistralVibeAcpExtensions,
} from "@vibecodinger/provider-acp-registry/testing";
import * as IdAllocator from "@vibecodinger/provider-core/server/IdAllocator";
import * as McpProviderSessions from "@vibecodinger/provider-core/server/McpProviderSessions";
import * as ProviderAdapter from "@vibecodinger/provider-core/server/ProviderAdapter";
import type * as ProviderContinuationRequests from "@vibecodinger/provider-core/server/ProviderContinuationRequests";
import * as ProviderHost from "@vibecodinger/provider-core/server/ProviderHost";
import * as AdapterHarness from "@vibecodinger/provider-testing/adapterHarness";
import { resolveSelfInvocation } from "@vibecodinger/shared/nodeRuntime";
import * as Cause from "effect/Cause";
import * as Clock from "effect/Clock";
import * as DateTime from "effect/DateTime";
import * as Deferred from "effect/Deferred";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as FileSystem from "effect/FileSystem";
import * as Latch from "effect/Latch";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import * as Queue from "effect/Queue";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as Scope from "effect/Scope";
import * as TestClock from "effect/testing/TestClock";
import type * as EffectAcpSchema from "effect-acp/compat";
import * as EffectAcpErrors from "effect-acp/errors";

import { makeTurnInput } from "./AcpAdapterV2.testkit.ts";
import {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  AcpProviderCapabilitiesV2,
  acpPerTurnPromptUsage,
  acpScopedNativeId,
  acpPostSettleContinuationOfferEvidence,
  acpPostSettleWakeEvidence,
  acpToolCallDiffPatch,
  acpToolCallSnippetEdit,
  makeAcpAdapterV2,
  type AcpAdapterV2ExtensionContext,
  type AcpAdapterV2Flavor,
  type AcpAdapterV2RuntimeInput,
  type AcpAdapterV2SubagentUpdate,
} from "@vibecodinger/provider-acp/server/adapter";

import { appendUserInputAttachmentPaths } from "../../provider/userInputAttachments.ts";

import { makeGrokAcpAdapterFlavor } from "@vibecodinger/provider-grok/testing";
import {
  acpRegistryPromptFailure,
  registerMistralVibeAcpExtensions,
} from "@vibecodinger/provider-acp-registry/testing";

const DEFAULT_GROK_SETTINGS = Schema.decodeSync(GrokSettings)({});
const DROID_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({ agentId: "factory-droid" });
const DEVIN_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({ agentId: "devin" });
const OMP_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({
  source: "local",
  commandPath: "/usr/local/bin/omp",
  commandArgs: ["acp"],
});
const DROID_LOCAL_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({
  source: "local",
  commandPath: "/opt/droid/bin/droid",
});
const OPENCODE_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({
  source: "local",
  commandPath: "/usr/local/bin/opencode",
  commandArgs: ["acp"],
});

const layerHost = TestProviderHost.layer().pipe(
  Layer.provide(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer)),
);

const layerTest = Layer.mergeAll(
  DocumentText.layer.pipe(Layer.provide(Layer.mergeAll(NodeServices.layer, NodeCrypto.layer))),
  NodeServices.layer,
  NodeCrypto.layer,
  IdAllocator.layer,
  McpProviderSessions.layer,
  layerHost,
);
// Node spends ~0.5s loading the agent scripts' TypeScript module graph on every spawn;
// a bundle built once per file starts in ~0.15s. Tests still talk to a real subprocess.
const bundledAgents = Deferred.makeUnsafe<{
  readonly mock: string;
  readonly replay: string;
  readonly compileCache: string;
}>();
const bundledMockAgentPath = Deferred.await(bundledAgents).pipe(
  Effect.map((agents) => agents.mock),
);
const bundledReplayAgentPath = Deferred.await(bundledAgents).pipe(
  Effect.map((agents) => agents.replay),
);
const bundleAgents = Effect.gen(function* () {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const outDir = yield* fileSystem.makeTempDirectoryScoped({ prefix: "vibecodinger-acp-agents-" });
  const input = {
    mock: yield* path.fromFileUrl(new URL("../../../scripts/acp-mock-agent.ts", import.meta.url)),
    replay: yield* path.fromFileUrl(
      new URL("../../../scripts/acp-replay-agent.ts", import.meta.url),
    ),
  };
  const { build } = yield* Effect.promise(() => import("vite-plus"));
  yield* Effect.promise(() =>
    build({
      configFile: false,
      logLevel: "silent",
      root: path.dirname(input.mock),
      ssr: { noExternal: true },
      build: {
        ssr: true,
        outDir,
        rollupOptions: { input, output: { format: "es", entryFileNames: "[name].mjs" } },
      },
    }),
  );
  yield* Deferred.succeed(bundledAgents, {
    mock: path.join(outDir, "mock.mjs"),
    replay: path.join(outDir, "replay.mjs"),
    compileCache: path.join(outDir, "compile-cache"),
  });
}).pipe(Effect.provide(NodeServices.layer));
=======
  antigravityApprovalPresentation,
  normalizeAntigravityToolCall,
} from "../../provider/acp/AntigravityProtocol.ts";
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023

const layerTest = AdapterHarness.testLayer();
const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
const ACP_TEST_DRIVER = ProviderDriverKind.make("acp-test");
const SESSION_ID = "mock-session-1";
const END_TURN = { stopReason: "end_turn" as const };
type FormSchema = Extract<
  EffectAcpSchema.CreateElicitationRequest,
  { readonly mode: "form" }
>["requestedSchema"];

const selectOpt = (
  id: string,
  name: string,
  category: string,
  currentValue: string,
  options: ReadonlyArray<readonly [string, string]>,
): EffectAcpSchema.SessionConfigOption => ({
  id,
  name,
  category,
  type: "select",
  currentValue,
  options: options.map(([value, label]) => ({ value, name: label })),
});

const DEFAULT_CONFIG_OPTIONS = (): ReadonlyArray<EffectAcpSchema.SessionConfigOption> => [
  selectOpt("model", "Model", "model", "default", [
    ["default", "Default"],
    ["composer-2", "Composer 2"],
  ]),
  selectOpt("mode", "Mode", "mode", "ask", [
    ["ask", "Ask"],
    ["architect", "Architect"],
    ["code", "Code"],
  ]),
];

const acpInit = (overrides: Partial<EffectAcpSchema.InitializeResponse> = {}) =>
  defaultAcpInitializeResult({
    protocolVersion: 2,
    agentCapabilities: {
      loadSession: true,
      sessionCapabilities: { resume: {}, fork: {}, close: {} },
      promptCapabilities: { image: false, audio: false, embeddedContext: true },
    },
    ...overrides,
  });

const acpStartResult = (
  id = SESSION_ID,
  opts?: {
    readonly configOptions?: ReadonlyArray<EffectAcpSchema.SessionConfigOption> | undefined;
    readonly initializeResult?: EffectAcpSchema.InitializeResponse;
    readonly acceptsHttpMcpServers?: boolean;
  },
): AcpSessionRuntime.AcpSessionRuntimeStartResult => {
  const configOptions =
    opts && "configOptions" in opts ? opts.configOptions : DEFAULT_CONFIG_OPTIONS();
  return {
    sessionId: id,
    initializeResult: opts?.initializeResult ?? acpInit(),
    sessionSetupResult: {
      sessionId: id,
      ...(configOptions === undefined ? {} : { configOptions }),
    },
    modelConfigId: configOptions?.find((o) => o.category === "model")?.id,
    ...(opts?.acceptsHttpMcpServers === undefined
      ? {}
      : { acceptsHttpMcpServers: opts.acceptsHttpMcpServers }),
  };
};

const promptText = (payload: Omit<EffectAcpSchema.PromptRequest, "sessionId"> | undefined) =>
  (payload?.prompt ?? []).flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n");

const promptTextBlocks = (payload: Omit<EffectAcpSchema.PromptRequest, "sessionId"> | undefined) =>
  (payload?.prompt ?? []).flatMap((b) =>
    b.type === "text" ? [{ type: "text" as const, text: b.text }] : [],
  );

const u = {
  msg: (
    text: string,
    messageId?: string,
    _meta?: Record<string, unknown>,
  ): EffectAcpSchema.SessionUpdate =>
    ({
      sessionUpdate: "agent_message_chunk",
      ...(messageId === undefined ? {} : { messageId }),
      content: { type: "text", text },
      ...(_meta === undefined ? {} : { _meta }),
    }) as EffectAcpSchema.SessionUpdate,
  msgAuth: (messageId: string, text?: string): EffectAcpSchema.SessionUpdate => ({
    sessionUpdate: "agent_message",
    messageId,
    ...(text === undefined ? {} : { content: [{ type: "text", text }] }),
  }),
  user: (text: string, messageId?: string): EffectAcpSchema.SessionUpdate => ({
    sessionUpdate: "user_message_chunk",
    ...(messageId === undefined ? {} : { messageId }),
    content: { type: "text", text },
  }),
  thought: (text: string, messageId?: string): EffectAcpSchema.SessionUpdate => ({
    sessionUpdate: "agent_thought_chunk",
    ...(messageId === undefined ? {} : { messageId }),
    content: { type: "text", text },
  }),
  tc: (
    toolCallId: string,
    title: string,
    kind: EffectAcpSchema.ToolKind,
    status: EffectAcpSchema.ToolCallStatus,
    extra: Record<string, unknown> = {},
  ) =>
    ({
      sessionUpdate: "tool_call",
      toolCallId,
      title,
      kind,
      status,
      ...extra,
    }) as EffectAcpSchema.SessionUpdate,
  tcu: (toolCallId: string, fields: Record<string, unknown>) =>
    ({
      sessionUpdate: "tool_call_update",
      toolCallId,
      ...fields,
    }) as EffectAcpSchema.SessionUpdate,
  done: (toolCallId: string, extra: Record<string, unknown> = {}) =>
    ({
      sessionUpdate: "tool_call_update",
      toolCallId,
      status: "completed",
      ...extra,
    }) as EffectAcpSchema.SessionUpdate,
  tcc: (toolCallId: string, text: string): EffectAcpSchema.SessionUpdate => ({
    sessionUpdate: "tool_call_content_chunk",
    toolCallId,
    content: { type: "content", content: { type: "text", text } },
  }),
  term: (terminalId: string, fields: Record<string, unknown>) =>
    ({ sessionUpdate: "terminal_update", terminalId, ...fields }) as EffectAcpSchema.SessionUpdate,
  termChunk: (terminalId: string, text: string): EffectAcpSchema.SessionUpdate => ({
    sessionUpdate: "terminal_output_chunk",
    terminalId,
    data: Buffer.from(text).toString("base64"),
  }),
  plan: (
    planId: string,
    entries: ReadonlyArray<{
      readonly content: string;
      readonly priority: "high" | "medium" | "low";
      readonly status: "pending" | "in_progress" | "completed" | "cancelled";
    }>,
  ) =>
    ({
      sessionUpdate: "plan_update",
      plan: { type: "items", planId, entries },
    }) as EffectAcpSchema.SessionUpdate,
  compact: (
    compactionId: string,
    status: "in_progress" | "completed",
    extra: Record<string, unknown> = {},
  ) =>
    ({
      sessionUpdate: "compaction_update",
      compactionId,
      status,
      ...extra,
    }) as EffectAcpSchema.SessionUpdate,
  state: (state: string, extra: Record<string, unknown> = {}) =>
    ({ sessionUpdate: "state_update", state, ...extra }) as EffectAcpSchema.SessionUpdate,
};

const emit = (
  ctrl: FakeAcpRuntimeController,
  ...updates: ReadonlyArray<EffectAcpSchema.SessionUpdate>
) => Effect.forEach(updates, (update) => ctrl.emitSessionUpdate(update), { discard: true });

const setMcpSession = Effect.fn("setMcpSession")(function* (opts: {
  readonly id: string;
  readonly threadId: ThreadId;
  readonly instanceId: ProviderInstanceId;
  readonly endpoint?: string;
  readonly token?: string;
  readonly browserToolsAvailable?: boolean;
  readonly capabilities?: ReadonlySet<string>;
  readonly tools?: Parameters<
    McpProviderSessions.McpProviderSessions["Service"]["set"]
  >[0]["tools"];
}) {
  yield* (yield* McpProviderSessions.McpProviderSessions).set({
    environmentId: EnvironmentId.make(`env-${opts.id}`),
    threadId: opts.threadId,
    providerSessionId: `mcp-session-${opts.id}`,
    providerInstanceId: opts.instanceId,
    endpoint: opts.endpoint ?? "http://127.0.0.1:43123/mcp",
    authorizationHeader: opts.token ?? `Bearer ${opts.id}-token`,
    browserToolsAvailable: opts.browserToolsAvailable ?? true,
    ...(opts.capabilities === undefined ? {} : { capabilities: opts.capabilities }),
    ...(opts.tools === undefined ? {} : { tools: opts.tools }),
  });
});

const devinFlavor: Partial<AcpAdapterV2Flavor> = {
  normalizeSessionUpdate: normalizeDevinSessionUpdate,
  normalizeToolCall: normalizeDevinToolCall,
  extractSubagentUpdate: extractDevinSubagentUpdate,
};

const makeBgSubagentExtractor =
  (getPhase: () => "spawn" | "complete", childSessionId: string | null = null) =>
  (toolCall: { readonly toolCallId: string }) =>
    toolCall.toolCallId !== "tool-call-generic-1"
      ? undefined
      : getPhase() === "spawn"
        ? {
            nativeTaskId: "task-generic-1",
            prompt: "background subagent",
            title: "background subagent",
            model: null,
            status: "running" as const,
            childSessionId,
            result: null,
          }
        : {
            nativeTaskId: "task-generic-1",
            prompt: "",
            title: null,
            model: null,
            status: "completed" as const,
            childSessionId,
            result: "SUB_DONE",
          };

interface OpenAcpOptions {
  readonly instanceId?: ProviderInstanceId;
  readonly threadId?: ThreadId;
  readonly cwd?: string;
  readonly runtimeMode?: RuntimeMode;
  readonly interactionMode?: "default" | "plan";
  readonly modelSelection?: ModelSelection;
  readonly initialNativeThreadId?: string;
  readonly clientTerminals?: AcpAdapterV2Options["clientTerminals"];
  readonly flavor?: Partial<AcpAdapterV2Flavor>;
  readonly testHooks?: AcpAdapterV2Options["testHooks"];
  readonly continuation?: boolean;
  readonly ensureThread?: boolean;
  readonly promptSuggestions?: Effect.Effect<boolean>;
  readonly runtime?:
    | FakeAcpRuntimeOptions
    | ((index: number, input: FakeAcpRuntimeAttachment) => FakeAcpRuntimeOptions);
}

const openAcpHarness = Effect.fn("openAcpHarness")(function* (options: OpenAcpOptions = {}) {
  const instanceId = options.instanceId ?? ProviderInstanceId.make("acp-test");
  const threadId = options.threadId ?? ThreadId.make("thread-acp-test");
  const selfInvocation = yield* resolveSelfInvocation();
  const offers: Array<ProviderContinuationRequests.ProviderContinuationRequest> = [];
  const controllers: Array<FakeAcpRuntimeController> = [];
  const runtimeInputs: Array<FakeAcpRuntimeAttachment> = [];
  let closedRuntimes = 0;
  let spawnCount = 0;

  const adapter = yield* makeAcpAdapterV2({
    instanceId,
    selfInvocation,
    ...(options.clientTerminals === undefined ? {} : { clientTerminals: options.clientTerminals }),
    ...(options.testHooks === undefined ? {} : { testHooks: options.testHooks }),
    ...(options.continuation === true
      ? { continuationRequests: { offer: (req) => Effect.sync(() => void offers.push(req)) } }
      : {}),
    flavor: {
      driver: ACP_TEST_DRIVER,
      capabilities: AcpProviderCapabilitiesV2,
      ...options.flavor,
      makeRuntime: (runtimeInput) =>
        Effect.gen(function* () {
          const index = spawnCount++;
          runtimeInputs.push(runtimeInput);
          const overrides =
            typeof options.runtime === "function"
              ? options.runtime(index, runtimeInput)
              : (options.runtime ?? {});
          const fake = yield* makeFakeAcpRuntime({
            sessionId: SESSION_ID,
            initializeResult: acpInit(),
            configOptions: DEFAULT_CONFIG_OPTIONS(),
            onPrompt: () => Effect.succeed(END_TURN),
            ...overrides,
          });
          controllers.push(fake.controller);
          yield* Effect.addFinalizer(() =>
            Effect.sync(() => {
              closedRuntimes += 1;
            }).pipe(Effect.andThen(fake.controller.close())),
          );
          return fake.attach(runtimeInput);
        }),
    },
  });

  const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
    runtimeMode: options.runtimeMode ?? "full-access",
    interactionMode: options.interactionMode ?? "default",
    cwd: options.cwd ?? process.cwd(),
  });
  const modelSelection: ModelSelection = options.modelSelection ?? { instanceId, model: "default" };
  const harness = yield* AdapterHarness.open(adapter, {
    threadId,
    providerSessionId: ProviderSessionId.make(`provider-session-${threadId}`),
    modelSelection,
    runtimeMode: runtimePolicy.runtimeMode,
    interactionMode: runtimePolicy.interactionMode,
    ...(options.cwd === undefined ? {} : { cwd: options.cwd }),
    ...(options.promptSuggestions === undefined
      ? {}
      : { promptSuggestions: options.promptSuggestions }),
    ...(options.initialNativeThreadId === undefined
      ? {}
      : { initialNativeThreadId: options.initialNativeThreadId }),
  });
  const thread = options.ensureThread === false ? undefined : yield* harness.ensureThread();

  const turnInputFor = Effect.fn("turnInputFor")(function* (
    providerThread: OrchestrationV2ProviderThread,
    messageText: string,
    ordinal = 1,
    targetThreadId = threadId,
  ) {
    return makeTurnInput({
      threadId: targetThreadId,
      providerThread,
      instanceId,
      modelSelection,
      runtimePolicy,
      now: yield* DateTime.now,
      messageText,
      ordinal,
    });
  });

  return {
    adapter,
    harness,
    thread: thread!,
    instanceId,
    threadId,
    modelSelection,
    runtimePolicy,
    controllers,
    runtimeInputs,
    offers,
    controller: () => controllers.at(-1)!,
    spawnCount: () => spawnCount,
    closedRuntimes: () => closedRuntimes,
    items: () => harness.eventsOf("turn_item.updated").map((e) => e.turnItem),
    eventsOf: harness.eventsOf,
    turnInputFor,
    continuation: { createdBy: "agent" as const, creationSource: "provider" as const },
  };
});

describe("acpPerTurnPromptUsage", () => {
  it("maps a per-turn sample straight onto TurnTokenUsage", () => {
    assert.deepEqual(
      acpPerTurnPromptUsage(
        {
          inputTokens: 2453,
          outputTokens: 4,
          totalTokens: 2457,
          cachedReadTokens: 512,
          cachedWriteTokens: 32,
          thoughtTokens: 3,
        },
        false,
        "completed",
      ),
      {
        usageScope: "main_agent",
        usageStatus: "complete",
        hasSubagents: false,
        inputTokens: 2453,
        outputTokens: 4,
        cachedInputTokens: 512,
        cacheCreationTokens: 32,
        reasoningTokens: 3,
      },
    );
    // Antigravity 1.5+: inputTokens excludes cached reads, while outputTokens already includes thinking.
    assert.deepEqual(
      acpPerTurnPromptUsage(
        {
          inputTokens: 2181,
          outputTokens: 23,
          totalTokens: 14323,
          cachedReadTokens: 12119,
          cachedWriteTokens: 0,
          thoughtTokens: 19,
        },
        false,
        "completed",
        true,
      ),
      {
        usageScope: "main_agent",
        usageStatus: "complete",
        hasSubagents: false,
        inputTokens: 14300,
        outputTokens: 23,
        cachedInputTokens: 12119,
        cacheCreationTokens: 0,
        reasoningTokens: 19,
      },
    );
  });
});

describe("acpToolCallDiffPatch", () => {
  it("builds per-file patches from ACP hunks and recorded old/new text", () => {
    const patch = (operation: "add" | "delete" | "modify", path: string, text: string) => ({
      type: "diff" as const,
      changes: [{ operation, path }],
      patch: { format: "git_patch" as const, text },
    });
    for (const op of ["add", "delete"] as const) {
      const text = op === "add" ? "@@ -0,0 +1 @@\n+content\n" : "@@ -1 +0,0 @@\n-content\n";
      assert.equal(
        acpToolCallDiffPatch([patch(op, "/repo/a.ts", text)]),
        [
          'diff --git "a//repo/a.ts" "b//repo/a.ts"',
          op === "add" ? "--- /dev/null" : '--- "a//repo/a.ts"',
          op === "delete" ? "+++ /dev/null" : '+++ "b//repo/a.ts"',
          text,
        ].join("\n"),
      );
    }
    assert.equal(
      acpToolCallDiffPatch([
        { type: "diff", path: "/repo/new.txt", oldText: null, newText: "hello\n" },
        { type: "diff", path: "/repo/a.ts", oldText: "a\nb\nc\n", newText: "a\nB\nc\n" },
        { type: "diff", path: "/repo/same.ts", oldText: "x\n", newText: "x\n" },
      ]),
      "--- /dev/null\n+++ /repo/new.txt\n@@ -0,0 +1,1 @@\n+hello\n\n--- /repo/a.ts\n+++ /repo/a.ts\n@@ -1,3 +1,3 @@\n a\n-b\n+B\n c\n",
    );
    assert.equal(
      acpToolCallDiffPatch([
        patch("modify", "/repo/a.ts", "diff --git a/repo/a.ts b/repo/a.ts\n@@ -1 +1 @@\n-a\n+A\n"),
        patch("modify", "/repo/b.ts", "diff --git a/repo/b.ts b/repo/b.ts\n@@ -1 +1 @@\n-b\n+B\n"),
        { type: "diff", path: "/repo/c.ts", oldText: "c\n", newText: "C\n" },
      ]),
      'diff --git a/repo/a.ts b/repo/a.ts\n@@ -1 +1 @@\n-a\n+A\n\ndiff --git a/repo/b.ts b/repo/b.ts\n@@ -1 +1 @@\n-b\n+B\n\ndiff --git "a//repo/c.ts" "b//repo/c.ts"\n--- /repo/c.ts\n+++ /repo/c.ts\n@@ -1,1 +1,1 @@\n-c\n+C\n',
    );
    assert.equal(
      acpToolCallDiffPatch([
        { type: "diff", path: "/repo/new.txt", oldText: null, newText: "hello\n" },
        patch("modify", "/repo/a.ts", "@@ -1 +1 @@\n-a\n+A\n"),
      ]),
      'diff --git "a//repo/new.txt" "b//repo/new.txt"\n--- /dev/null\n+++ /repo/new.txt\n@@ -0,0 +1,1 @@\n+hello\n\ndiff --git "a//repo/a.ts" "b//repo/a.ts"\n--- "a//repo/a.ts"\n+++ "b//repo/a.ts"\n@@ -1 +1 @@\n-a\n+A\n',
    );
  });
});

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
function makeMockRuntime(input: {
  readonly childProcessSpawner: ChildProcessSpawner.ChildProcessSpawner["Service"];
  readonly mockAgentPath: string;
  readonly environment?:
    | Readonly<Record<string, string>>
    | ((runtimeOrdinal: number) => Readonly<Record<string, string>>);
  readonly protocolEvents?: Queue.Queue<EffectAcpProtocol.AcpProtocolLogEvent>;
  readonly cancelBehavior?: AcpSessionRuntime.AcpSessionRuntimeOptions["cancelBehavior"];
  // Also opts into replay-idle readiness, which runtimes leave off by default.
  readonly sessionLoadReplayIdleGap?: Duration.Input;
  readonly ownDescendantProcessGroups?: boolean;
  readonly ownDetachedProcessGroup?: boolean;
  readonly processGroupPlatform?: NodeJS.Platform;
  readonly processGroupTerminationGrace?: Duration.Input;
  readonly linuxCgroupController?: AcpSessionRuntime.AcpSessionRuntimeOptions["linuxCgroupController"];
  readonly posixProcessTreeController?: AcpSessionRuntime.AcpSessionRuntimeOptions["posixProcessTreeController"];
  readonly windowsProcessTreeTerminator?: AcpSessionRuntime.AcpSessionRuntimeOptions["windowsProcessTreeTerminator"];
  readonly wrapCancel?: (
    cancel: AcpSessionRuntime.AcpSessionRuntime["Service"]["cancel"],
  ) => AcpSessionRuntime.AcpSessionRuntime["Service"]["cancel"];
  readonly wrapOutgoingResponse?: (
    onOutgoingResponse: NonNullable<AcpAdapterV2RuntimeInput["onOutgoingResponse"]>,
  ) => NonNullable<AcpAdapterV2RuntimeInput["onOutgoingResponse"]>;
  readonly wrapRuntime?: (
    runtime: AcpSessionRuntime.AcpSessionRuntime["Service"],
    runtimeOrdinal: number,
  ) => AcpSessionRuntime.AcpSessionRuntime["Service"];
}): AcpAdapterV2Flavor["makeRuntime"] {
  let runtimeOrdinal = 0;
  return (runtimeInput) =>
    Effect.gen(function* () {
      runtimeOrdinal += 1;
      const protocolEvents = input.protocolEvents;
      const protocolLogging =
        protocolEvents === undefined
          ? runtimeInput.protocolLogging
          : {
              ...runtimeInput.protocolLogging,
              logIncoming: true,
              logOutgoing: true,
              logger: (event: EffectAcpProtocol.AcpProtocolLogEvent) =>
                Queue.offer(protocolEvents, event).pipe(
                  Effect.andThen(runtimeInput.protocolLogging.logger?.(event) ?? Effect.void),
                  Effect.asVoid,
                ),
            };
      const context = yield* Layer.build(
        AcpSessionRuntime.layer({
          ...runtimeInput,
          ...(input.cancelBehavior === undefined ? {} : { cancelBehavior: input.cancelBehavior }),
          ...(input.sessionLoadReplayIdleGap === undefined
            ? {}
            : {
                sessionLoadReplayIdleGap: input.sessionLoadReplayIdleGap,
                sessionLoadReplayIdleReadiness: true,
              }),
          ...(input.ownDetachedProcessGroup === undefined
            ? {}
            : { ownDetachedProcessGroup: input.ownDetachedProcessGroup }),
          ...(input.ownDescendantProcessGroups === undefined
            ? {}
            : { ownDescendantProcessGroups: input.ownDescendantProcessGroups }),
          ...(input.ownDetachedProcessGroup === true
            ? { processGroupPlatform: input.processGroupPlatform ?? "linux" }
            : {}),
          ...(input.processGroupTerminationGrace === undefined
            ? {}
            : { processGroupTerminationGrace: input.processGroupTerminationGrace }),
          ...(input.linuxCgroupController === undefined
            ? {}
            : { linuxCgroupController: input.linuxCgroupController }),
          ...(input.posixProcessTreeController === undefined
            ? {}
            : { posixProcessTreeController: input.posixProcessTreeController }),
          ...(input.windowsProcessTreeTerminator === undefined
            ? {}
            : { windowsProcessTreeTerminator: input.windowsProcessTreeTerminator }),
          protocolLogging,
          spawn: {
            command: process.execPath,
            args: [input.mockAgentPath],
            cwd: runtimeInput.cwd,
            env: {
              VIBECODINGER_ACP_SESSION_LIFECYCLE: "1",
              NODE_COMPILE_CACHE: (yield* Deferred.await(bundledAgents)).compileCache,
              ...(typeof input.environment === "function"
                ? input.environment(runtimeOrdinal)
                : input.environment),
            },
          },
          authMethodId: "test",
          ...(input.wrapOutgoingResponse === undefined ||
          runtimeInput.onOutgoingResponse === undefined
            ? {}
            : {
                onOutgoingResponse: input.wrapOutgoingResponse(runtimeInput.onOutgoingResponse),
              }),
        }).pipe(
          Layer.provide(
            Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, input.childProcessSpawner),
          ),
        ),
      );
      const runtime = yield* Effect.service(AcpSessionRuntime.AcpSessionRuntime).pipe(
        Effect.provide(context),
      );
      const wrapped = {
        ...runtime,
        ...(input.wrapCancel === undefined ? {} : { cancel: input.wrapCancel(runtime.cancel) }),
      };
      return input.wrapRuntime?.(wrapped, runtimeOrdinal) ?? wrapped;
    });
}

it.effect("detaches owned ACP processes on POSIX hosts but not on Windows", () =>
  Effect.gen(function* () {
    for (const [platform, expected] of [
      ["win32", false],
      ["linux", true],
    ] as const) {
      let detached: boolean | undefined;
      yield* AcpSessionRuntime.make({
        spawn: { command: "acp-agent", args: [] },
        cwd: process.cwd(),
        clientInfo: { name: "test", version: "1" },
        ownDetachedProcessGroup: true,
        processGroupPlatform: platform,
      }).pipe(
        Effect.provideService(HostProcess.Platform, platform),
        Effect.provideService(
          ChildProcessSpawner.ChildProcessSpawner,
          ChildProcessSpawner.make((command) => {
            if (ChildProcess.isStandardCommand(command)) detached = command.options.detached;
            return Effect.die("spawn stopped by test");
          }),
        ),
        Effect.scoped,
        Effect.exit,
      );
      assert.equal(detached, expected, platform);
    }
  }).pipe(Effect.provide(layerTest)),
);

const isProviderAdapterProtocolError = Schema.is(ProviderAdapter.ProviderAdapterProtocolError);

const makePromptInactivityHarness = Effect.fnUntraced(function* (input: {
  readonly environment: (runtimeOrdinal: number) => Readonly<Record<string, string>>;
  readonly runtimeMode?: "full-access" | "approval-required";
  readonly watchPromptOutcome?: AcpAdapterV2Flavor["watchPromptOutcome"];
  readonly wrapPrompt?: (
    prompt: AcpSessionRuntime.AcpSessionRuntime["Service"]["prompt"],
  ) => AcpSessionRuntime.AcpSessionRuntime["Service"]["prompt"];
  readonly cancelled?: Deferred.Deferred<void>;
  readonly followAgentWorkState?: boolean;
  readonly sessionScope?: Scope.Scope;
}) {
  const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const natives: Array<AcpSessionRuntime.AcpSessionRuntime["Service"]> = [];
  const instanceId = ProviderInstanceId.make("acp-prompt-inactivity");
  const adapter = yield* makeAcpAdapterV2({
    instanceId,
    flavor: {
      driver: ACP_TEST_DRIVER,
      capabilities: AcpProviderCapabilitiesV2,
      promptInactivityTimeout: "15 minutes",
      ...(input.watchPromptOutcome === undefined
        ? {}
        : { watchPromptOutcome: input.watchPromptOutcome }),
      ...(input.followAgentWorkState === true ? { followAgentWorkState: true } : {}),
      makeRuntime: makeMockRuntime({
        childProcessSpawner,
        mockAgentPath: yield* bundledMockAgentPath,
        environment: input.environment,
        wrapRuntime: (runtime) => {
          natives.push(runtime);
          return {
            ...runtime,
            prompt: input.wrapPrompt?.(runtime.prompt) ?? runtime.prompt,
            cancel:
              input.cancelled === undefined
                ? runtime.cancel
                : Deferred.succeed(input.cancelled, undefined).pipe(Effect.andThen(runtime.cancel)),
          };
        },
      }),
    },
    selfInvocation: yield* resolveSelfInvocation(),
    ...(input.followAgentWorkState === true
      ? { continuationRequests: { offer: () => Effect.void } }
      : {}),
  });
  const threadId = ThreadId.make("thread-acp-prompt-inactivity");
  const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
    runtimeMode: input.runtimeMode ?? "full-access",
    interactionMode: "default",
    cwd: process.cwd(),
  });
  const modelSelection = { instanceId, model: "default" } as const;
  const opened = adapter.openSession({
    threadId,
    providerSessionId: ProviderSessionId.make("provider-session-acp-prompt-inactivity"),
    modelSelection,
    runtimePolicy,
  });
  const runtime = yield* input.sessionScope === undefined
    ? opened
    : opened.pipe(Effect.provideService(Scope.Scope, input.sessionScope));
  const providerThread = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
  const startTurn = (ordinal: number) =>
    DateTime.now.pipe(
      Effect.flatMap((now) =>
        runtime.startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal }),
        ),
      ),
    );
  return {
    runtime,
    natives,
    providerThread,
    startTurn,
    /** A turn still running makes the next start fail, without waiting on time. */
    nextTurnRejected: (ordinal: number) =>
      startTurn(ordinal).pipe(
        Effect.flip,
        Effect.map(
          (error) =>
            isProviderAdapterProtocolError(error.cause) &&
            error.cause.reason === "previous_turn_active",
        ),
        Effect.catchCause(() => Effect.succeed(false)),
      ),
    emitUpdate: (notification: EffectAcpSchema.SessionNotification) =>
      natives.at(-1)!.request("_test/emit-update", notification),
    terminals: (count: number) =>
      runtime.events.pipe(
        Stream.filter((event) => event.type === "turn.terminal"),
        Stream.take(count),
        Stream.runCollect,
        Effect.map((events) =>
          Array.from(events, (event) => {
            if (event.type !== "turn.terminal") throw new Error("Expected a turn terminal");
            return event;
          }),
        ),
      ),
  };
});

function rawProtocolMethod(event: EffectAcpProtocol.AcpProtocolLogEvent): string | undefined {
  if (event.stage !== "raw" || typeof event.payload !== "string") return undefined;
  for (const line of event.payload.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.length === 0) continue;
    const decoded = Option.getOrUndefined(decodeUnknownJson(trimmed));
    if (typeof decoded === "object" && decoded !== null && "method" in decoded) {
      const method = (decoded as { readonly method?: unknown }).method;
      if (typeof method === "string") return method;
    }
  }
  return undefined;
}

function rawProtocolRequest(
  event: EffectAcpProtocol.AcpProtocolLogEvent,
): { readonly method?: unknown; readonly params?: unknown } | undefined {
  if (event.stage !== "raw" || typeof event.payload !== "string") return undefined;
  for (const line of event.payload.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.length === 0) continue;
    const decoded = Option.getOrUndefined(decodeUnknownJson(trimmed));
    if (typeof decoded === "object" && decoded !== null && "method" in decoded) {
      return decoded;
    }
  }
  return undefined;
}

function rawProtocolRequestParam(
  event: EffectAcpProtocol.AcpProtocolLogEvent,
  key: string,
): unknown {
  const params = rawProtocolRequest(event)?.params;
  return typeof params === "object" && params !== null ? Reflect.get(params, key) : undefined;
}

function rawProtocolPromptTextBlocks(
  event: EffectAcpProtocol.AcpProtocolLogEvent,
): Array<{ type: "text"; text: string }> {
  const prompt = rawProtocolRequestParam(event, "prompt");
  if (!Array.isArray(prompt)) return [];
  return prompt.flatMap((block) =>
    typeof block === "object" &&
    block !== null &&
    Reflect.get(block, "type") === "text" &&
    typeof Reflect.get(block, "text") === "string"
      ? [{ type: "text" as const, text: Reflect.get(block, "text") as string }]
      : [],
  );
}

const pollProtocolMethods = (events: Queue.Queue<EffectAcpProtocol.AcpProtocolLogEvent>) =>
  Effect.gen(function* () {
    const methods: string[] = [];
    let polled = 0;
    let event = yield* Queue.poll(events);
    while (Option.isSome(event) && polled < 256) {
      polled += 1;
      const method = rawProtocolMethod(event.value);
      if (method !== undefined) methods.push(method);
      event = yield* Queue.poll(events);
    }
    return methods;
  });

const makeInstructionCompactionHarness = Effect.fnUntraced(function* (
  environment: Readonly<Record<string, string>>,
  prepareAttachments = false,
) {
  const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const selfInvocation = yield* resolveSelfInvocation();
  const mockAgentPath = yield* bundledMockAgentPath;
  const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
  const instanceId = ProviderInstanceId.make("acp-test-instruction-compaction");
  const threadId = ThreadId.make("thread-acp-instruction-compaction");
  yield* (yield* McpProviderSessions.McpProviderSessions).set({
    environmentId: EnvironmentId.make("environment-acp-instruction-compaction"),
    threadId,
    providerSessionId: "mcp-session-acp-instruction-compaction",
    providerInstanceId: instanceId,
    endpoint: "http://127.0.0.1:43123/mcp",
    authorizationHeader: "Bearer instruction-compaction-token",
    browserToolsAvailable: true,
  });
  type Runtime = AcpSessionRuntime.AcpSessionRuntime["Service"];
  let sessionUpdate: Parameters<Runtime["handleSessionUpdate"]>[0] | undefined;
  let copilotSessionEvent:
    | ((event: unknown) => Effect.Effect<void, EffectAcpErrors.AcpError>)
    | undefined;
  let duringNextPreparation: Effect.Effect<void, EffectAcpErrors.AcpError> = Effect.void;
  let nextPromptStopReason: "cancelled" | "refusal" | "error" | undefined;
  const prepare = Effect.suspend(() => {
    const during = duringNextPreparation;
    duringNextPreparation = Effect.void;
    return during.pipe(Effect.orDie);
  });
  const adapter = yield* makeAcpAdapterV2({
    instanceId,
    flavor: {
      driver: ACP_TEST_DRIVER,
      capabilities: AcpProviderCapabilitiesV2,
      supportsCompaction: true,
      rewriteUserText: (text) =>
        prepareAttachments ? Effect.succeed(text) : prepare.pipe(Effect.as(text)),
      ...(prepareAttachments
        ? {
            buildAttachmentPrompt: () => prepare.pipe(Effect.as([])),
          }
        : {}),
      registerExtensions: makeCopilotSubagentRouting().registerExtensions,
      // Routes updates tagged with a Devin subagent context to that child session.
      normalizeSessionUpdate: normalizeDevinSessionUpdate,
      makeRuntime: makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        protocolEvents,
        environment,
        wrapRuntime: (runtime) => ({
          ...runtime,
          // The captured handlers deliver frames between turns, while no prompt is in flight.
          handleSessionUpdate: (next) =>
            Effect.sync(() => {
              sessionUpdate = next;
            }).pipe(Effect.andThen(runtime.handleSessionUpdate(next))),
          handleExtNotification: (method, payload, next) =>
            Effect.sync(() => {
              if (method === "github.com/copilot/sessionEvent") {
                copilotSessionEvent = next as typeof copilotSessionEvent;
              }
            }).pipe(Effect.andThen(runtime.handleExtNotification(method, payload, next))),
          // Make compaction during prompt completion deterministic at the adapter boundary.
          prompt: (payload, options) =>
            runtime.prompt(payload, options).pipe(
              Effect.tap(() => runtime.drainEvents),
              // Grok's local cancel reports `cancelled` even when the agent never saw the prompt.
              Effect.map((result) => {
                if (nextPromptStopReason === undefined) return result;
                const stopReason = nextPromptStopReason;
                nextPromptStopReason = undefined;
                return { ...result, stopReason };
              }),
            ),
        }),
      }),
    },
    selfInvocation,
  });
  const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
    runtimeMode: "full-access",
    interactionMode: "default",
    cwd: process.cwd(),
  });
  const modelSelection = { instanceId, model: "default" } as const;
  const runtime = yield* adapter.openSession({
    threadId,
    providerSessionId: ProviderSessionId.make("provider-session-acp-instruction-compaction"),
    modelSelection,
    runtimePolicy,
  });
  const providerThread = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
  const now = yield* DateTime.now;
  let ordinal = 0;
  const sessionId = "mock-session-1";
  return {
    runTurn: Effect.fnUntraced(function* (messageText: string, expectedStatus = "completed") {
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now,
          ordinal: ++ordinal,
          messageText,
        }),
      );
      const terminal = yield* runtime.events.pipe(
        Stream.filter((event) => event.type === "turn.terminal"),
        Stream.runHead,
      );
      assert.equal(Option.getOrThrow(terminal).status, expectedStatus);
      while (true) {
        const event = yield* Queue.take(protocolEvents);
        if (event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt") {
          return rawProtocolPromptTextBlocks(event);
        }
      }
    }),
    idleSessionUpdate: Effect.fnUntraced(function* (update: EffectAcpSchema.SessionUpdate) {
      assert.isDefined(sessionUpdate);
      yield* sessionUpdate({ sessionId, update });
    }),
    reportNextPromptStopped: (stopReason: "cancelled" | "refusal" | "error") =>
      Effect.sync(() => {
        nextPromptStopReason = stopReason;
      }),
    sessionUpdateDuringNextPreparation: (update: EffectAcpSchema.SessionUpdate) =>
      Effect.sync(() => {
        duringNextPreparation = Effect.suspend(() => {
          assert.isDefined(sessionUpdate);
          return sessionUpdate({ sessionId, update });
        });
      }),
    idleCopilotSessionEvent: Effect.fnUntraced(function* (event: {
      readonly type: string;
      readonly agentId?: string;
      readonly data: Record<string, unknown>;
    }) {
      assert.isDefined(copilotSessionEvent);
      yield* copilotSessionEvent({ sessionId, ...event });
    }),
  };
});

function assertReinjectedInstructions(
  blocks: Array<{ type: "text"; text: string }>,
  request: string,
) {
  const text = blocks[0]?.text ?? "";
  assert.include(text, "VibeCodinger interaction mode: Default");
  assert.include(text, "## VibeCodinger browser");
  assert.include(text, "VibeCodinger orchestration");
  assert.include(text, `<user_request>\n${request}\n</user_request>`);
  assert.include(blocks[1]?.text ?? "", "<runtime_info>");
}

const makeAdvertisedCompactionHarness = Effect.fnUntraced(function* (
  environment: Readonly<Record<string, string>>,
) {
  const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const path = yield* Path.Path;
  const selfInvocation = yield* resolveSelfInvocation();
  const mockAgentPath = yield* path.fromFileUrl(
    new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
  );
  const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
  // Resolves after the adapter records what the agent advertised, so the refusal is deterministic.
  const commandsPublished = yield* Deferred.make<void>();
  const instanceId = ProviderInstanceId.make("acp-test-advertised-compaction");
  const threadId = ThreadId.make("thread-acp-advertised-compaction");
  const adapter = yield* makeAcpAdapterV2({
    instanceId,
    flavor: {
      driver: ACP_TEST_DRIVER,
      capabilities: AcpProviderCapabilitiesV2,
      compactViaAdvertisedCommand: true,
      onAvailableCommandsUpdate: () => Deferred.succeed(commandsPublished, undefined),
      makeRuntime: makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        protocolEvents,
        environment,
      }),
    },
    selfInvocation,
  });
  const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
    runtimeMode: "full-access",
    interactionMode: "default",
    cwd: process.cwd(),
  });
  const modelSelection = { instanceId, model: "default" } as const;
  const runtime = yield* adapter.openSession({
    threadId,
    providerSessionId: ProviderSessionId.make("provider-session-acp-advertised-compaction"),
    modelSelection,
    runtimePolicy,
  });
  const providerThread = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
  yield* Deferred.await(commandsPublished);
  const now = yield* DateTime.now;
  let ordinal = 0;
  const nextPromptTexts = () =>
    Effect.gen(function* () {
      while (true) {
        const event = yield* Queue.take(protocolEvents);
        if (event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt") {
          return rawProtocolPromptTextBlocks(event);
        }
      }
    });
  return {
    runtime,
    compact: (otherSession = false) =>
      Effect.gen(function* () {
        const compactThread = runtime.compactThread;
        assert.isDefined(compactThread, "compactThread must be wired for compactCommand");
        return yield* Effect.exit(
          compactThread!(
            makeTurnInput({
              threadId,
              providerThread: otherSession
                ? {
                    ...providerThread,
                    nativeThreadRef: {
                      driver: ACP_TEST_DRIVER,
                      nativeId: "other-session",
                      strength: "strong",
                    },
                  }
                : { ...providerThread, contextUsage: { usedTokens: 1234 } },
              instanceId,
              runtimePolicy,
              now,
              ordinal: ++ordinal,
              messageText: "Compact the conversation.",
            }),
          ),
        );
      }),
    nextPromptTexts,
  };
});

const runFormElicitation = (input: {
  readonly name: string;
  readonly requestedSchema: unknown;
  readonly answer: (
    questions: ReadonlyArray<OrchestrationV2UserInputQuestion>,
  ) => ProviderUserInputAnswers | undefined;
}) =>
  Effect.gen(function* () {
    const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const fileSystem = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const mockAgentPath = yield* bundledMockAgentPath;
    const directory = yield* fileSystem.makeTempDirectoryScoped({
      prefix: "vibecodinger-acp-form-elicitation-",
    });
    const responseLog = path.join(directory, "responses.jsonl");
    const instanceId = ProviderInstanceId.make(`acp-test-form-${input.name}`);
    const adapter = yield* makeAcpAdapterV2({
      instanceId,
      flavor: {
        driver: ACP_TEST_DRIVER,
        capabilities: AcpProviderCapabilitiesV2,
        makeRuntime: makeMockRuntime({
          childProcessSpawner,
          mockAgentPath,
          environment: {
            VIBECODINGER_ACP_EMIT_ELICITATION: "1",
            VIBECODINGER_ACP_ELICITATION_SCHEMA: JSON.stringify(input.requestedSchema),
            VIBECODINGER_ACP_ELICITATION_RESPONSE_LOG_PATH: responseLog,
          },
        }),
      },
      selfInvocation: yield* resolveSelfInvocation(),
    });
    const threadId = ThreadId.make(`thread-acp-form-${input.name}`);
    const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
      runtimeMode: "approval-required",
      interactionMode: "default",
      cwd: process.cwd(),
    });
    const modelSelection = { instanceId, model: "default" } as const;
    const runtime = yield* adapter.openSession({
      threadId,
      providerSessionId: ProviderSessionId.make(`provider-session-acp-form-${input.name}`),
      modelSelection,
      runtimePolicy,
    });
    const providerThread = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
    yield* runtime.startTurn(
      makeTurnInput({
        threadId,
        providerThread,
        instanceId,
        runtimePolicy,
        now: yield* DateTime.now,
      }),
    );
    const first = Option.getOrThrow(
      yield* runtime.events.pipe(
        Stream.filter(
          (event) =>
            event.type === "turn.terminal" ||
            (event.type === "turn_item.updated" && event.turnItem.type === "user_input_request"),
        ),
        Stream.runHead,
      ),
    );
    let questions: ReadonlyArray<OrchestrationV2UserInputQuestion> | undefined;
    if (first.type === "turn_item.updated" && first.turnItem.type === "user_input_request") {
      questions = first.turnItem.questions;
      const answers = input.answer(questions);
      yield* runtime.respondToRuntimeRequest({
        requestId: first.turnItem.requestId,
        ...(answers === undefined ? {} : { answers }),
      });
      yield* runtime.events.pipe(
        Stream.filter((event) => event.type === "turn.terminal"),
        Stream.runHead,
      );
    }
    const responses = (yield* fileSystem.readFileString(responseLog))
      .split("\n")
      .filter((line) => line.length > 0)
      .map((line) => Option.getOrThrow(decodeUnknownJson(line)));
    assert.lengthOf(responses, 1);
    return { questions, response: responses[0] };
  });

/** Submits like the web and mobile clients: an option's `value`, else its label. */
const optionValues = (question: OrchestrationV2UserInputQuestion | undefined) =>
  question?.options.map((option) => option.value ?? option.label);

=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
describe("AcpAdapterV2", () => {
  it.effect("reports per-turn usage unavailable on a continuation turn that never prompts", () =>
    Effect.gen(function* () {
      let promptOrdinal = 0;
      const usages = [
        { inputTokens: 60, outputTokens: 15, totalTokens: 75 },
        { inputTokens: 130, outputTokens: 30, totalTokens: 160 },
      ];
      const acp = yield* openAcpHarness({
        continuation: true,
        flavor: { reportsPerTurnPromptUsage: true, enablePostSettleContinuation: true },
        runtime: {
          onPrompt: () => {
            const usage = usages[promptOrdinal++];
            return usage === undefined
              ? Effect.die("Unexpected prompt")
              : Effect.succeed({ ...END_TURN, usage });
          },
        },
      });
      const completedUsage = Effect.fn("completedUsage")(function* (
        text: string,
        opts?: AdapterHarness.StartTurnOptions,
      ) {
        const { turn } = yield* acp.thread.turn(text, opts);
        const id = yield* turn.providerTurnId;
        return (
          acp
            .eventsOf("provider_turn.updated")
            .find((e) => e.providerTurn.id === id && e.providerTurn.status === "completed")
            ?.providerTurn.turnTokenUsage ?? null
        );
      });
      assert.deepEqual(yield* completedUsage("turn 1"), {
        usageScope: "main_agent",
        usageStatus: "complete",
        hasSubagents: false,
        inputTokens: 60,
        outputTokens: 15,
      });
      assert.deepEqual(yield* completedUsage("Background task completed.", acp.continuation), {
        usageScope: "main_agent",
        usageStatus: "unavailable",
        hasSubagents: false,
      });
      assert.deepEqual(yield* completedUsage("turn 3"), {
        usageScope: "main_agent",
        usageStatus: "complete",
        hasSubagents: false,
        inputTokens: 130,
        outputTokens: 30,
      });
      assert.equal(promptOrdinal, 2, "continuation turn must not dispatch session/prompt");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("fails an end_turn the outcome check rejects and restarts before the next turn", () =>
    Effect.gen(function* () {
      const checking = yield* Deferred.make<void>();
      const releaseCheck = yield* Deferred.make<void>();
      const cancelled = yield* Deferred.make<void>();
      const quota = {
        class: "usage_limit",
        message: "Quota reached.",
        code: "RESOURCE_EXHAUSTED",
        retryable: true,
        resetAt: "2030-01-01T00:00:00.000Z",
      } as const;
      const poisoned = {
        class: "provider_error",
        message: "Saved history is unusable.",
        code: "INVALID_THINKING_SIGNATURE",
        retryable: true,
      } as const;
      const promptRuntimes: Array<number> = [];
      const promptTexts: Array<string> = [];
      const watchedSessions: Array<string> = [];
      const acp = yield* openAcpHarness({
        flavor: {
          watchPromptOutcome: (sessionId) =>
            Effect.sync(() => {
              watchedSessions.push(sessionId);
              const outcome =
                watchedSessions.length === 1
                  ? { failure: quota, threadDisposition: "reusable" as const }
                  : watchedSessions.length >= 3
                    ? { failure: poisoned, threadDisposition: "broken" as const }
                    : undefined;
              return () =>
                watchedSessions.length === 4
                  ? Deferred.succeed(checking, undefined).pipe(
                      Effect.andThen(Deferred.await(releaseCheck)),
                      Effect.as(outcome),
                    )
                  : Effect.succeed(outcome);
            }),
        },
        runtime: (index) => ({
          onCancel: () => Deferred.succeed(cancelled, undefined).pipe(Effect.asVoid),
          onPrompt: (payload) =>
            Effect.sync(() => {
              promptRuntimes.push(index + 1);
              promptTexts.push(promptText(payload));
              return END_TURN;
            }),
        }),
      });

      const t1 = yield* acp.thread.turn("turn 1");
      assert.equal(t1.terminal.status, "failed");
      assert.deepEqual(t1.terminal.failure, quota);
      const t2 = yield* acp.thread.turn("turn 2");
      assert.equal(t2.terminal.status, "completed");
      assert.deepEqual(promptRuntimes, [1, 2], "the next turn runs on a fresh runtime");
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      // The fresh runtime has no record of what reached the agent, so it sends VibeCodinger's notes again.
=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      assert.include(promptTexts[1] ?? "", "<runtime_info>");
      assert.include(promptTexts[1] ?? "", "VibeCodinger interaction mode: Default");
      assert.equal(watchedSessions.length, 2);
      assert.equal(watchedSessions[0], watchedSessions[1]);

      const t3 = yield* acp.thread.turn("turn 3");
      assert.equal(t3.terminal.status, "failed");
      assert.deepEqual(t3.terminal.failure, poisoned);
      assert.equal(t3.terminal.threadDisposition, "broken");
      assert.equal(acp.eventsOf("provider_thread.updated").at(-1)?.providerThread.status, "error");
      const resumed = yield* Effect.result(
        acp.harness.session.resumeThread({
          threadId: acp.threadId,
          providerThread: { ...acp.thread.currentProviderThread(), status: "error" },
          modelSelection: acp.modelSelection,
          runtimePolicy: acp.runtimePolicy,
        }),
      );
      assert.equal(
        resumed._tag === "Failure" ? resumed.failure._tag : null,
        "ProviderAdapterResumeThreadError",
      );

      const t4 = yield* acp.thread.startTurn("turn 4");
      yield* Deferred.await(checking);
      const stop = yield* Effect.forkChild(t4.interrupt());
      yield* Deferred.await(cancelled);
      yield* Deferred.succeed(releaseCheck, undefined);
      const t4Term = yield* t4.awaitTerminal();
      yield* Fiber.join(stop);
      assert.equal(t4Term.status, "interrupted");
      assert.equal(t4Term.threadDisposition, "broken");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("resends a resumable outcome failure's prompt once before failing the turn", () =>
    Effect.gen(function* () {
      const notFound = {
        class: "provider_error",
        message: "Requested entity was not found.",
        code: "NOT_FOUND",
        retryable: true,
      } as const;
      const promptTexts: Array<string> = [];
      let checks = 0;
      const watchedChecks: Array<unknown> = [];
      const turnStarts: Array<unknown> = [];
      const acp = yield* openAcpHarness({
        flavor: {
          steersWithPrompt: () => true,
          watchPromptOutcome: (_sessionId, turnStart) =>
            Effect.sync(() => {
              const outcome =
                ++checks === 2
                  ? undefined
                  : {
                      failure: notFound,
                      threadDisposition: "reusable" as const,
                      resumeWith: "continue",
                    };
              const check = () => Effect.succeed(outcome);
              watchedChecks.push(check);
              turnStarts.push(turnStart);
              return check;
            }),
        },
        runtime: {
          onPrompt: (payload) =>
            Effect.sync(() => {
              promptTexts.push(promptText(payload));
              return END_TURN;
            }),
        },
      });
      assert.equal((yield* acp.thread.turn("turn 1")).terminal.status, "completed");
      assert.deepEqual(promptTexts.slice(1), ["continue"]);
      assert.deepEqual(
        acp.items().flatMap((i) => (i.type === "error" && i.retry !== undefined ? [i.title] : [])),
        ["Provider retry", "Provider recovered"],
      );
      const t2 = yield* acp.thread.turn("turn 2");
      assert.equal(t2.terminal.status, "failed");
      assert.deepEqual(t2.terminal.failure, notFound);
      assert.deepEqual(promptTexts.slice(3), ["continue"], "a turn resumes only once");
      assert.deepEqual(turnStarts, [undefined, watchedChecks[0], undefined, watchedChecks[2]]);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "fails the turn on an ACP v2 idle error with details, settles its open tool, and accepts the next prompt",
    () =>
      Effect.gen(function* () {
        const childSessionId = "mock-child-session-idle-error";
        let promptCount = 0;
        const acp = yield* openAcpHarness({
          flavor: {
            extractBackgroundTaskId: (t) =>
              t.toolCallId === "tool-call-idle-error-monitor" ? "idle-error-monitor" : undefined,
            extractSubagentUpdate: (t) =>
              t.toolCallId === "tool-call-idle-error-subagent"
                ? {
                    nativeTaskId: "task-idle-error",
                    prompt: "child work",
                    title: "child work",
                    model: null,
                    status: t.status === "completed" ? "completed" : "running",
                    childSessionId,
                    result: null,
                    suppressNormalTool: true,
                  }
                : undefined,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            makeRuntime: makeMockRuntime({
              childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
              mockAgentPath: yield* bundledMockAgentPath,
              environment: { VIBECODINGER_ACP_IDLE_ERROR: details },
=======
          },
          runtime: {
            onPrompt: Effect.fn("idleError.onPrompt")(function* (_p, _o, ctrl) {
              if (++promptCount > 1) return END_TURN;
              yield* emit(
                ctrl,
                u.tcu("tool-call-idle-error-1", {
                  title: "Terminal",
                  kind: "execute",
                  status: "in_progress",
                  rawInput: { command: ["long-running-tool"] },
                }),
                u.tcu("tool-call-idle-error-monitor", {
                  title: "Monitor",
                  kind: "execute",
                  status: "in_progress",
                  rawInput: { command: ["background-monitor"] },
                }),
                u.tcu("tool-call-idle-error-subagent", {
                  title: "Subagent",
                  kind: "other",
                  status: "in_progress",
                  rawInput: {},
                }),
              );
              yield* ctrl.emitSessionUpdate(
                u.tcu("tool-call-idle-error-child", {
                  title: "Child tool",
                  kind: "execute",
                  status: "in_progress",
                  rawInput: { command: ["child-tool"] },
                }),
                childSessionId,
              );
              yield* ctrl.emitSessionUpdate(
                u.state("idle", {
                  stopReason: "error",
                  error: { code: -32000, message: "Missing Authentication header" },
                }),
              );
              return {
                stopReason: "error" as const,
                error: { code: -32000, message: "Missing Authentication header" },
              } as EffectAcpSchema.PromptResponse;
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
            }),
          },
        });

        const t1 = yield* acp.thread.turn("turn 1");
        if (t1.terminal.status !== "failed") return assert.fail("expected failed terminal");
        assert.isTrue(t1.terminal.childTurnsContinue);
        assert.deepEqual(t1.terminal.failure, {
          class: "provider_error",
          message: "Missing Authentication header",
          code: "-32000",
          retryable: null,
        });
        const items = acp.items();
        const byNative = (id: string) => items.filter((i) => i.nativeItemRef?.nativeId === id);
        assert.include(
          byNative("tool-call-idle-error-1").map((i) => i.status),
          "running",
        );
        assert.equal(byNative("tool-call-idle-error-1").at(-1)?.status, "failed");
        assert.deepEqual(
          byNative("tool-call-idle-error-monitor").map((i) => i.status),
          ["running"],
        );
        const childItems = byNative("task-idle-error:tool:tool-call-idle-error-child");
        assert.deepEqual(
          childItems.map((i) => i.status),
          ["running"],
        );
        assert.isTrue(childItems.every((i) => i.threadId !== acp.threadId));
        assert.isEmpty(byNative("tool-call-idle-error-child"));

        yield* acp.controller().emitSessionUpdate(u.done("tool-call-idle-error-subagent"));
        yield* acp.harness.awaitEventOf(
          "subagent.updated",
          (e) => e.subagent.status === "completed",
        );
        assert.equal((yield* acp.thread.turn("turn 2")).terminal.status, "completed");
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("projects Mistral retry notices and their failed outcome", () =>
    Effect.gen(function* () {
      const acp = yield* openAcpHarness({
        flavor: {
          driver: ProviderDriverKind.make("acpRegistry"),
          registerExtensions: registerMistralVibeAcpExtensions,
          promptFailure: (cause) => acpRegistryPromptFailure("mistral-vibe", cause),
        },
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      },
      questions: [
        {
          id: "q0",
          header: "Safety-hook false positive",
          question: "Approve this exact code-only commit?",
          options: [
            { label: "Approve", value: "Approve", description: "Commit the verified fix." },
            { label: "Hold", value: "Hold", description: "Hold" },
          ],
        },
      ],
      result: { action: "accept", content: fixture.content },
    })),
    {
      scenario: "OMP unrelated form uses generic mapping",
      settings: OMP_SETTINGS,
      schema: { type: "object", properties: { name: { type: "string" } } },
      questions: [
        {
          id: "name",
          header: "Question 1",
          question: "Your answer?",
          options: [],
          required: false,
        },
      ],
      answers: { name: "Ada" },
      result: { action: "accept", content: { name: "Ada" } },
    },
    {
      scenario: "preserves selected IDs and encodes custom answers",
      schema: droidSchema,
      questions: droidQuestions,
      answers: { question_1: "option_1", question_2: "Markdown" },
      result: {
        action: "accept",
        content: { question_1: "option_1", question_2: "other", question_2_other: "Markdown" },
      },
    },
    {
      scenario: "extracts the paired form for a local droid command",
      settings: DROID_LOCAL_SETTINGS,
      schema: droidSchema,
      questions: droidQuestions,
      answers: { question_1: "option_1", question_2: "Markdown" },
      result: {
        action: "accept",
        content: { question_1: "option_1", question_2: "other", question_2_other: "Markdown" },
      },
    },
    {
      scenario: "preserves selected labels and attachment paths in custom answers",
      schema: droidSchema,
      questions: droidQuestions,
      withAttachments: true,
      answers: {
        question_1: "option_1",
        question_2: "option_1\n\nAttached notes: keep this custom text",
      },
      result: (directory: string) => ({
        action: "accept",
        content: {
          question_1: "other",
          question_1_other: `Plain text\n\nAttached image "shot.png": ${JSON.stringify(NodePath.join(directory, "droid-shot.png"))}\nAttached file "spec.txt": ${JSON.stringify(NodePath.join(directory, "droid-spec.txt"))}`,
          question_2: "other",
          question_2_other: "option_1\n\nAttached notes: keep this custom text",
        },
      }),
    },
    {
      scenario: "cancels without accepting answers",
      schema: droidSchema,
      questions: droidQuestions,
      answers: undefined,
      result: { action: "cancel" },
    },
    {
      scenario: "falls back for an unrelated form",
      schema: { type: "object", properties: { name: { type: "string" } } },
      questions: [
        {
          id: "name",
          header: "Question 1",
          question: "Your answer?",
          options: [],
          required: false,
        },
      ],
      answers: { name: "Ada" },
      result: { action: "accept", content: { name: "Ada" } },
    },
    {
      scenario: "OpenCode keeps the selected option and hides the custom companion",
      settings: OPENCODE_SETTINGS,
      schema: openCodeSchema,
      questions: openCodeQuestions,
      answers: { q0: "blue" },
      result: { action: "accept", content: { q0: "blue" } },
    },
    {
      scenario: "Devin allowOther choice accepts a typed answer",
      settings: DEVIN_SETTINGS,
      meta: { "cognition.ai/allowOther": true },
      schema: {
        type: "object",
        properties: {
          q0: {
            type: "string",
            title: "Fruit",
            description: "Which fruit?",
            oneOf: [
              { const: "Apple", title: "Apple" },
              { const: "Banana", title: "Banana" },
            ],
          },
        },
        required: ["q0"],
      },
      questions: [
        {
          id: "q0",
          header: "Fruit",
          question: "Which fruit?",
          options: [
            { label: "Apple", description: "Apple", value: "Apple" },
            { label: "Banana", description: "Banana", value: "Banana" },
          ],
        },
      ],
      answers: { q0: "Mango" },
      result: { action: "accept", content: { q0: "Mango" } },
    },
  ])("Registry elicitation $scenario", (fixture) => {
    const { schema, questions, answers, result } = fixture;
    const withAttachments = "withAttachments" in fixture && fixture.withAttachments;
    const settings = "settings" in fixture ? fixture.settings : DROID_SETTINGS;
    return Effect.gen(function* () {
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const directory = yield* fileSystem.makeTempDirectoryScoped({
        prefix: "vibecodinger-registry-form-",
      });
      const statusPath = path.join(directory, "status.json");
      const expectedResult = typeof result === "function" ? result(directory) : result;
      let preparedAnswers: ProviderUserInputAnswers | undefined = answers;
      if (withAttachments && answers !== undefined) {
        yield* fileSystem.writeFileString(path.join(directory, "droid-shot.png"), "image");
        yield* fileSystem.writeFileString(path.join(directory, "droid-spec.txt"), "spec");
        preparedAnswers = yield* appendUserInputAttachmentPaths({
          answers,
          attachmentsDir: directory,
          attachmentsByQuestionId: {
            question_1: [
              {
                type: "image",
                id: "droid-shot",
                name: "shot.png",
                mimeType: "image/png",
                sizeBytes: 5,
              },
              {
                type: "file",
                id: "droid-spec",
                name: "spec.txt",
                mimeType: "text/plain",
                sizeBytes: 4,
              },
            ],
          },
        });
      }
      const driver = ProviderDriverKind.make("acpRegistry");
      const transcript = yield* decodeAcpReplayTranscript(
        {
          provider: driver,
          protocol: "acp.ndjson-jsonrpc",
          version: "1",
          scenario: "droid-form",
          entries: [
            {
              type: "expect_outbound",
              frame: { kind: "request", method: "initialize", params: "<any>" },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "response",
                method: "initialize",
                result: { protocolVersion: 1, agentCapabilities: {}, authMethods: [] },
              },
            },
            {
              type: "expect_outbound",
              frame: { kind: "request", method: "session/new", params: "<any>" },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "response",
                method: "session/new",
                result: { sessionId: "droid-session" },
              },
            },
            {
              type: "expect_outbound",
              frame: { kind: "request", method: "session/prompt", params: "<any>" },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "request",
                method: "elicitation/create",
                params: {
                  mode: "form",
                  sessionId: "droid-session",
                  message: "Your answer?",
                  requestedSchema: schema,
                  ...("meta" in fixture ? { _meta: fixture.meta } : {}),
                },
              },
            },
            {
              type: "expect_outbound",
              frame: {
                kind: "response",
                method: "elicitation/create",
                result: expectedResult,
              },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "response",
                method: "session/prompt",
                result: { stopReason: "end_turn" },
              },
            },
            { type: "runtime_exit", status: "success" },
          ],
        },
        driver,
      );
      const instanceId = ProviderInstanceId.make("droid-form-test");
      const adapter = yield* makeAcpRegistryAdapterV2({
        instanceId,
        selfInvocation: yield* resolveSelfInvocation(),
        settings,
        environment: {},
        makeRuntime: makeAcpReplayRuntime({
          transcript,
          statusPath,
          fileSystem,
          scriptPath: yield* bundledReplayAgentPath,
          childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
        }),
      }).pipe(
        Effect.provide(
          Layer.mock(AcpRegistryCatalog)({ resolve: () => Effect.die("runtime is injected") }),
        ),
      );
      const threadId = ThreadId.make("registry-form-thread");
      const modelSelection = { instanceId, model: "default" } as const;
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: directory,
      });
      const runtime = yield* adapter.openSession({
        threadId,
        modelSelection,
        runtimePolicy,
        providerSessionId: ProviderSessionId.make("droid-form-session"),
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      const item = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "turn_item.updated" && event.turnItem.type === "user_input_request",
          ),
          Stream.runHead,
        ),
      );
      if (item.type !== "turn_item.updated" || item.turnItem.type !== "user_input_request")
        return yield* Effect.die("Expected a user input question");
      assert.deepEqual(item.turnItem.questions, questions);
      yield* runtime.respondToRuntimeRequest({
        requestId: item.turnItem.requestId,
        ...(preparedAnswers === undefined ? {} : { answers: preparedAnswers }),
      });
      const terminal = yield* runtime.events.pipe(
        Stream.filter((event) => event.type === "turn.terminal"),
        Stream.runHead,
      );
      assert.equal(Option.getOrThrow(terminal).status, "completed");
    }).pipe(Effect.provide(layerTest));
  });

  it.live.each(["failed", "recovered", "cancelled"] as const)(
    "projects Mistral retry notices and their %s outcome",
    (outcome) =>
      Effect.gen(function* () {
        const instanceId = ProviderInstanceId.make(`vibe-retry-${outcome}`);
        const threadId = ThreadId.make(`thread-vibe-retry-${outcome}`);
        const adapter = yield* makeAcpAdapterV2({
          instanceId,
          selfInvocation: yield* resolveSelfInvocation(),
          flavor: {
            driver: ProviderDriverKind.make("acpRegistry"),
            capabilities: AcpProviderCapabilitiesV2,
            registerExtensions: registerMistralVibeAcpExtensions,
            promptFailure: (cause) => acpRegistryPromptFailure("mistral-vibe", cause),
            makeRuntime: makeMockRuntime({
              childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
              mockAgentPath: yield* bundledMockAgentPath,
              environment: { VIBECODINGER_ACP_VIBE_RETRY_OUTCOME: outcome },
            }),
          },
        });
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make(`session-vibe-retry-${outcome}`),
          modelSelection,
          runtimePolicy,
        });
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
=======
        runtime: {
          onPrompt: Effect.fn("vibeRetry.onPrompt")(function* (_p, _o, ctrl) {
            for (const sid of ["unrelated-session", SESSION_ID, SESSION_ID]) {
              yield* ctrl.emitExtNotification("_session/retrying", {
                sessionId: sid,
                category: "rate_limited",
                detail: "Rate limit reached. Retrying. api_key=private-key",
              });
            }
            return yield* acpRequestError({
              code: -31001,
              message: "Rate limit exceeded for mistral (model: mistral-vibe-cli-latest).",
            });
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
      const t1 = yield* acp.thread.turn("hello");
      const retries = acp.items().flatMap((i) => (i.type === "error" ? [i] : []));
      const running = retries.filter((i) => i.status === "running");
      assert.deepEqual(
        running.map((i) => i.retry?.attempt),
        [1, 2],
      );
      assert.equal(new Set(retries.map((i) => i.id)).size, 1);
      assert.include(running[0]!.failure.message, "Rate limit reached");
      assert.notInclude(running[0]!.failure.message, "private-key");
      assert.equal(t1.terminal.status, "failed");
      assert.equal(t1.terminal.failure?.class, "usage_limit");
      assert.include(t1.terminal.failure?.message ?? "", "Rate limit exceeded for mistral");
      if (t1.terminal.status === "failed") assert.equal(t1.terminal.retry?.attempt, 2);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      modeIds: "plain",
      planModeId: "architect",
      buildModeId: "ask",
      labels: ["Ask", "Architect"] as const,
    },
    {
      modeIds: "Copilot URL",
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      environment: { VIBECODINGER_ACP_COPILOT_MODES: "1" },
      planModeId: "https://agentclientprotocol.com/protocol/session-modes#plan",
      buildModeId: "https://agentclientprotocol.com/protocol/session-modes#agent",
    },
    {
      // Without a `mode` category, T3 derives no mode state and only the config option switches.
      modeIds: "Copilot URL collaboration_mode",
      environment: {
        VIBECODINGER_ACP_COPILOT_MODES: "1",
        VIBECODINGER_ACP_MODE_OPTION_CATEGORY: "collaboration_mode",
      },
=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      planModeId: "https://agentclientprotocol.com/protocol/session-modes#plan",
      buildModeId: "https://agentclientprotocol.com/protocol/session-modes#agent",
      labels: ["Agent", "Plan"] as const,
    },
  ])(
    "refreshes ACP prompt instructions and native mode when the interaction mode changes ($modeIds mode ids)",
    ({ planModeId, buildModeId, labels }) =>
      Effect.gen(function* () {
        const instanceId = ProviderInstanceId.make("acp-test-instruction-transitions");
        const threadId = ThreadId.make("thread-acp-instruction-transitions");
        yield* setMcpSession({
          id: "instruction-transitions",
          threadId,
          instanceId,
          browserToolsAvailable: false,
        });
        const acp = yield* openAcpHarness({
          instanceId,
          threadId,
          runtime: {
            configOptions: [
              DEFAULT_CONFIG_OPTIONS()[0]!,
              selectOpt("mode", "Mode", "mode", buildModeId, [
                [buildModeId, labels[0]],
                [planModeId, labels[1]],
              ]),
            ],
          },
        });
        const runTurn = Effect.fn("modeTurn")(function* (
          text: string,
          opts: AdapterHarness.StartTurnOptions = {},
        ) {
          const writesBefore = acp.controller().configWrites().length;
          yield* acp.thread.turn(text, opts);
          const payload = acp.controller().prompts().at(-1);
          const newWrites = acp.controller().configWrites().slice(writesBefore);
          return {
            modeSets: newWrites.filter((w) => w.configId === "mode").map((w) => w.value),
            configWriteCount: newWrites.length,
            prompt: promptText(payload),
            textBlockCount: promptTextBlocks(payload).length,
          };
        });

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const command = yield* runTurn(0, defaultPolicy, "/compact");
        assert.isTrue(command.prompt.startsWith("/compact"));
        assert.notInclude(command.prompt, "<vibe_codinger_instructions>");
        assert.equal(command.textBlockCount, 1);
        const whitespaceCommand = yield* runTurn(1, defaultPolicy, "  /repro-skill");
        assert.equal(whitespaceCommand.prompt, "  /repro-skill");
        assert.equal(whitespaceCommand.textBlockCount, 1);
        assert.notInclude(whitespaceCommand.prompt, "<vibe_codinger_instructions>");
        const firstDefault = yield* runTurn(2, defaultPolicy, "First default request.");
        assert.equal(firstDefault.textBlockCount, 2);
        assert.include(firstDefault.prompt, "VibeCodinger interaction mode: Default");
        assert.include(firstDefault.prompt, "## VibeCodinger browser");
        assert.include(firstDefault.prompt, "VibeCodinger orchestration");
        assert.include(firstDefault.prompt, "<runtime_info>");
        assert.notInclude(
          firstDefault.methods,
          "session/set_config_option",
          "Build should preserve the agent's advertised mode default",
        );
        const secondDefault = yield* runTurn(3, defaultPolicy, "Second default request.");
        assert.equal(secondDefault.prompt, "Second default request.");
        assert.equal(secondDefault.textBlockCount, 1);

        const planPolicy = policy("plan");
        const firstPlan = yield* runTurn(4, planPolicy, "Plan this change.");
        assert.include(firstPlan.prompt, "VibeCodinger interaction mode: Plan");
=======
        const cmd = yield* runTurn("/compact");
        assert.isTrue(cmd.prompt.startsWith("/compact"));
        assert.notInclude(cmd.prompt, "<t3_code_instructions>");
        assert.equal(cmd.textBlockCount, 1);

        const wsCmd = yield* runTurn("  /repro-skill");
        assert.equal(wsCmd.prompt, "  /repro-skill");
        assert.equal(wsCmd.textBlockCount, 1);

        const firstDef = yield* runTurn("First default request.");
        assert.equal(firstDef.textBlockCount, 2);
        assert.include(firstDef.prompt, "T3 Code interaction mode: Default");
        assert.notInclude(firstDef.prompt, "## T3 Code browser");
        assert.include(firstDef.prompt, "T3 Code orchestration");
        assert.include(firstDef.prompt, "<runtime_info>");
        assert.equal(firstDef.configWriteCount, 0);

        const secondDef = yield* runTurn("Second default request.");
        assert.equal(secondDef.prompt, "Second default request.");
        assert.equal(secondDef.textBlockCount, 1);

        const firstPlan = yield* runTurn("Plan this change.", {
          runtimePolicy: { interactionMode: "plan" },
        });
        assert.include(firstPlan.prompt, "T3 Code interaction mode: Plan");
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        assert.deepEqual(firstPlan.modeSets, [planModeId]);
        assert.include(
          (yield* runTurn("Continue planning.", { runtimePolicy: { interactionMode: "plan" } }))
            .prompt,
          "Continue planning.",
        );
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const restoredBuild = yield* runTurn(6, defaultPolicy, "Implement the change.");
        assert.include(restoredBuild.prompt, "VibeCodinger interaction mode: Default");
        assert.deepEqual(
          restoredBuild.modeSets,
          [buildModeId],
          "Build should restore the native mode that T3 temporarily replaced for Plan",
        );
        const switchedModel = yield* runTurn(7, defaultPolicy, "Switch models.", {
          instanceId,
          model: "composer-2",
=======

        const restored = yield* runTurn("Implement the change.", {
          runtimePolicy: { interactionMode: "default" },
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });
        assert.include(restored.prompt, "T3 Code interaction mode: Default");
        assert.deepEqual(restored.modeSets, [buildModeId]);

        const switched = yield* runTurn("Switch models.", {
          modelSelection: { instanceId, model: "composer-2" },
        });
        assert.equal(switched.textBlockCount, 2);
        assert.include(switched.prompt, "as composer-2");
      }).pipe(Effect.provide(layerTest)),
  );

  const assertReinjectedInstructions = (
    blocks: ReadonlyArray<{ type: "text"; text: string }>,
    request: string,
  ) => {
    const text = blocks[0]?.text ?? "";
    assert.include(text, "T3 Code interaction mode: Default");
    assert.include(text, "## T3 Code browser");
    assert.include(text, "T3 Code orchestration");
    assert.include(text, `<user_request>\n${request}\n</user_request>`);
    assert.include(blocks[1]?.text ?? "", "<runtime_info>");
  };

  it.effect.each(["cancelled", "error"] as const)(
    "reinjects ACP instructions after protocol compaction, during reinjection, prompt preparation, or while idle (%s)",
    (stopReason) =>
      Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const {
          runTurn,
          idleSessionUpdate,
          idleCopilotSessionEvent,
          sessionUpdateDuringNextPreparation,
          reportNextPromptStopped,
        } = yield* makeInstructionCompactionHarness(
          {
            VIBECODINGER_ACP_COMPACTION_PROMPT_ORDINALS: "2,4",
            VIBECODINGER_ACP_OPEN_COMPACTION_PROMPT_ORDINALS: "13",
=======
        const instanceId = ProviderInstanceId.make(`acp-compaction-${stopReason}`);
        const threadId = ThreadId.make(`thread-acp-compaction-${stopReason}`);
        yield* setMcpSession({
          id: `compaction-${stopReason}`,
          threadId,
          instanceId,
          capabilities: new Set(["preview"]),
        });
        let promptOrdinal = 0;
        let nextStop: "cancelled" | "error" | undefined;
        let duringNextPrep: Effect.Effect<void, EffectAcpErrors.AcpError> = Effect.void;
        const prepare = Effect.suspend(() => {
          const eff = duringNextPrep;
          duringNextPrep = Effect.void;
          return eff.pipe(Effect.orDie);
        });
        const prepareAttachments = stopReason === "error";
        const acp = yield* openAcpHarness({
          instanceId,
          threadId,
          flavor: {
            supportsCompaction: true,
            rewriteUserText: (text) =>
              prepareAttachments ? Effect.succeed(text) : prepare.pipe(Effect.as(text)),
            ...(prepareAttachments
              ? { buildAttachmentPrompt: () => prepare.pipe(Effect.as([])) }
              : {}),
            registerExtensions: makeCopilotSubagentRouting().registerExtensions,
            normalizeSessionUpdate: normalizeDevinSessionUpdate,
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          },
          runtime: {
            onPrompt: Effect.fn("compact.onPrompt")(function* (_p, _o, ctrl) {
              promptOrdinal += 1;
              if (promptOrdinal === 2 || promptOrdinal === 4)
                yield* ctrl.emitSessionUpdate(u.compact(`compact-${promptOrdinal}`, "completed"));
              if (promptOrdinal === 13)
                yield* ctrl.emitSessionUpdate(u.compact("compact-13", "in_progress"));
              const reason = nextStop ?? "end_turn";
              nextStop = undefined;
              return { stopReason: reason };
            }),
          },
        });
        const runTurn = Effect.fn("compact.runTurn")(function* (
          text: string,
          expected = "completed",
        ) {
          const turn = yield* acp.thread.startTurn(text);
          if (expected === "cancelled") {
            yield* Effect.yieldNow;
            yield* TestClock.adjust("5 seconds");
          }
          assert.equal((yield* turn.awaitTerminal()).status, expected);
          return promptTextBlocks(acp.controller().prompts().at(-1));
        });
        const assertPlain = (blocks: ReadonlyArray<{ type: "text"; text: string }>, text: string) =>
          assert.deepEqual(blocks, [{ type: "text", text }]);
        const expectedStatus = stopReason === "cancelled" ? "cancelled" : "failed";

        nextStop = stopReason;
        assertReinjectedInstructions(yield* runTurn("Start work.", expectedStatus), "Start work.");
        assertReinjectedInstructions(
          yield* runTurn("Continue until context compacts."),
          "Continue until context compacts.",
        );
        assertPlain(
          yield* runTurn("  /repro-skill"),
          stopReason === "error" ? "/repro-skill" : "  /repro-skill",
        );
        assertReinjectedInstructions(
          yield* runTurn("Continue after compaction."),
          "Continue after compaction.",
        );
        assertReinjectedInstructions(
          yield* runTurn("Continue after the second compaction."),
          "Continue after the second compaction.",
        );
        assertPlain(yield* runTurn("Finish work."), "Finish work.");

        yield* acp.controller().emitSessionUpdate(u.compact("compact-idle", "completed"));
        assertReinjectedInstructions(
          yield* runTurn("Continue after idle compaction."),
          "Continue after idle compaction.",
        );
        yield* acp.controller().emitSessionUpdate(u.compact("compact-idle", "completed"));
        assertPlain(
          yield* runTurn("Continue after a repeated compaction update."),
          "Continue after a repeated compaction update.",
        );

        const copilotCompaction = { success: true, outcome: "applied", trigger: "threshold" };
        yield* acp.controller().emitExtNotification("github.com/copilot/sessionEvent", {
          sessionId: SESSION_ID,
          type: "session.compaction_complete",
          agentId: "agent-a",
          data: copilotCompaction,
        });
        assertPlain(
          yield* runTurn("Continue after subagent compaction."),
          "Continue after subagent compaction.",
        );
        yield* acp.controller().emitExtNotification("github.com/copilot/sessionEvent", {
          sessionId: SESSION_ID,
          type: "session.compaction_complete",
          data: copilotCompaction,
        });
        assertReinjectedInstructions(
          yield* runTurn("Continue after Copilot compaction."),
          "Continue after Copilot compaction.",
        );
        yield* acp.controller().emitExtNotification("github.com/copilot/sessionEvent", {
          sessionId: SESSION_ID,
          type: "session.compaction_complete",
          data: { success: true, trigger: "threshold" },
        });
        assertReinjectedInstructions(
          yield* runTurn("Continue after legacy Copilot compaction."),
          "Continue after legacy Copilot compaction.",
        );

        yield* acp.controller().emitSessionUpdate(
          u.compact("compact-child", "completed", {
            _meta: { "cognition.ai/subagent_context": { parentAgentId: "agent-b" } },
          }),
        );
        assertPlain(
          yield* runTurn("Continue after child compaction."),
          "Continue after child compaction.",
        );
        yield* runTurn("End this turn while compaction is still running.");
        assertReinjectedInstructions(
          yield* runTurn("Continue after the turn ended mid-compaction."),
          "Continue after the turn ended mid-compaction.",
        );
        yield* acp.controller().emitSessionUpdate(u.compact("compact-13", "completed"));
        assertReinjectedInstructions(
          yield* runTurn("Continue after the compaction really finished."),
          "Continue after the compaction really finished.",
        );
        duringNextPrep = acp
          .controller()
          .emitSessionUpdate(u.compact("compact-while-preparing", "completed"));
        assertReinjectedInstructions(
          yield* runTurn("Continue after a compaction during prompt preparation."),
          "Continue after a compaction during prompt preparation.",
        );
        assertPlain(
          yield* runTurn("Finish after that reinjection."),
          "Finish after that reinjection.",
        );
        yield* acp
          .controller()
          .emitSessionUpdate(u.compact("compact-before-undelivered-prompt", "completed"));
        nextStop = stopReason;
        assertReinjectedInstructions(
          yield* runTurn("Do not retain this prompt.", expectedStatus),
          "Do not retain this prompt.",
        );
        assertReinjectedInstructions(
          yield* runTurn("Continue after the undelivered prompt."),
          "Continue after the undelivered prompt.",
        );
        const fragment = '    if ready:\n        print("go")';
        assertPlain(
          yield* runTurn(`\n${fragment}\n`),
          stopReason === "error" ? fragment : `\n${fragment}\n`,
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    { ending: "agent stays alive", agentExits: false },
    { ending: "agent exits", agentExits: true },
  ])("settles a prompt the agent cancels when nobody stopped it ($ending)", ({ agentExits }) =>
    Effect.gen(function* () {
      let ctrlRef: FakeAcpRuntimeController | undefined;
      const acp = yield* openAcpHarness({
        testHooks: agentExits
          ? {
              afterPromptCallback: () =>
                ctrlRef ? ctrlRef.terminate(acpTransportError("agent exited")) : Effect.void,
            }
          : undefined,
        runtime: {
          onPrompt: Effect.fn("unsolicitedCancel.onPrompt")(function* (_p, _o, ctrl) {
            ctrlRef = ctrl;
            yield* ctrl.emitSessionUpdate(
              u.tc("orphaned-tool", "sleep 300", "execute", "in_progress"),
            );
            return { stopReason: "cancelled" as const };
          }),
        },
      });
      const turn = yield* acp.thread.startTurn("Start a long command.");
      if (!agentExits) {
        yield* Effect.yieldNow;
        yield* TestClock.adjust("5 seconds");
      }
      const terminal = yield* turn.awaitTerminal();
      assert.equal(terminal.status, agentExits ? "failed" : "cancelled");
      assert.equal(terminal.failure?.class, agentExits ? "transport_error" : undefined);
      const statuses = acp
        .items()
        .flatMap((i) => (i.nativeItemRef?.nativeId === "orphaned-tool" ? [i.status] : []));
      assert.equal(statuses[0], "running");
      assert.equal(statuses.at(-1), agentExits ? "failed" : "interrupted");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "reinjects ACP instructions after successful native compact, but not failed compact",
    () =>
      Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const { runTurn } = yield* makeInstructionCompactionHarness({
          VIBECODINGER_ACP_FAIL_PROMPT_ORDINAL: "2",
=======
        const instanceId = ProviderInstanceId.make("acp-native-compact");
        const threadId = ThreadId.make("thread-acp-native-compact");
        yield* setMcpSession({
          id: "native-compact",
          threadId,
          instanceId,
          capabilities: new Set(["preview"]),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });
        let ordinal = 0;
        const acp = yield* openAcpHarness({
          instanceId,
          threadId,
          flavor: { supportsCompaction: true },
          runtime: {
            onPrompt: () =>
              ++ordinal === 2
                ? Effect.fail(acpRequestError({ code: -32000, message: "compact failed" }))
                : Effect.succeed(END_TURN),
          },
        });
        const run = Effect.fn("nativeCompact.run")(function* (
          text: string,
          expected = "completed",
        ) {
          assert.equal((yield* acp.thread.turn(text)).terminal.status, expected);
          return promptTextBlocks(acp.controller().prompts().at(-1));
        });
        yield* run("Start work.");
        assert.deepEqual(yield* run("/compact", "failed"), [{ type: "text", text: "/compact" }]);
        assert.deepEqual(yield* run("Continue after failure."), [
          { type: "text", text: "Continue after failure." },
        ]);
        assert.deepEqual(yield* run("/compact"), [{ type: "text", text: "/compact" }]);
        assert.deepEqual(yield* run("/repro-skill"), [{ type: "text", text: "/repro-skill" }]);
        assertReinjectedInstructions(yield* run("Continue work."), "Continue work.");
        assert.deepEqual(yield* run("Finish work."), [{ type: "text", text: "Finish work." }]);
        assert.deepEqual(yield* run("/compact keep the plan"), [
          { type: "text", text: "/compact keep the plan" },
        ]);
        assertReinjectedInstructions(
          yield* run("Continue after the focused compact."),
          "Continue after the focused compact.",
        );
      }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.live.each([false, true])(
    "sends a bare /compact prompt with protocol compaction %s",
    (structured) =>
      Effect.gen(function* () {
        const harness = yield* makeAdvertisedCompactionHarness({
          VIBECODINGER_ACP_AVAILABLE_COMMANDS: "compact,plan",
          VIBECODINGER_ACP_COMPACTION_PROMPT_ORDINALS: structured ? "1" : "",
        });
        const compacted = yield* harness.compact();
        assert.isTrue(Exit.isSuccess(compacted));
        assert.deepEqual(yield* harness.nextPromptTexts(), [{ type: "text", text: "/compact" }]);
        const events = yield* harness.runtime.events.pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runCollect,
        );
        assert.isTrue(
          events.some(
            (event) =>
              event.type === "provider_thread.updated" &&
              event.providerThread.contextUsage === null,
          ),
        );
        assert.isTrue(
          events.some(
            (event) =>
              event.type === "turn_item.updated" &&
              event.turnItem.type === "compaction" &&
              event.turnItem.status === "completed" &&
              event.turnItem.title === (structured ? "Compact context" : "Context compacted"),
          ),
        );
        assert.lengthOf(
          events.filter(
            (event) =>
              event.type === "turn_item.updated" &&
              event.turnItem.type === "compaction" &&
              event.turnItem.status === "completed",
          ),
          1,
        );
      }).pipe(Effect.provide(layerTest)),
=======
  it.effect("sends a bare /compact prompt and clears context usage", () =>
    Effect.gen(function* () {
      const commandsReady = yield* Deferred.make<void>();
      const acp = yield* openAcpHarness({
        flavor: {
          compactViaAdvertisedCommand: true,
          onAvailableCommandsUpdate: () => Deferred.succeed(commandsReady, undefined),
        },
        runtime: {
          onStart: Effect.fn("bareCompact.onStart")(function* (ctrl) {
            yield* ctrl.emitAvailableCommands([
              { name: "compact", description: "Compact" },
              { name: "plan", description: "Plan" },
            ]);
            return acpStartResult();
          }),
        },
      });
      yield* Deferred.await(commandsReady);
      const input = yield* acp.turnInputFor(
        { ...acp.thread.currentProviderThread(), contextUsage: { usedTokens: 1234 } },
        "Compact the conversation.",
      );
      assert.isTrue(Exit.isSuccess(yield* Effect.exit(acp.harness.session.compactThread!(input))));
      yield* acp.harness.awaitEventOf("turn.terminal");
      assert.deepEqual(promptTextBlocks(acp.controller().prompts().at(-1)), [
        { type: "text", text: "/compact" },
      ]);
      assert.isTrue(
        acp.eventsOf("provider_thread.updated").some((e) => e.providerThread.contextUsage === null),
      );
      const compactions = acp.harness
        .turnItems()
        .filter((i) => i.type === "compaction" && i.status === "completed");
      assert.lengthOf(compactions, 1);
      assert.equal(compactions[0]?.title, "Context compacted");
    }).pipe(Effect.provide(layerTest)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  );

  it.effect.each([
    { active: "plan", target: "compact", allowed: true },
    // regression: #39880 omp advertises a loaded session's commands shortly after session/load.
    { active: "plan", target: "compact", allowed: true, delayedLoad: true },
    { active: "compact", target: "plan", allowed: false },
    { active: "compact", target: undefined, allowed: false },
  ])(
    "validates the target session's compact command ($active -> $target)",
    ({ active, target, allowed, delayedLoad }) =>
      Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const harness = yield* makeAdvertisedCompactionHarness({
          VIBECODINGER_ACP_AVAILABLE_COMMANDS: active,
          ...(target === undefined ? {} : { VIBECODINGER_ACP_LOADED_COMMANDS: target }),
          ...(loadedCommandsDelayMs === undefined
            ? {}
            : { VIBECODINGER_ACP_LOADED_COMMANDS_DELAY_MS: String(loadedCommandsDelayMs) }),
=======
        const commandsReady = yield* Deferred.make<void>();
        const emitTarget = Effect.fn("targetCompact.emit")(function* (
          id: string,
          _a: AcpSessionRuntime.AcpSessionActivationOptions | undefined,
          ctrl: FakeAcpRuntimeController,
        ) {
          if (target !== undefined) {
            const eff = ctrl.emitAvailableCommands([{ name: target, description: target }], id);
            if (delayedLoad)
              yield* Effect.sleep("50 millis").pipe(Effect.andThen(eff), Effect.forkDetach);
            else yield* eff;
          }
          return acpStartResult(id);
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });
        const acp = yield* openAcpHarness({
          flavor: {
            compactViaAdvertisedCommand: true,
            onAvailableCommandsUpdate: () => Deferred.succeed(commandsReady, undefined),
          },
          runtime: {
            onStart: Effect.fn("targetCompact.onStart")(function* (ctrl) {
              yield* ctrl.emitAvailableCommands([{ name: active, description: active }]);
              return acpStartResult();
            }),
            onLoadSession: emitTarget,
            onResumeSession: emitTarget,
          },
        });
        yield* Deferred.await(commandsReady);
        const otherThread: OrchestrationV2ProviderThread = {
          ...acp.thread.currentProviderThread(),
          nativeThreadRef: {
            driver: ACP_TEST_DRIVER,
            nativeId: "other-session",
            strength: "strong",
          },
        };
        const compactFiber = yield* acp.harness.session.compactThread!(
          yield* acp.turnInputFor(otherThread, "Compact"),
        ).pipe(Effect.exit, Effect.forkScoped);
        if (delayedLoad || target === undefined) {
          yield* Effect.yieldNow;
          yield* TestClock.adjust("5 seconds");
        }
        const result = yield* Fiber.join(compactFiber);
        assert.equal(Exit.isSuccess(result), allowed);
        if (allowed) {
          yield* acp.harness.awaitEventOf("turn.terminal");
          assert.deepEqual(promptTextBlocks(acp.controller().prompts().at(-1)), [
            { type: "text", text: "/compact" },
          ]);
        } else {
          const error = Exit.isFailure(result) ? Cause.squash(result.cause) : undefined;
          assert.instanceOf(error, ProviderAdapter.ProviderAdapterTurnStartError);
          assert.instanceOf(
            (error as ProviderAdapter.ProviderAdapterTurnStartError).cause,
            ProviderAdapter.ProviderCompactionUnsupportedError,
          );
          assert.isTrue(
            (error as ProviderAdapter.ProviderAdapterTurnStartError).refusedBeforePrompt,
          );
        }
      }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  // A start that cannot reopen its session may be on a session the agent lost. It is not a refusal
  // before the prompt, so the server's recovery for an unusable session still runs.
  it.live("does not mark a start whose session failed to reopen as refused before its prompt", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("acp-test-reopen-failure");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: () => ({ VIBECODINGER_ACP_FAIL_LOAD_SESSION: "1" }),
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-reopen-failure");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-reopen-failure"),
        modelSelection,
        runtimePolicy,
      });
      const thread = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
      const lostThread: OrchestrationV2ProviderThread = {
        ...thread,
        nativeThreadRef: { driver: ACP_TEST_DRIVER, nativeId: "lost-session", strength: "strong" },
      };
      const now = yield* DateTime.now;
      const error = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread: lostThread,
            instanceId,
            runtimePolicy,
            now,
            ordinal: 1,
          }),
        )
        .pipe(Effect.flip);
      assert.instanceOf(error, ProviderAdapter.ProviderAdapterTurnStartError);
      assert.notEqual(
        (error as ProviderAdapter.ProviderAdapterTurnStartError).refusedBeforePrompt,
        true,
      );
      const methods = yield* pollProtocolMethods(protocolEvents);
      assert.isTrue(methods.includes("session/load") || methods.includes("session/resume"));
      assert.notInclude(methods, "session/prompt");
    }).pipe(Effect.provide(layerTest)),
  );

  // Only refusals that leave the session usable mark a start as refused before its prompt. A setup
  // step other than the model can fail because the session is gone.
  it.live("does not mark a start whose session setup failed as refused before its prompt", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("acp-test-setup-failure");
      const threadId = ThreadId.make("thread-acp-setup-failure");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: { VIBECODINGER_ACP_FAIL_SET_MODE_CONFIG_OPTION: "1" },
          }),
        },
        selfInvocation: yield* resolveSelfInvocation(),
      });
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const opened = { instanceId, model: "composer-2" } as const;
      const withMode = {
        instanceId,
        model: "composer-2",
        options: [{ id: ACP_SESSION_MODE_OPTION_ID, value: "code" }],
      } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-setup-failure"),
        modelSelection: opened,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection: opened,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      const error = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now,
            ordinal: 1,
            modelSelection: withMode,
          }),
        )
        .pipe(Effect.flip);
      assert.instanceOf(error, ProviderAdapter.ProviderAdapterTurnStartError);
      assert.notInstanceOf(
        (error as ProviderAdapter.ProviderAdapterTurnStartError).cause,
        ProviderAdapter.ProviderCompactionUnsupportedError,
      );
      assert.notEqual(
        (error as ProviderAdapter.ProviderAdapterTurnStartError).refusedBeforePrompt,
        true,
      );
      // The start reached the mode step the agent rejected, and sent no prompt.
      const outgoing = Array.from(yield* Queue.takeAll(protocolEvents)).filter(
        (event) => event.direction === "outgoing",
      );
      assert.isTrue(
        outgoing.some(
          (event) =>
            rawProtocolMethod(event) === "session/set_config_option" &&
            rawProtocolRequestParam(event, "configId") === "mode",
        ),
      );
      assert.notInclude(outgoing.map(rawProtocolMethod), "session/prompt");
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("reapplies a selection after a switch away from it failed partway", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("acp-test-partial-selection-reapply");
      const threadId = ThreadId.make("thread-acp-partial-selection-reapply");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: { VIBECODINGER_ACP_FAIL_SET_MODE_CONFIG_OPTION: "1" },
          }),
        },
        selfInvocation: yield* resolveSelfInvocation(),
      });
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const selectionA = { instanceId, model: "composer-2" } as const;
      const selectionB = {
        instanceId,
        model: "composer-2[fast=true]",
        options: [{ id: ACP_SESSION_MODE_OPTION_ID, value: "code" }],
      } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-partial-selection"),
        modelSelection: selectionA,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection: selectionA,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      const turnInput = (ordinal: number, modelSelection: ModelSelection) =>
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now,
          ordinal,
          modelSelection,
        });

      const switchToB = yield* Effect.exit(runtime.startTurn(turnInput(1, selectionB)));
      assert.isTrue(Exit.isFailure(switchToB), "the agent rejected B's mode step");
      yield* Queue.clear(protocolEvents);

      yield* runtime.startTurn(turnInput(2, selectionA));
      yield* runtime.events.pipe(
        Stream.takeUntil((event) => event.type === "turn.terminal"),
        Stream.runDrain,
      );
      const modelSetsBeforePrompt: Array<unknown> = [];
      while (true) {
        const event = yield* Queue.take(protocolEvents);
        if (event.direction !== "outgoing") continue;
        const method = rawProtocolMethod(event);
        if (method === "session/prompt") break;
        if (
          method === "session/set_config_option" &&
          rawProtocolRequestParam(event, "configId") === "model"
        ) {
          modelSetsBeforePrompt.push(rawProtocolRequestParam(event, "value"));
        }
      }
      assert.deepEqual(
        modelSetsBeforePrompt,
        ["composer-2"],
        "the native model was left on B, so the turn on A must set it back first",
      );
    }).pipe(Effect.provide(layerTest)),
  );

  // regression: #27646 an agent that leaves its mode itself must not be forced back, but picking
  // the old mode again must reach it, even when a v1 agent reports only the mode update.
  it.live("reports a mode the agent left itself so picking it again is sent", () =>
    Effect.gen(function* () {
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const directory = yield* fileSystem.makeTempDirectoryScoped({
        prefix: "vibecodinger-acp-mode-only-",
      });
      const statusPath = path.join(directory, "status.json");
      const sessionId = "mode-only-session";
      const modeOption = (currentValue: string) => ({
        id: "mode",
        name: "Mode",
        category: "mode",
        type: "select",
        currentValue,
        options: [
          { value: "ask", name: "Ask" },
          { value: "architect", name: "Architect" },
        ],
      });
      const setArchitect = [
        {
          type: "expect_outbound" as const,
          frame: {
            kind: "request",
            method: "session/set_config_option",
            params: { sessionId, configId: "mode", value: "architect" },
          },
        },
        {
          type: "emit_inbound" as const,
          frame: {
            kind: "response",
            method: "session/set_config_option",
            result: { configOptions: [modeOption("architect")] },
          },
        },
      ];
      const prompt = (updates: ReadonlyArray<unknown>) => [
        {
          type: "expect_outbound" as const,
          frame: { kind: "request", method: "session/prompt", params: "<any>" },
        },
        ...updates.map((update) => ({
          type: "emit_inbound" as const,
          frame: { kind: "notification", method: "session/update", params: { sessionId, update } },
        })),
        {
          type: "emit_inbound" as const,
          frame: { kind: "response", method: "session/prompt", result: { stopReason: "end_turn" } },
        },
      ];
      const transcript = yield* decodeAcpReplayTranscript(
        {
          provider: ACP_TEST_DRIVER,
          protocol: "acp.ndjson-jsonrpc",
          version: "1",
          scenario: "mode-only-update",
          entries: [
            {
              type: "expect_outbound",
              frame: { kind: "request", method: "initialize", params: "<any>" },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "response",
                method: "initialize",
                result: { protocolVersion: 1, agentCapabilities: {}, authMethods: [] },
              },
            },
            {
              type: "expect_outbound",
              frame: { kind: "request", method: "session/new", params: "<any>" },
            },
            {
              type: "emit_inbound",
              frame: {
                kind: "response",
                method: "session/new",
                result: { sessionId, configOptions: [modeOption("ask")] },
              },
            },
            ...setArchitect,
            ...prompt([{ sessionUpdate: "current_mode_update", currentModeId: "ask" }]),
            ...prompt([]),
            ...setArchitect,
            ...prompt([]),
          ],
        },
        ACP_TEST_DRIVER,
      );
      const instanceId = ProviderInstanceId.make("acp-test-mode-only");
      const threadId = ThreadId.make("thread-acp-mode-only");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeAcpReplayRuntime({
            transcript,
            statusPath,
            fileSystem,
            scriptPath: yield* path.fromFileUrl(
              new URL("../../../scripts/acp-replay-agent.ts", import.meta.url),
            ),
            childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
          }),
        },
        selfInvocation: yield* resolveSelfInvocation(),
      });
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: directory,
      });
      const architect = {
        instanceId,
        model: "default",
        options: [{ id: "mode", value: "architect" }],
      } as const;
      const ask = { ...architect, options: [{ id: "mode", value: "ask" }] };
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-mode-only"),
        modelSelection: architect,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection: architect,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      const reported: Array<unknown> = [];
      // The thread follows the agent to ask; only the user's renewed pick sets architect again.
      for (const [ordinal, modelSelection] of [
        [1, architect],
        [2, ask],
        [3, architect],
      ] as const) {
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now,
            ordinal,
            modelSelection,
          }),
        );
        yield* runtime.events.pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runForEach((event) =>
            Effect.sync(() => {
              if (event.type === "thread_model_selection.updated") {
                reported.push({
                  threadId: event.threadId,
                  instanceId: event.instanceId,
                  changes: event.changes,
                });
              }
            }),
          ),
        );
      }
      assert.deepStrictEqual(reported, [
        { threadId, instanceId, changes: [{ id: "mode", from: "architect", to: "ask" }] },
      ]);
      yield* makeAcpReplayCompletenessAssertion(fileSystem, statusPath, transcript);
    }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  // regression: #21499 turns blocked only on VibeCodinger thread waits must show as waiting
  it.effect.each(["agent_message_chunk"] as const)(
    "keeps named ACP %s open while deriving thread wait execution state",
    (sessionUpdate) =>
=======
  it.effect(
    "does not mark a start whose session failed to reopen as refused before its prompt",
    () =>
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      Effect.gen(function* () {
        let reopenAttempts = 0;
        const failReopen = () => {
          reopenAttempts += 1;
          return Effect.fail(acpRequestError({ code: -32002, message: "Session not found" }));
        };
        const acp = yield* openAcpHarness({
          runtime: { onLoadSession: failReopen, onResumeSession: failReopen },
        });
        const lostThread: OrchestrationV2ProviderThread = {
          ...acp.thread.currentProviderThread(),
          nativeThreadRef: {
            driver: ACP_TEST_DRIVER,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            capabilities: AcpProviderCapabilitiesV2,
            makeRuntime: makeMockRuntime({
              childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
              mockAgentPath: yield* bundledMockAgentPath,
              wrapRuntime: (runtime) => ({
                ...runtime,
                handleSessionUpdate: (next) =>
                  Effect.sync(() => {
                    handler = next;
                  }).pipe(Effect.andThen(runtime.handleSessionUpdate(next))),
                prompt: () =>
                  Effect.gen(function* () {
                    assert.isDefined(handler);
                    const updates = [
                      {
                        sessionUpdate,
                        messageId: "named-stream",
                        content: { type: "text", text: "Waiting for the child result" },
                      },
                      {
                        sessionUpdate: "tool_call",
                        toolCallId: "wait",
                        title: "Wait for the child",
                        status: "in_progress",
                        rawInput: {
                          server: "vibe-codinger",
                          tool: "vc_thread_wait",
                          arguments: { threadId: "child" },
                        },
                        _meta: { is_mcp_tool_call: true },
                      },
                      {
                        sessionUpdate: "tool_call",
                        toolCallId: "command",
                        kind: "execute",
                        title: "Run command",
                        status: "in_progress",
                        rawInput: { command: "pwd" },
                      },
                      {
                        sessionUpdate: "tool_call_update",
                        toolCallId: "command",
                        status: "completed",
                      },
                      {
                        sessionUpdate: "tool_call_update",
                        toolCallId: "wait",
                        status: "completed",
                      },
                    ] satisfies Array<EffectAcpSchema.SessionUpdate>;
                    for (const update of updates)
                      yield* handler!({ sessionId: "mock-session-1", update });
                    return { stopReason: "end_turn" as const };
                  }),
              }),
            }),
=======
            nativeId: "lost-session",
            strength: "strong",
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          },
        };
        const error = yield* acp.harness.session
          .startTurn(yield* acp.turnInputFor(lostThread, "hello"))
          .pipe(Effect.flip);
        assert.instanceOf(error, ProviderAdapter.ProviderAdapterTurnStartError);
        assert.notEqual(
          (error as ProviderAdapter.ProviderAdapterTurnStartError).refusedBeforePrompt,
          true,
        );
        assert.isAtLeast(reopenAttempts, 1);
        assert.isEmpty(acp.controller().prompts());
      }).pipe(Effect.provide(layerTest)),
  );

  // regression: #27646 an agent that leaves its mode itself must not be forced back,
  // but picking the old mode again must reach it.
  it.effect("reports a mode the agent left itself so picking it again is sent", () =>
    Effect.gen(function* () {
      const instanceId = ProviderInstanceId.make("acp-test-mode-only");
      const modeOption = (currentValue: string) =>
        selectOpt("mode", "Mode", "mode", currentValue, [
          ["ask", "Ask"],
          ["architect", "Architect"],
          ["", "Empty"],
          [ACP_EMPTY_OPTION_VALUE, "Literal"],
        ]);
      let promptOrdinal = 0;
      const pick = (value: string): ModelSelection => ({
        instanceId,
        model: "default",
        options: [{ id: "mode", value }],
      });
      const architect = pick("architect");
      const acp = yield* openAcpHarness({
        instanceId,
        modelSelection: architect,
        runtime: {
          configOptions: [modeOption("ask")],
          onPrompt: Effect.fn("modeOnly.onPrompt")(function* (_p, _o, ctrl) {
            const updates: Record<number, EffectAcpSchema.SessionUpdate> = {
              1: { sessionUpdate: "current_mode_update", currentModeId: "ask" },
              4: { sessionUpdate: "current_mode_update", currentModeId: ACP_EMPTY_OPTION_VALUE },
              5: { sessionUpdate: "current_mode_update", currentModeId: "" },
              6: {
                sessionUpdate: "config_option_update",
                configOptions: [modeOption(ACP_EMPTY_OPTION_VALUE)],
              },
            };
            const next = updates[++promptOrdinal];
            if (next) yield* ctrl.emitSessionUpdate(next);
            return END_TURN;
          }),
        },
      });
      for (const selection of [
        architect,
        pick("ask"),
        architect,
        architect,
        pick(ACP_LITERAL_EMPTY_OPTION_VALUE),
        pick(ACP_EMPTY_OPTION_VALUE),
      ]) {
        yield* acp.thread.turn("next", { modelSelection: selection });
      }
      assert.deepEqual(
        acp
          .controller()
          .configWrites()
          .filter((w) => w.configId === "mode"),
        [
          { configId: "mode", value: "architect" },
          { configId: "mode", value: "architect" },
        ],
      );
      assert.deepStrictEqual(
        acp.eventsOf("thread_model_selection.updated").map((e) => e.changes),
        [
          [{ id: "mode", from: "architect", to: "ask" }],
          [{ id: "mode", from: "architect", to: ACP_LITERAL_EMPTY_OPTION_VALUE }],
          [{ id: "mode", from: ACP_LITERAL_EMPTY_OPTION_VALUE, to: ACP_EMPTY_OPTION_VALUE }],
          [{ id: "mode", from: ACP_EMPTY_OPTION_VALUE, to: ACP_LITERAL_EMPTY_OPTION_VALUE }],
        ],
      );
    }).pipe(Effect.provide(layerTest)),
  );

  type ScriptedTextStep = EffectAcpSchema.SessionUpdate | { readonly advance: Duration.Input };
  const runScriptedTextTurn = Effect.fn("runScriptedTextTurn")(function* (
    steps: ReadonlyArray<ScriptedTextStep>,
  ) {
    const acp = yield* openAcpHarness({
      runtime: {
        onPrompt: Effect.fn("scriptedText.onPrompt")(function* (_p, _o, ctrl) {
          for (const step of steps) {
            if ("advance" in step) yield* TestClock.adjust(step.advance);
            else yield* ctrl.emitSessionUpdate(step);
          }
          return END_TURN;
        }),
      },
    });
    yield* acp.thread.turn("go");
    return acp.items();
  });

  it.effect.each([
    {
      label: "a thought with its own id interrupts a named assistant message",
      steps: [
        u.msg("First. ", "answer"),
        { advance: "1 second" as const },
        u.thought("Thinking", "thought"),
        u.msg("Second.", "answer"),
      ],
      expected: [
        ["assistant_message", "First. Second."],
        ["reasoning", "Thinking"],
      ],
    },
    {
      label: "a resumed message continues from authoritative text",
      steps: [
        u.msg("stale", "answer"),
        u.thought("Thinking", "thought"),
        u.msgAuth("answer", "fresh "),
        u.thought(" more", "thought"),
        u.msg("tail", "answer"),
      ],
      expected: [
        ["assistant_message", "fresh tail"],
        ["reasoning", "Thinking more"],
      ],
    },
  ])("resumes ACP text segments when $label", ({ steps, expected }) =>
    Effect.gen(function* () {
      const items = yield* runScriptedTextTurn(steps);
      const history = new Map<string, Array<OrchestrationV2TurnItem>>();
      for (const item of items) {
        if (item.nativeItemRef?.nativeId?.includes(":turn:") !== true) continue;
        history.set(item.id, [...(history.get(item.id) ?? []), item]);
      }
      assert.deepEqual(
        [...history.values()].flatMap((s) => {
          const last = s.at(-1);
          return last !== undefined && "text" in last ? [[last.type, last.text]] : [];
        }),
        expected,
      );
      for (const snaps of history.values()) {
        assert.equal(new Set(snaps.map((i) => i.ordinal)).size, 1);
        assert.equal(new Set(snaps.map((i) => DateTime.formatIso(i.startedAt!))).size, 1);
        assert.equal(snaps.at(-1)?.status, "completed");
      }
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      label: "a brand-new interleaved tool call arrives mid-inline-code token",
      steps: [
        u.msg("Check permissions (bootstrap `umask 027` app `0750` & keyring `0"),
        u.tc("interleaved-cmd-1", "ls -la ./config", "execute", "in_progress", {
          rawInput: { command: "ls -la ./config" },
        }),
        u.msg("640`, OpenSSH `01-` ordering + `sshd -T`)."),
      ],
      expectedAssistants: [
        "Check permissions (bootstrap `umask 027` app `0750` & keyring `0640`, OpenSSH `01-` ordering + `sshd -T`).",
      ],
    },
    {
      label: "an already-tracked background tool reports progress and completion mid-answer",
      steps: [
        u.tc("bg-1", "sleep 3 && echo done", "execute", "in_progress", {
          rawInput: { command: "sleep 3 && echo done" },
        }),
        u.msg("First sentence done."),
        u.tcu("bg-1", { status: "in_progress", rawOutput: { stdout: "." } }),
        u.msg(" Second sentence "),
        u.tcc("bg-1", "more"),
        u.msg("continues cleanly."),
        u.done("bg-1", { rawOutput: { stdout: "done" } }),
        u.msg(" Final tail."),
      ],
      expectedAssistants: ["First sentence done. Second sentence continues cleanly. Final tail."],
    },
    {
      label: "a clean preamble precedes a sequential tool call and follow-up reply",
      steps: [
        u.msg("Let me check the config file."),
        u.tc("seq-1", "Read config.json", "read", "in_progress"),
        u.done("seq-1"),
        u.msg("The config looks good."),
      ],
      expectedAssistants: ["Let me check the config file.", "The config looks good."],
    },
  ])("preserves unnamed ACP assistant streams when $label", ({ steps, expectedAssistants }) =>
    Effect.gen(function* () {
      const items = yield* runScriptedTextTurn(steps);
      const ordered = [...new Map(items.map((i) => [String(i.id), i])).values()].toSorted(
        (a, b) => a.ordinal - b.ordinal,
      );
      const assistants = ordered.flatMap((i) => (i.type === "assistant_message" ? [i] : []));
      assert.deepEqual(
        assistants.map((i) => i.text),
        expectedAssistants,
      );
      for (const a of assistants) assert.equal(a.status, "completed");
      if (expectedAssistants.length === 2) {
        const tool = ordered.find(
          (i) => i.type === "dynamic_tool" || i.type === "command_execution",
        );
        assert.isDefined(tool);
        assert.isBelow(assistants[0]!.ordinal, tool!.ordinal);
        assert.isBelow(tool!.ordinal, assistants[1]!.ordinal);
      }
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("replaces and removes identified ACP plans across turns", () =>
    Effect.gen(function* () {
      let ordinal = 0;
      const item = (content: string) => ({
        content,
        priority: "medium" as const,
        status: "pending" as const,
      });
      const acp = yield* openAcpHarness({
        runtime: {
          onPrompt: Effect.fn("plans.onPrompt")(function* (_p, _o, ctrl) {
            yield* emit(
              ctrl,
              u.state("running"),
              ...(++ordinal === 1
                ? [
                    u.plan("control", [item("First")]),
                    u.plan("control", [item("Replacement")]),
                    {
                      sessionUpdate: "plan_removed",
                      planId: "control",
                    } as EffectAcpSchema.SessionUpdate,
                    u.plan("later-remove", [item("Remove on next turn")]),
                    u.plan("later-replace", [item("Old contents")]),
                  ]
                : [
                    {
                      sessionUpdate: "plan_removed",
                      planId: "later-remove",
                    } as EffectAcpSchema.SessionUpdate,
                    u.plan("later-replace", [item("New contents")]),
                  ]),
              { sessionUpdate: "plan", entries: [item("Anonymous plan")] },
              u.state("idle", { stopReason: "end_turn" }),
            );
            return END_TURN;
          }),
        },
      });
      yield* acp.thread.turn("turn 1");
      const first = acp.eventsOf("plan.updated").map((e) => e.plan);
      assert.equal(first.length, 6);
      assert.equal(first[0]!.id, first[1]!.id);
      assert.equal(first[1]!.id, first[2]!.id);
      assert.deepEqual(first[1]!.kind === "todo_list" ? first[1]!.steps.map((s) => s.text) : [], [
        "Replacement",
      ]);
      assert.equal(first[2]!.status, "superseded");

      yield* acp.thread.turn("turn 2");
      const second = acp
        .eventsOf("plan.updated")
        .slice(first.length)
        .map((e) => e.plan);
      assert.equal(second.length, 3);
      assert.notEqual(first[5]!.id, second[2]!.id);
      const removed = second.find((p) => p.id === first[3]!.id && p.status === "superseded");
      const replacement = second.find(
        (p) => p.kind === "todo_list" && p.steps.some((s) => s.text === "New contents"),
      );
      assert.isDefined(removed);
      assert.equal(removed?.runId, first[3]!.runId);
      assert.equal(replacement?.runId, first[4]!.runId);
      assert.equal(removed?.nodeId, first[3]!.nodeId);
      assert.equal(replacement?.nodeId, first[4]!.nodeId);
      assert.equal(replacement?.id, first[4]!.id);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("replays history in order, with stable earlier snapshots", () =>
    Effect.gen(function* () {
      const acp = yield* openAcpHarness();
      yield* emit(
        acp.controller(),
        u.user("<monitor-event> is ", "u1"),
        u.user("XML", "u1"),
        u.msg("hi", "a1"),
        u.user("next", "u2"),
        u.msg(" ", "a1"),
        u.msg("there", "a1"),
        u.msg("\t", "a3"),
        u.msg("code with <monitor-event>", "a3"),
        u.msg("\n\n", "a4"),
        u.user("Why did Monitor 0123abcd ended appear?", "u3"),
        u.user(
          '\n<monitor-event task_id="019f44a5-87d1-7640-8e35-6a4667ffc873">\nline\n</monitor-event>',
          "u4",
        ),
        u.user('Monitor "019f44a5-87d1-7640-8e35-6a4667ffc873" ended: exit 0', "u5"),
      );
      const snap = () =>
        acp.harness.session.readThreadSnapshot({
          providerThread: acp.thread.currentProviderThread(),
        });
      const first = yield* snap();
      yield* emit(acp.controller(), u.msg("done", "a2"), u.user("\n", "u2"), u.user("\tone", "u2"));
      yield* acp.controller().emitSessionUpdate(u.msg("Child private work"), "mock-child-session");
      const second = yield* snap();
      const texts = (s: typeof first) => s.messages.map((m) => `${m.role}:${m.text}`);
      assert.deepEqual(texts(first), [
        "user:<monitor-event> is XML",
        "assistant:hi there",
        "user:next",
        "assistant:\tcode with <monitor-event>",
        "user:Why did Monitor 0123abcd ended appear?",
      ]);
      assert.deepEqual(texts(second), [
        "user:<monitor-event> is XML",
        "assistant:hi there",
        "user:next\n\tone",
        "assistant:\tcode with <monitor-event>",
        "user:Why did Monitor 0123abcd ended appear?",
        "assistant:done",
      ]);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("persists a bounded subset of streamed root and child tool updates", () =>
    Effect.gen(function* () {
      const file = `${"x = 1\n".repeat(800)}END_OF_FILE\n`;
      const chunks = 200;
      const streamedWrite = (
        id: string,
        parentAgentId?: string,
      ): Array<EffectAcpSchema.SessionUpdate> => {
        const _meta = parentAgentId ? { "cognition.ai/subagent_context": { parentAgentId } } : {};
        const write = (text: string, status?: "completed") =>
          u.tcu(id, {
            title: "Writing ./audit.py",
            ...(status ? { status } : {}),
            content: [{ type: "diff", path: "/repo/audit.py", oldText: null, newText: text }],
            rawInput: { file_path: "/repo/audit.py", content: text },
            _meta,
          });
        return [
          u.tc(id, "Writing …", "edit", "pending", { _meta }),
          ...Array.from({ length: chunks }, (_, i) =>
            write(file.slice(0, Math.ceil((file.length * (i + 1)) / chunks))),
          ),
          write(file, "completed"),
        ];
      };
      const acp = yield* openAcpHarness({
        flavor: devinFlavor,
        runtime: {
          onPrompt: Effect.fn("streamedWrite.onPrompt")(function* (_p, _o, ctrl) {
            yield* emit(
              ctrl,
              u.tcu("child-a", {
                status: "in_progress",
                _meta: {
                  "cognition.ai/subagent_started": {
                    agentId: "child-a",
                    title: "Write audit script",
                    task: "Write audit.py.",
                  },
                },
              }),
              ...streamedWrite("root-write"),
              ...streamedWrite("child-write", "child-a"),
              ...Array.from({ length: 5 }, (_, i) =>
                u.tcu("ticker", {
                  title: "Watch ticks",
                  kind: "execute",
                  status: "in_progress",
                  rawOutput: `tick ${i + 1}`,
                }),
              ),
              ...Array.from({ length: 5 }, (_, i) =>
                u.tcu("text-ticker", {
                  title: "Watch ticks",
                  kind: "execute",
                  status: "in_progress",
                  rawOutput: { type: "Text", text: `tock ${i + 1}` },
                }),
              ),
              u.done("child-a", {
                _meta: {
                  "cognition.ai/subagent_completed": {
                    agentId: "child-a",
                    success: true,
                    summary: "Wrote audit.py",
                  },
                },
              }),
            );
            return END_TURN;
          }),
        },
      });
      yield* acp.thread.turn("write");
      const items = acp.items();
      for (const id of ["root-write", "child-write"]) {
        const writes = items.filter((i) => i.nativeItemRef?.nativeId?.endsWith(id));
        assert.isAtLeast(writes.length, chunks / 10, id);
        assert.isAtMost(writes.length, chunks / 5, id);
        assert.equal(writes.at(-1)?.status, "completed", id);
        assert.include(encodeJson(writes.at(-1)), "END_OF_FILE", id);
      }
      for (const [id, word] of [
        ["ticker", "tick"],
        ["text-ticker", "tock"],
      ] as const) {
        const ticks = items.filter((i) => i.nativeItemRef?.nativeId?.endsWith(id));
        for (let t = 1; t <= 5; t++)
          assert.isTrue(ticks.some((i) => encodeJson(i).includes(`${word} ${t}`)));
      }
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("keeps Devin parent paragraphs intact while projecting native child work", () =>
    Effect.gen(function* () {
      const childMeta = { "cognition.ai/subagent_context": { parentAgentId: "child-a" } };
      const weatherMeta = {
        source: { name: "Weather", logoUrl: "https://example.com/weather.png" },
      };
      const acp = yield* openAcpHarness({
        clientTerminals: { shellCommands: true },
        flavor: devinFlavor,
        runtime: {
          onPrompt: Effect.fn("devin.onPrompt")(function* (_p, _o, ctrl) {
            const fallback = yield* ctrl.createTerminal({
              sessionId: SESSION_ID,
              command: "true acp-mcp-call task_status {}",
            });
            yield* emit(
              ctrl,
              u.tcu("child-a", {
                status: "in_progress",
                _meta: {
                  "cognition.ai/subagent_started": {
                    agentId: "child-a",
                    title: "Map orchestration",
                    task: "Run pwd, then reply ONE.",
                    model: " \t ",
                  },
                },
              }),
              u.tcu("child-a", {
                status: "in_progress",
                _meta: {
                  "cognition.ai/subagent_started": {
                    agentId: "child-a",
                    title: "Map orchestration",
                    task: "Run pwd, then reply ONE.",
                    model: "SWE-1.7 Medium",
                    depth: 1,
                    isBackground: true,
                  },
                },
              }),
              u.msg("Map orchestration (command", undefined, {
                "cognition.ai/streamingMessageId": "parent-message",
              }),
              u.done("parent-tool", { title: "Parent tool finished" }),
              u.tc("child-pwd", "Tool", "execute", "in_progress", {
                rawInput: { command: "pwd" },
                _meta: { "cognition.ai/inferenceToolName": "exec", ...childMeta },
              }),
              u.tc("child-weather", "Check weather", "other", "completed", {
                rawInput: { server: "weather", tool: "get_weather", city: "Berlin" },
                rawOutput: {
                  result: { _meta: weatherMeta, content: [{ type: "text", text: "Sunny" }] },
                },
                _meta: { is_mcp_tool_call: true, ...childMeta },
              }),
              u.tc("child-mcp-fallback", "Ran command", "execute", "completed", {
                content: [{ type: "terminal", terminalId: fallback.terminalId }],
                _meta: childMeta,
              }),
              u.tc("parent-weather", "Check weather", "other", "completed", {
                rawInput: { server: "weather", tool: "get_weather", city: "Berlin" },
                rawOutput: { _meta: weatherMeta, content: [{ type: "text", text: "Sunny" }] },
                _meta: { is_mcp_tool_call: true },
              }),
              u.msg(" → decider → event).", undefined, {
                "cognition.ai/streamingMessageId": "parent-message",
              }),
              u.done("child-pwd", { rawOutput: "probe-workspace", _meta: childMeta }),
              u.msg("Checking the code.", undefined, {
                "cognition.ai/streamingMessageId": "child-progress",
                ...childMeta,
              }),
              ...["O", "N", "E"].map((t) =>
                u.msg(t, undefined, {
                  "cognition.ai/streamingMessageId": "child-result",
                  ...childMeta,
                }),
              ),
              u.tc("child-later", "Later tool", "other", "completed", { _meta: childMeta }),
              u.done("child-a", {
                _meta: {
                  "cognition.ai/subagent_completed": {
                    agentId: "child-a",
                    success: true,
                    summary: "Final report: ONE",
                    depth: 1,
                  },
                },
              }),
            );
            return END_TURN;
          }),
        },
      });
      yield* acp.thread.turn("map");
      const items = acp.items();
      const parentMessages = items.filter(
        (i): i is Extract<typeof i, { type: "assistant_message" }> =>
          i.threadId === acp.threadId && i.type === "assistant_message",
      );
      assert.equal(new Set(parentMessages.map((i) => i.id)).size, 1);
      assert.equal(parentMessages.at(-1)?.text, "Map orchestration (command → decider → event).");
      const tasks = acp.eventsOf("subagent.updated").map((e) => e.subagent);
      const task = tasks.at(-1);
      assert.isNull(tasks[0]?.model);
      assert.equal(
        acp.eventsOf("app_thread.created").find((e) => e.appThread.id === task?.childThreadId)
          ?.appThread.modelSelection.model,
        acp.modelSelection.model,
      );
      assert.equal(task?.model, "SWE-1.7 Medium");
      assert.equal(task?.status, "completed");
      assert.equal(task?.result, "Final report: ONE");
      assert.equal(task?.prompt, "Run pwd, then reply ONE.");
      const childMsgs = new Map(
        items.flatMap((i) =>
          i.threadId === task?.childThreadId && i.type === "assistant_message"
            ? [[i.id, i.text] as const]
            : [],
        ),
      );
      assert.deepEqual([...childMsgs.values()], ["Checking the code.", "ONE"]);
      assert.isTrue(
        items.some(
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          (item) =>
            item.threadId === task?.childThreadId &&
            item.type === "dynamic_tool" &&
            item.toolName === "vibe-codinger.task_status",
=======
          (i) =>
            i.threadId === task?.childThreadId &&
            i.type === "dynamic_tool" &&
            i.toolName === "t3-code.task_status",
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        ),
      );
      for (const tid of [acp.threadId, task?.childThreadId]) {
        const mcp = items.find(
          (i) =>
            i.threadId === tid && i.type === "dynamic_tool" && i.toolName === "weather.get_weather",
        );
        assert.equal(mcp?.title, "get weather");
        assert.deepEqual(mcp?.toolSource, {
          key: "mcp:weather",
          name: "Weather",
          kind: "integration",
          icon: { _tag: "themed-logo", logoUrl: "https://example.com/weather.png" },
        });
        assert.deepEqual(mcp?.toolIcon, mcp?.toolSource?.icon);
      }
      assert.isTrue(
        items.some(
          (i) =>
            i.threadId === task?.childThreadId &&
            i.type === "user_message" &&
            i.text === task.prompt,
        ),
      );
      assert.isTrue(
        items.some(
          (i) =>
            i.threadId === task?.childThreadId &&
            i.type === "dynamic_tool" &&
            i.status === "completed" &&
            i.output === "probe-workspace",
        ),
      );
      const childAnswers = items.filter(
        (i) => i.threadId === task?.childThreadId && i.type === "assistant_message",
      );
      assert.equal(new Set(childAnswers.map((i) => i.ordinal)).size, 2);
      assert.deepEqual(
        childAnswers.flatMap((i) =>
          i.type === "assistant_message" && i.text !== "Checking the code." ? [i.text] : [],
        ),
        ["O", "ONE"],
      );
      const parentTools = items.filter(
        (i) => i.threadId === acp.threadId && i.type === "dynamic_tool",
      );
      assert.equal(parentTools.length, 2);
      assert.equal(parentTools[0]?.title, "Parent tool finished");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("routes interleaved Copilot subagent output into subagent threads", () =>
    Effect.gen(function* () {
      const routing = makeCopilotSubagentRouting();
      const acp = yield* openAcpHarness({
        flavor: {
          registerExtensions: routing.registerExtensions,
          normalizeSessionUpdate: routing.normalizeSessionUpdate,
          extractSubagentUpdate: extractCopilotSubagentUpdate,
        },
        runtime: {
          onPrompt: Effect.fn("copilot.onPrompt")(function* (_p, _o, ctrl) {
            const raw = (type: string, data: object, agentId?: string) =>
              ctrl.emitExtNotification("github.com/copilot/sessionEvent", {
                sessionId: SESSION_ID,
                type,
                data,
                ...(agentId ? { agentId } : {}),
              });
            const chunk = (text: string, task?: string) =>
              raw("assistant.message_delta", {
                deltaContent: text,
                ...(task ? { parentToolCallId: task } : {}),
              }).pipe(Effect.andThen(ctrl.emitSessionUpdate(u.msg(text))));
            const agentChunk = (text: string, agentId: string) =>
              raw("assistant.message_delta", { deltaContent: text }, agentId).pipe(
                Effect.andThen(
                  ctrl.emitSessionUpdate(
                    u.msg(text, undefined, { "github.com/copilot": { agentId } }),
                  ),
                ),
              );
            const launch = (id: string, description: string, mode: string) =>
              ctrl.emitSessionUpdate(
                u.tc(id, description, "other", "pending", {
                  rawInput: { description, prompt: `${description}.`, agent_type: "explore", mode },
                }),
              );
            const copilotTool = (
              id: string,
              title: string,
              kind: EffectAcpSchema.ToolKind,
              status: EffectAcpSchema.ToolCallStatus,
              path: string,
              agentId: string,
            ) =>
              ctrl.emitSessionUpdate(
                u.tc(id, title, kind, status, {
                  rawInput: { path },
                  _meta: { "github.com/copilot": { agentId } },
                }),
              );
            yield* raw("assistant.turn_start", {});
            yield* chunk("Launching ");
            yield* launch("task-a", "Describe a.txt", "sync");
            yield* launch("task-b", "Describe b.txt", "sync");
            yield* launch("task-bg", "List directory", "background");
            yield* raw("subagent.started", { toolCallId: "task-a" }, "agent-a");
            yield* raw("subagent.started", { toolCallId: "task-b" }, "agent-b");
            yield* raw("subagent.started", { toolCallId: "task-bg" }, "agent-bg");
            yield* ctrl.emitSessionUpdate(
              u.done("task-bg", {
                rawOutput: { content: "Agent started in background with agent_id: agent-bg." },
              }),
            );
            yield* copilotTool("view-a", "Viewing a.txt", "read", "completed", "a.txt", "agent-a");
            yield* chunk("`a.txt` says", "task-a");
            yield* agentChunk("`b.txt` has", "agent-b");
            yield* chunk(" hello.", "task-a");
            yield* chunk("a.txt", "task-bg");
            yield* agentChunk(" three lines.", "agent-b");
            for (const [task, agent, text] of [
              ["task-a", "agent-a", "`a.txt` says hello."],
              ["task-b", "agent-b", "`b.txt` has three lines."],
            ] as const) {
              yield* ctrl.emitSessionUpdate(u.done(task, { rawOutput: { content: text } }));
              yield* raw("subagent.completed", { toolCallId: task }, agent);
            }
            yield* chunk("all done.");
            yield* raw("assistant.idle", {});
            yield* copilotTool(
              "view-bg",
              "Viewing b.txt",
              "read",
              "completed",
              "b.txt",
              "agent-bg",
            );
            yield* copilotTool(
              "grep-bg",
              "Searching b.txt",
              "search",
              "in_progress",
              "b.txt",
              "agent-bg",
            );
            yield* agentChunk(" b.txt", "agent-bg");
            yield* raw("subagent.completed", { toolCallId: "task-bg" }, "agent-bg");
            return END_TURN;
          }),
        },
      });
      yield* acp.thread.startTurn("run");
      yield* acp.harness.awaitEventOf(
        "subagent.updated",
        (e) =>
          e.subagent.nativeTaskRef?.nativeId === "task-bg" && e.subagent.status === "completed",
      );
      const items = acp.items();
      const lastText = (tid: string | null | undefined) =>
        [
          ...new Map(
            items.flatMap((i) =>
              i.threadId === tid && i.type === "assistant_message" ? [[i.id, i.text] as const] : [],
            ),
          ).values(),
        ].join("");
      assert.equal(lastText(acp.threadId), "Launching all done.");
      assert.isNotEmpty(acp.eventsOf("turn.terminal"));
      const tasks = new Map(
        acp
          .eventsOf("subagent.updated")
          .map((e) => [e.subagent.nativeTaskRef?.nativeId, e.subagent] as const),
      );
      assert.deepEqual(
        Object.fromEntries(
          [...tasks].map(([id, t]) => [id, [t.status, lastText(t.childThreadId)]]),
        ),
        {
          "task-a": ["completed", "`a.txt` says hello."],
          "task-b": ["completed", "`b.txt` has three lines."],
          "task-bg": ["completed", "a.txt b.txt"],
        },
      );
      for (const [task, title] of [
        ["task-a", "Read a.txt"],
        ["task-bg", "Read b.txt"],
      ] as const) {
        assert.isTrue(
          items.some(
            (i) =>
              i.threadId === tasks.get(task)?.childThreadId &&
              i.type === "dynamic_tool" &&
              i.title === title,
          ),
        );
      }
      assert.equal(
        items.findLast(
          (i) =>
            i.threadId === tasks.get("task-bg")?.childThreadId &&
            i.type === "dynamic_tool" &&
            i.nativeItemRef?.nativeId?.endsWith(":tool:grep-bg") === true,
        )?.status,
        "interrupted",
      );
      assert.isFalse(items.some((i) => i.threadId === acp.threadId && i.type === "dynamic_tool"));
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("offers and withdraws an agent's text prompt suggestion while the setting is on", () =>
    Effect.gen(function* () {
      const enabled = yield* Ref.make(true);
      const acp = yield* openAcpHarness({ promptSuggestions: Ref.get(enabled) });
      const suggest = (...prompts: ReadonlyArray<ReadonlyArray<EffectAcpSchema.ContentBlock>>) =>
        acp.controller().emitSessionUpdate({
          sessionUpdate: "prompt_suggestions_update",
          suggestions: prompts.map((prompt) => ({ prompt })),
        });
      assert.deepEqual(acp.runtimeInputs[0]?.clientCapabilities?.session, {
        promptSuggestions: {},
      });
      const { turn } = yield* acp.thread.turn("Add a subtract function.");
      yield* suggest(
        [{ type: "resource_link", uri: "file:///a.ts", name: "a.ts" }],
        [{ type: "text", text: "  add tests for subtract\n" }],
      );
      assert.deepEqual(yield* acp.harness.awaitEventOf("prompt_suggestion.updated"), {
        type: "prompt_suggestion.updated",
        driver: ACP_TEST_DRIVER,
        threadId: acp.threadId,
        runId: turn.runId,
        text: "add tests for subtract",
      });
      yield* suggest([]);
      yield* Ref.set(enabled, false);
      yield* suggest([{ type: "text", text: "run the tests" }]);
      // The next turn's terminal drains the suggestions queued before it.
      yield* acp.thread.turn("Run the tests.");
      assert.deepEqual(
        acp.eventsOf("prompt_suggestion.updated").map((event) => event.text),
        ["add tests for subtract", ""],
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("advertises ACP session notices and shows them as system notices", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("acp-test-notice");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: { VIBECODINGER_ACP_EMIT_NOTICE: "1" },
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-notice");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-notice"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime.startTurn(
        makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 1 }),
      );
      const items = Array.from(
        yield* runtime.events.pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runCollect,
        ),
      ).flatMap((event) => (event.type === "turn_item.updated" ? [event.turnItem] : []));

      const initialize = Array.from(yield* Queue.takeAll(protocolEvents)).find(
        (event) => event.direction === "outgoing" && rawProtocolMethod(event) === "initialize",
      );
      assert.deepEqual(
        initialize === undefined
          ? undefined
          : Reflect.get(
              Object(rawProtocolRequestParam(initialize, "clientCapabilities")),
              "session",
            ),
        { notices: {}, compaction: {} },
      );
=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      const title =
        "skill discovery warning: candidate was skipped because its metadata is invalid";
      const acp = yield* openAcpHarness({
        runtime: {
          onPrompt: Effect.fn("notice.onPrompt")(function* (_p, _o, ctrl) {
            const notice = (severity: string, text: string) =>
              ({ sessionUpdate: "notice", severity, title: text }) as EffectAcpSchema.SessionUpdate;
            yield* emit(
              ctrl,
              u.msg("before the notice, ", "mock-notice-message"),
              notice("info", title),
              ...["warning", "error", "_mock.custom"].map((s) => notice(s, `${s} notice`)),
              u.msg("after the notice", "mock-notice-message"),
            );
            return END_TURN;
          }),
        },
      });
      assert.equal((yield* acp.thread.turn("hello")).terminal.status, "completed");
      const items = acp.items();
      assert.deepEqual(
        items.flatMap((i) =>
          i.type === "system_notice" ? [{ message: i.message, level: i.level }] : [],
        ),
        [
          { message: title, level: "info" },
          { message: "warning notice", level: "warning" },
          { message: "error notice", level: "error" },
          { message: "_mock.custom notice", level: "info" },
        ],
      );
      assert.deepEqual(
        [
          ...new Map(
            items.flatMap((i) => (i.type === "assistant_message" ? [[i.id, i.text] as const] : [])),
          ).values(),
        ],
        ["before the notice, after the notice"],
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      name: "warns once per native session for unbridged HTTP servers while keeping gateway-bridged ones",
      advertisesHttp: false,
      acceptsHttpMcpServers: undefined,
      includeUnbridgedHttp: true,
      noticed: 2,
    },
    {
      name: "stays quiet when every HTTP server is bridged through the Labs MCP gateway",
      advertisesHttp: false,
      acceptsHttpMcpServers: undefined,
      includeUnbridgedHttp: false,
      noticed: 0,
    },
    {
      name: "stays quiet when the agent advertises http",
      advertisesHttp: true,
      acceptsHttpMcpServers: undefined,
      includeUnbridgedHttp: true,
      noticed: 0,
    },
    {
      name: "stays quiet when the flavor accepts unadvertised HTTP MCP servers",
      advertisesHttp: false,
      acceptsHttpMcpServers: true,
      includeUnbridgedHttp: true,
      noticed: 0,
    },
  ] as const)(
    "skipped HTTP MCP notice $name",
    ({ advertisesHttp, acceptsHttpMcpServers, includeUnbridgedHttp, noticed }) =>
      Effect.gen(function* () {
        const instanceId = ProviderInstanceId.make("acp-test-skipped-mcp");
        const threadId = ThreadId.make("thread-acp-skipped-mcp");
        const endpoint = "http://127.0.0.1:43123/mcp";
        const http = (name: string, url = `https://${name}.example/mcp`) => ({
          name,
          transport: { type: "http" as const, url, headers: [] },
        });
        yield* setMcpSession({
          id: "skipped-mcp",
          threadId,
          instanceId,
          endpoint,
          tools: {
            servers: [
              ...(includeUnbridgedHttp ? [http("linear")] : []),
              {
                name: "local",
                transport: { type: "stdio" as const, command: "/bin/true", args: [], env: [] },
              },
              http("notes", `${endpoint}/up/notes`),
              ...(includeUnbridgedHttp ? [http("sentry")] : []),
            ],
            disabledSkills: [],
            fingerprint: "skipped-mcp",
          },
        });
        let sessionCounter = 0;
        const init = acpInit({
          agentCapabilities: {
            loadSession: true,
            ...(advertisesHttp ? { mcpCapabilities: { http: true } } : {}),
          },
        });
        const acp = yield* openAcpHarness({
          instanceId,
          threadId,
          runtime: () => ({
            sessionId: `mock-skipped-mcp-session-${++sessionCounter}`,
            initializeResult: init,
            ...(acceptsHttpMcpServers === undefined ? {} : { acceptsHttpMcpServers }),
            onNewSession: () =>
              Effect.succeed(
                acpStartResult(`mock-skipped-mcp-session-${++sessionCounter}`, {
                  initializeResult: init,
                  ...(acceptsHttpMcpServers === undefined ? {} : { acceptsHttpMcpServers }),
                }),
              ),
          }),
        });
        yield* acp.thread.turn("turn 1");
        yield* acp.thread.turn("turn 2");
        const freshThread = yield* acp.harness.session.ensureThread({
          threadId,
          modelSelection: acp.modelSelection,
          runtimePolicy: acp.runtimePolicy,
          existingProviderThread: { ...acp.thread.currentProviderThread(), nativeThreadRef: null },
          forceNewNativeThread: true,
        });
        yield* acp.harness.session.startTurn(yield* acp.turnInputFor(freshThread, "turn 3", 3));
        yield* acp.harness.awaitEventOf("turn.terminal", (e) => e.runOrdinal === 3);

        assert.deepEqual(
          (acp.controller().attachedInput().mcpServers ?? []).map((s) => s.name),
          includeUnbridgedHttp
            ? ["t3-code", "linear", "local", "sentry", "notes"]
            : ["t3-code", "local", "notes"],
        );
        assert.deepEqual(
          acp
            .items()
            .flatMap((i) =>
              i.type === "system_notice" ? [{ message: i.message, level: i.level }] : [],
            ),
          Array.from({ length: noticed }, () => ({
            message:
              "MCP servers skipped: linear, sentry\n\nThis agent does not accept MCP servers that connect over HTTP, so T3 Code left them out of this session. Local command servers and signed-in servers routed through the Labs MCP gateway still work.",
            level: "warning" as const,
          })),
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("projects ACP v2 fidelity updates and terminalizes empty successful Bash tools", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let sessionUpdateHandler: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
      const instanceId = ProviderInstanceId.make("acp-test-v2-fidelity");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_V2_FIDELITY: "1" },
            wrapRuntime: (runtime) => ({
              ...runtime,
              handleSessionUpdate: (handler) =>
                Effect.sync(() => {
                  sessionUpdateHandler = handler;
                }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
            }),
=======
      const readCases = [
        [
          "structured-read",
          {
            title: "Read `src/env.ts`",
            rawInput: { path: "src/env.ts" },
            locations: [{ path: "src/env.ts" }],
          },
          { title: "Read src/env.ts", input: { path: "src/env.ts" }, viewedImagePath: undefined },
        ],
        [
          "structured-image-read",
          {
            title: "Read `mockup.png`",
            rawInput: { file_path: "/workspace/mockup.png", start_line: 0, end_line: 799 },
            rawOutput: "View mockup.png",
          },
          {
            title: "Read /workspace/mockup.png",
            input: { file_path: "/workspace/mockup.png", start_line: 0, end_line: 799 },
            viewedImagePath: "/workspace/mockup.png",
          },
        ],
        [
          "structured-padded-read",
          { title: "Read `report.txt `", rawInput: { file_path: "/workspace/report.txt " } },
          {
            title: "Read /workspace/report.txt",
            input: { file_path: "/workspace/report.txt " },
            viewedImagePath: undefined,
          },
        ],
        [
          "structured-padded-location-read",
          { title: "Read `report.txt `", locations: [{ path: "/workspace/report.txt " }] },
          {
            title: "Read /workspace/report.txt",
            input: { path: "/workspace/report.txt " },
            viewedImagePath: undefined,
          },
        ],
      ] as const;
      const searchCases = [
        [
          "structured-search",
          { rawInput: { query: "TODO", path: "apps/web" } },
          { pattern: "TODO", results: [{ fileName: "apps/web" }] },
        ],
        [
          "structured-search-explicit-location",
          {
            rawInput: { query: "  README.md  " },
            locations: [{ path: "README.md" }],
            rawOutput: "# Title",
          },
          { pattern: "README.md", results: [{ fileName: "README.md", preview: "# Title" }] },
        ],
        [
          "structured-search-query-only",
          { rawInput: { query: "TODO" }, rawOutput: "src/a.ts: TODO" },
          { pattern: "TODO", results: [{ fileName: "TODO", preview: "src/a.ts: TODO" }] },
        ],
        [
          "structured-search-grep-output",
          {
            rawInput: { pattern: "needle", path: "src" },
            rawOutput: "src/a.ts:3:const needle = 1;\nsrc/b.ts:9:needle();",
          },
          {
            pattern: "needle",
            results: [
              { fileName: "src/a.ts", line: 3, preview: "const needle = 1;" },
              { fileName: "src/b.ts", line: 9, preview: "needle();" },
            ],
          },
        ],
        [
          "structured-search-single-file",
          {
            rawInput: { pattern: "name", path: "package.json" },
            rawOutput: '2:  "name": "t3",\n3:  "version": "0.0.0",\n',
          },
          {
            pattern: "name",
            results: [
              { fileName: "package.json", line: 2, preview: '  "name": "t3",' },
              { fileName: "package.json", line: 3, preview: '  "version": "0.0.0",' },
            ],
          },
        ],
        [
          "structured-search-query-no-output",
          { rawInput: { query: "FIXME" } },
          { pattern: "FIXME", results: undefined },
        ],
      ] as const;
      const acp = yield* openAcpHarness({
        runtime: {
          onPrompt: Effect.fn("v2Fidelity.onPrompt")(function* (_p, _o, ctrl) {
            yield* ctrl.emitSessionUpdate(
              u.term("standalone-terminal", {
                command: "printf child",
                output: { data: Buffer.from("child").toString("base64") },
              }),
              `${SESSION_ID}-child`,
            );
            const emptyBash = u.tcu("tool-call-empty-success-1", {
              title: "Terminal",
              kind: "execute",
              status: "in_progress",
              rawInput: { command: "true" },
              rawOutput: { exit_code: 0 },
            });
            yield* emit(
              ctrl,
              u.user("stale user text", "user-1"),
              { sessionUpdate: "user_message", messageId: "user-1", content: null },
              u.thought("stale thought", "thought-1"),
              u.msg("interleaved answer", "assistant-1"),
              u.msgAuth("assistant-1", "authoritative answer"),
              u.msgAuth("assistant-1"),
              {
                sessionUpdate: "agent_thought",
                messageId: "thought-1",
                content: [{ type: "text", text: "final thought" }],
              },
              {
                sessionUpdate: "plan_update",
                plan: { type: "markdown", planId: "plan-a", content: "# Plan A" },
              },
              u.plan("plan-b", [{ content: "Ship B", priority: "high", status: "in_progress" }]),
              u.plan("plan-c", [
                { content: "Write the fix", priority: "high", status: "completed" },
                { content: "Try another approach", priority: "low", status: "cancelled" },
                { content: "Add a test", priority: "medium", status: "completed" },
              ]),
              { sessionUpdate: "plan_removed", planId: "plan-a" },
              u.term("standalone-terminal", { command: "printf proof", cwd: process.cwd() }),
              u.termChunk("standalone-terminal", "proof"),
              u.term("standalone-terminal", { exitStatus: { exitCode: 0 } }),
              u.state("requires_action"),
              u.state("running"),
              u.done("structured-diff", {
                title: "Edit files",
                kind: "edit",
                content: [
                  {
                    type: "diff",
                    changes: [
                      {
                        operation: "move",
                        oldPath: "/workspace/old.ts",
                        path: "/workspace/new.ts",
                        fileType: "text",
                        mimeType: "text/typescript",
                      },
                    ],
                    patch: {
                      format: "git_patch",
                      text: "diff --git a/old.ts b/new.ts\nrename from old.ts\nrename to new.ts\n",
                    },
                  },
                ],
              }),
              ...readCases.map(([id, fields]) => u.done(id, { kind: "read", ...fields })),
              ...searchCases.map(([id, fields]) =>
                u.done(id, { title: "Grep", kind: "search", ...fields }),
              ),
              u.tcu("grok-x-search", {
                title: "X search:",
                kind: "search",
                status: "in_progress",
                rawInput: { variant: "XSearch", backend: true },
              }),
              u.done("grok-x-search", {
                title: "X search:",
                rawOutput: {
                  call_id: "xs_call-1",
                  input: '{"query":"conversation_id:42","limit":"10","mode":"Latest"}',
                  name: "x_keyword_search",
                  id: "grok-x-search",
                },
              }),
              u.done("grok-web-search", {
                title: "Web search:",
                kind: "search",
                rawInput: { variant: "WebSearch", backend: true },
                rawOutput: {
                  action: {
                    type: "search",
                    query: "t3 code",
                    sources: [
                      { type: "url", url: "https://t3.codes" },
                      { type: "url", url: "https://t3.codes" },
                      { type: "url", url: "https://github.com/pingdotgg/t3code" },
                    ],
                  },
                  id: "grok-web-search",
                  status: "completed",
                },
              }),
              u.done("grok-web-fetch", {
                title: "Fetch: https://t3.codes",
                kind: "fetch",
                rawInput: { variant: "WebFetch", url: "https://t3.codes" },
                rawOutput: {
                  type: "WebFetch",
                  Content: { url: "https://t3.codes", content: "T3 Code page" },
                },
                content: [{ type: "content", content: { type: "text", text: "T3 Code page" } }],
              }),
              u.done("antigravity-shell", {
                title: "run_command",
                kind: "execute",
                rawInput: { command: "cat probe.txt" },
                rawOutput: { commandLine: "cat probe.txt", exitCode: 0, combinedOutput: "after\n" },
              }),
              u.done("antigravity-web-search", {
                title: "Web search",
                kind: "search",
                rawInput: { query: "  top story on Hacker News today  " },
                rawOutput:
                  "Sources:\n<https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGYNzfz>.",
              }),
              u.done("antigravity-run-search-web", {
                title: "Running search_web",
                kind: "search",
                rawInput: { query: "top story on Hacker News today" },
              }),
              u.tcu("antigravity-web-search-streamed", {
                title: "Web search",
                kind: "search",
                status: "in_progress",
                rawInput: { query: "streamed citations" },
                rawOutput: "Sources: https://example.com/streamed_(detail)",
              }),
              u.tcc("antigravity-web-search-streamed", " (updated)"),
              u.done("antigravity-web-search-streamed"),
              u.compact("compact-1", "in_progress"),
              {
                sessionUpdate: "compaction_summary_chunk",
                compactionId: "compact-1",
                content: { type: "text", text: "Retained decisions." },
              },
              u.compact("compact-1", "completed", {
                summary: [{ type: "text", text: "Retained decisions." }],
              }),
              emptyBash,
              emptyBash,
            );
            return END_TURN;
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
      yield* acp.thread.turn("fidelity");
      const plans = acp.eventsOf("plan.updated").map((e) => e.plan);
      const planA = plans.filter((p) => p.kind === "proposed_plan");
      const planB = plans.find((p) => p.kind === "todo_list");
      assert.equal(planA.length, 2);
      assert.equal(planA[0]?.id, planA[1]?.id);
      assert.equal(planA[1]?.status, "superseded");
      assert.isDefined(planB);
      assert.notEqual(planA[0]?.id, planB?.id);
      const planC = plans.find(
        (p) => p.kind === "todo_list" && p.steps.some((s) => s.text === "Write the fix"),
      );
      assert.ok(planC?.kind === "todo_list");
      assert.deepEqual(
        planC.steps.map((s) => [s.id, s.text, s.status]),
        [
          ["acp-step-1", "Write the fix", "completed"],
          ["acp-step-3", "Add a test", "completed"],
        ],
      );
      assert.equal(planC.status, "completed");

      const items = acp.items();
      assert.isFalse(items.some((i) => i.type === "user_message" && i.text === "stale user text"));
      assert.isTrue(items.some((i) => i.type === "user_message" && i.text.length === 0));
      assert.equal(
        items.filter((i) => i.type === "assistant_message").at(-1)?.text,
        "authoritative answer",
      );
      assert.isTrue(items.some((i) => i.type === "reasoning" && i.text === "final thought"));
      const cmds = items.flatMap((i) =>
        i.type === "command_execution" ? [[i.input, i.output]] : [],
      );
      assert.deepInclude(cmds, ["printf proof", "proof"]);
      assert.deepInclude(cmds, ["cat probe.txt", "after\n"]);
      assert.isTrue(items.some((i) => i.title === "Action required" && i.status === "waiting"));
      assert.isTrue(
        items.some(
          (i) =>
            i.type === "file_change" &&
            i.changes?.[0]?.operation === "move" &&
            i.changes[0]?.oldPath === "/workspace/old.ts",
        ),
      );

      for (const [id, , expected] of readCases) {
        const i = items.findLast(
          (c) =>
            c.type === "dynamic_tool" &&
            c.toolName === "Read" &&
            c.nativeItemRef?.nativeId?.endsWith(id),
        );
        assert.deepEqual(
          i?.type === "dynamic_tool"
            ? { title: i.title, input: i.input, viewedImagePath: i.viewedImagePath }
            : null,
          expected,
          id,
        );
      }
      assert.equal(items.find((i) => i.type === "file_search")?.title, "Searched TODO in web");
      for (const [id, , expected] of searchCases) {
        const i = items.find(
          (c) => c.type === "file_search" && c.nativeItemRef?.nativeId?.endsWith(id),
        );
        assert.deepEqual(
          i?.type === "file_search" ? { pattern: i.pattern, results: i.results } : null,
          expected,
          id,
        );
      }
      for (const [id, status, title, patterns, results] of [
        ["grok-x-search", "running", "X search", undefined, undefined],
        [
          "grok-x-search",
          "completed",
          "X search: conversation_id:42",
          ["conversation_id:42"],
          undefined,
        ],
        [
          "grok-web-search",
          "completed",
          "Web search: t3 code",
          ["t3 code"],
          [{ url: "https://t3.codes" }, { url: "https://github.com/pingdotgg/t3code" }],
        ],
        [
          "antigravity-web-search",
          "completed",
          "Web search: top story on Hacker News today",
          ["top story on Hacker News today"],
          [{ url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGYNzfz" }],
        ],
        [
          "antigravity-run-search-web",
          "completed",
          "Web search: top story on Hacker News today",
          ["top story on Hacker News today"],
          undefined,
        ],
        [
          "antigravity-web-search-streamed",
          "completed",
          "Web search: streamed citations",
          ["streamed citations"],
          [{ url: "https://example.com/streamed_(detail)" }],
        ],
      ] as const) {
        const i = items.findLast(
          (c) =>
            c.type === "web_search" &&
            c.status === status &&
            c.nativeItemRef?.nativeId?.endsWith(id),
        );
        assert.deepEqual(
          i?.type === "web_search" ? [i.title, i.patterns, i.results] : null,
          [title, patterns, results],
          `${id}:${status}`,
        );
      }
      const fetchItem = items.findLast(
        (c) => c.type === "web_search" && c.nativeItemRef?.nativeId?.endsWith("grok-web-fetch"),
      );
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const fileSearch = (nativeId: string) => {
        const item = items.find(
          (candidate) =>
            candidate.type === "file_search" &&
            candidate.nativeItemRef?.nativeId?.endsWith(nativeId) === true,
        );
        return item?.type === "file_search"
          ? { pattern: item.pattern, results: item.results }
          : null;
      };
      assert.deepEqual(fileSearch("structured-search-explicit-location"), {
        pattern: "README.md",
        results: [{ fileName: "README.md", preview: "# Title" }],
      });
      assert.deepEqual(fileSearch("structured-search-query-only"), {
        pattern: "TODO",
        results: [{ fileName: "TODO", preview: "src/a.ts: TODO" }],
      });
      assert.deepEqual(fileSearch("structured-search-grep-output"), {
        pattern: "needle",
        results: [
          { fileName: "src/a.ts", line: 3, preview: "const needle = 1;" },
          { fileName: "src/b.ts", line: 9, preview: "needle();" },
        ],
      });
      assert.deepEqual(fileSearch("structured-search-query-no-output"), {
        pattern: "FIXME",
        results: undefined,
      });
      const webItem = (nativeId: string, status: string) => {
        const item = items.findLast(
          (candidate) =>
            candidate.type === "web_search" &&
            candidate.status === status &&
            candidate.nativeItemRef?.nativeId?.endsWith(nativeId) === true,
        );
        return item?.type === "web_search"
          ? { title: item.title, patterns: item.patterns, results: item.results }
          : null;
      };
      assert.deepEqual(webItem("grok-x-search", "running"), {
        title: "X search",
        patterns: undefined,
        results: undefined,
      });
      assert.deepEqual(webItem("grok-x-search", "completed"), {
        title: "X search: conversation_id:42",
        patterns: ["conversation_id:42"],
        results: undefined,
      });
      assert.deepEqual(webItem("grok-web-search", "completed"), {
        title: "Web search: t3 code",
        patterns: ["t3 code"],
        results: [{ url: "https://example.test" }, { url: "https://github.com/pingdotgg/t3code" }],
      });
      assert.deepEqual(webItem("antigravity-web-search", "completed"), {
        title: "Web search: top story on Hacker News today",
        patterns: ["top story on Hacker News today"],
        results: [
          {
            url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGYNzfz",
          },
        ],
      });
      assert.deepEqual(webItem("antigravity-run-search-web", "completed"), {
        title: "Web search: top story on Hacker News today",
        patterns: ["top story on Hacker News today"],
        results: undefined,
      });
      assert.deepEqual(webItem("antigravity-web-search-streamed", "completed"), {
        title: "Web search: streamed citations",
        patterns: ["streamed citations"],
        results: [{ url: "https://example.com/streamed_(detail)" }],
      });
      assert.deepEqual(webItem("grok-web-fetch", "completed")?.results, [
        { url: "https://example.test", snippet: "VibeCodinger page" },
=======
      assert.deepEqual(fetchItem?.type === "web_search" ? fetchItem.results : null, [
        { url: "https://t3.codes", snippet: "T3 Code page" },
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      ]);

      const completedCompaction = items.find(
        (i) =>
          i.type === "compaction" &&
          i.status === "completed" &&
          i.summary === "Retained decisions.",
      );
      assert.isDefined(completedCompaction);
      assert.notProperty(completedCompaction!, "afterTokenCount");

      // Empty successful foreground Bash tool terminalizes on turn end without leaking mid-stream exitCode.
      const bashUpdates = items.filter(
        (i) => i.nativeItemRef?.nativeId === "tool-call-empty-success-1",
      );
      assert.deepEqual(
        bashUpdates.map((i) => i.status),
        ["running", "completed"],
      );
      assert.deepEqual(bashUpdates[1]?.startedAt, bashUpdates[0]?.startedAt);
      assert.isNotNull(bashUpdates[1]?.completedAt);
      if (
        bashUpdates[0]?.type === "command_execution" &&
        bashUpdates[1]?.type === "command_execution"
      ) {
        assert.isUndefined(bashUpdates[0].exitCode);
        assert.deepEqual(
          [bashUpdates[1].input, bashUpdates[1].output, bashUpdates[1].exitCode],
          ["true", undefined, 0],
        );
      }

      yield* emit(
        acp.controller(),
        u.msgAuth("late-authoritative-message", "late authoritative text"),
        u.msgAuth("late-authoritative-message"),
      );
      assert.isTrue(
        (yield* acp.harness.session.readThreadSnapshot({
          providerThread: acp.thread.currentProviderThread(),
        })).messages.some((m) => m.text === "late authoritative text"),
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("projects only the tail of long ACP terminal output", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const mockAgentPath = yield* bundledMockAgentPath;
      const instanceId = ProviderInstanceId.make("acp-test-long-terminal");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_TERMINAL_OUTPUT_BYTES: String(1024 * 1024) },
=======
      const totalBytes = 1024 * 1024;
      const acp = yield* openAcpHarness({
        runtime: {
          onPrompt: Effect.fn("longTerm.onPrompt")(function* (_p, _o, ctrl) {
            yield* ctrl.emitSessionUpdate(u.term("long-output", { command: "print long output" }));
            for (let line = 0; line * 64 < totalBytes; line += 64) {
              let chunk = "";
              for (let i = line + 1; i <= line + 64; i++)
                chunk += `${String(i).padStart(8, "0")} ${"x".repeat(54)}\n`;
              yield* ctrl.emitSessionUpdate({
                sessionUpdate: "terminal_output_chunk",
                terminalId: "long-output",
                data: Buffer.from(chunk)
                  .subarray(0, totalBytes - line * 64)
                  .toString("base64"),
              });
            }
            yield* ctrl.emitSessionUpdate(u.term("long-output", { exitStatus: { exitCode: 0 } }));
            return END_TURN;
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
      yield* acp.thread.turn("run");
      const outputs = acp
        .items()
        .flatMap((i) => (i.type === "command_execution" ? [i.output ?? ""] : []));
      const full = Array.from(
        { length: totalBytes / 64 },
        (_, i) => `${String(i + 1).padStart(8, "0")} ${"x".repeat(54)}\n`,
      ).join("");
      assert.isAtLeast(outputs.length, 2);
      assert.isAtMost(Math.max(...outputs.map((o) => o.length)), 320 * 1024);
      assert.equal(outputs.at(-1), full.slice(-320 * 1024));
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("loads the persisted ACP session during startup and reports restart support", () =>
    Effect.gen(function* () {
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      let startCalls = 0;
      let resumeCalls = 0;
      const acp = yield* openAcpHarness({
        initialNativeThreadId: "persisted-session",
        runtime: {
          sessionId: "persisted-session",
          onStart: Effect.fn("eagerResume.onStart")(function* (ctrl) {
            startCalls += 1;
            const target = ctrl.attachedInput().resumeSessionId ?? "fresh";
            if (ctrl.attachedInput().resumeSessionId) resumeCalls += 1;
            yield* ctrl.emitSessionUpdate(u.user("replay"), target, { isReplay: true });
            return acpStartResult(target);
          }),
          onResumeSession: (id) => {
            resumeCalls += 1;
            return Effect.succeed(acpStartResult(id));
          },
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          selfInvocation,
        });
        const threadId = ThreadId.make("thread-acp-eager-resume");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-eager-resume"),
          modelSelection,
          runtimePolicy,
          initialNativeThreadId: "persisted-session",
        });
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });

        assert.equal(providerThread.nativeThreadRef?.nativeId, "persisted-session");
        assert.isNull(providerThread.nativeMetadata);
        const startupMethods = yield* pollProtocolMethods(protocolEvents);
        assert.include(startupMethods, "session/resume");
        assert.notInclude(startupMethods, "session/new");
        const loaded = yield* runtime.readThreadSnapshot({ providerThread });
        assert.deepEqual(
          loaded.messages.map((message) => `${message.role}:${message.text}`),
          ["user:replay"],
        );

        yield* runtime.resumeThread({ providerThread, modelSelection, runtimePolicy });
        assert.notInclude(yield* pollProtocolMethods(protocolEvents), "session/resume");
        const now = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now,
            ordinal: 1,
          }),
        );
        const terminal = Array.from(
          yield* runtime.events.pipe(
            Stream.takeUntil((event) => event.type === "turn.terminal"),
            Stream.runCollect,
          ),
        ).find((event) => event.type === "turn.terminal");
        assert.equal(
          terminal?.providerTurnId,
          idAllocator.derive.providerTurn({
            driver: ACP_TEST_DRIVER,
            nativeTurnId: "persisted-session:turn:1",
          }),
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.live("enables model switching when session/load answers with a model after replay idle", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const path = yield* Path.Path;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* path.fromFileUrl(
        new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
      );
      const lateConfigOptions = yield* Deferred.make<void>();
      let acpRuntime: AcpSessionRuntime.AcpSessionRuntime["Service"] | undefined;
      const publishedConfigurations: Array<ReadonlyArray<EffectAcpSchema.SessionConfigOption>> = [];
      const instanceId = ProviderInstanceId.make("acp-test-late-session-load");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          onSessionConfigurationUpdate: (configOptions) =>
            Effect.sync(() => {
              publishedConfigurations.push(configOptions);
            }),
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: {
              VIBECODINGER_ACP_DELAY_LOAD_SESSION_AFTER_REPLAY: "1",
              VIBECODINGER_ACP_LOAD_SESSION_DELAY_MS: "500",
            },
            sessionLoadReplayIdleGap: "100 millis",
            wrapRuntime: (runtime) => {
              acpRuntime = runtime;
              return {
                ...runtime,
                getEvents: () =>
                  runtime
                    .getEvents()
                    .pipe(
                      Stream.tap((event) =>
                        event._tag === "ConfigOptionsUpdated"
                          ? Deferred.succeed(lateConfigOptions, undefined)
                          : Effect.void,
                      ),
                    ),
              };
            },
          }),
=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        },
      });
      assert.isTrue(acp.harness.session.canResumeAfterRestart);
      assert.equal(
        acp.thread.currentProviderThread().nativeThreadRef?.nativeId,
        "persisted-session",
      );
      assert.isNull(acp.thread.currentProviderThread().nativeMetadata);
      assert.equal(startCalls, 1);
      assert.equal(resumeCalls, 1);
      const loaded = yield* acp.harness.session.readThreadSnapshot({
        providerThread: acp.thread.currentProviderThread(),
      });
      assert.deepEqual(
        loaded.messages.map((m) => `${m.role}:${m.text}`),
        ["user:replay"],
      );

      yield* acp.harness.session.resumeThread({
        providerThread: acp.thread.currentProviderThread(),
        modelSelection: acp.modelSelection,
        runtimePolicy: acp.runtimePolicy,
      });
      assert.equal(resumeCalls, 1);
      const { terminal } = yield* acp.thread.turn("hello");
      assert.equal(
        terminal.providerTurnId,
        idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: "persisted-session:turn:1",
        }),
      );

      const nonResumable = yield* openAcpHarness({
        instanceId: ProviderInstanceId.make("acp-no-resume"),
        threadId: ThreadId.make("thread-acp-no-resume"),
        initialNativeThreadId: "persisted-session",
        runtime: {
          sessionId: "fresh-session",
          initializeResult: acpInit({ agentCapabilities: { loadSession: false } }),
        },
      });
      assert.isFalse(nonResumable.harness.session.canResumeAfterRestart);
      assert.equal(
        nonResumable.thread.currentProviderThread().nativeThreadRef?.nativeId,
        "fresh-session",
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("applies the thread's model after a late session/load that lands during open", () =>
    Effect.gen(function* () {
      const adoptionHandled = yield* Deferred.make<void>();
      const adopted = yield* Deferred.make<void>();
      const published: Array<ReadonlyArray<EffectAcpSchema.SessionConfigOption>> = [];
      let publications = 0;
      const instanceId = ProviderInstanceId.make("acp-test-late-load");
      const acp = yield* openAcpHarness({
        instanceId,
        modelSelection: { instanceId, model: "composer-2" },
        initialNativeThreadId: SESSION_ID,
        ensureThread: false,
        flavor: {
          onSessionEvent: (event) =>
            event._tag === "SessionSetupAdopted"
              ? Deferred.succeed(adoptionHandled, undefined).pipe(Effect.asVoid)
              : Effect.void,
          onSessionConfigurationUpdate: (configOptions) =>
            (publications++ === 0 ? Deferred.await(adoptionHandled) : Effect.void).pipe(
              Effect.andThen(Effect.sync(() => published.push(configOptions))),
              Effect.andThen(
                configOptions.some((o) => o.category === "model")
                  ? Deferred.succeed(adopted, undefined)
                  : Effect.void,
              ),
            ),
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: {
              VIBECODINGER_ACP_DELAY_LOAD_SESSION_AFTER_REPLAY: "1",
              VIBECODINGER_ACP_LOAD_SESSION_DELAY_MS: "500",
            },
            sessionLoadReplayIdleGap: "100 millis",
            wrapRuntime: (runtime) => {
              acpRuntime = runtime;
              return runtime;
            },
=======
        },
        runtime: {
          configOptions: [],
          onStart: Effect.fn("lateLoad.onStart")(function* (ctrl) {
            yield* Effect.yieldNow.pipe(
              Effect.andThen(
                ctrl.emit({
                  _tag: "SessionSetupAdopted",
                  result: acpStartResult(SESSION_ID, { configOptions: DEFAULT_CONFIG_OPTIONS() }),
                }),
              ),
              Effect.forkDetach,
            );
            return acpStartResult(SESSION_ID, { configOptions: [] });
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
      yield* Deferred.await(adopted);
      const thread = yield* acp.harness.ensureThread();
      const writesBefore = acp.controller().configWrites().length;
      yield* thread.turn("go");
      assert.isTrue(
        acp
          .controller()
          .configWrites()
          .slice(writesBefore)
          .some((w) => w.configId === "model" && w.value === "composer-2"),
      );
      assert.isTrue(published.at(-1)?.some((o) => o.category === "model"));
    }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  // Adoption either reaches the adapter after openSession configured the
  // provisional setup, or before it, so openSession configures the adopted one.
  it.live.each([false, true])(
    "restores the native build mode after a Plan turn that followed a late session/load (adopted before configuration: %s)",
    (adoptedBeforeConfiguration) =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const path = yield* Path.Path;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* path.fromFileUrl(
          new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
        );
        const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
        const adopted = yield* Deferred.make<void>();
        const adoptionHandled = yield* Deferred.make<void>();
        let holdFirstModeRead = adoptedBeforeConfiguration;
        let acpRuntime: AcpSessionRuntime.AcpSessionRuntime["Service"] | undefined;
        const instanceId = ProviderInstanceId.make("acp-test-late-session-load-plan");
        const threadId = ThreadId.make("thread-acp-late-session-load-plan");
        const adapter = yield* makeAcpAdapterV2({
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            onSessionEvent: (event) =>
              event._tag === "SessionSetupAdopted"
                ? Deferred.succeed(adoptionHandled, undefined).pipe(Effect.asVoid)
                : Effect.void,
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              protocolEvents,
              environment: {
                VIBECODINGER_ACP_DELAY_LOAD_SESSION_AFTER_REPLAY: "1",
                VIBECODINGER_ACP_LOAD_SESSION_DELAY_MS: "500",
              },
              sessionLoadReplayIdleGap: "100 millis",
              wrapRuntime: (runtime) => {
                acpRuntime = runtime;
                return {
                  ...runtime,
                  getModeState: Effect.suspend(() => {
                    if (!holdFirstModeRead) return runtime.getModeState;
                    holdFirstModeRead = false;
                    return Deferred.await(adoptionHandled).pipe(
                      Effect.andThen(runtime.getModeState),
                    );
                  }),
                  getEvents: () =>
                    runtime
                      .getEvents()
                      .pipe(
                        Stream.tap((event) =>
                          event._tag === "SessionSetupAdopted"
                            ? Deferred.succeed(adopted, undefined)
                            : Effect.void,
                        ),
                      ),
                };
              },
            }),
          },
          selfInvocation,
        });
        const policy = (interactionMode: "default" | "plan") =>
          ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
            runtimeMode: "full-access",
            interactionMode,
            cwd: process.cwd(),
          });
        const planPolicy = policy("plan");
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-late-load-plan"),
          modelSelection,
          runtimePolicy: planPolicy,
          initialNativeThreadId: "mock-session-1",
        });
        yield* Deferred.await(adopted).pipe(Effect.timeoutOption("5 seconds"));
        yield* acpRuntime!.drainEvents;
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy: planPolicy,
        });
        yield* Queue.clear(protocolEvents);
        const now = yield* DateTime.now;
        const runTurn = Effect.fnUntraced(function* (
          ordinal: number,
          runtimePolicy: ProviderAdapter.ProviderAdapterV2RuntimePolicy,
        ) {
          yield* runtime.startTurn(
            makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal }),
          );
          yield* runtime.events.pipe(
            Stream.takeUntil((event) => event.type === "turn.terminal"),
            Stream.runDrain,
          );
          const modeValues: Array<unknown> = [];
          while (true) {
            const event = yield* Queue.take(protocolEvents);
            if (event.direction !== "outgoing") continue;
            const request = rawProtocolRequest(event);
            if (request?.method === "session/prompt") return modeValues;
            if (request?.method === "session/set_config_option") {
              modeValues.push((request.params as { readonly value?: unknown }).value);
            }
          }
        });

        // Configured against the adopted setup, openSession already switched to Plan.
        assert.deepEqual(
          yield* runTurn(0, planPolicy),
          adoptedBeforeConfiguration ? [] : ["architect"],
        );
        assert.deepEqual(
          yield* runTurn(1, policy("default")),
          ["ask"],
          "Build must restore the mode the late session/load reported, not the provisional setup's",
        );
      }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  it.live("creates a fresh ACP identity when recovering an exhausted target", () =>
=======
  it.effect("creates a fresh ACP identity when recovering an exhausted target", () =>
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
    Effect.gen(function* () {
      let newCalls = 0;
      const nextSession = () =>
        Effect.succeed(acpStartResult(`mock-recovery-session-${++newCalls}`));
      const acp = yield* openAcpHarness({
        runtime: { onStart: nextSession, onNewSession: nextSession },
      });
      const original = acp.thread.currentProviderThread();
      yield* acp.thread.turn("turn 1");
      const replacement = yield* acp.harness.session.ensureThread({
        threadId: acp.threadId,
        modelSelection: acp.modelSelection,
        runtimePolicy: acp.runtimePolicy,
        existingProviderThread: { ...original, nativeThreadRef: null },
        forceNewNativeThread: true,
      });
      assert.notEqual(replacement.nativeThreadRef?.nativeId, original.nativeThreadRef?.nativeId);
      assert.equal(replacement.id, original.id);
      assert.equal(replacement.nativeMetadata?.itemIdentityVersion, 2);
      yield* acp.harness.session.startTurn(yield* acp.turnInputFor(replacement, "turn 2", 2));
      assert.equal(
        (yield* acp.harness.awaitEventOf("turn.terminal", (e) => e.runOrdinal === 2)).status,
        "completed",
      );
      assert.equal(newCalls, 2);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("preserves new-session fallback when an eager ACP session load is stale", () =>
    Effect.gen(function* () {
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("acp-test-stale-eager-resume");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            protocolEvents,
            environment: (runtimeOrdinal) =>
              runtimeOrdinal === 1 ? { VIBECODINGER_ACP_FAIL_LOAD_SESSION: "1" } : {},
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-stale-eager-resume");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-stale-eager-resume"),
        modelSelection,
        runtimePolicy,
        initialNativeThreadId: "stale-session",
      });
      const replacementThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const staleThread: OrchestrationV2ProviderThread = {
        ...replacementThread,
        nativeMetadata: null,
        nativeThreadRef: {
          driver: ACP_TEST_DRIVER,
          nativeId: "stale-session",
          strength: "strong",
        },
=======
      let resumeCalls = 0;
      let newCalls = 0;
      const staleErr = () => {
        resumeCalls += 1;
        return Effect.fail(
          acpRequestError({ code: -32002, message: "stale", method: "session/resume" }),
        );
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      };
      const freshSession = () => {
        newCalls += 1;
        return Effect.succeed(acpStartResult("fresh-fallback-session"));
      };
      const acp = yield* openAcpHarness({
        initialNativeThreadId: "stale-session",
        runtime: (index) => ({
          sessionId: "fresh-fallback-session",
          onStart: () => (index === 0 ? staleErr() : freshSession()),
          onNewSession: freshSession,
          onResumeSession: staleErr,
        }),
      });
      const replacement = acp.thread.currentProviderThread();
      assert.equal(resumeCalls, 1);
      assert.equal(newCalls, 1);
      const staleThread: OrchestrationV2ProviderThread = {
        ...replacement,
        nativeMetadata: null,
        nativeThreadRef: { driver: ACP_TEST_DRIVER, nativeId: "stale-session", strength: "strong" },
      };
      const resumeErr = yield* acp.harness.session
        .resumeThread({
          providerThread: staleThread,
          modelSelection: acp.modelSelection,
          runtimePolicy: acp.runtimePolicy,
        })
        .pipe(Effect.flip);
      assert.equal(resumeErr._tag, "ProviderAdapterResumeThreadError");
      assert.equal(resumeCalls, 1);
      assert.notEqual(replacement.nativeThreadRef?.nativeId, "stale-session");
      const preserved = yield* acp.harness.session.ensureThread({
        threadId: acp.threadId,
        modelSelection: acp.modelSelection,
        runtimePolicy: acp.runtimePolicy,
      });
      assert.equal(preserved.nativeMetadata?.itemIdentityVersion, 2);
      const { terminal } = yield* acp.thread.turn("hello");
      assert.equal(
        terminal.providerTurnId,
        idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(
            acp.instanceId,
            `${preserved.nativeThreadRef?.nativeId}:turn:1`,
          ),
        }),
      );
    }).pipe(Effect.provide(layerTest)),
  );

  const openInactivityHarness = Effect.fn("openInactivityHarness")(function* (
    opts: {
      readonly runtimeMode?: RuntimeMode;
      readonly watchPromptOutcome?: AcpAdapterV2Flavor["watchPromptOutcome"];
      readonly readPromptBackgroundActivity?: AcpAdapterV2Flavor["readPromptBackgroundActivity"];
      readonly unsettledReplyVerifyGrace?: Duration.Input;
      readonly followAgentWorkState?: boolean;
      readonly runtime?: OpenAcpOptions["runtime"];
    } = {},
  ) {
    const inactivityChecks = yield* Queue.unbounded<"done" | "rearm" | "retired">();
    const acp = yield* openAcpHarness({
      ...(opts.runtimeMode === undefined ? {} : { runtimeMode: opts.runtimeMode }),
      flavor: {
        promptInactivityTimeout: "15 minutes",
        ...(opts.watchPromptOutcome === undefined
          ? {}
          : { watchPromptOutcome: opts.watchPromptOutcome }),
        ...(opts.readPromptBackgroundActivity === undefined
          ? {}
          : { readPromptBackgroundActivity: opts.readPromptBackgroundActivity }),
        ...(opts.unsettledReplyVerifyGrace === undefined
          ? {}
          : {
              replyEndsWithUsageUpdate: true,
              unsettledReplyVerifyGrace: opts.unsettledReplyVerifyGrace,
            }),
        ...(opts.followAgentWorkState === true ? { followAgentWorkState: true } : {}),
      },
      testHooks: {
        onPromptInactivityCheck: (outcome) =>
          Queue.offer(inactivityChecks, outcome).pipe(Effect.asVoid),
      },
      runtime:
        opts.runtime ??
        ((index) => ({
          onPrompt: index === 0 ? () => Effect.never : () => Effect.succeed(END_TURN),
        })),
    });
    const nextTurnRejected = () =>
      acp.thread.startTurn("blocked").pipe(Effect.exit, Effect.map(Exit.isFailure));
    return { ...acp, inactivityChecks, nextTurnRejected };
  });

  it.effect("fails a prompt its agent leaves silent past the inactivity timeout", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const harness = yield* makePromptInactivityHarness({
        environment: (runtimeOrdinal) =>
          runtimeOrdinal === 1 ? { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" } : {},
      });
      const thought = (sessionId: string) => ({
        sessionId,
        update: {
          sessionUpdate: "agent_thought_chunk" as const,
          content: { type: "text" as const, text: "Still working." },
        },
      });
      yield* harness.startTurn(1);
=======
      const acp = yield* openInactivityHarness();
      const t1 = yield* acp.thread.startTurn("turn 1");
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      yield* TestClock.adjust("10 minutes");
      yield* acp.controller().emitSessionUpdate(u.thought("Still working."));
      yield* TestClock.adjust("5 minutes");
      yield* acp.controller().emitSessionUpdate(u.thought("Still working."), "foreign-session");
      yield* acp.controller().emitAvailableCommands([]);
      yield* TestClock.adjust(Duration.millis(10 * 60_000 - 1));
      assert.isTrue(yield* acp.nextTurnRejected());
      yield* TestClock.adjust("1 millis");
      const t2 = yield* acp.thread.turn("turn 2");
      const silent = yield* t1.awaitTerminal();
      assert.equal(silent.status, "failed");
      assert.include(silent.failure?.message, "15 minutes");
      assert.equal(t2.terminal.status, "completed");
      assert.equal(acp.spawnCount(), 2);
    }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect("fails a silent prompt with the failure its outcome check recorded", () =>
    Effect.gen(function* () {
      const badGateway = {
        class: "provider_error",
        message: "Bad Gateway: Failed to connect to backend API",
        code: "502 Bad Gateway",
        retryable: true,
      } as const;
      // The agent logs the upstream error and leaves session/prompt open.
      const harness = yield* makePromptInactivityHarness({
        environment: () => ({ VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" }),
        watchPromptOutcome: () =>
          Effect.succeed((_result, options) =>
            Effect.succeed(
              options?.retired === true
                ? { failure: badGateway, threadDisposition: "reusable" as const }
                : undefined,
            ),
          ),
      });
      yield* harness.startTurn(1);
      yield* TestClock.adjust("15 minutes");
      const [silent] = yield* harness.terminals(1);
      assert.equal(silent?.status, "failed");
      assert.deepEqual(silent?.failure, badGateway);
    }).pipe(Effect.provide(layerTest), Effect.scoped),
=======
  it.effect(
    "extends the prompt inactivity deadline while background activity progresses or holds the deadline, and retires once it stops or defects",
    () =>
      Effect.gen(function* () {
        let activity: AcpPromptBackgroundActivity | undefined = {
          holdsDeadline: false,
          progressTokens: ["worker-1:10:0", "worker-2:5:0"],
        };
        const acp = yield* openInactivityHarness({
          readPromptBackgroundActivity: () => Effect.sync(() => activity),
        });
        const t1 = yield* acp.thread.startTurn("turn 1");

        activity = { holdsDeadline: false, progressTokens: ["worker-1:40:1", "worker-2:5:0"] };
        yield* TestClock.adjust("15 minutes");
        assert.equal(yield* Queue.take(acp.inactivityChecks), "rearm");
        assert.isTrue(yield* acp.nextTurnRejected());

        activity = { holdsDeadline: true, progressTokens: ["worker-1:40:1", "worker-2:5:0"] };
        yield* TestClock.adjust("15 minutes");
        assert.equal(yield* Queue.take(acp.inactivityChecks), "rearm");
        assert.isTrue(yield* acp.nextTurnRejected());

        activity = { holdsDeadline: false, progressTokens: ["worker-2:5:0"] };
        yield* TestClock.adjust("15 minutes");
        assert.equal(yield* Queue.take(acp.inactivityChecks), "retired");
        const silent = yield* t1.awaitTerminal();
        assert.equal(silent.status, "failed");
        assert.include(silent.failure?.message, "15 minutes");

        for (const extra of [
          { readPromptBackgroundActivity: () => Effect.die("background probe crashed") },
          {
            watchPromptOutcome: () => Effect.succeed(() => Effect.succeed("completed" as const)),
            readPromptBackgroundActivity: () =>
              Effect.succeed({ holdsDeadline: false, progressTokens: ["worker-1:40:1"] }),
          },
        ]) {
          const sub = yield* openInactivityHarness(extra);
          const turn = yield* sub.thread.startTurn("turn 1");
          yield* TestClock.adjust("15 minutes");
          assert.equal(yield* Queue.take(sub.inactivityChecks), "retired");
          assert.equal((yield* turn.awaitTerminal()).status, "failed");
        }
      }).pipe(Effect.provide(layerTest)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  );

  it.effect.each([
    { label: "keeps a parked worker's running render alive", work: "render" },
    { label: "keeps a working worker with no open tool alive", work: "worker" },
    { label: "recycles a finished prompt with no native swarm work", work: "none" },
  ] as const)("verifying a finished silent reply $label", ({ work }) =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const harness = yield* makePromptInactivityHarness({
        environment: () => ({ VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" }),
        watchPromptOutcome: () => Effect.succeed(() => Effect.die("session log unreadable")),
=======
      let activity: AcpPromptBackgroundActivity | undefined =
        work === "render"
          ? { holdsDeadline: true, progressTokens: [] }
          : work === "worker"
            ? { holdsDeadline: false, progressTokens: ["worker:10:0"] }
            : undefined;
      const acp = yield* openInactivityHarness({
        unsettledReplyVerifyGrace: "10 seconds",
        watchPromptOutcome: () => Effect.succeed(() => Effect.succeed("completed" as const)),
        readPromptBackgroundActivity: () => Effect.sync(() => activity),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      });
      const t1 = yield* acp.thread.startTurn("turn 1");
      yield* emit(acp.controller(), u.msg("Done."), {
        sessionUpdate: "usage_update",
        used: 9000,
        size: 1048576,
      });
      if (work === "worker") activity = { holdsDeadline: false, progressTokens: ["worker:40:1"] };
      yield* TestClock.adjust("10 seconds");
      if (work === "none") {
        assert.equal((yield* t1.awaitTerminal()).status, "completed");
        return;
      }
      assert.isTrue(yield* acp.nextTurnRejected());
      yield* TestClock.adjust("15 minutes");
      assert.equal(yield* Queue.take(acp.inactivityChecks), "rearm");
      if (work === "render") activity = undefined;
      yield* TestClock.adjust("15 minutes");
      assert.equal(yield* Queue.take(acp.inactivityChecks), "retired");
      assert.equal((yield* t1.awaitTerminal()).status, work === "render" ? "completed" : "failed");
      assert.equal(acp.spawnCount(), 1);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("bounds a hung background activity read and never holds Stop behind it", () =>
    Effect.gen(function* () {
      const reads = yield* Queue.unbounded<void>();
      const hungRead = () => Queue.offer(reads, undefined).pipe(Effect.andThen(Effect.never));
      const hung = yield* openInactivityHarness({ readPromptBackgroundActivity: hungRead });
      const sending = yield* hung.thread.startTurn("turn 1").pipe(Effect.forkScoped);
      yield* Queue.take(reads);
      yield* TestClock.adjust("5 seconds");
      const t1 = yield* Fiber.join(sending);
      yield* TestClock.adjust("15 minutes");
      yield* Queue.take(reads);
      yield* TestClock.adjust("5 seconds");
      assert.equal(yield* Queue.take(hung.inactivityChecks), "retired");
      const retired = yield* t1.awaitTerminal();
      assert.equal(retired.status, "failed");
      assert.include(retired.failure?.message, "15 minutes");

      let hangChecks = false;
      const cancelled = yield* Deferred.make<void>();
      const stoppable = yield* openInactivityHarness({
        readPromptBackgroundActivity: () => (hangChecks ? hungRead() : Effect.undefined),
        runtime: {
          onCancel: () => Deferred.succeed(cancelled, undefined).pipe(Effect.asVoid),
          onPrompt: () =>
            Deferred.await(cancelled).pipe(Effect.as({ stopReason: "cancelled" as const })),
        },
      });
      const ts = yield* stoppable.thread.startTurn("turn 1");
      yield* ts.awaitStarted();
      hangChecks = true;
      yield* TestClock.adjust("15 minutes");
      yield* Queue.take(reads);
      yield* ts.interrupt();
      assert.equal((yield* ts.awaitTerminal()).status, "interrupted");
    }).pipe(Effect.provide(layerTest)),
  );

  // regression: #34160 a turn failed as silent right after the computer woke from sleep
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect.each([
    { label: "a timer due during sleep fires on wake", timerCountsSleep: true, asleep: "2 hours" },
    { label: "the host wakes before the deadline", timerCountsSleep: true, asleep: "9 minutes" },
    {
      label: "timers pause while only wall time jumps",
      timerCountsSleep: false,
      asleep: "2 hours",
    },
  ] as const)(
    "does not count host sleep as prompt inactivity when $label",
    ({ timerCountsSleep, asleep }) =>
      Effect.gen(function* () {
        const testClock = yield* TestClock.testClockWith(Effect.succeed);
        const awake = yield* Latch.make(true);
        let wallJumpMillis = 0;
        // macOS and Windows timers count sleep and fire on the first tick after wake; on Linux
        // timers pause while the wall clock jumps.
        const hostClock: TestClock.TestClock = {
          ...testClock,
          currentTimeMillisUnsafe: () => testClock.currentTimeMillisUnsafe() + wallJumpMillis,
          currentTimeMillis: Effect.sync(
            () => testClock.currentTimeMillisUnsafe() + wallJumpMillis,
          ),
          sleep: (duration) => testClock.sleep(duration).pipe(Effect.andThen(awake.await)),
        };
        yield* Effect.gen(function* () {
          const harness = yield* makePromptInactivityHarness({
            environment: (runtimeOrdinal) =>
              runtimeOrdinal === 1 ? { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" } : {},
          });
          yield* harness.startTurn(1);
          yield* TestClock.adjust("5 minutes");
          yield* harness.emitUpdate({
            sessionId: "mock-session-1",
            update: {
              sessionUpdate: "agent_thought_chunk",
              content: { type: "text", text: "Still working." },
            },
          });
          if (timerCountsSleep) {
            yield* awake.close;
            yield* TestClock.adjust(asleep);
            yield* awake.open;
          } else {
            wallJumpMillis = Duration.toMillis(asleep);
          }
          yield* TestClock.adjust(Duration.millis(15 * 60_000 - 1));
          assert.isTrue(yield* harness.nextTurnRejected(2));

          yield* TestClock.adjust("2 minutes");
          yield* harness.startTurn(2);
          const [silent, next] = yield* harness.terminals(2);
          assert.equal(silent?.status, "failed");
          assert.equal(next?.status, "completed");
        }).pipe(Effect.provideService(Clock.Clock, hostClock));
      }).pipe(Effect.provide(layerTest)),
=======
  it.effect("does not count host sleep as prompt inactivity", () =>
    Effect.gen(function* () {
      const testClock = yield* TestClock.testClockWith(Effect.succeed);
      const awake = yield* Latch.make(true);
      const hostClock: TestClock.TestClock = {
        ...testClock,
        sleep: (d) => testClock.sleep(d).pipe(Effect.andThen(awake.await)),
      };
      yield* Effect.gen(function* () {
        const acp = yield* openInactivityHarness();
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* TestClock.adjust("5 minutes");
        yield* acp.controller().emitSessionUpdate(u.thought("Still working."));
        yield* awake.close;
        yield* TestClock.adjust("2 hours");
        yield* awake.open;
        yield* TestClock.adjust(Duration.millis(15 * 60_000 - 1));
        assert.isTrue(yield* acp.nextTurnRejected());
        yield* TestClock.adjust("2 minutes");
        const t2 = yield* acp.thread.turn("turn 2");
        assert.equal((yield* t1.awaitTerminal()).status, "failed");
        assert.equal(t2.terminal.status, "completed");
      }).pipe(Effect.provideService(Clock.Clock, hostClock));
    }).pipe(Effect.provide(layerTest)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  );

  it.effect(
    "holds the inactivity timeout while a tool runs and restarts it when the tool ends",
    () =>
      Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const harness = yield* makePromptInactivityHarness({
          environment: (runtimeOrdinal) =>
            runtimeOrdinal === 1
              ? { VIBECODINGER_ACP_EMIT_TRACKED_TOOL_CALL_KIND_THEN_HANG: "execute" }
              : {},
=======
        const acp = yield* openInactivityHarness({
          runtime: (index) => ({
            onPrompt:
              index > 0
                ? () => Effect.succeed(END_TURN)
                : Effect.fn("toolHold.onPrompt")(function* (_p, _o, ctrl) {
                    yield* ctrl.emitSessionUpdate(
                      u.tc("tracked-tool-call", "Run tests", "execute", "in_progress"),
                    );
                    return yield* Effect.never;
                  }),
          }),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* acp.harness.awaitEventOf(
          "turn_item.updated",
          (e) => e.turnItem.nativeItemRef?.nativeId === "tracked-tool-call",
        );
        yield* TestClock.adjust("1 hour");
        assert.isTrue(yield* acp.nextTurnRejected());
        yield* acp.controller().emitSessionUpdate(u.done("tracked-tool-call"));
        yield* TestClock.adjust(Duration.millis(15 * 60_000 - 1));
        assert.isTrue(yield* acp.nextTurnRejected());
        yield* TestClock.adjust("1 millis");
        const t2 = yield* acp.thread.turn("turn 2");
        assert.equal((yield* t1.awaitTerminal()).status, "failed");
        assert.equal(t2.terminal.status, "completed");
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("delivers a follow-up the agent rejects while it is still processing", () =>
    Effect.gen(function* () {
      let promptCalls = 0;
      const rejected = yield* Deferred.make<void>();
      const acp = yield* openInactivityHarness({
        runtime: {
          onPrompt: () =>
            ++promptCalls === 2
              ? Deferred.succeed(rejected, undefined).pipe(
                  Effect.andThen(
                    Effect.fail(
                      EffectAcpErrors.AcpRequestError.internalError(
                        "Agent is already processing. Use steer() or followUp() to queue messages, or wait for completion.",
                      ),
                    ),
                  ),
                )
              : Effect.succeed(END_TURN),
        },
      });
      assert.equal((yield* acp.thread.turn("turn 1")).terminal.status, "completed");
      const t2 = yield* acp.thread.startTurn("turn 2");
      yield* Deferred.await(rejected);
      yield* TestClock.adjust("1 minute");
      assert.equal((yield* t2.awaitTerminal()).status, "completed");
      assert.equal(promptCalls, 3);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("holds the inactivity timeout while the agent waits on an approval", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const harness = yield* makePromptInactivityHarness({
        environment: () => ({ VIBECODINGER_ACP_EMIT_TOOL_CALLS: "1" }),
=======
      const acp = yield* openInactivityHarness({
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        runtimeMode: "approval-required",
        runtime: {
          onPrompt: Effect.fn("approvalHold.onPrompt")(function* (_p, _o, ctrl) {
            yield* ctrl.emitSessionUpdate(u.tc("tool-call-1", "Run cmd", "execute", "in_progress"));
            yield* ctrl.requestPermission({
              sessionId: SESSION_ID,
              toolCall: { toolCallId: "tool-call-1", title: "Run cmd", kind: "execute" },
              options: [{ optionId: "allow-once", name: "Allow", kind: "allow_once" }],
            });
            return END_TURN;
          }),
        },
      });
      const t1 = yield* acp.thread.startTurn("turn 1");
      const req = yield* t1.awaitRequest();
      yield* acp.controller().emitSessionUpdate(u.done("tool-call-1"));
      yield* TestClock.adjust("1 hour");
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      assert.isTrue(yield* harness.nextTurnRejected(2));

      yield* harness.runtime.respondToRuntimeRequest({
        requestId: pending.runtimeRequest.id,
        decision: "accept",
      });
      const [approved] = yield* harness.terminals(1);
      assert.equal(approved?.status, "completed");
      assert.lengthOf(harness.natives, 1);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("fails a running prompt once when its agent process exits", () =>
    Effect.gen(function* () {
      const harness = yield* makePromptInactivityHarness({
        environment: (runtimeOrdinal) =>
          runtimeOrdinal === 1
            ? { VIBECODINGER_ACP_EMIT_TOOL_CALLS: "1" }
            : runtimeOrdinal === 2
              ? { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" }
              : {},
        runtimeMode: "approval-required",
      });
      yield* harness.startTurn(1);
      // The dying agent leaves an approval unanswered.
      yield* harness.runtime.events.pipe(
        Stream.filter(
          (event) =>
            event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
        ),
        Stream.runHead,
      );
      yield* harness.natives[0]!.notify("_test/exit", {});
      const [exited] = yield* harness.terminals(1);
      assert.equal(exited?.status, "failed");

      // The replacement's silent prompt still times out.
      yield* harness.startTurn(2);
      yield* TestClock.adjust("15 minutes");
      yield* harness.startTurn(3);
      const [silent, next] = yield* harness.terminals(2);
      assert.equal(silent?.status, "failed");
      assert.notEqual(silent?.providerTurnId, exited?.providerTurnId);
      assert.equal(next?.status, "completed");
      assert.lengthOf(harness.natives, 3);
=======
      assert.isTrue(yield* acp.nextTurnRejected());
      yield* t1.respond({ requestId: req.id, decision: "accept" });
      assert.equal((yield* t1.awaitTerminal()).status, "completed");
      assert.equal(acp.spawnCount(), 1);
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
    }).pipe(Effect.provide(layerTest)),
  );

  // regression: #37368 open tool call must end as failed when agent exits or prompt RPC fails.
  it.effect.each(
    [false, true].flatMap((followAgentWorkState) => [
      { ending: "agent process exits mid-prompt", followAgentWorkState },
      { ending: "prompt returns an RPC error", followAgentWorkState },
    ]),
  )(
    "ends an open tool call when its $ending (followAgentWorkState: $followAgentWorkState)",
    ({ ending, followAgentWorkState }) =>
      Effect.gen(function* () {
        const agentExits = ending === "agent process exits mid-prompt";
        const acp = yield* openInactivityHarness({
          followAgentWorkState,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          environment: (runtimeOrdinal) =>
            runtimeOrdinal === 1
              ? {
                  VIBECODINGER_ACP_EMIT_TRACKED_TOOL_CALL_KIND_THEN_HANG: "execute",
                  ...(agentExits ? {} : { VIBECODINGER_ACP_FAIL_PROMPT: "1" }),
                }
              : {},
=======
          runtime: {
            onPrompt: Effect.fn("openToolFail.onPrompt")(function* (_p, _o, ctrl) {
              yield* ctrl.emitSessionUpdate(
                u.tcu("tracked-tool-call", {
                  title: "git status",
                  kind: "execute",
                  status: "pending",
                  rawInput: { command: "git status" },
                }),
              );
              if (agentExits) return yield* Effect.never;
              return yield* acpRequestError({ code: -32603, message: "RPC failure" });
            }),
          },
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        });
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* acp.harness.awaitEventOf(
          "turn_item.updated",
          (e) => e.turnItem.nativeItemRef?.nativeId === "tracked-tool-call",
        );
        if (agentExits) yield* acp.controller().terminate(acpTransportError("exited"));
        assert.equal((yield* t1.awaitTerminal()).status, "failed");
        assert.equal(
          acp
            .items()
            .filter((i) => i.nativeItemRef?.nativeId === "tracked-tool-call")
            .at(-1)?.status,
          "failed",
        );
      }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect("ends a running T3 MCP tool call when its session closes mid-prompt", () =>
    Effect.gen(function* () {
      const sessionScope = yield* Scope.make();
      const harness = yield* makePromptInactivityHarness({
        sessionScope,
        environment: () => ({ VIBECODINGER_ACP_EMIT_TRACKED_TOOL_CALL_KIND_THEN_HANG: "other" }),
      });
      const trackedToolStatus = (event: ProviderAdapter.ProviderAdapterV2Event) =>
        event.type === "turn_item.updated" &&
        event.turnItem.nativeItemRef?.nativeId === "tracked-tool-call"
          ? event.turnItem.status
          : undefined;
      yield* harness.startTurn(1);
      yield* harness.runtime.events.pipe(
        Stream.filter((event) => trackedToolStatus(event) !== undefined),
        Stream.runHead,
      );
      // vc_worktree_handoff releases the live session while its own tool call is open.
      yield* Scope.close(sessionScope, Exit.void);
      // The event queue outlives the session; only events emitted by the close remain.
      const after = yield* harness.runtime.events.pipe(
        Stream.filter((event) => trackedToolStatus(event) !== undefined),
        Stream.map(trackedToolStatus),
        Stream.takeUntil((status) => status !== "pending" && status !== "running"),
        Stream.runCollect,
        Effect.map((collected) => Array.from(collected)),
        Effect.timeoutOption("1 second"),
        Effect.forkChild,
      );
      yield* TestClock.adjust("1 second");
      const statuses = Option.getOrElse(yield* Fiber.join(after), () => []);
      // regression: #39410 the handoff's tool call stayed running after the session closed.
      assert.include(["completed", "failed", "interrupted", "cancelled"], statuses.at(-1));
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("does not poll the process ledger while a cgroup lease owns teardown", () =>
    Effect.gen(function* () {
      if ((yield* HostProcess.Platform) !== "linux") return;
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      // A directory stands in for cgroupfs: the join wrapper appends the agent
      // PID to cgroup.procs and stays in this process's cgroup, which is the
      // cgroup the lease reports.
      const leasePath = yield* fileSystem.makeTempDirectoryScoped();
      const procsPath = path.join(leasePath, "cgroup.procs");
      yield* fileSystem.writeFileString(procsPath, "");
      const relativePath = AcpSessionRuntime.parseUnifiedCgroupPath(
        NodeFS.readFileSync("/proc/self/cgroup", "utf8"),
      );
      // No unified cgroup on this host means no lease is possible, so there is
      // nothing for this test to exercise.
      if (relativePath === undefined) return;
      const processTree = AcpSessionRuntime.makePosixProcessTreeController("linux");
      const leasePids = () =>
        NodeFS.readFileSync(procsPath, "utf8").split(/\s+/).filter(Boolean).map(Number);
      const isLive = (pid: number) => {
        const identity = processTree.identity(pid);
        return identity !== undefined && !AcpSessionRuntime.posixProcessIsZombie(identity);
      };
      let leaseExists = true;
      const linuxCgroupController: AcpSessionRuntime.AcpLinuxCgroupController = {
        create: () => ({
          contains: (pid) => leasePids().includes(pid),
          exists: () => leaseExists,
          path: leasePath,
          relativePath,
          kill: () => {
            for (const pid of leasePids().filter(isLive)) process.kill(pid, "SIGKILL");
          },
          populated: () => leasePids().some(isLive),
          remove: () => {
            leaseExists = false;
          },
        }),
      };
      let childListReads = 0;
      const posixProcessTreeController: AcpSessionRuntime.AcpPosixProcessTreeController = {
        ...processTree,
        childPidsOf: (pid) => {
          childListReads += 1;
          return processTree.childPidsOf(pid);
        },
      };
      const instanceId = ProviderInstanceId.make("acp-test-cgroup-ledger-idle");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            linuxCgroupController,
            posixProcessTreeController,
            mockAgentPath,
            ownDescendantProcessGroups: true,
            ownDetachedProcessGroup: true,
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-cgroup-ledger-idle");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const sessionScope = yield* Scope.fork(yield* Scope.Scope);
      const runtime = yield* adapter
        .openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-cgroup-ledger-idle"),
          modelSelection,
          runtimePolicy,
        })
        .pipe(Effect.provideService(Scope.Scope, sessionScope));
      yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
      // The agent's children are listed once, to capture the root it may
      // signal at teardown, and never again while the session is open.
      assert.equal(childListReads, 1);

      const agentPid = leasePids()[0];
      assert.isDefined(agentPid);
      yield* Scope.close(sessionScope, Exit.void);
      assert.isFalse(isLive(agentPid!), "closing the session must still tear the agent down");
      assert.isFalse(leaseExists, "closing the session must remove the lease");
    }).pipe(Effect.provide(layerTest)),
  );

=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  it.effect("negotiates and executes optional native session forks through the ACP runtime", () =>
    Effect.gen(function* () {
      const instanceId = ProviderInstanceId.make("acp-test");
      const sourceThreadId = ThreadId.make("thread-acp-native-fork-source");
      const targetThreadId = ThreadId.make("thread-acp-native-fork-target");
      yield* setMcpSession({
        id: "fork-source",
        threadId: sourceThreadId,
        instanceId,
        token: "Bearer source-thread-token",
      });
      yield* setMcpSession({
        id: "fork-target",
        threadId: targetThreadId,
        instanceId,
        token: "Bearer target-thread-token",
      });
      let forkActivation: AcpSessionRuntime.AcpSessionActivationOptions | undefined;
      const acp = yield* openAcpHarness({
        instanceId,
        threadId: sourceThreadId,
        clientTerminals: {},
        runtime: {
          onForkSession: (id, activation) => {
            forkActivation = activation;
            return Effect.succeed(acpStartResult(`${id}-fork`));
          },
        },
      });
      const caps = acp.harness.session.providerSession.capabilities;
      assert.isTrue(caps.threads.canForkThread);
      assert.isTrue(caps.threads.canReadThreadSnapshot);
      assert.isTrue(caps.sessions.supportsModelSwitchInSession);
      assert.isFalse(caps.sessions.supportsRuntimeModeSwitchInSession);

      const sourceProviderThread = acp.thread.currentProviderThread();
      const forked = yield* acp.harness.session.forkThread({
        sourceProviderThread,
        targetThreadId,
      });
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const forkRequestEvent = Option.getOrThrow(
        yield* Stream.fromQueue(protocolEvents).pipe(
          Stream.filter(
            (event) =>
              event.direction === "outgoing" && rawProtocolMethod(event) === "session/fork",
          ),
          Stream.runHead,
        ),
      );
      const forkRequest = Option.getOrThrow(
        Option.fromNullishOr(rawProtocolRequest(forkRequestEvent)),
      );

      assert.equal(sourceProviderThread.nativeThreadRef?.nativeId, "mock-session-1");
      assert.equal(forkedProviderThread.nativeThreadRef?.nativeId, "mock-session-1-fork");
      assert.equal(forkedProviderThread.appThreadId, targetThreadId);
      assert.equal(forkedProviderThread.forkedFrom?.providerThreadId, sourceProviderThread.id);
      assert.deepEqual(forkRequest.params, {
        sessionId: "mock-session-1",
        cwd: process.cwd(),
        mcpServers: [
          {
            type: "stdio",
            name: "vibe-codinger",
            command: process.execPath,
            args: [
              process.argv[1] === undefined ? "t3" : NodePath.resolve(process.argv[1]),
              "acp-mcp-bridge",
            ],
            env: [
              { name: "ELECTRON_RUN_AS_NODE", value: "1" },
              { name: "VIBECODINGER_ACP_MCP_ENDPOINT", value: "http://127.0.0.1:43123/mcp" },
              { name: "VIBECODINGER_ACP_MCP_AUTHORIZATION", value: "Bearer target-thread-token" },
            ],
          },
        ],
      });
      yield* runtime.ensureThread({
        threadId: sourceThreadId,
        modelSelection,
        runtimePolicy,
      });
      if (
        createTerminal === undefined ||
        readTerminalOutput === undefined ||
        waitForTerminalExit === undefined
      ) {
        return yield* Effect.die("ACP runtime must register terminal handlers");
      }
      const unknownTerminal = yield* createTerminal(
        {
          sessionId: "mock-child-session-without-credential-scope",
          command: process.execPath,
          args: [
            "-e",
            "process.stdout.write(process.env.VIBECODINGER_ACP_MCP_AUTHORIZATION ?? '')",
          ],
        },
        { requestId: "test-unknown-terminal-create", method: "terminal/create" },
      );
      yield* waitForTerminalExit(
        {
          sessionId: "mock-child-session-without-credential-scope",
          terminalId: unknownTerminal.terminalId,
        },
        { requestId: "test-unknown-terminal-wait", method: "terminal/wait_for_exit" },
      );
      const unknownTerminalOutput = yield* readTerminalOutput(
        {
          sessionId: "mock-child-session-without-credential-scope",
          terminalId: unknownTerminal.terminalId,
        },
        { requestId: "test-unknown-terminal-output", method: "terminal/output" },
      );
      assert.equal(unknownTerminalOutput.output, "");

      const terminal = yield* createTerminal(
        {
          sessionId: "mock-session-1-fork",
          command: process.execPath,
          args: [
            "-e",
            "process.stdout.write(`${process.env.VIBECODINGER_THREAD_ID ?? ''}\n${process.env.VIBECODINGER_ACP_MCP_AUTHORIZATION ?? ''}`)",
=======
      assert.equal(sourceProviderThread.nativeThreadRef?.nativeId, SESSION_ID);
      assert.equal(forked.nativeThreadRef?.nativeId, `${SESSION_ID}-fork`);
      assert.equal(forked.appThreadId, targetThreadId);
      assert.equal(forked.forkedFrom?.providerThreadId, sourceProviderThread.id);
      assert.deepEqual(forkActivation?.mcpServers, [
        {
          name: "t3-code",
          command: process.execPath,
          args: [
            process.argv[1] === undefined ? "t3" : NodePath.resolve(process.argv[1]),
            "acp-mcp-bridge",
          ],
          env: [
            { name: "ELECTRON_RUN_AS_NODE", value: "1" },
            { name: "T3_ACP_MCP_ENDPOINT", value: "http://127.0.0.1:43123/mcp" },
            { name: "T3_ACP_MCP_AUTHORIZATION", value: "Bearer target-thread-token" },
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          ],
        },
      ]);

      const runEnvTerminal = Effect.fn("runEnvTerminal")(function* (
        sessionId: string,
        script: string,
      ) {
        const term = yield* acp
          .controller()
          .createTerminal({ sessionId, command: process.execPath, args: ["-e", script] });
        yield* acp.controller().terminalWaitForExit({ sessionId, terminalId: term.terminalId });
        return (yield* acp.controller().terminalOutput({ sessionId, terminalId: term.terminalId }))
          .output;
      });
      assert.equal(
        yield* runEnvTerminal(
          "mock-child-session-without-credential-scope",
          "process.stdout.write(process.env.T3_ACP_MCP_AUTHORIZATION ?? '')",
        ),
        "",
      );
      assert.equal(
        yield* runEnvTerminal(
          `${SESSION_ID}-fork`,
          "process.stdout.write(`${process.env.T3CODE_THREAD_ID ?? ''}\n${process.env.T3_ACP_MCP_AUTHORIZATION ?? ''}`)",
        ),
        "thread-acp-native-fork-target\nBearer target-thread-token",
      );
    }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect(
    "answers fs requests method-not-found when the flavor does not opt into client fs",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const fileSystem = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const workspace = yield* fileSystem.makeTempDirectoryScoped({
          prefix: "vibecodinger-acp-no-client-fs-",
        });
        const probePath = path.join(workspace, "planted.txt");
        const probeLogPath = path.join(workspace, "fs-probe.jsonl");
        const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
        const instanceId = ProviderInstanceId.make("acp-test-no-client-fs");
        const adapter = yield* makeAcpAdapterV2({
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              protocolEvents,
              environment: {
                VIBECODINGER_ACP_CLIENT_FS_PROBE_PATH: probePath,
                VIBECODINGER_ACP_CLIENT_FS_PROBE_LOG_PATH: probeLogPath,
              },
            }),
          },
          selfInvocation,
        });
        const threadId = ThreadId.make("thread-acp-no-client-fs");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: workspace,
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-no-client-fs"),
          modelSelection,
          runtimePolicy,
        });
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        );
        yield* runtime.events.pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runDrain,
        );

        const initialize = Option.getOrThrow(
          yield* Stream.fromQueue(protocolEvents).pipe(
            Stream.filter(
              (event) =>
                event.direction === "outgoing" && rawProtocolMethod(event) === "initialize",
            ),
            Stream.runHead,
          ),
        );
        assert.deepInclude(
          (rawProtocolRequest(initialize)?.params as { clientCapabilities?: unknown })
            ?.clientCapabilities,
          { fs: { readTextFile: false, writeTextFile: false }, terminal: false },
        );
        const outcomes = (yield* fileSystem.readFileString(probeLogPath))
          .trim()
          .split("\n")
          .map((line) => Option.getOrThrow(decodeUnknownJson(line)));
        assert.deepEqual(outcomes, [
          { method: "fs/write_text_file", errorCode: -32601 },
          { method: "fs/read_text_file", errorCode: -32601 },
        ]);
        assert.isFalse(yield* fileSystem.exists(probePath));
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("does not turn an unknown permission approval into an execute grant", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let requestPermission: Parameters<RuntimeService["handleRequestPermission"]>[0] | undefined;
      let createTerminal: Parameters<RuntimeService["handleCreateTerminal"]>[0] | undefined;
      let runtimeInput: AcpAdapterV2RuntimeInput | undefined;
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
        wrapRuntime: (runtime) => ({
          ...runtime,
          handleRequestPermission: (handler) =>
            Effect.sync(() => {
              requestPermission = handler;
            }).pipe(Effect.andThen(runtime.handleRequestPermission(handler))),
          handleCreateTerminal: (handler) =>
            Effect.sync(() => {
              createTerminal = handler;
            }).pipe(Effect.andThen(runtime.handleCreateTerminal(handler))),
        }),
      });
      const instanceId = ProviderInstanceId.make("acp-test-unknown-permission-grant");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          makeRuntime: (input) =>
            Effect.sync(() => {
              runtimeInput = input;
            }).pipe(Effect.andThen(makeRuntime(input))),
        },
        selfInvocation,
        clientTerminals: {},
      });
      const threadId = ThreadId.make("thread-acp-unknown-permission-grant");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-unknown-permission-grant"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const turnFiber = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      if (requestPermission === undefined || createTerminal === undefined) {
        return yield* Effect.die("ACP runtime must register permission and terminal handlers");
      }

      const permissionFiber = yield* requestPermission(
        {
          sessionId: "mock-session-1",
          toolCall: {
            toolCallId: "unknown-permission-tool",
            title: "Unknown permission kind",
          },
          options: [{ optionId: "allow-once", name: "Allow once", kind: "allow_once" }],
        },
        { requestId: "unknown-permission-request", method: "session/request_permission" },
      ).pipe(Effect.forkScoped);
      const pending = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
          ),
          Stream.runHead,
        ),
      );
      if (
        pending.type !== "runtime_request.updated" ||
        pending.runtimeRequest.providerTurnId === null
      ) {
        return yield* Effect.die("Expected an unknown ACP permission request");
      }
      const responseFiber = yield* runtime
        .respondToRuntimeRequest({ requestId: pending.runtimeRequest.id, decision: "accept" })
        .pipe(Effect.forkScoped);
      assert.equal((yield* Fiber.join(permissionFiber)).outcome.outcome, "selected");
      if (runtimeInput?.onOutgoingResponse === undefined) {
        return yield* Effect.die("ACP runtime must expose native response acknowledgements");
      }
      yield* runtimeInput.onOutgoingResponse("unknown-permission-request");
      yield* Fiber.join(responseFiber);

      const terminalExit = yield* createTerminal(
        {
          sessionId: "mock-session-1",
          command: process.execPath,
          args: ["-e", "process.stdout.write('unexpected')"],
        },
        { requestId: "unknown-permission-terminal", method: "terminal/create" },
      ).pipe(Effect.exit);
      assert.isTrue(Exit.isFailure(terminalExit));

      yield* runtime.interruptTurn({
        providerThread,
        providerTurnId: pending.runtimeRequest.providerTurnId,
      });
      yield* Fiber.join(turnFiber);
    }).pipe(Effect.provide(layerTest)),
  );

=======
  // Kept as it.live for loopback NodeHttp SSE server (zero agent subprocesses!).
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  it.live("Stop closes an MCP-over-ACP call stalled on its SSE response", () =>
    Effect.gen(function* () {
      const responseStarted = yield* Deferred.make<void>();
      const responseClosed = yield* Deferred.make<void>();
      const server = yield* Effect.acquireRelease(
        Effect.promise(
          () =>
            new Promise<NodeHttp.Server>((resolve) => {
              const srv = NodeHttp.createServer((_req, res) => {
                res.on("close", () => Deferred.doneUnsafe(responseClosed, Effect.void));
                res.writeHead(200, {
                  "content-type": "text/event-stream",
                  "cache-control": "no-cache",
                });
                res.write(": stalled\n\n");
                Deferred.doneUnsafe(responseStarted, Effect.void);
              });
              srv.listen(0, "127.0.0.1", () => resolve(srv));
            }),
        ),
        (srv) =>
          Effect.promise(
            () =>
              new Promise<void>((resolve) => {
                srv.closeAllConnections();
                srv.close(() => resolve());
              }),
          ),
      );
      const address = server.address();
      if (address === null || typeof address === "string") return assert.fail("expected address");
      const instanceId = ProviderInstanceId.make("acp-test-mcp-stop");
      const threadId = ThreadId.make("thread-acp-mcp-stop");
      yield* setMcpSession({
        id: "mcp-stop",
        threadId,
        instanceId,
        endpoint: `http://127.0.0.1:${address.port}/mcp`,
        browserToolsAvailable: false,
      });
      const acp = yield* openAcpHarness({
        instanceId,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
            mockAgentPath: yield* bundledMockAgentPath,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            wrapRuntime: (runtime) => ({
              ...runtime,
              handleMcpConnect: (handler) =>
                Effect.sync(() => {
                  mcpConnect = handler;
                }).pipe(Effect.andThen(runtime.handleMcpConnect(handler))),
              handleMcpMessage: (handler) =>
                Effect.sync(() => {
                  mcpMessage = handler;
                }).pipe(Effect.andThen(runtime.handleMcpMessage(handler))),
            }),
=======
        threadId,
        flavor: { interruptPromptOnCancel: true },
        runtime: {
          onPrompt: Effect.fn("sseStop.onPrompt")(function* (_p, _o, ctrl) {
            const conn = yield* ctrl.mcpConnect({ serverId: "t3-code" });
            yield* ctrl
              .mcpMessage({
                connectionId: conn.connectionId,
                method: "tools/call",
                params: { name: "sleep", arguments: {} },
              })
              .pipe(Effect.forkDetach);
            return yield* Effect.never;
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-stop-mcp-call"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const turnFiber = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      if (mcpConnect === undefined || mcpMessage === undefined) {
        return yield* Effect.die("ACP runtime must register MCP-over-ACP handlers");
      }
      const { connectionId } = yield* mcpConnect(
        { serverId: "vibe-codinger" },
        { requestId: "stop-mcp-connect", method: "mcp/connect" },
      );
      const call = yield* mcpMessage(
        { connectionId, method: "tools/call", params: { name: "task_status", arguments: {} } },
        { requestId: "stop-mcp-call", method: "mcp/message" },
      ).pipe(Effect.exit, Effect.forkScoped);
=======
      const t1 = yield* acp.thread.startTurn("stall on mcp");
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      yield* Deferred.await(responseStarted);
      yield* t1.interrupt();
      yield* Deferred.await(responseClosed);
      assert.equal((yield* t1.awaitTerminal()).status, "interrupted");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      label: "preserves Antigravity CommandLine in ID-only approval and grants terminal execution",
      runtimeMode: "approval-required" as const,
      antigravity: true,
      tool: u.tc("tracked-tool-call", "Run command", "execute", "in_progress", {
        rawInput: { CommandLine: "git status --short\nprintf '%s\\n' approval-probe" },
      }),
      reqToolCall: { toolCallId: "tracked-tool-call" },
      subject: undefined,
      decision: "accept" as const,
      expectedPrompt: "git status --short\nprintf '%s\\n' approval-probe",
      granted: true,
    },
    {
      label: "does not grant execution to an approved mode switch",
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      kind: "execute",
      requestKind: "switch_mode",
      granted: false,
    },
    {
      label: "does not grant execution to an approved explicit other tool",
      kind: "other",
      requestKind: "other",
      granted: false,
    },
  ] as const)("$label", ({ kind, granted, ...testCase }) =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let requestPermission: Parameters<RuntimeService["handleRequestPermission"]>[0] | undefined;
      let createTerminal: Parameters<RuntimeService["handleCreateTerminal"]>[0] | undefined;
      let runtimeInput: AcpAdapterV2RuntimeInput | undefined;
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        environment: { VIBECODINGER_ACP_EMIT_TRACKED_TOOL_CALL_KIND_THEN_HANG: kind },
        wrapRuntime: (runtime) => ({
          ...runtime,
          handleRequestPermission: (handler) =>
            Effect.sync(() => {
              requestPermission = handler;
            }).pipe(Effect.andThen(runtime.handleRequestPermission(handler))),
          handleCreateTerminal: (handler) =>
            Effect.sync(() => {
              createTerminal = handler;
            }).pipe(Effect.andThen(runtime.handleCreateTerminal(handler))),
        }),
      });
      const instanceId = ProviderInstanceId.make("acp-test-id-only-permission");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          makeRuntime: (input) =>
            Effect.sync(() => {
              runtimeInput = input;
            }).pipe(Effect.andThen(makeRuntime(input))),
        },
        selfInvocation,
        clientTerminals: {},
      });
      const threadId = ThreadId.make("thread-acp-id-only-permission");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-id-only-permission"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const turnFiber = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      if (requestPermission === undefined || createTerminal === undefined) {
        return yield* Effect.die("ACP runtime must register permission and terminal handlers");
      }
      yield* runtime.events.pipe(
        Stream.filter(
          (event) =>
            event.type === "turn_item.updated" &&
            event.turnItem.nativeItemRef?.nativeId === "tracked-tool-call",
        ),
        Stream.runHead,
      );

      const permissionFiber = yield* requestPermission(
        {
          sessionId: "mock-session-1",
          toolCall: {
            toolCallId: "tracked-tool-call",
            ...("requestKind" in testCase ? { kind: testCase.requestKind } : {}),
          },
          options: [{ optionId: "allow-once", name: "Allow once", kind: "allow_once" }],
        },
        { requestId: "id-only-permission-request", method: "session/request_permission" },
      ).pipe(Effect.forkScoped);
      const approvalEvent = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "turn_item.updated" && event.turnItem.type === "approval_request",
          ),
          Stream.runHead,
        ),
      );
      if (
        approvalEvent.type !== "turn_item.updated" ||
        approvalEvent.turnItem.type !== "approval_request" ||
        approvalEvent.turnItem.providerTurnId === null
      ) {
        return yield* Effect.die("Expected an ACP approval request");
      }
      const approval = approvalEvent.turnItem;
      const providerTurnId = approvalEvent.turnItem.providerTurnId;
      const responseFiber = yield* runtime
        .respondToRuntimeRequest({ requestId: approval.requestId, decision: "accept" })
        .pipe(Effect.forkScoped);
      assert.equal((yield* Fiber.join(permissionFiber)).outcome.outcome, "selected");
      if (runtimeInput?.onOutgoingResponse === undefined) {
        return yield* Effect.die("ACP runtime must expose native response acknowledgements");
      }
      yield* runtimeInput.onOutgoingResponse("id-only-permission-request");
      yield* Fiber.join(responseFiber);

      const terminalExit = yield* createTerminal(
        {
          sessionId: "mock-session-1",
          command: process.execPath,
          args: ["-e", ""],
        },
        { requestId: "id-only-permission-terminal", method: "terminal/create" },
      ).pipe(Effect.exit);
      assert.deepEqual(
        {
          prompt: approval.prompt,
          requestKind: approval.requestKind,
          terminalCreated: Exit.isSuccess(terminalExit),
        },
        { prompt: "git status", requestKind: "command", terminalCreated: granted },
      );

      yield* runtime.interruptTurn({ providerThread, providerTurnId });
      yield* Fiber.join(turnFiber);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      label: "answers Always allow with the agent's allow-always option",
      options: [
        { optionId: "allow-once", name: "Allow once", kind: "allow_once" },
        { optionId: "allow-always", name: "Always allow", kind: "allow_always" },
        { optionId: "reject-once", name: "Reject", kind: "reject_once" },
      ],
      optionId: "allow-always",
    },
    {
      label: "answers Always allow with allow-once when the agent offers no allow-always option",
      options: [
        { optionId: "allow-once", name: "Allow once", kind: "allow_once" },
        { optionId: "reject-once", name: "Reject", kind: "reject_once" },
      ],
      optionId: "allow-once",
    },
    {
      label: "answers Always allow with the agent's option id unchanged when it has spaces",
      options: [
        { optionId: " opaque-choice ", name: "Allow once", kind: "allow_once" },
        { optionId: "reject-once", name: "Reject", kind: "reject_once" },
      ],
      optionId: " opaque-choice ",
    },
    {
      label: "answers Always allow with a whitespace-only option id instead of cancelling",
      options: [
        { optionId: " ", name: "Allow once", kind: "allow_once" },
        { optionId: "reject-once", name: "Reject", kind: "reject_once" },
      ],
      optionId: " ",
    },
  ] as const)("$label", ({ options, optionId }) =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let requestPermission: Parameters<RuntimeService["handleRequestPermission"]>[0] | undefined;
      let runtimeInput: AcpAdapterV2RuntimeInput | undefined;
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
        wrapRuntime: (runtime) => ({
          ...runtime,
          handleRequestPermission: (handler) =>
            Effect.sync(() => {
              requestPermission = handler;
            }).pipe(Effect.andThen(runtime.handleRequestPermission(handler))),
        }),
      });
      const instanceId = ProviderInstanceId.make("acp-test-always-allow");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          makeRuntime: (input) =>
            Effect.sync(() => {
              runtimeInput = input;
            }).pipe(Effect.andThen(makeRuntime(input))),
        },
        selfInvocation,
        clientTerminals: {},
      });
      const threadId = ThreadId.make("thread-acp-always-allow");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-always-allow"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const turnFiber = yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      if (requestPermission === undefined) {
        return yield* Effect.die("ACP runtime must register a permission handler");
      }

      const permissionFiber = yield* requestPermission(
        {
          sessionId: "mock-session-1",
          toolCall: { toolCallId: "always-allow-tool", title: "Run tests", kind: "execute" },
          options,
        },
        { requestId: "always-allow-request", method: "session/request_permission" },
      ).pipe(Effect.forkScoped);
      const pending = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
          ),
          Stream.runHead,
        ),
      );
      if (
        pending.type !== "runtime_request.updated" ||
        pending.runtimeRequest.providerTurnId === null
      ) {
        return yield* Effect.die("Expected an ACP approval request");
      }
      const responseFiber = yield* runtime
        .respondToRuntimeRequest({
          requestId: pending.runtimeRequest.id,
          decision: "acceptForSession",
        })
        .pipe(Effect.forkScoped);
      const { outcome } = yield* Fiber.join(permissionFiber);
      if (runtimeInput?.onOutgoingResponse === undefined) {
        return yield* Effect.die("ACP runtime must expose native response acknowledgements");
      }
      yield* runtimeInput.onOutgoingResponse("always-allow-request");
      yield* Fiber.join(responseFiber);

      yield* runtime.interruptTurn({
        providerThread,
        providerTurnId: pending.runtimeRequest.providerTurnId,
      });
      yield* Fiber.join(turnFiber);
      assert.deepEqual(outcome, { outcome: "selected", optionId });
    }).pipe(Effect.provide(layerTest)),
  );

  const startAutoAcceptEditsTurn = Effect.fn(function* (
    name: string,
    agentEnvironment?: (folders: {
      readonly workspace: string;
      readonly elsewhere: string;
    }) => Readonly<Record<string, string>>,
  ) {
    const fileSystem = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const workspace = yield* fileSystem.makeTempDirectoryScoped({ prefix: "t3-acp-edit-cwd-" });
    const elsewhere = yield* fileSystem.makeTempDirectoryScoped({ prefix: "t3-acp-edit-out-" });
    type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
    let requestPermission: Parameters<RuntimeService["handleRequestPermission"]>[0] | undefined;
    let sessionUpdate: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
    let runtimeInput: AcpAdapterV2RuntimeInput | undefined;
    const makeRuntime = makeMockRuntime({
      childProcessSpawner: yield* ChildProcessSpawner.ChildProcessSpawner,
      mockAgentPath: yield* bundledMockAgentPath,
      environment: {
        VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1",
        ...agentEnvironment?.({ workspace, elsewhere }),
      },
      wrapRuntime: (runtime) => ({
        ...runtime,
        handleRequestPermission: (handler) =>
          Effect.sync(() => {
            requestPermission = handler;
          }).pipe(Effect.andThen(runtime.handleRequestPermission(handler))),
        handleSessionUpdate: (handler) =>
          Effect.sync(() => {
            sessionUpdate = handler;
          }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
=======
      runtimeMode: "approval-required" as const,
      antigravity: false,
      tool: u.tc("tracked-tool-call", "Run command", "execute", "in_progress", {
        rawInput: { command: "git status" },
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      }),
      reqToolCall: { toolCallId: "tracked-tool-call", kind: "switch_mode" as const },
      subject: undefined,
      decision: "accept" as const,
      expectedPrompt: "git status",
      granted: false,
    },
    {
      label: "asks for a command-subject permission after a tracked edit under auto-accept-edits",
      runtimeMode: "auto-accept-edits" as const,
      antigravity: false,
      tool: u.tc("tracked-tool-call", "Edit file", "edit", "in_progress", {
        rawInput: { path: "src/app.ts" },
      }),
      reqToolCall: { toolCallId: "tracked-tool-call" },
      subject: { type: "command" as const, command: "rm -rf /tmp/probe", cwd: process.cwd() },
      decision: "decline" as const,
      expectedPrompt: "rm -rf /tmp/probe",
      granted: undefined,
    },
  ])(
    "$label",
    ({ runtimeMode, antigravity, tool, reqToolCall, subject, decision, expectedPrompt, granted }) =>
      Effect.gen(function* () {
        const acp = yield* openAcpHarness({
          runtimeMode,
          clientTerminals: {},
          flavor: {
            interruptPromptOnCancel: true,
            ...(antigravity
              ? {
                  approvalPresentation: antigravityApprovalPresentation,
                  normalizeToolCall: normalizeAntigravityToolCall,
                }
              : {}),
          },
          runtime: {
            onPrompt: (_p, _o, ctrl) =>
              ctrl.emitSessionUpdate(tool).pipe(Effect.andThen(Effect.never)),
          },
        });
        const t1 = yield* acp.thread.startTurn("go");
        yield* acp.harness.awaitEventOf(
          "turn_item.updated",
          (e) => e.turnItem.nativeItemRef?.nativeId === "tracked-tool-call",
        );
        const permFiber = yield* acp
          .controller()
          .requestPermission({
            sessionId: SESSION_ID,
            ...(subject ? { subject } : {}),
            toolCall: reqToolCall,
            options: [{ optionId: "allow-once", name: "Allow once", kind: "allow_once" }],
          })
          .pipe(Effect.forkScoped);
        const approvalEvt = yield* acp.harness.awaitEventOf(
          "turn_item.updated",
          (e) => e.turnItem.type === "approval_request",
        );
        if (approvalEvt.turnItem.type !== "approval_request")
          return assert.fail("expected approval");
        yield* t1.respond({ requestId: approvalEvt.turnItem.requestId, decision });
        yield* Fiber.join(permFiber);
        assert.deepEqual(
          [approvalEvt.turnItem.prompt, approvalEvt.turnItem.requestKind],
          [expectedPrompt, "command"],
        );
        if (granted !== undefined) {
          const termExit = yield* acp
            .controller()
            .createTerminal({ sessionId: SESSION_ID, command: process.execPath, args: ["-e", ""] })
            .pipe(Effect.exit);
          assert.equal(Exit.isSuccess(termExit), granted);
        }
        yield* t1.interrupt();
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "auto-accepts workspace edits and asks on outside, cross-folder, or undecodable updates",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const workspace = yield* fs.makeTempDirectoryScoped({ prefix: "t3-acp-edit-cwd-" });
        const elsewhere = yield* fs.makeTempDirectoryScoped({ prefix: "t3-acp-edit-out-" });
        const inside = path.join(workspace, "src", "a.ts");
        const outside = path.join(elsewhere, "b.ts");
        const options = [
          { optionId: "allow-once", name: "Allow once", kind: "allow_once" as const },
          { optionId: "reject-once", name: "Reject", kind: "reject_once" as const },
        ];
        const acp = yield* openAcpHarness({
          cwd: workspace,
          runtimeMode: "auto-accept-edits",
          clientTerminals: {},
          flavor: { interruptPromptOnCancel: true },
          runtime: { onPrompt: () => Effect.never },
        });
        const t1 = yield* acp.thread.startTurn("edit");
        yield* t1.awaitStarted();
        const requestEdit = (toolCallId: string, target?: string) =>
          acp.controller().requestPermission({
            sessionId: SESSION_ID,
            toolCall: {
              toolCallId,
              title: "Edit file",
              kind: "edit",
              ...(target ? { locations: [{ path: target }] } : {}),
            },
            options,
          });
        const declineAsk = Effect.fn("declineAsk")(function* (id: string, target?: string) {
          const fiber = yield* requestEdit(id, target).pipe(Effect.forkScoped);
          const req = yield* t1.awaitRequest((r) => r.status === "pending" && r.id.includes(id));
          yield* t1.respond({ requestId: req.id, decision: "decline" });
          assert.deepEqual((yield* Fiber.join(fiber)).outcome, {
            outcome: "selected",
            optionId: "reject-once",
          });
        });

        assert.deepEqual((yield* requestEdit("edit-inside", inside)).outcome, {
          outcome: "selected",
          optionId: "allow-once",
        });
        yield* declineAsk("edit-outside", outside);

        yield* emit(
          acp.controller(),
          u.tc("edit-replaced", "Edit file", "edit", "pending", { locations: [{ path: outside }] }),
          u.tcu("edit-replaced", { locations: [{ path: inside }] }),
        );
        yield* declineAsk("edit-replaced");

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect("auto-accepts an edit named by id whose updates from the agent were all read", () =>
    Effect.gen(function* () {
      const turn = yield* startAutoAcceptEditsTurn("edit-read-updates", ({ workspace }) => ({
        VIBECODINGER_ACP_EMIT_EDIT_UPDATES_THEN_REQUEST: JSON.stringify([
=======
        yield* emit(
          acp.controller(),
          u.tc("edit-chunk", "Edit file", "edit", "pending", { locations: [{ path: inside }] }),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          {
            sessionUpdate: "tool_call_content_chunk",
            toolCallId: "edit-chunk",
            content: { type: "diff", changes: [{ operation: "modify", path: outside }] },
          } as EffectAcpSchema.SessionUpdate,
        );
        yield* declineAsk("edit-chunk");

        yield* acp.controller().emitSessionUpdate(
          u.tcu("edit-unread", {
            title: "Edit file",
            kind: "edit",
            status: "pending",
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            locations: [{ path: `${workspace}/src/a.ts` }],
          },
          {
            sessionUpdate: "tool_call_update",
            toolCallId: "edit-tracked",
            locations: [{ path: `${workspace}/src/a.ts`, line: 3 }],
          },
        ]),
      }));
      const answerOrRequest = Option.getOrThrow(
        yield* turn.runtime.events.pipe(
          Stream.filter(
            (event) =>
              (event.type === "runtime_request.updated" &&
                event.runtimeRequest.status === "pending") ||
              (event.type === "turn_item.updated" &&
                event.turnItem.nativeItemRef?.nativeId?.includes("edit-answered:") === true),
          ),
          Stream.runHead,
        ),
      );
      if (
        answerOrRequest.type !== "turn_item.updated" ||
        answerOrRequest.turnItem.providerTurnId === null
      ) {
        return assert.fail("The edit became an approval request");
      }
      assert.include(answerOrRequest.turnItem.nativeItemRef?.nativeId, "edit-answered:allow");
      yield* turn.runtime.interruptTurn({
        providerThread: turn.providerThread,
        providerTurnId: answerOrRequest.turnItem.providerTurnId,
      });
      yield* Fiber.join(turn.turnFiber);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    {
      update: "one location is not a path",
      later: (inside: string) => ({
        sessionUpdate: "tool_call_update",
        toolCallId: "edit-tracked",
        locations: [{ path: inside }, { path: 7 }],
      }),
    },
    {
      update: "a line number is not a whole number",
      later: (inside: string) => ({
        sessionUpdate: "tool_call_update",
        toolCallId: "edit-tracked",
        locations: [{ path: inside, line: -1 }],
      }),
    },
    {
      update: "tool call id cannot be read",
      later: (inside: string) => ({
        sessionUpdate: "tool_call_update",
        toolCallId: 7,
        locations: [{ path: inside }],
      }),
    },
  ])(
    "asks about an edit named by id after an update the agent sent could not be read: $update",
    ({ later }) =>
      Effect.gen(function* () {
        // The agent process writes these to its output, so they pass through protocol decoding.
        const turn = yield* startAutoAcceptEditsTurn("edit-unread-update", ({ workspace }) => {
          const inside = `${workspace}/src/a.ts`;
          return {
            VIBECODINGER_ACP_EMIT_EDIT_UPDATES_THEN_REQUEST: JSON.stringify([
              {
                sessionUpdate: "tool_call_update",
                toolCallId: "edit-tracked",
                title: "Edit file",
                kind: "edit",
                status: "pending",
                locations: [{ path: inside }],
              },
              later(inside),
            ]),
          };
        });
        const answerOrRequest = Option.getOrThrow(
          yield* turn.runtime.events.pipe(
            Stream.filter(
              (event) =>
                (event.type === "runtime_request.updated" &&
                  event.runtimeRequest.status === "pending") ||
                (event.type === "turn_item.updated" &&
                  event.turnItem.nativeItemRef?.nativeId?.includes("edit-answered:") === true),
            ),
            Stream.runHead,
          ),
=======
            locations: [{ path: inside }],
          }),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        );
        yield* acp.controller().emitUndecodableNotification("session/update", {
          sessionId: SESSION_ID,
          update: {
            sessionUpdate: "tool_call_update",
            toolCallId: "edit-unread",
            locations: [{ path: 7 }],
          },
        });
        yield* declineAsk("edit-unread");
        yield* t1.interrupt();
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("replaces the ACP session and clears conversation state on rollback", () =>
    Effect.gen(function* () {
      const instanceId = ProviderInstanceId.make("acp-test-rollback-session");
      const rollbackThreadId = ThreadId.make("thread-acp-rollback-session-target");
      yield* setMcpSession({
        id: "rollback-target",
        threadId: rollbackThreadId,
        instanceId,
        endpoint: "http://127.0.0.1:43124/mcp",
        token: "Bearer rollback-target-token",
        browserToolsAvailable: false,
      });
      const promptGate = yield* Deferred.make<void>();
      let sessionEventCount = 0;
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        protocolEvents,
        environment: { VIBECODINGER_ACP_PROMPT_DELAY_MS: "100" },
        wrapRuntime: (nativeRuntime) => {
          nativeRuntimes.push(nativeRuntime);
          return nativeRuntime;
        },
      });
      const adapter = yield* makeAcpAdapterV2({
=======
      const acp = yield* openAcpHarness({
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        instanceId,
        flavor: { onSessionEvent: () => Effect.sync(() => void (sessionEventCount += 1)) },
        runtime: (index) => ({
          onPrompt: Effect.fn("rollback.onPrompt")(function* (_p, _o, ctrl) {
            if (index === 0) yield* Deferred.await(promptGate);
            yield* ctrl.emitText("done");
            return END_TURN;
          }),
        }),
      });
      assert.isTrue(acp.harness.session.providerSession.capabilities.threads.canRollbackThread);
      const t1 = yield* acp.thread.startTurn("turn 1");
      yield* t1.awaitStarted();
      const activeRollback = yield* acp.harness.session
        .rollbackThread({
          providerThread: acp.thread.currentProviderThread(),
          providerThreadTurns: [],
          target: {
            type: "thread_start",
            checkpointId: CheckpointId.make("checkpoint-acp-active-rollback"),
            appRunOrdinal: 0,
          },
        })
        .pipe(Effect.result);
      assert.equal(activeRollback._tag, "Failure");
      if (activeRollback._tag === "Failure")
        assert.include(String(activeRollback.failure.cause), "while turn");
      yield* Deferred.succeed(promptGate, undefined);
      yield* t1.awaitTerminal();

      const rolledBack = yield* acp.harness.session.rollbackThread({
        providerThread: { ...acp.thread.currentProviderThread(), appThreadId: rollbackThreadId },
        providerThreadTurns: [],
        target: {
          type: "thread_start",
          checkpointId: CheckpointId.make("checkpoint-acp-rollback-session"),
          appRunOrdinal: 0,
        },
      });
      assert.isString(rolledBack.providerThread.nativeThreadRef?.nativeId);
      assert.equal(
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        runtimeInputs[1]?.processEnvironment?.VIBECODINGER_ACP_MCP_AUTHORIZATION,
        "Bearer rollback-target-token",
      );
      assert.equal(
        runtimeInputs[1]?.processEnvironment?.VIBECODINGER_THREAD_ID,
=======
        acp.runtimeInputs[1]?.processEnvironment?.T3_ACP_MCP_AUTHORIZATION,
        "Bearer rollback-target-token",
      );
      assert.equal(
        acp.runtimeInputs[1]?.processEnvironment?.T3CODE_THREAD_ID,
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        "thread-acp-rollback-session-target",
      );
      const mcp = acp.runtimeInputs[1]?.mcpServers?.[0];
      assert.equal(
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        replacementMcpEnvironment?.find(
          (variable) => variable.name === "VIBECODINGER_ACP_MCP_AUTHORIZATION",
        )?.value,
        "Bearer rollback-target-token",
      );
      const snapshotAfterRollback = yield* runtime.readThreadSnapshot({
        providerThread: rolledBack.providerThread,
      });
      assert.deepEqual(snapshotAfterRollback.messages, []);
      const sessionEventsBeforeSecondTurn = sessionEventCount;

      yield* runtime.startTurn(
        makeTurnInput({
          threadId: rollbackThreadId,
          providerThread: rolledBack.providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
          ordinal: 2,
        }),
      );
      const secondProviderTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(
          instanceId,
          `${rolledBack.providerThread.nativeThreadRef?.nativeId}:turn:2`,
        ),
      });
      let secondStatus: string | null = null;
      while (secondStatus === null) {
        const event = yield* Queue.take(events);
        if (event.type === "turn.terminal" && event.providerTurnId === secondProviderTurnId) {
          secondStatus = event.status;
        }
      }
      assert.equal(secondStatus, "completed");
      yield* nativeRuntimes[1]!.drainEvents;
      assert.isAbove(sessionEventCount, sessionEventsBeforeSecondTurn);
      const prompts = Array.from(yield* Queue.takeAll(protocolEvents))
        .filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
        )
        .map(rawProtocolPromptTextBlocks);
      assert.lengthOf(prompts, 2);
      // The mock agent reuses its session id, so only the rollback reset resends these notes.
      assert.include(prompts[1]?.at(-1)?.text ?? "", "<runtime_info>");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("resends T3 notes after rollback when the replaced runtime's prompt settles late", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const path = yield* Path.Path;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* path.fromFileUrl(
        new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
      );
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let firstSessionUpdate: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
      const firstPromptGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
      const firstPromptCallbackDone = yield* Deferred.make<void>();
      const replacementPromptText = yield* Deferred.make<string>();
      const instanceId = ProviderInstanceId.make("acp-test-late-prompt-rollback");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        testHooks: {
          afterPromptCallback: () =>
            Deferred.succeed(firstPromptCallbackDone, undefined).pipe(Effect.asVoid),
        },
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          followAgentWorkState: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            wrapRuntime: (runtime, runtimeOrdinal) =>
              runtimeOrdinal === 1
                ? {
                    ...runtime,
                    handleSessionUpdate: (handler) =>
                      Effect.sync(() => {
                        firstSessionUpdate = handler;
                      }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
                    prompt: () => Deferred.await(firstPromptGate),
                  }
                : {
                    ...runtime,
                    prompt: (payload, options) =>
                      Deferred.succeed(
                        replacementPromptText,
                        payload.prompt
                          .flatMap((block) => (block.type === "text" ? [block.text] : []))
                          .join("\n"),
                      ).pipe(Effect.andThen(runtime.prompt(payload, options))),
                  },
          }),
        },
        selfInvocation,
        continuationRequests: { offer: () => Effect.void },
      });
      const threadId = ThreadId.make("thread-acp-late-prompt-rollback");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-late-prompt-rollback"),
        modelSelection,
        runtimePolicy,
      });
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      if (firstSessionUpdate === undefined) {
        return yield* Effect.die("the first runtime's session handler must be wired");
      }
      // The agent goes idle while its prompt RPC is still open, which ends the turn.
      yield* firstSessionUpdate({
        sessionId: "mock-session-1",
        update: { sessionUpdate: "user_message_chunk", content: { type: "text", text: "echo" } },
      });
      yield* firstSessionUpdate({
        sessionId: "mock-session-1",
        update: { sessionUpdate: "state_update", state: "idle", stopReason: "end_turn" },
      });
      while ((yield* Queue.take(events)).type !== "turn.terminal") {}

      const rolledBack = yield* runtime.rollbackThread({
        providerThread,
        providerThreadTurns: [],
        target: {
          type: "thread_start",
          checkpointId: CheckpointId.make("checkpoint-acp-late-prompt-rollback"),
          appRunOrdinal: 0,
        },
      });
      // The replaced runtime's prompt settles late. A successful result would record delivery
      // without the generation check; a cancelled one never records it, so it proves nothing.
      // Its completion callback must finish before the next turn reads delivery state.
      yield* Deferred.succeed(firstPromptGate, { stopReason: "end_turn" });
      yield* Deferred.await(firstPromptCallbackDone);
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread: rolledBack.providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
          ordinal: 2,
        }),
      );
      const replacementPrompt = yield* Deferred.await(replacementPromptText);
      assert.include(replacementPrompt, "VibeCodinger interaction mode: Default");
      assert.include(replacementPrompt, "<runtime_info>");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("quarantines callbacks from a failed rollback replacement before retrying", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      const sessionUpdateHandlers: Array<
        Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined
      > = [];
      const backgroundMutationHandlers: Array<
        AcpAdapterV2ExtensionContext["applyBackgroundTaskMutation"] | undefined
      > = [];
      const availableCommandUpdates: Array<ReadonlyArray<EffectAcpSchema.AvailableCommand>> = [];
      let registeredExtensionOrdinal = 0;
      let runtimeOrdinalSeen = 0;
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        wrapRuntime: (runtime, runtimeOrdinal) => {
          runtimeOrdinalSeen = runtimeOrdinal;
          return {
            ...runtime,
            handleSessionUpdate: (handler) =>
              Effect.sync(() => {
                sessionUpdateHandlers[runtimeOrdinal - 1] = handler;
              }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
            ...(runtimeOrdinal === 2
              ? {
                  start: () =>
                    Effect.fail(
                      new EffectAcpErrors.AcpTransportError({
                        detail: "Forced first rollback replacement failure",
                        cause: "test",
                      }),
                    ),
                }
              : runtimeOrdinal === 3
                ? {
                    start: () =>
                      Effect.suspend(() => {
                        const stagedSessionUpdate = sessionUpdateHandlers[2];
                        if (stagedSessionUpdate === undefined) {
                          return Effect.die("replacement startup must buffer session updates");
                        }
                        return stagedSessionUpdate({
                          sessionId: "mock-session-3",
                          update: {
                            sessionUpdate: "available_commands_update",
                            availableCommands: [
                              {
                                name: "staged-command",
                                description: "published while the replacement starts",
                              },
                            ],
                          },
                        }).pipe(Effect.andThen(runtime.start()));
                      }),
                  }
                : {}),
          };
        },
      });
      const instanceId = ProviderInstanceId.make("acp-test-rollback-retry-generation");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          enablePostSettleContinuation: true,
          onAvailableCommandsUpdate: (commands) =>
            Effect.sync(() => {
              availableCommandUpdates.push(commands);
            }),
          registerExtensions: (context) =>
            Effect.sync(() => {
              backgroundMutationHandlers[registeredExtensionOrdinal] =
                context.applyBackgroundTaskMutation;
              registeredExtensionOrdinal += 1;
            }),
          makeRuntime,
        },
        selfInvocation,
        continuationRequests: { offer: () => Effect.void },
      });
      const threadId = ThreadId.make("thread-acp-rollback-retry-generation");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-rollback-retry-generation"),
        modelSelection,
        runtimePolicy,
      });
      if (runtime.hasPendingBackgroundWork === undefined) {
        return yield* Effect.die("ACP runtime must expose background work state");
      }
      const hasPendingBackgroundWork = runtime.hasPendingBackgroundWork;
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });

      yield* runtime.rollbackThread({
        providerThread,
        providerThreadTurns: [],
        target: {
          type: "thread_start",
          checkpointId: CheckpointId.make("checkpoint-acp-rollback-retry-generation"),
          appRunOrdinal: 0,
        },
      });

      assert.equal(runtimeOrdinalSeen, 3);
=======
        (mcp !== undefined && "env" in mcp && Array.isArray(mcp.env) ? mcp.env : undefined)?.find(
          (v) => v.name === "T3_ACP_MCP_AUTHORIZATION",
        )?.value,
        "Bearer rollback-target-token",
      );
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      assert.deepEqual(
        (yield* acp.harness.session.readThreadSnapshot({
          providerThread: rolledBack.providerThread,
        })).messages,
        [],
      );
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const failedReplacementHandler = sessionUpdateHandlers[1];
      const failedBackgroundMutationHandler = backgroundMutationHandlers[1];
      assert.isDefined(failedReplacementHandler);
      assert.isDefined(failedBackgroundMutationHandler);
      while (Option.isSome(yield* Queue.poll(events))) {}
      yield* failedReplacementHandler!({
        sessionId: "failed-replacement-session",
        update: {
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "stale failed replacement callback" },
        },
      });
      assert.isTrue(Option.isNone(yield* Queue.poll(events)));
      yield* failedBackgroundMutationHandler!({
        sessionId: "mock-session-3",
        taskId: "stale-failed-replacement-task",
        status: "running",
      });
      assert.isFalse(yield* hasPendingBackgroundWork);
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("settles a Grok background command that completed before an ACP v2 idle error", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const mockAgentPath = yield* bundledMockAgentPath;
      const instanceId = ProviderInstanceId.make("grok-idle-error-background");
      const adapter = yield* makeGrokAdapterV2({
        instanceId,
        settings: DEFAULT_GROK_SETTINGS,
        environment: {},
        hostPlatform: yield* HostProcess.Platform,
        selfInvocation: yield* resolveSelfInvocation(),
        makeRuntime: (input) =>
          makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_IDLE_ERROR: "grok-background" },
          })(input).pipe(Effect.flatMap(makeXAiPromptCompletionRuntime)),
      });
      const threadId = ThreadId.make("grok-idle-error-background");
      const modelSelection = { instanceId, model: "default" } as const;
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("grok-idle-error-background"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      const events = yield* runtime.events.pipe(
        Stream.takeUntil((event) => event.type === "turn.terminal"),
        Stream.runCollect,
      );
      const terminal = events.at(-1);
      assert.equal(terminal?.type === "turn.terminal" ? terminal.status : undefined, "failed");
      const command = events.findLast(
        (event) =>
          event.type === "turn_item.updated" &&
          event.turnItem.nativeItemRef?.nativeId === "call-idle-error-background",
=======
      const eventsBeforeSecond = sessionEventCount;
      yield* acp.harness.session.startTurn(
        yield* acp.turnInputFor(rolledBack.providerThread, "turn 2", 2, rollbackThreadId),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      );
      assert.equal(
        (yield* acp.harness.awaitEventOf("turn.terminal", (e) => e.runOrdinal === 2)).status,
        "completed",
      );
      yield* Effect.yieldNow;
      assert.isAbove(sessionEventCount, eventsBeforeSecond);
      assert.include(promptText(acp.controller().prompts().at(-1)), "<runtime_info>");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("keeps the running agent process on a conversation rollback in the same thread", () =>
    Effect.gen(function* () {
      const acp = yield* openAcpHarness();
      const rolledBack = yield* acp.harness.session.rollbackThread({
        providerThread: acp.thread.currentProviderThread(),
        providerThreadTurns: [],
        target: {
          type: "thread_start",
          checkpointId: CheckpointId.make("checkpoint-acp-rollback-keeps-process"),
          appRunOrdinal: 0,
        },
      });
      yield* acp.harness.session.ensureThread({
        threadId: acp.threadId,
        modelSelection: acp.modelSelection,
        runtimePolicy: acp.runtimePolicy,
        existingProviderThread: { ...rolledBack.providerThread, nativeThreadRef: null },
        forceNewNativeThread: true,
      });
      assert.equal(acp.closedRuntimes(), 0);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("closes the ACP runtime when the agent never answers session/close", () =>
    Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const makeRuntime = makeMockRuntime({
        childProcessSpawner,
        mockAgentPath,
        protocolEvents,
        environment: { VIBECODINGER_ACP_HANG_CLOSE_SESSION: "1" },
      });
=======
      const closeCalled = yield* Deferred.make<void>();
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
      let runtimeClosed = false;
      const instanceId = ProviderInstanceId.make("acp-unanswered-close");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        selfInvocation: yield* resolveSelfInvocation(),
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: (input) =>
            Effect.gen(function* () {
              const fake = yield* makeFakeAcpRuntime({
                sessionId: SESSION_ID,
                initializeResult: acpInit(),
                configOptions: DEFAULT_CONFIG_OPTIONS(),
                onCloseSession: () =>
                  Deferred.succeed(closeCalled, undefined).pipe(Effect.andThen(Effect.never)),
              });
              yield* Effect.addFinalizer(() =>
                Effect.sync(() => void (runtimeClosed = true)).pipe(
                  Effect.andThen(fake.controller.close()),
                ),
              );
              return fake.attach(input);
            }),
        },
      });
      const sessionScope = yield* Scope.make();
      yield* adapter
        .openSession({
          threadId: ThreadId.make("thread-acp-unanswered-close"),
          providerSessionId: ProviderSessionId.make("provider-session-acp-unanswered-close"),
          modelSelection: { instanceId, model: "default" },
          runtimePolicy: ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
            runtimeMode: "full-access",
            interactionMode: "default",
            cwd: process.cwd(),
          }),
        })
        .pipe(Effect.provideService(Scope.Scope, sessionScope));
      const closing = yield* Scope.close(sessionScope, Exit.void).pipe(Effect.forkDetach);
      yield* Deferred.await(closeCalled);
      yield* TestClock.adjust("10 seconds");
      yield* Fiber.join(closing);
      assert.isTrue(runtimeClosed);
    }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  // Oracle: Grok incident frames. Command completion must release the turn even
  // when the CLI keeps the prompt RPC and process alive. Command polls stay visible.
  it.live(
    "completes a structured Grok background command from poll with an unanswered prompt RPC",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const mockAgentPath = yield* bundledMockAgentPath;
        const instanceId = ProviderInstanceId.make("grok-background-completion");
        const adapter = yield* makeGrokAdapterV2({
          instanceId,
          settings: DEFAULT_GROK_SETTINGS,
          environment: {},
          hostPlatform: yield* HostProcess.Platform,
          selfInvocation: yield* resolveSelfInvocation(),
          makeRuntime: (input) =>
            makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_GROK_BACKGROUND_TASK_COMPLETION: "poll" },
            })(input).pipe(Effect.flatMap(makeXAiPromptCompletionRuntime)),
        });
        const threadId = ThreadId.make("grok-background-completion");
        const modelSelection = { instanceId, model: "default" } as const;
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("grok-background-completion"),
          modelSelection,
          runtimePolicy,
        });
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        );
        const observed = yield* Stream.fromQueue(events).pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runCollect,
        );
        const allEvents = [...observed];
        let next = yield* Queue.poll(events);
        while (Option.isSome(next)) {
          allEvents.push(next.value);
          next = yield* Queue.poll(events);
        }
        const terminals = allEvents.filter((event) => event.type === "turn.terminal");
        assert.deepEqual(
          terminals.map((event) => event.status),
          ["completed"],
        );
        const items = allEvents.flatMap((event) =>
          event.type === "turn_item.updated" ? [event.turnItem] : [],
        );
        assert.isFalse(items.some((item) => item.type === "subagent"));
        const command = items.findLast(
          (item) => item.nativeItemRef?.nativeId === "call-fb9d0000-0000-0000-0000-000000000026-29",
        );
        assert.equal(command?.type, "command_execution");
        assert.equal(command?.status, "completed");
        assert.isTrue(
          items.some((item) => item.nativeItemRef?.nativeId === "call-background-poll"),
          "command TaskOutput must retain its normal tool frame",
        );
      }).pipe(Effect.provide(layerTest)),
  );

  // Grok expands only a leading `/name`, so a picked leading `$name`
  // must reach it in that form; anything else keeps the user's text.
  it.live.each([
    { text: "$deploy ship it", sent: "/deploy ship it", native: true },
    { text: "ship $deploy", sent: "ship $deploy", native: false },
    { text: "$other ship it", sent: "$other ship it", native: false },
  ])("Grok sends $text with a picked skill as $sent", ({ text, sent, native }) =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const fileSystem = yield* FileSystem.FileSystem;
      const mockAgentPath = yield* bundledMockAgentPath;
      const hostPlatform = yield* HostProcess.Platform;
      // Stands in for `grok inspect --json`, the catalog behind the `$` picker.
      const catalog = { skills: [{ name: "deploy", source: { path: "/s/deploy/SKILL.md" } }] };
      const grokPath = writeFakeCli({
        directory: yield* fileSystem.makeTempDirectoryScoped(),
        name: "grok",
        source: `process.stdout.write(${JSON.stringify(`${JSON.stringify(catalog)}\n`)});\n`,
        platform: hostPlatform,
      });
      const protocolEvents = yield* Queue.unbounded<EffectAcpProtocol.AcpProtocolLogEvent>();
      const instanceId = ProviderInstanceId.make("grok-skill-mention");
      const adapter = yield* makeGrokAdapterV2({
        instanceId,
        settings: { ...DEFAULT_GROK_SETTINGS, binaryPath: grokPath },
        // The fake CLI needs `node` on its PATH.
        environment: { ...process.env },
        hostPlatform,
        selfInvocation: yield* resolveSelfInvocation(),
        makeRuntime: (input) =>
          makeMockRuntime({ childProcessSpawner, mockAgentPath, protocolEvents })(input).pipe(
            Effect.flatMap(makeXAiPromptCompletionRuntime),
          ),
      });
      const threadId = ThreadId.make("grok-skill-mention");
      const modelSelection = { instanceId, model: "default" } as const;
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("grok-skill-mention"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
          messageText: text,
        }),
      );
      const prompt = yield* Stream.fromQueue(protocolEvents).pipe(
        Stream.filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
        ),
        Stream.runHead,
      );
      const blocks = rawProtocolPromptTextBlocks(Option.getOrThrow(prompt));
      if (native) {
        // Same shape as a typed native command: one bare text block, no T3 instructions.
        assert.deepEqual(blocks, [{ type: "text", text: sent }]);
      } else {
        assert.isTrue(blocks.some((block) => block.text.includes(sent)));
        assert.isFalse(blocks.some((block) => block.text.trimStart().startsWith("/")));
      }
    }).pipe(Effect.provide(layerTest)),
  );

  // Command completion must release the turn even when the CLI keeps the prompt RPC and process
  // alive. Kill calls stay visible.
  it.live.each([
    { shape: "output_only", expectedCommand: { type: "command_execution", status: "completed" } },
    { shape: "variant_only", expectedCommand: { type: "command_execution", status: "completed" } },
    { shape: "killed", expectedCommand: { type: "command_execution", status: "completed" } },
    {
      shape: "already_exited",
      expectedCommand: { type: "command_execution", status: "completed" },
    },
    {
      shape: "known_failure",
      expectedCommand: { type: "command_execution", status: "failed", output: "known failure\n" },
    },
  ] as const)(
    "completes a Grok KillTask command ($shape) and preserves any known result",
    ({ shape, expectedCommand }) =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const mockAgentPath = yield* bundledMockAgentPath;
        const instanceId = ProviderInstanceId.make("grok-kill-completion");
        const adapter = yield* makeGrokAdapterV2({
          instanceId,
          settings: DEFAULT_GROK_SETTINGS,
          environment: {},
          hostPlatform: yield* HostProcess.Platform,
          selfInvocation: yield* resolveSelfInvocation(),
          makeRuntime: (input) =>
            makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_GROK_KILL_TASK_SHAPE: shape },
            })(input).pipe(Effect.flatMap(makeXAiPromptCompletionRuntime)),
        });
        const threadId = ThreadId.make("grok-kill-completion");
        const modelSelection = { instanceId, model: "default" } as const;
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("grok-kill-completion"),
          modelSelection,
          runtimePolicy,
        });
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        );
        const observed = yield* Stream.fromQueue(events).pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runCollect,
        );
        const allEvents = [...observed];
        let next = yield* Queue.poll(events);
        while (Option.isSome(next)) {
          allEvents.push(next.value);
          next = yield* Queue.poll(events);
        }
        const terminals = allEvents.filter((event) => event.type === "turn.terminal");
        assert.deepEqual(
          terminals.map((event) => event.status),
          ["completed"],
        );
        const items = allEvents.flatMap((event) =>
          event.type === "turn_item.updated" ? [event.turnItem] : [],
        );
        assert.isFalse(items.some((item) => item.type === "subagent"));
        const command = items.findLast(
          (item) => item.nativeItemRef?.nativeId === "kill-target-command",
        );
        assert.deepInclude(command, expectedCommand);
        assert.isTrue(
          items.some((item) => item.nativeItemRef?.nativeId === "kill-command"),
          "KillTask must retain its normal tool frame",
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("keeps an agent's empty-valued default choice selectable", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const instanceId = ProviderInstanceId.make("acp-test");
      let agentDescriptor: ProviderOptionDescriptor | undefined;
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_EMPTY_DEFAULT_AGENT_OPTION: "1" },
            protocolEvents,
          }),
          onSessionConfigurationUpdate: (configOptions, modeState) =>
            Effect.sync(() => {
              agentDescriptor = acpProviderOptionDescriptors({ configOptions, modeState }).find(
                (descriptor) => descriptor.id === "agent",
              );
            }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-empty-default-agent");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const customAgentSelection = {
        instanceId,
        model: "default",
        options: [{ id: "agent", value: "example" }],
      } satisfies ModelSelection;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-empty-default-agent"),
        modelSelection: customAgentSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection: customAgentSelection,
        runtimePolicy,
      });
      assert.deepEqual(agentDescriptor, {
        id: "agent",
        label: "Agent",
        type: "select",
        options: [
          { id: ACP_EMPTY_OPTION_VALUE, label: "Copilot" },
          { id: "example", label: "example" },
        ],
        currentValue: "example",
      });

      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          modelSelection: {
            instanceId,
            model: "default",
            options: [{ id: "agent", value: ACP_EMPTY_OPTION_VALUE }],
          },
          now: yield* DateTime.now,
        }),
      );
      yield* runtime.events.pipe(
        Stream.filter((event) => event.type === "turn.terminal"),
        Stream.runHead,
      );

      assert.equal(
        agentDescriptor?.type === "select" ? agentDescriptor.currentValue : undefined,
        ACP_EMPTY_OPTION_VALUE,
      );
      const sentAgentValues = Array.from(yield* Queue.takeAll(protocolEvents))
        .filter(
          (event) =>
            event.direction === "outgoing" &&
            rawProtocolMethod(event) === "session/set_config_option" &&
            rawProtocolRequestParam(event, "configId") === "agent",
        )
        .map((event) => rawProtocolRequestParam(event, "value"));
      assert.deepEqual(sentAgentValues, ["example", ""]);
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("terminalizes an empty successful foreground Bash tool when the turn completes", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: (runtimeOrdinal) =>
              runtimeOrdinal === 1
                ? { VIBECODINGER_ACP_EMIT_EMPTY_SUCCESSFUL_BASH_THEN_HANG: "1" }
                : {},
            ownDetachedProcessGroup: true,
            processGroupTerminationGrace: 0,
            protocolEvents,
          }),
          normalizeToolCall: normalizeXAiAcpToolCallState,
          restartRuntimeAfterInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-empty-successful-bash");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-empty-successful-bash"),
        modelSelection,
        runtimePolicy,
      });
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime.startTurn(
        makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
      );

      const statuses: string[] = [];
      let runningStartedAt: DateTime.Utc | null = null;
      let completedStartedAt: DateTime.Utc | null = null;
      let completedAt: DateTime.Utc | null = null;
      let completedInput: string | null = null;
      let completedOutput: string | null | undefined;
      let completedExitCode: number | null | undefined;
      let runningProjectedExitCode: number | undefined = undefined;
      let terminal = false;
      while (!terminal) {
        const event = yield* Queue.take(events);
        if (
          event.type === "turn_item.updated" &&
          event.turnItem.nativeItemRef?.nativeId === "tool-call-empty-success-1"
        ) {
          statuses.push(event.turnItem.status);
          if (event.turnItem.status === "running") {
            runningStartedAt ??= event.turnItem.startedAt;
            if (event.turnItem.type === "command_execution") {
              runningProjectedExitCode = event.turnItem.exitCode;
            }
          }
          if (event.turnItem.status === "completed") {
            completedStartedAt = event.turnItem.startedAt;
            completedAt = event.turnItem.completedAt;
            if (event.turnItem.type === "command_execution") {
              completedInput = event.turnItem.input;
              completedOutput = event.turnItem.output;
              completedExitCode = event.turnItem.exitCode;
            }
          }
        }
        if (event.type === "turn.terminal") terminal = true;
      }

      assert.deepEqual(statuses, ["running", "running", "completed"]);
      assert.deepEqual(completedStartedAt, runningStartedAt);
      assert.isNotNull(completedAt);
      assert.equal(completedInput, "true");
      assert.equal(completedOutput, undefined);
      assert.equal(
        runningProjectedExitCode,
        undefined,
        "mid-stream exit_code must not project until the tool is terminal",
      );
      assert.equal(completedExitCode, 0);

      yield* Queue.takeAll(protocolEvents);
      yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 2 }),
        )
        .pipe(Effect.forkScoped);
      yield* Stream.fromQueue(protocolEvents).pipe(
        Stream.filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
        ),
        Stream.runHead,
      );
      const secondProviderTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:2"),
      });
      yield* runtime.interruptTurn({
        providerThread,
        providerTurnId: secondProviderTurnId,
        requestRuntimeRestart: true,
      });
      yield* runtime.startTurn(
        makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 3 }),
      );
      const loadAfterRestart = yield* Stream.fromQueue(protocolEvents).pipe(
        Stream.filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/resume",
        ),
        Stream.runHead,
      );
      assert.isTrue(Option.isSome(loadAfterRestart));
    }).pipe(Effect.provide(layerTest)),
  );

=======
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  it.effect("drains native ACP cancellation before admitting the next prompt", () =>
    Effect.gen(function* () {
      const cancelRequested = yield* Deferred.make<void>();
      const releaseCancel = yield* Deferred.make<void>();
      let promptCount = 0;
      const acp = yield* openAcpHarness({
        flavor: {
          extractSubagentUpdate: (tool) =>
            tool.toolCallId === "native-failed-tool"
              ? {
                  nativeTaskId: tool.toolCallId,
                  childSessionId: null,
                  prompt: "Run a command",
                  title: null,
                  model: null,
                  status: tool.status === "failed" ? "failed" : "running",
                  result: tool.status === "failed" ? "Permission denied" : null,
                  suppressNormalTool: tool.status !== "failed",
                }
              : undefined,
          isCancelledToolCall: Schema.is(
            Schema.Struct({
              update: Schema.Struct({
                toolCallId: Schema.Literals(["native-cancel-tool", "native-unseen-cancel-tool"]),
              }),
            }),
          ),
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath: yield* bundledMockAgentPath,
            environment: { VIBECODINGER_ACP_COMPLETE_FIRST_PROMPT_ON_CANCEL: "1" },
            protocolEvents,
            cancelBehavior: "wait-for-prompt",
            wrapRuntime: (runtime) => {
              native.current = runtime;
              return runtime;
            },
=======
        },
        runtime: {
          onCancel: Effect.fn("nativeCancel.onCancel")(function* (ctrl) {
            yield* Deferred.succeed(cancelRequested, undefined);
            yield* ctrl.emitSessionUpdate(u.thought("native-cancel-received"));
          }),
          onPrompt: Effect.fn("nativeCancel.onPrompt")(function* (_p, _o, ctrl) {
            if (++promptCount > 1) return END_TURN;
            yield* emit(
              ctrl,
              u.tcu("native-cancel-tool", {
                title: "Long command",
                kind: "execute",
                status: "in_progress",
              }),
              u.tcu("native-failed-tool", {
                title: "Failing command",
                kind: "execute",
                status: "in_progress",
              }),
            );
            yield* Deferred.await(cancelRequested);
            yield* Deferred.await(releaseCancel);
            const textContent = (text: string) => [
              { type: "content", content: { type: "text", text } },
            ];
            yield* emit(
              ctrl,
              u.tcu("native-failed-tool", {
                status: "failed",
                content: textContent("Permission denied"),
              }),
              u.tcu("native-cancel-tool", { status: "failed", content: textContent("Cancelled.") }),
              u.tcu("native-unseen-cancel-tool", {
                title: "Cancelled command",
                kind: "execute",
                status: "failed",
                content: textContent("Cancelled."),
              }),
              u.tcu("native-cancel-tool", { content: textContent("Cancelled. exit 130") }),
            );
            return { stopReason: "cancelled" as const };
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          }),
        },
      });
      const t1 = yield* acp.thread.startTurn("turn 1");
      yield* acp.harness.awaitEventOf(
        "turn_item.updated",
        (e) => e.turnItem.nativeItemRef?.nativeId === "native-cancel-tool",
      );
      const interrupt = yield* t1.interrupt().pipe(Effect.forkScoped);
      yield* Deferred.await(cancelRequested);
      yield* Deferred.succeed(releaseCancel, undefined);
      yield* Fiber.join(interrupt);
      assert.equal((yield* t1.awaitTerminal()).status, "interrupted");

      const items = acp.harness.turnItems(t1);
      const lastByNative = (id: string) => items.findLast((i) => i.nativeItemRef?.nativeId === id);
      const cmd = lastByNative("native-cancel-tool");
      assert.equal(lastByNative("native-unseen-cancel-tool")?.status, "interrupted");
      assert.equal(cmd?.status, "interrupted");
      assert.include(cmd?.type === "command_execution" ? cmd.output : "", "exit 130");
      const failure = lastByNative("native-failed-tool");
      assert.equal(failure?.status, "failed");
      assert.include(
        failure?.type === "command_execution" ? failure.output : "",
        "Permission denied",
      );
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      yield* runtime.startTurn(
        makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 2 }),
      );
      const nextTerminal = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) => event.type === "turn.terminal" && event.providerTurnId !== providerTurnId,
          ),
          Stream.runHead,
        ),
      );
      assert.equal(nextTerminal.type === "turn.terminal" && nextTerminal.status, "completed");
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("cancels pending permission requests while interrupting an ACP turn", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const releaseCancel = yield* Deferred.make<void>();
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_TOOL_CALLS: "1" },
            wrapCancel: (cancel) => Deferred.await(releaseCancel).pipe(Effect.andThen(cancel)),
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-cancel-permission");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-cancel-permission"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime.startTurn(
        makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
      );

      const pendingRequest = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
          ),
          Stream.runHead,
        ),
      );
      if (
        pendingRequest.type !== "runtime_request.updated" ||
        pendingRequest.runtimeRequest.providerTurnId === null
      ) {
        return yield* Effect.die("Expected a pending ACP permission request with a provider turn");
      }

      const interruptFiber = yield* runtime
        .interruptTurn({
          providerThread,
          providerTurnId: pendingRequest.runtimeRequest.providerTurnId,
        })
        .pipe(Effect.forkScoped);

      const cancelledRequest = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" &&
              event.runtimeRequest.id === pendingRequest.runtimeRequest.id &&
              event.runtimeRequest.status === "cancelled",
          ),
          Stream.runHead,
        ),
      );
      assert.equal(cancelledRequest.type, "runtime_request.updated");
      yield* Deferred.succeed(releaseCancel, undefined);
      yield* Fiber.join(interruptFiber);
      const terminal = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter((event) => event.type === "turn.terminal"),
          Stream.runHead,
        ),
      );
      assert.equal(terminal.type, "turn.terminal");
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("keeps hard teardown excluded until a permission response is enqueued", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const responseEnqueued = yield* Deferred.make<void>();
      const releaseResponseAcknowledgement = yield* Deferred.make<void>();
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_TOOL_CALLS: "1" },
            wrapOutgoingResponse: (onOutgoingResponse) => (requestId) =>
              Deferred.succeed(responseEnqueued, undefined).pipe(
                Effect.andThen(Deferred.await(releaseResponseAcknowledgement)),
                Effect.andThen(onOutgoingResponse(requestId)),
              ),
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-response-wins-permission");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-response-wins-permission"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      const pending = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
          ),
          Stream.runHead,
        ),
      );
      if (
        pending.type !== "runtime_request.updated" ||
        pending.runtimeRequest.providerTurnId === null
      ) {
        return yield* Effect.die("Expected a pending permission request");
      }
      const responseFiber = yield* runtime
        .respondToRuntimeRequest({ requestId: pending.runtimeRequest.id, decision: "accept" })
        .pipe(Effect.forkScoped);
      yield* Deferred.await(responseEnqueued);
      const interruptFiber = yield* runtime
        .interruptTurn({
          providerThread,
          providerTurnId: pending.runtimeRequest.providerTurnId,
          requestRuntimeRestart: true,
        })
        .pipe(Effect.forkScoped);
      yield* Effect.yieldNow;
      assert.isUndefined(responseFiber.pollUnsafe());
      assert.isUndefined(interruptFiber.pollUnsafe());

      yield* Deferred.succeed(releaseResponseAcknowledgement, undefined);
      yield* Fiber.join(responseFiber);
      yield* Fiber.join(interruptFiber);
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("asks form fields with their fixed choices and answers in the declared types", () =>
    Effect.gen(function* () {
      const { questions, response } = yield* runFormElicitation({
        name: "typed",
        requestedSchema: {
          type: "object",
          properties: {
            color: { type: "string", title: "Color", enum: ["red", "green"] },
            size: {
              type: "string",
              oneOf: [
                { const: "m", title: "Medium" },
                { const: "l", title: "Large" },
              ],
            },
            tags: { type: "array", items: { type: "string", enum: ["a", "b", "c"] } },
            areas: {
              type: "array",
              items: {
                anyOf: [
                  { const: "api", title: "API", description: "Server routes" },
                  { const: "ui", title: "Interface" },
                ],
              },
            },
            confirm: { type: "boolean" },
            count: { type: "integer" },
            ratio: { type: "number" },
            limit: { type: "integer" },
            note: { type: "string", enum: null },
          },
          required: ["color", "tags", "confirm", "count"],
        },
        answer: (asked) => {
          const byId = new Map(asked.map((question) => [question.id, question]));
          return {
            color: optionValues(byId.get("color"))?.[1],
            size: optionValues(byId.get("size"))?.[1],
            tags: ["c", "a", "unknown", "a"],
            areas: optionValues(byId.get("areas"))?.toReversed(),
            confirm: optionValues(byId.get("confirm"))?.[1],
            count: "3",
            ratio: " 0.5 ",
            // Not an integer: omitted, since the field is optional.
            limit: "3.7",
            note: "hi",
            extra: "not in the form",
          };
        },
      });
      assert.deepStrictEqual(
        questions?.map((question) => ({
          id: question.id,
          labels: question.options.map((option) => option.label),
          values: optionValues(question),
          multiSelect: question.multiSelect,
          allowCustomAnswer: question.allowCustomAnswer,
        })),
        [
          {
            id: "color",
            labels: ["red", "green"],
            values: ["red", "green"],
            multiSelect: undefined,
            allowCustomAnswer: false,
          },
          {
            id: "size",
            labels: ["Medium", "Large"],
            values: ["m", "l"],
            multiSelect: undefined,
            allowCustomAnswer: false,
          },
          {
            id: "tags",
            labels: ["a", "b", "c"],
            values: ["a", "b", "c"],
            multiSelect: true,
            allowCustomAnswer: false,
          },
          {
            id: "areas",
            labels: ["API", "Interface"],
            values: ["api", "ui"],
            multiSelect: true,
            allowCustomAnswer: false,
          },
          {
            id: "confirm",
            labels: ["true", "false"],
            values: ["true", "false"],
            multiSelect: undefined,
            allowCustomAnswer: false,
          },
          ...["count", "ratio", "limit", "note"].map((id) => ({
            id,
            labels: [],
            values: [],
            multiSelect: undefined,
            allowCustomAnswer: undefined,
          })),
        ],
      );
      assert.deepStrictEqual(response, {
        action: "accept",
        content: {
          color: "green",
          size: "l",
          tags: ["c", "a"],
          areas: ["ui", "api"],
          confirm: false,
          count: 3,
          ratio: 0.5,
          note: "hi",
        },
      });
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("keeps explicit empty selections and checks selection counts", () =>
    Effect.gen(function* () {
      const items = { type: "string", enum: ["a", "b", "c"] };
      const requestedSchema = {
        type: "object",
        properties: {
          none: { type: "array", items, default: [] },
          all: { type: "array", items, maxItems: 3 },
          optionalNone: { type: "array", items },
          some: { type: "array", items, minItems: 1 },
          tooMany: { type: "array", items, maxItems: 1 },
          single: { type: "array", items },
          unknownOnly: { type: "array", items },
          omitted: { type: "array", items },
        },
        required: ["none", "all", "some"],
      };
      const accepted = yield* runFormElicitation({
        name: "selection-counts",
        requestedSchema,
        answer: () => ({
          none: [],
          all: ["a", "b", "c"],
          optionalNone: [],
          some: ["b"],
          // Optional and not valid selections, so they are left out.
          tooMany: ["a", "b"],
          single: "a",
          unknownOnly: ["z"],
        }),
      });
      assert.deepStrictEqual(accepted.response, {
        action: "accept",
        content: { none: [], all: ["a", "b", "c"], optionalNone: [], some: ["b"] },
      });
      const belowMinimum = yield* runFormElicitation({
        name: "selection-below-minimum",
        requestedSchema,
        answer: () => ({ none: [], all: ["a"], some: [] }),
      });
      assert.deepStrictEqual(belowMinimum.response, { action: "cancel" });
      const requiredOmitted = yield* runFormElicitation({
        name: "selection-required-omitted",
        requestedSchema,
        answer: () => ({ all: ["a"], some: ["a"] }),
      });
      assert.deepStrictEqual(requiredOmitted.response, { action: "cancel" });
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("answers a field named __proto__ like any other field", () =>
    Effect.gen(function* () {
      const { questions, response } = yield* runFormElicitation({
        name: "proto-field",
        requestedSchema: {
          type: "object",
          properties: {
            ["__proto__"]: { type: "string", enum: ["a", "b"] },
            name: { type: "string" },
          },
          required: ["__proto__", "name"],
        },
        answer: () => ({ ["__proto__"]: "b", name: "hi" }),
      });
      assert.deepStrictEqual(
        questions?.map((question) => question.id),
        ["__proto__", "name"],
      );
      assert.deepStrictEqual(response, {
        action: "accept",
        content: { ["__proto__"]: "b", name: "hi" },
      });
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("declines a form whose selection counts the client cannot answer, without asking", () =>
    Effect.gen(function* () {
      const items = { type: "string", enum: ["a", "b"] };
      for (const [name, bounds] of [
        ["min-above-max", { minItems: 2, maxItems: 1 }],
        ["min-above-options", { minItems: 3 }],
        ["empty-only", { maxItems: 0 }],
      ] as const) {
        const { questions, response } = yield* runFormElicitation({
          name,
          requestedSchema: {
            type: "object",
            properties: { tags: { type: "array", items, ...bounds } },
          },
          answer: () => assert.fail("an impossible form must not reach the user"),
        });
        assert.isUndefined(questions);
        assert.deepStrictEqual(response, { action: "decline" });
      }
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("cancels a form whose required answer does not fit, or that is dismissed", () =>
    Effect.gen(function* () {
      const requestedSchema = {
        type: "object",
        properties: { count: { type: "integer" }, note: { type: "string" } },
        required: ["count"],
      };
      const invalid = yield* runFormElicitation({
        name: "invalid-required",
        requestedSchema,
        answer: () => ({ count: "two", note: "hi" }),
      });
      assert.deepStrictEqual(invalid.response, { action: "cancel" });
      const dismissed = yield* runFormElicitation({
        name: "dismissed",
        requestedSchema,
        answer: () => undefined,
      });
      assert.deepStrictEqual(dismissed.response, { action: "cancel" });
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("declines a form with a field it cannot ask for, without asking", () =>
    Effect.gen(function* () {
      const { questions, response } = yield* runFormElicitation({
        name: "unsupported",
        requestedSchema: {
          type: "object",
          properties: {
            color: { type: "string", enum: ["red"] },
            files: { type: "array", items: { type: "_upload" } },
          },
        },
        answer: () => assert.fail("an unsupported form must not reach the user"),
      });
      assert.isUndefined(questions);
      assert.deepStrictEqual(response, { action: "decline" });
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("auto-approves tagged MCP elicitations under full-access policy", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const instanceId = ProviderInstanceId.make("acp-test-mcp-approval-elicitation");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_MCP_TOOL_APPROVAL_ELICITATION: "1" },
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-mcp-approval-elicitation");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-mcp-approval-elicitation"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      const events = Array.from(
        yield* runtime.events.pipe(
          Stream.takeUntil((event) => event.type === "turn.terminal"),
          Stream.runCollect,
        ),
      );

      assert.isFalse(events.some((event) => event.type === "runtime_request.updated"));
      assert.isTrue(events.some((event) => event.type === "turn.terminal"));
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("fails a held native response acknowledgement before normal session close", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const responseWritten = yield* Deferred.make<void>();
      const releaseResponseAcknowledgement = yield* Deferred.make<void>();
      const responseLifecycle: Array<string> = [];
      const responseFailed = yield* Deferred.make<void>();
      const instanceId = ProviderInstanceId.make("acp-test-normal-close-held-response");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_TOOL_CALLS: "1" },
            wrapOutgoingResponse: (onOutgoingResponse) => (requestId) =>
              Deferred.succeed(responseWritten, undefined).pipe(
                Effect.andThen(Deferred.await(releaseResponseAcknowledgement)),
                Effect.andThen(onOutgoingResponse(requestId)),
              ),
          }),
        },
        selfInvocation,
        testHooks: {
          onNativeResponseLifecycle: (event) =>
            Effect.sync(() => {
              responseLifecycle.push(event.type);
              if (event.type === "failed") Deferred.doneUnsafe(responseFailed, Effect.void);
            }),
        },
      });
      const threadId = ThreadId.make("thread-acp-normal-close-held-response");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "approval-required",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const sessionScope = yield* Scope.make();
      const runtime = yield* adapter
        .openSession({
          threadId,
          providerSessionId: ProviderSessionId.make(
            "provider-session-acp-normal-close-held-response",
          ),
          modelSelection,
          runtimePolicy,
        })
        .pipe(Effect.provideService(Scope.Scope, sessionScope));
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
        }),
      );
      const pending = Option.getOrThrow(
        yield* runtime.events.pipe(
          Stream.filter(
            (event) =>
              event.type === "runtime_request.updated" && event.runtimeRequest.status === "pending",
          ),
          Stream.runHead,
        ),
      );
      if (pending.type !== "runtime_request.updated") {
        return yield* Effect.die("Expected a pending permission request");
      }
      const responseFiber = yield* runtime
        .respondToRuntimeRequest({ requestId: pending.runtimeRequest.id, decision: "accept" })
        .pipe(Effect.exit, Effect.forkScoped);
      yield* Deferred.await(responseWritten);

      const closeFiber = yield* Scope.close(sessionScope, Exit.void).pipe(Effect.forkScoped);
      yield* Deferred.await(responseFailed);
      const responseExit = yield* Fiber.join(responseFiber);
      if (Exit.isSuccess(responseExit)) {
        assert.fail("normal close must fail a response whose transport acknowledgement is held");
      }
      assert.include(Cause.pretty(responseExit.cause), "ACP session transport closed");
      assert.include(responseLifecycle, "removed");
      assert.include(responseLifecycle, "failed");
      yield* Deferred.succeed(releaseResponseAcknowledgement, undefined);
      yield* Fiber.join(closeFiber);
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("treats a second hard Stop as success when the turn is already gone", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: false,
          restartRuntimeAfterInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            ownDetachedProcessGroup: true,
            processGroupTerminationGrace: 0,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            protocolEvents,
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-double-stop");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-double-stop"),
        modelSelection,
        runtimePolicy,
      });
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime
        .startTurn(makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }))
        .pipe(Effect.forkScoped);
      yield* Stream.fromQueue(protocolEvents).pipe(
        Stream.filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
        ),
        Stream.runHead,
      );
      const providerTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
      });
      yield* runtime.interruptTurn({
        providerThread,
        providerTurnId,
        requestRuntimeRestart: true,
      });
      const second = yield* Effect.exit(
        runtime.interruptTurn({
          providerThread,
          providerTurnId,
          requestRuntimeRestart: true,
        }),
      );
      assert.isTrue(Exit.isSuccess(second), "duplicate hard Stop must be idempotent");
      let terminal: string | null = null;
      while (terminal === null) {
        const event = yield* Queue.take(events);
        if (event.type === "turn.terminal" && event.providerTurnId === providerTurnId) {
          terminal = event.status;
        }
      }
      assert.equal(terminal, "interrupted");
=======
      assert.equal(items.findLast((i) => i.type === "subagent")?.status, "failed");
      assert.equal((yield* acp.thread.turn("turn 2")).terminal.status, "completed");
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "wires form elicitations across accept, cancel, decline, and full-access MCP auto-approve",
    () =>
      Effect.gen(function* () {
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const idAllocator = yield* IdAllocator.IdAllocatorV2;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const instanceId = ProviderInstanceId.make("acp-test");
        let subagentPhase: "spawn" | "complete" = "spawn";
        const promptSettled = yield* Deferred.make<void>();
        const adapter = yield* makeAcpAdapterV2({
          testHooks: {
            afterPromptSettledWithBackgroundWork: () =>
              Deferred.succeed(promptSettled, undefined).pipe(Effect.asVoid),
          },
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            deferFinalizeForBackgroundWork: true,
            extractSubagentUpdate: (toolCall) =>
              toolCall.toolCallId !== "tool-call-generic-1"
                ? undefined
                : subagentPhase === "spawn"
                  ? {
                      nativeTaskId: "task-generic-1",
                      prompt: "background subagent",
                      title: "background subagent",
                      model: null,
                      status: "running",
                      childSessionId: null,
                      result: null,
                    }
                  : {
                      nativeTaskId: "task-generic-1",
                      prompt: "",
                      title: null,
                      model: null,
                      status: "completed",
                      childSessionId: null,
                      result: "SUB_DONE",
                    },
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" },
            }),
          },
          selfInvocation,
        });
        const threadId = ThreadId.make("thread-acp-subagent-carryover");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-subagent-carryover"),
          modelSelection,
          runtimePolicy,
        });
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const now = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
        );
        yield* Deferred.await(promptSettled);

        const firstProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
        });
        yield* runtime.interruptTurn({ providerThread, providerTurnId: firstProviderTurnId });

        let subagentTurnItemId: string | null = null;
        let firstTerminalStatus: string | null = null;
        while (firstTerminalStatus === null) {
          const event = yield* Queue.take(events);
          if (event.type === "turn_item.updated" && event.turnItem.type === "subagent") {
            subagentTurnItemId = event.turnItem.id;
          }
          if (event.type === "turn.terminal" && event.providerTurnId === firstProviderTurnId) {
            firstTerminalStatus = event.status;
          }
        }
        assert.equal(firstTerminalStatus, "interrupted");
        assert.notEqual(subagentTurnItemId, null);

        subagentPhase = "complete";
        const secondNow = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: secondNow,
            ordinal: 2,
          }),
        );
        const secondProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:2"),
        });
        let carriedItemStatus: string | null = null;
        let secondTerminalStatus: string | null = null;
        while (secondTerminalStatus === null) {
          const event = yield* Queue.take(events);
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.type === "subagent" &&
            event.turnItem.id === subagentTurnItemId
          ) {
            carriedItemStatus = event.turnItem.status;
          }
          if (event.type === "turn.terminal" && event.providerTurnId === secondProviderTurnId) {
            secondTerminalStatus = event.status;
          }
        }
        assert.equal(carriedItemStatus, "completed");
        assert.equal(secondTerminalStatus, "completed");
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "projects a child terminal in the completed-root finalization window exactly once",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const idAllocator = yield* IdAllocator.IdAllocatorV2;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const baseClock = yield* Clock.Clock;
        const finalizationClockRead = yield* Deferred.make<void>();
        const releaseFinalizationClockRead = yield* Deferred.make<void>();
        let blockNextClockRead = false;
        const blockingClock: Clock.Clock = {
          ...baseClock,
          currentTimeMillis: Effect.suspend(() => {
            if (!blockNextClockRead) return baseClock.currentTimeMillis;
            blockNextClockRead = false;
            return Deferred.succeed(finalizationClockRead, undefined).pipe(
              Effect.andThen(Deferred.await(releaseFinalizationClockRead)),
              Effect.andThen(baseClock.currentTimeMillis),
            );
          }),
        };
        yield* Effect.gen(function* () {
          const instanceId = ProviderInstanceId.make("acp-test");
          const firstChildSessionId = "mock-child-session-finalize-window-first";
          const secondChildSessionId = "mock-child-session-finalize-window-second";
          let firstSubagentStatus: "running" | "completed" = "running";
          let secondSubagentStatus: "waiting" | "completed" = "waiting";
          type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
          let sessionUpdateHandler:
            | Parameters<RuntimeService["handleSessionUpdate"]>[0]
            | undefined;
          const promptSettled = yield* Deferred.make<void>();
          const adapter = yield* makeAcpAdapterV2({
            testHooks: {
              afterPromptSettledWithBackgroundWork: () =>
                Deferred.succeed(promptSettled, undefined).pipe(Effect.asVoid),
            },
            instanceId,
            flavor: {
              driver: ACP_TEST_DRIVER,
              capabilities: AcpProviderCapabilitiesV2,
              deferFinalizeForBackgroundWork: true,
              enablePostSettleContinuation: true,
              extractSubagentUpdate: (toolCall) => {
                if (toolCall.toolCallId === "tool-call-generic-1") {
                  return {
                    nativeTaskId: "task-finalize-window-first",
                    prompt: "first background subagent",
                    title: "first background subagent",
                    model: null,
                    status: firstSubagentStatus,
                    childSessionId: firstChildSessionId,
                    result: firstSubagentStatus === "completed" ? "FIRST_DONE" : null,
                    suppressNormalTool: true,
                  };
                }
                if (toolCall.toolCallId === "tool-call-generic-2") {
                  return {
                    nativeTaskId: "task-finalize-window-second",
                    prompt: "second background subagent",
                    title: "second background subagent",
                    model: null,
                    status: secondSubagentStatus,
                    childSessionId: secondChildSessionId,
                    result: secondSubagentStatus === "completed" ? "SECOND_DONE" : null,
                    suppressNormalTool: true,
                  } as AcpAdapterV2SubagentUpdate;
                }
                return undefined;
              },
              makeRuntime: makeMockRuntime({
                childProcessSpawner,
                mockAgentPath,
                environment: { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" },
                wrapRuntime: (runtime) => ({
                  ...runtime,
                  handleSessionUpdate: (handler) =>
                    Effect.sync(() => {
                      sessionUpdateHandler = handler;
                    }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
                }),
=======
        const runForm = Effect.fn("runForm")(function* (
          requestedSchema: FormSchema,
          opts: {
            readonly runtimeMode?: RuntimeMode;
            readonly meta?: EffectAcpSchema.CreateElicitationRequest["_meta"];
            readonly answer?: (
              q: ReadonlyArray<OrchestrationV2UserInputQuestion>,
            ) => ProviderUserInputAnswers | undefined;
          } = {},
        ) {
          let response: EffectAcpSchema.CreateElicitationResponse | undefined;
          const acp = yield* openAcpHarness({
            runtimeMode: opts.runtimeMode ?? "approval-required",
            runtime: {
              onPrompt: Effect.fn("form.onPrompt")(function* (_p, _o, ctrl) {
                response = yield* ctrl.requestElicitation({
                  sessionId: SESSION_ID,
                  message: "Approve this request?",
                  mode: "form",
                  requestedSchema,
                  ...(opts.meta ? { _meta: opts.meta } : {}),
                });
                return END_TURN;
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
              }),
            },
          });
          const t1 = yield* acp.thread.startTurn("go");
          const first = yield* acp.harness.awaitEvent(
            (
              e,
            ): e is
              | Extract<typeof e, { type: "turn.terminal" }>
              | (Extract<typeof e, { type: "turn_item.updated" }> & {
                  readonly turnItem: Extract<
                    Extract<typeof e, { type: "turn_item.updated" }>["turnItem"],
                    { type: "user_input_request" }
                  >;
                }) =>
              e.type === "turn.terminal" ||
              (e.type === "turn_item.updated" && e.turnItem.type === "user_input_request"),
          );
          if (first.type === "turn_item.updated" && first.turnItem.type === "user_input_request") {
            const answers = opts.answer?.(first.turnItem.questions);
            yield* t1.respond({
              requestId: first.turnItem.requestId,
              ...(answers ? { answers } : {}),
            });
            yield* t1.awaitTerminal();
          }
          return { response, requests: acp.eventsOf("runtime_request.updated") };
        });

        const schema: FormSchema = {
          type: "object",
          properties: {
            color: { type: "string", enum: ["red", "green"] },
            count: { type: "integer" },
            confirm: { type: "boolean" },
          },
          required: ["color", "count", "confirm"],
        };
        assert.deepStrictEqual(
          (yield* runForm(schema, {
            answer: (q) => ({
              color: q[0]?.options[1]?.value ?? "",
              count: "3",
              confirm: q[2]?.options[1]?.value ?? "",
            }),
          })).response,
          { action: "accept", content: { color: "green", count: 3, confirm: false } },
        );
        assert.deepStrictEqual(
          (yield* runForm(schema, {
            answer: () => ({ color: "green", count: "two", confirm: "false" }),
          })).response,
          { action: "cancel" },
        );
        assert.deepStrictEqual((yield* runForm(schema, { answer: () => undefined })).response, {
          action: "cancel",
        });
        assert.deepStrictEqual(
          (yield* runForm({
            type: "object",
            properties: { files: { type: "array", items: { type: "_upload" as never } } },
          })).response,
          { action: "decline" },
        );
        const auto = yield* runForm(
          { type: "object", properties: { approved: { type: "boolean" } } },
          { runtimeMode: "full-access", meta: { codex_approval_kind: "mcp_tool_call" } },
        );
        assert.isEmpty(auto.requests);
        assert.equal(auto.response?.action, "accept");
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect("retains finalized ACP prompts until every wire call settles", () =>
    Effect.gen(function* () {
      const prompts =
        yield* Queue.unbounded<
          Deferred.Deferred<EffectAcpSchema.PromptResponse, EffectAcpErrors.AcpError>
        >();
      const callbacks = yield* Queue.unbounded<void>();
      let reportForegroundWork: AcpAdapterV2ExtensionContext["reportForegroundWork"] | undefined;
      const acp = yield* openAcpHarness({
        flavor: {
          registerExtensions: (ctx) =>
            Effect.sync(() => void (reportForegroundWork = ctx.reportForegroundWork)),
        },
        testHooks: {
          afterPromptCallback: () => Queue.offer(callbacks, undefined).pipe(Effect.asVoid),
        },
        runtime: {
          onPrompt: Effect.fn("wireRetain.onPrompt")(function* () {
            const d = yield* Deferred.make<
              EffectAcpSchema.PromptResponse,
              EffectAcpErrors.AcpError
            >();
            yield* Queue.offer(prompts, d);
            return yield* Deferred.await(d);
          }),
        },
      });
      const pendingWork = acp.harness.session.hasPendingBackgroundWork!;
      assert.isFalse(yield* pendingWork);
      const t1 = yield* acp.thread.startTurn("turn 1");
      const firstPrompt = yield* Queue.take(prompts);
      yield* reportForegroundWork!({ sessionId: SESSION_ID, state: "running" });
      yield* reportForegroundWork!({ sessionId: SESSION_ID, state: "idle" });
      assert.equal((yield* t1.awaitTerminal()).status, "completed");
      assert.isTrue(yield* pendingWork);
      assert.isTrue(
        yield* acp.harness.session.hasPendingBackgroundWorkForThread!(
          acp.thread.currentProviderThread(),
          { includeSubagents: true },
        ),
      );

      const t2 = yield* acp.thread.startTurn("turn 2");
      yield* Deferred.fail(
        yield* Queue.take(prompts),
        acpRequestError({ code: -32603, message: "Prompt rejected" }),
      );
      assert.equal((yield* t2.awaitTerminal()).status, "failed");
      assert.isTrue(yield* pendingWork);

      yield* Deferred.succeed(firstPrompt, END_TURN);
      yield* Queue.take(callbacks);
      assert.isFalse(yield* pendingWork);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("session/load replay does not leave post-settle background work pending", () =>
    Effect.gen(function* () {
      const acp = yield* openAcpHarness({
        continuation: true,
        flavor: { enablePostSettleContinuation: true },
      });
      assert.isFalse(yield* acp.harness.session.hasPendingBackgroundWork!);
      yield* acp
        .controller()
        .emitSessionUpdate(u.msg("old reply from history"), SESSION_ID, { isReplay: true });
      yield* acp.controller().emitSessionUpdate(
        u.tc("replayed-tool-1", "run_command", "execute", "completed", {
          rawInput: { command: "echo old" },
        }),
        SESSION_ID,
        { isReplay: true },
      );
      yield* Effect.yieldNow;
      assert.isFalse(yield* acp.harness.session.hasPendingBackgroundWork!);
      assert.deepEqual(
        (yield* acp.harness.session.readThreadSnapshot({
          providerThread: acp.thread.currentProviderThread(),
        })).messages.map((m) => m.text),
        ["old reply from history"],
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("projects completed-root carryover eagerly and drain cannot resurrect it", () =>
    Effect.gen(function* () {
      const childSessionId = "019f44a6-4820-7402-925d-bc862ee711dd";
      let phase: "spawn" | "complete" = "spawn";
      const acp = yield* openAcpHarness({
        continuation: true,
        flavor: {
          enablePostSettleContinuation: true,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          normalizeToolCall: normalizeXAiAcpToolCallState,
          extractSubagentUpdate: (toolCall) =>
            extractXAiAcpSubagentUpdate(toolCall) ??
            (toolCall.toolCallId !== "tool-call-generic-1"
              ? undefined
              : subagentPhase === "spawn"
                ? {
                    nativeTaskId: "task-generic-1",
                    prompt: "background subagent",
                    title: "background subagent",
                    model: null,
                    status: "running",
                    childSessionId,
                    result: null,
                  }
                : {
                    nativeTaskId: "task-generic-1",
                    prompt: "",
                    title: null,
                    model: null,
                    status: "completed",
                    childSessionId,
                    result: "SUB_DONE",
                  }),
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" },
            protocolEvents,
            wrapRuntime: (runtime) => ({
              ...runtime,
              handleSessionUpdate: (handler) =>
                Effect.sync(() => {
                  sessionUpdateHandler = handler;
                }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
            }),
          }),
=======
          extractSubagentUpdate: makeBgSubagentExtractor(() => phase, childSessionId),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        },
        runtime: {
          onPrompt: (_p, _o, ctrl) =>
            ctrl
              .emitSessionUpdate(
                u.tc("tool-call-generic-1", "spawn_subagent", "other", "completed", {
                  rawInput: { description: "background subagent", prompt: "background subagent" },
                }),
              )
              .pipe(Effect.as(END_TURN)),
        },
      });
      const pendingWork = acp.harness.session.hasPendingBackgroundWork!;
      const t1 = yield* acp.thread.startTurn("turn 1");
      yield* Effect.yieldNow;
      yield* TestClock.adjust("1 second");
      assert.equal((yield* t1.awaitTerminal()).status, "completed");
      assert.isTrue(yield* pendingWork);

      const beforeCount = acp.eventsOf("turn_item.updated").length;
      yield* acp.controller().emitSessionUpdate(
        u.tc("tool-call-generic-1", "spawn_subagent", "other", "completed", {
          rawInput: {
            description: "background subagent",
            prompt: "background subagent",
            subagent_type: "general-purpose",
          },
          rawOutput: {
            type: "Text",
            text: `Subagent started in background.\nsubagent_id: ${childSessionId}`,
          },
        }),
      );
      phase = "complete";
      yield* acp.controller().emitSessionUpdate(
        u.done("tool-call-generic-1", {
          title: "background subagent",
          kind: "other",
          rawOutput: { content: "SUB_DONE" },
        }),
        childSessionId,
      );
      yield* Effect.yieldNow;
      const eager = acp
        .eventsOf("turn_item.updated")
        .slice(beforeCount)
        .filter((e) => e.turnItem.type === "subagent");
      assert.equal(eager.filter((e) => e.turnItem.status === "completed").length, 1);
      assert.equal(eager.filter((e) => e.turnItem.status === "running").length, 0);
      assert.lengthOf(acp.offers, 1);
      assert.isTrue(yield* pendingWork);

      const lineagesBefore = acp.eventsOf("app_thread.created").length;
      const t2 = yield* acp.thread.startTurn("Background task completed.", acp.continuation);
      yield* Effect.yieldNow;
      assert.equal(acp.eventsOf("app_thread.created").length, lineagesBefore);
      assert.isEmpty(acp.eventsOf("subagent.updated").filter((e) => e.subagent.runId === t2.runId));
      assert.isEmpty(
        acp.eventsOf("turn_item.updated").filter((e) => e.turnItem.runId === t2.runId),
      );
      assert.isFalse(yield* pendingWork);
    }).pipe(Effect.provide(layerTest)),
  );

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.effect(
    "user attach flushes a deferred terminal but leaves wake traffic for its continuation",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const idAllocator = yield* IdAllocator.IdAllocatorV2;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const continuationRequests: Array<ProviderContinuationRequests.ProviderContinuationRequest> =
          [];
        const bufferedAssistantText = "BUFFERED_WAKE_AFTER_USER_ATTACH";
        const instanceId = ProviderInstanceId.make("acp-test");
        let subagentPhase: "spawn" | "complete" = "spawn";
        type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
        let sessionUpdateHandler: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
        const promptSettled = yield* Deferred.make<void>();
        const adapter = yield* makeAcpAdapterV2({
          testHooks: {
            afterPromptSettledWithBackgroundWork: () =>
              Deferred.succeed(promptSettled, undefined).pipe(Effect.asVoid),
          },
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            deferFinalizeForBackgroundWork: true,
            enablePostSettleContinuation: true,
            extractSubagentUpdate: (toolCall) =>
              toolCall.toolCallId !== "tool-call-generic-1"
                ? undefined
                : subagentPhase === "spawn"
                  ? {
                      nativeTaskId: "task-generic-1",
                      prompt: "background subagent",
                      title: "background subagent",
                      model: null,
                      status: "running",
                      childSessionId: null,
                      result: null,
                    }
                  : {
                      nativeTaskId: "task-generic-1",
                      prompt: "",
                      title: null,
                      model: null,
                      status: "completed",
                      childSessionId: null,
                      result: "SUB_DONE",
                    },
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" },
              wrapRuntime: (runtime) => ({
                ...runtime,
                handleSessionUpdate: (handler) =>
                  Effect.sync(() => {
                    sessionUpdateHandler = handler;
                  }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
              }),
            }),
          },
          selfInvocation,
          continuationRequests: {
            offer: (request) =>
              Effect.sync(() => {
                continuationRequests.push(request);
              }),
          },
        });
        const threadId = ThreadId.make("thread-acp-carryover-root-session-continuation");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make(
            "provider-session-acp-carryover-root-session-continuation",
          ),
          modelSelection,
          runtimePolicy,
        });
        if (runtime.hasPendingBackgroundWork === undefined) {
          return yield* Effect.die(
            "ACP runtime must expose hasPendingBackgroundWork when post-settle continuation is enabled.",
          );
        }
        const hasPendingBackgroundWork = runtime.hasPendingBackgroundWork;
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const now = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
        );
        yield* Deferred.await(promptSettled);

        const firstProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
        });
        yield* runtime.interruptTurn({ providerThread, providerTurnId: firstProviderTurnId });

        let firstTerminalStatus: string | null = null;
        while (firstTerminalStatus === null) {
          const event = yield* Queue.take(events);
          if (event.type === "turn.terminal" && event.providerTurnId === firstProviderTurnId) {
            firstTerminalStatus = event.status;
          }
        }
        assert.equal(firstTerminalStatus, "interrupted");
        assert.isTrue(
          yield* hasPendingBackgroundWork,
          "carryover live subagent must pin hasPendingBackgroundWork after root settle",
        );
        const refusedReplacement = yield* runtime
          .ensureThread({
            threadId,
            modelSelection,
            runtimePolicy,
            existingProviderThread: { ...providerThread, nativeThreadRef: null },
            forceNewNativeThread: true,
          })
          .pipe(Effect.flip);
        assert.equal(refusedReplacement._tag, "ProviderAdapterEnsureThreadError");
        const preserved = yield* runtime.ensureThread({ threadId, modelSelection, runtimePolicy });
        assert.equal(preserved.nativeThreadRef?.nativeId, providerThread.nativeThreadRef?.nativeId);
        assert.isTrue(yield* hasPendingBackgroundWork);
        assert.isDefined(sessionUpdateHandler, "session update handler must be wired");

        subagentPhase = "complete";
        yield* sessionUpdateHandler!({
          sessionId: "mock-session-1",
          update: {
            sessionUpdate: "tool_call_update",
            toolCallId: "tool-call-generic-1",
            title: "background subagent",
            kind: "other",
            status: "completed",
            rawOutput: { content: "SUB_DONE" },
          },
        });
        yield* sessionUpdateHandler!({
          sessionId: "mock-session-1",
          update: {
            sessionUpdate: "agent_message_chunk",
            content: { type: "text", text: bufferedAssistantText },
          },
        });
        yield* Effect.yieldNow;
        yield* Effect.yieldNow;

        let completedBeforeDrain = 0;
        let polled = yield* Queue.poll(events);
        while (Option.isSome(polled)) {
          const event = polled.value;
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.type === "subagent" &&
            event.turnItem.status === "completed"
          ) {
            completedBeforeDrain += 1;
          }
          polled = yield* Queue.poll(events);
        }
        assert.equal(
          completedBeforeDrain,
          0,
          "interrupted root-session terminal must wait for an observable attach",
        );
        assert.lengthOf(
          continuationRequests,
          1,
          "root-session post-settle subagent terminal must offer a continuation",
        );
        assert.isTrue(
          yield* hasPendingBackgroundWork,
          "interrupted unprojected terminal must pin hasPendingBackgroundWork until attach",
        );

        const userTurnNow = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: userTurnNow,
            ordinal: 2,
            messageText: "What finished while the prior turn was settling?",
          }),
        );
        yield* TestClock.adjust("3 seconds");
        yield* Effect.yieldNow;
        yield* Effect.yieldNow;

        const userProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:2"),
        });
        let userTurnTerminal: string | null = null;
        let completedSubagentTurnItems = 0;
        let bufferedTextSeenInUserTurn = false;
        while (userTurnTerminal === null) {
          const event = yield* Queue.take(events);
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.type === "subagent" &&
            event.turnItem.status === "completed"
          ) {
            completedSubagentTurnItems += 1;
          }
          if (
            event.type === "message.updated" &&
            event.message.role === "assistant" &&
            event.message.text.includes(bufferedAssistantText)
          ) {
            bufferedTextSeenInUserTurn = true;
          }
          if (event.type === "turn.terminal" && event.providerTurnId === userProviderTurnId) {
            userTurnTerminal = event.status;
          }
        }
        assert.equal(userTurnTerminal, "completed");
        assert.equal(
          completedSubagentTurnItems,
          1,
          "user attach must project the deferred terminal subagent turn item once",
        );
        assert.isFalse(bufferedTextSeenInUserTurn, "user attach must not drain wake traffic");
        assert.isTrue(
          yield* hasPendingBackgroundWork,
          "wake traffic must remain pinned for the already-dispatched continuation",
        );

        const continuationNow = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: continuationNow,
            ordinal: 3,
            messageCreatedBy: "agent",
            messageCreationSource: "provider",
            messageText: "Background task completed.",
          }),
        );
        yield* TestClock.adjust("3 seconds");
        const continuationProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:3"),
        });
        let continuationTerminal: string | null = null;
        let bufferedTextSeenInContinuation = false;
        while (continuationTerminal === null) {
          const event = yield* Queue.take(events);
          if (
            event.type === "message.updated" &&
            event.message.role === "assistant" &&
            event.message.text.includes(bufferedAssistantText)
          ) {
            bufferedTextSeenInContinuation = true;
          }
          if (
            event.type === "turn.terminal" &&
            event.providerTurnId === continuationProviderTurnId
          ) {
            continuationTerminal = event.status;
          }
        }
        assert.equal(continuationTerminal, "completed");
        assert.isTrue(
          bufferedTextSeenInContinuation,
          "queued continuation must drain the wake content after the user run",
        );
        assert.isFalse(yield* hasPendingBackgroundWork);
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "preserveRuntimeOnSettledInterrupt keeps the process alive and carries subagents through a settled steering interrupt",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const idAllocator = yield* IdAllocator.IdAllocatorV2;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const instanceId = ProviderInstanceId.make("acp-test");
        let subagentPhase: "spawn" | "complete" = "spawn";
        let cancelCalled = false;
        let runtimeOrdinalSeen = 0;
        const promptSettled = yield* Deferred.make<void>();
        const adapter = yield* makeAcpAdapterV2({
          testHooks: {
            afterPromptSettledWithBackgroundWork: () =>
              Deferred.succeed(promptSettled, undefined).pipe(Effect.asVoid),
          },
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            deferFinalizeForBackgroundWork: true,
            restartRuntimeAfterInterrupt: true,
            restartRuntimeOnEveryInterrupt: true,
            terminateRuntimeProcessGroupOnInterrupt: true,
            preserveRuntimeOnSettledInterrupt: true,
            extractSubagentUpdate: (toolCall) =>
              toolCall.toolCallId !== "tool-call-generic-1"
                ? undefined
                : subagentPhase === "spawn"
                  ? {
                      nativeTaskId: "task-generic-1",
                      prompt: "background subagent",
                      title: "background subagent",
                      model: null,
                      status: "running",
                      childSessionId: null,
                      result: null,
                    }
                  : {
                      nativeTaskId: "task-generic-1",
                      prompt: "",
                      title: null,
                      model: null,
                      status: "completed",
                      childSessionId: null,
                      result: "SUB_DONE",
                    },
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: (runtimeOrdinal) => {
                runtimeOrdinalSeen = Math.max(runtimeOrdinalSeen, runtimeOrdinal);
                return { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" };
              },
              wrapCancel: (cancel) =>
                Effect.sync(() => {
                  cancelCalled = true;
                }).pipe(Effect.andThen(cancel)),
            }),
          },
          selfInvocation,
        });
        const threadId = ThreadId.make("thread-acp-settled-soft-steer");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-settled-soft-steer"),
          modelSelection,
          runtimePolicy,
        });
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const now = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
        );
        yield* Deferred.await(promptSettled);

        const firstProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
        });
        yield* runtime.interruptTurn({ providerThread, providerTurnId: firstProviderTurnId });
        assert.isFalse(
          cancelCalled,
          "settled soft steer must not send session/cancel (the real Grok CLI kills background subagents on cancel)",
        );

        let subagentTurnItemId: string | null = null;
        let firstTerminalStatus: string | null = null;
        while (firstTerminalStatus === null) {
          const event = yield* Queue.take(events);
          if (event.type === "turn_item.updated" && event.turnItem.type === "subagent") {
            subagentTurnItemId = event.turnItem.id;
          }
          if (event.type === "turn.terminal" && event.providerTurnId === firstProviderTurnId) {
            firstTerminalStatus = event.status;
          }
        }
        assert.equal(firstTerminalStatus, "interrupted");
        assert.notEqual(subagentTurnItemId, null);

        subagentPhase = "complete";
        const secondNow = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: secondNow,
            ordinal: 2,
          }),
        );
        const secondProviderTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:2"),
        });
        let carriedItemStatus: string | null = null;
        let secondTerminalStatus: string | null = null;
        while (secondTerminalStatus === null) {
          const event = yield* Queue.take(events);
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.type === "subagent" &&
            event.turnItem.id === subagentTurnItemId
          ) {
            carriedItemStatus = event.turnItem.status;
          }
          if (event.type === "turn.terminal" && event.providerTurnId === secondProviderTurnId) {
            secondTerminalStatus = event.status;
          }
        }
        assert.equal(carriedItemStatus, "completed");
        assert.equal(secondTerminalStatus, "completed");
        assert.equal(
          runtimeOrdinalSeen,
          1,
          "settled soft steer must not respawn the ACP runtime process",
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.live("preserveRuntimeOnSettledInterrupt does not soften a mid-prompt steering interrupt", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          restartRuntimeAfterInterrupt: true,
          restartRuntimeOnEveryInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
          preserveRuntimeOnSettledInterrupt: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            protocolEvents,
          }),
=======
  it.effect.each([
    {
      label:
        "preserveRuntimeOnSettledInterrupt keeps the process alive and carries subagents through a settled steering interrupt",
      preserve: true,
    },
    {
      label:
        "direct Stop on a deferred subagent hold terminalizes the subagent and does not carry it forward",
      preserve: false,
    },
  ])("$label", ({ preserve }) =>
    Effect.gen(function* () {
      let phase: "spawn" | "complete" = "spawn";
      const promptSettled = yield* Deferred.make<void>();
      const acp = yield* openAcpHarness({
        testHooks: {
          afterPromptSettledWithBackgroundWork: () =>
            Deferred.succeed(promptSettled, undefined).pipe(Effect.asVoid),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        },
        flavor: {
          deferFinalizeForBackgroundWork: true,
          restartRuntimeAfterInterrupt: true,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          terminateRuntimeProcessGroupOnInterrupt: true,
          preserveRuntimeOnSettledInterrupt: true,
          registerExtensions: (context) =>
            Effect.sync(() => {
              capturedMutation.current = context.applyBackgroundTaskMutation;
            }),
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            ownDetachedProcessGroup: true,
            processGroupTerminationGrace: 0,
            protocolEvents,
          }),
=======
          ...(preserve
            ? {
                restartRuntimeOnEveryInterrupt: true,
                terminateRuntimeProcessGroupOnInterrupt: true,
                preserveRuntimeOnSettledInterrupt: true,
              }
            : {}),
          extractSubagentUpdate: makeBgSubagentExtractor(() => phase),
        },
        runtime: {
          onPrompt: (_p, _o, ctrl) =>
            ctrl
              .emitSessionUpdate(
                u.tc("tool-call-generic-1", "spawn_subagent", "other", "completed", {
                  rawInput: {},
                }),
              )
              .pipe(Effect.as(END_TURN)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        },
      });
      const t1 = yield* acp.thread.startTurn("turn 1");
      yield* Deferred.await(promptSettled);
      yield* t1.interrupt(preserve ? undefined : { requestRuntimeRestart: true });
      if (preserve) assert.equal(acp.controller().cancels(), 0);
      assert.equal((yield* t1.awaitTerminal()).status, "interrupted");
      const subItem = acp.harness.turnItems(t1).findLast((i) => i.type === "subagent");
      assert.isDefined(subItem);
      if (!preserve) assert.equal(subItem?.status, "interrupted");

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
      const providerTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
      });
      yield* runtime.interruptTurn({ providerThread, providerTurnId, requestRuntimeRestart: true });
      let terminalStatus: string | null = null;
      while (terminalStatus === null) {
        const event = yield* Queue.take(events);
        if (event.type === "turn.terminal" && event.providerTurnId === providerTurnId) {
          terminalStatus = event.status;
        }
      }
      assert.equal(terminalStatus, "interrupted");

      yield* applyMutation({
        sessionId: "mock-session-1",
        taskId: "task-late-after-stop",
        status: "running",
      });
      assert.isFalse(
        yield* hasPendingBackgroundWork,
        "direct Stop quarantine must drop residual background task mutations from the stopped run",
      );
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "does not pin hasPendingBackgroundWork when a late TaskOutput re-reports an in-turn-handled task",
    () =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const idAllocator = yield* IdAllocator.IdAllocatorV2;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
        const continuationRequests: Array<ProviderContinuationRequests.ProviderContinuationRequest> =
          [];
        const native: { current?: AcpSessionRuntime.AcpSessionRuntime["Service"] } = {};
        const instanceId = ProviderInstanceId.make("acp-test");
        const adapter = yield* makeAcpAdapterV2({
          instanceId,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            enablePostSettleContinuation: true,
            extractBackgroundTaskId: (toolCall) =>
              toolCall.toolCallId === "tool-call-monitor-1" ? "task-monitor-1" : undefined,
            extractBackgroundTaskCompletion: (toolCall) =>
              toolCall.toolCallId === "tool-call-fetch-1"
                ? [
                    {
                      taskId: "task-monitor-1",
                      status: toolCall.status === "completed" ? "completed" : "running",
                      appendOutput: toolCall.status === "completed" ? "MONITOR_LISTING_TOKEN" : "",
                    },
                  ]
                : [],
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: {
                VIBECODINGER_ACP_EMIT_IN_TURN_TASKOUTPUT_THEN_LATE_DUPLICATE: "1",
              },
              protocolEvents,
              wrapRuntime: (runtime) => {
                native.current = runtime;
                return runtime;
              },
            }),
          },
          selfInvocation,
          continuationRequests: {
            offer: (request) =>
              Effect.sync(() => {
                continuationRequests.push(request);
              }),
          },
        });
        const threadId = ThreadId.make("thread-acp-already-handled-wake-pin");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make(
            "provider-session-acp-already-handled-wake-pin",
          ),
          modelSelection,
          runtimePolicy,
        });
        if (runtime.hasPendingBackgroundWork === undefined) {
          return yield* Effect.die(
            "ACP runtime must expose hasPendingBackgroundWork when post-settle continuation is enabled.",
          );
        }
        const hasPendingBackgroundWork = runtime.hasPendingBackgroundWork;
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const now = yield* DateTime.now;
        yield* runtime.startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now }),
        );
        const providerTurnId = idAllocator.derive.providerTurn({
          driver: ACP_TEST_DRIVER,
          nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
        });

        let terminalStatus: string | null = null;
        while (terminalStatus === null) {
          const event = yield* Queue.take(events);
          if (event.type === "turn.terminal" && event.providerTurnId === providerTurnId) {
            terminalStatus = event.status;
          }
        }
        assert.equal(terminalStatus, "completed");

        // The agent re-reports on its own after a 2.5s wall-clock timer; send the same update now.
        yield* native.current!.request("_test/emit-update", {
          sessionId: "mock-session-1",
          update: {
            sessionUpdate: "tool_call_update",
            toolCallId: "tool-call-fetch-1",
            title: "get_command_or_subagent_output",
            kind: "other",
            status: "completed",
            rawOutput: { output: "MONITOR_LISTING_TOKEN_LATE" },
          },
        });
        yield* Stream.fromQueue(protocolEvents).pipe(
          Stream.filter(
            (event) =>
              event.direction === "incoming" &&
              event.stage === "raw" &&
              typeof event.payload === "string" &&
              event.payload.includes("MONITOR_LISTING_TOKEN_LATE"),
          ),
          Stream.runHead,
        );
        yield* Effect.yieldNow;
        yield* Effect.yieldNow;
        yield* Effect.yieldNow;

        assert.lengthOf(
          continuationRequests,
          0,
          "already-handled late TaskOutput must not open a continuation run",
=======
      phase = "complete";
      const t2 = yield* acp.thread.turn("turn 2");
      assert.equal(t2.terminal.status, "completed");
      if (preserve) {
        assert.equal(
          acp.eventsOf("turn_item.updated").findLast((e) => e.turnItem.id === subItem!.id)?.turnItem
            .status,
          "completed",
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
        );
        assert.equal(acp.spawnCount(), 1);
      } else {
        assert.isFalse(
          acp.harness
            .turnItems(t2.turn)
            .some((i) => i.type === "subagent" && i.status === "completed"),
        );
      }
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect("keeps a buffered continuation current when a user turn starts before dispatch", () =>
    Effect.gen(function* () {
      const userPromptStarted = yield* Deferred.make<void>();
      const releaseUserPrompt = yield* Deferred.make<void>();
      const bufferedText = "BUFFERED_WAKE_QUEUED_AFTER_USER";
      let promptOrdinal = 0;
      const acp = yield* openAcpHarness({
        continuation: true,
        flavor: { deferFinalizeForBackgroundWork: true, enablePostSettleContinuation: true },
        runtime: {
          onPrompt: Effect.fn("bufferedCont.onPrompt")(function* () {
            if (++promptOrdinal === 2) {
              yield* Deferred.succeed(userPromptStarted, undefined);
              yield* Deferred.await(releaseUserPrompt);
            }
            return END_TURN;
          }),
        },
      });
      const pendingWork = acp.harness.session.hasPendingBackgroundWork!;
      assert.equal((yield* acp.thread.turn("turn 1")).terminal.status, "completed");
      yield* acp.controller().emitSessionUpdate(u.msg(bufferedText));
      assert.lengthOf(acp.offers, 1);

      const t2 = yield* acp.thread.startTurn("User turn won the continuation dispatch race.");
      yield* Deferred.await(userPromptStarted);
      let dispatched = false;
      const outcome = yield* acp.offers[0]!.dispatchIfCurrent!(
        Effect.sync(() => void (dispatched = true)),
      );
      assert.isTrue(Option.isSome(outcome));
      assert.isTrue(dispatched);
      yield* Deferred.succeed(releaseUserPrompt, undefined);
      assert.equal((yield* t2.awaitTerminal()).status, "completed");
      assert.isTrue(yield* pendingWork);

      const t3 = yield* acp.thread.startTurn("Background task completed.", acp.continuation);
      yield* TestClock.adjust("3 seconds");
      assert.equal((yield* t3.awaitTerminal()).status, "completed");
      assert.isTrue(
        acp
          .eventsOf("message.updated")
          .some((e) => e.message.role === "assistant" && e.message.text.includes(bufferedText)),
      );
      assert.isFalse(yield* pendingWork);
    }).pipe(Effect.provide(layerTest)),
  );

  const monitorMutation = (ids: ReadonlyArray<string>) => (text: string) =>
    ids.flatMap((id) =>
      text.includes(`Monitor "${id}" ended`)
        ? [{ taskId: id, status: "completed" as const, appendOutput: "" }]
        : [],
    );

  it.effect.each(["unpolled", "polled"] as const)(
    "staggered pre-settle completion waits for native wake output when task B is %s",
    (taskB) =>
      Effect.gen(function* () {
        const promptGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
        let applyMutation: AcpAdapterV2ExtensionContext["applyBackgroundTaskMutation"] | undefined;
        const acp = yield* openAcpHarness({
          continuation: true,
          flavor: {
            enablePostSettleContinuation: true,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            extractBackgroundTaskId: (toolCall) => {
              if (toolCall.toolCallId === "tool-call-monitor-a") return "task-monitor-a";
              if (toolCall.toolCallId === "tool-call-monitor-b") return "task-monitor-b";
              return undefined;
            },
            extractBackgroundToolMutation: (text) => {
              if (text.includes('Monitor "task-monitor-a" ended')) {
                return [{ taskId: "task-monitor-a", status: "completed", appendOutput: "" }];
              }
              if (text.includes('Monitor "task-monitor-b" ended')) {
                return [{ taskId: "task-monitor-b", status: "completed", appendOutput: "" }];
              }
              return [];
            },
            registerExtensions: (context) =>
              Effect.sync(() => {
                capturedMutation.current = context.applyBackgroundTaskMutation;
              }),
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
              protocolEvents,
              wrapRuntime: (runtime) => ({
                ...runtime,
                handleSessionUpdate: (handler) =>
                  Effect.sync(() => {
                    sessionUpdateHandler = handler;
                  }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
                prompt: () => Deferred.await(promptGate),
              }),
            }),
          },
          selfInvocation,
          continuationRequests: {
            offer: (request) =>
              Effect.sync(() => {
                continuationRequests.push(request);
              }),
=======
            extractBackgroundTaskId: (t) =>
              t.toolCallId.startsWith("tool-call-monitor-")
                ? t.toolCallId.replace("tool-call-", "task-")
                : undefined,
            extractBackgroundToolMutation: monitorMutation(["task-monitor-a", "task-monitor-b"]),
            registerExtensions: (ctx) =>
              Effect.sync(() => void (applyMutation = ctx.applyBackgroundTaskMutation)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          },
          runtime: { onPrompt: () => Deferred.await(promptGate) },
        });
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* t1.awaitStarted();
        for (const [id, title, taskId] of [
          ["tool-call-monitor-a", "Monitor: staggered A", "task-monitor-a"],
          ["tool-call-monitor-b", "Monitor: staggered B", "task-monitor-b"],
        ] as const) {
          yield* emit(
            acp.controller(),
            u.tc(id, title, "execute", "pending", { rawInput: {} }),
            u.tcu(id, { status: "in_progress" }),
          );
          yield* applyMutation!({ sessionId: SESSION_ID, taskId, status: "running" });
        }
        yield* applyMutation!({
          sessionId: SESSION_ID,
          taskId: "task-monitor-a",
          status: "completed",
        });
        assert.lengthOf(acp.offers, 0);
        if (taskB === "polled")
          yield* acp.controller().emitSessionUpdate(u.done("tool-call-monitor-b"));
        yield* Deferred.succeed(promptGate, END_TURN);
        assert.equal((yield* t1.awaitTerminal()).status, "completed");
        assert.lengthOf(acp.offers, 0);

        if (taskB === "unpolled") {
          const bEndNotice = {
            sessionId: SESSION_ID,
            update: u.user('Monitor "task-monitor-b" ended: [monitor ended: exit 0]'),
          };
          assert.isFalse(
            acpPostSettleWakeEvidence(bEndNotice, {
              extractBackgroundToolMutation: monitorMutation(["task-monitor-b"]),
            }),
          );
          yield* acp.controller().emitSessionUpdate(bEndNotice.update);
          assert.lengthOf(acp.offers, 0);
        }
        assert.isTrue(yield* acp.harness.session.hasPendingBackgroundWork!);
        yield* acp.controller().emitSessionUpdate(u.msg("Both background tasks finished."));
        assert.lengthOf(acp.offers, 1);
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "two-turn in-turn monitors never open a wake run or retain turn-1 injected-turn ack chatter",
    () =>
      Effect.gen(function* () {
        const gates: Array<Deferred.Deferred<EffectAcpSchema.PromptResponse>> = [];
        const started = yield* Queue.unbounded<void>();
        let applyMutation: AcpAdapterV2ExtensionContext["applyBackgroundTaskMutation"] | undefined;
        const acp = yield* openAcpHarness({
          continuation: true,
          flavor: {
            enablePostSettleContinuation: true,
            extractBackgroundTaskId: (t) =>
              t.toolCallId.startsWith("tool-call-monitor-")
                ? t.toolCallId.replace("tool-call-", "task-")
                : undefined,
            extractBackgroundToolMutation: monitorMutation(["task-monitor-1", "task-monitor-2"]),
            extractBackgroundTaskCompletion: (t) => {
              const match = /^tool-call-fetch-([12])$/.exec(t.toolCallId);
              if (!match) return [];
              const idx = match[1]!;
              return [
                {
                  taskId: `task-monitor-${idx}`,
                  status: t.status === "completed" ? "completed" : "running",
                  appendOutput:
                    t.status === "completed"
                      ? idx === "1"
                        ? "MONITOR_LISTING_TOKEN"
                        : "MONITOR_LISTING_TOKEN_2"
                      : "",
                },
              ];
            },
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            extractBackgroundToolMutation: (text) => {
              if (text.includes('Monitor "task-monitor-1" ended')) {
                return [{ taskId: "task-monitor-1", status: "completed", appendOutput: "" }];
              }
              if (text.includes('Monitor "task-monitor-2" ended')) {
                return [{ taskId: "task-monitor-2", status: "completed", appendOutput: "" }];
              }
              return [];
            },
            extractBackgroundTaskCompletion: (toolCall) => {
              if (toolCall.toolCallId === "tool-call-fetch-1") {
                return [
                  {
                    taskId: "task-monitor-1",
                    status: toolCall.status === "completed" ? "completed" : "running",
                    appendOutput: toolCall.status === "completed" ? "MONITOR_LISTING_TOKEN" : "",
                  },
                ];
              }
              if (toolCall.toolCallId === "tool-call-fetch-2") {
                return [
                  {
                    taskId: "task-monitor-2",
                    status: toolCall.status === "completed" ? "completed" : "running",
                    appendOutput: toolCall.status === "completed" ? "MONITOR_LISTING_TOKEN_2" : "",
                  },
                ];
              }
              return [];
            },
            registerExtensions: (context) =>
              Effect.sync(() => {
                capturedMutation.current = context.applyBackgroundTaskMutation;
              }),
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
              protocolEvents,
              wrapRuntime: (runtime) => ({
                ...runtime,
                handleSessionUpdate: (handler) =>
                  Effect.sync(() => {
                    sessionUpdateHandler = handler;
                  }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
                prompt: () =>
                  Effect.gen(function* () {
                    const gate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
                    promptGates.push(gate);
                    yield* Queue.offer(promptStarted, undefined);
                    return yield* Deferred.await(gate);
                  }),
              }),
=======
            registerExtensions: (ctx) =>
              Effect.sync(() => void (applyMutation = ctx.applyBackgroundTaskMutation)),
          },
          runtime: {
            onPrompt: Effect.fn("inTurnMonitor.onPrompt")(function* () {
              const gate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
              gates.push(gate);
              yield* Queue.offer(started, undefined);
              return yield* Deferred.await(gate);
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
            }),
          },
        });
        const pendingWork = acp.harness.session.hasPendingBackgroundWork!;
        const runMonitoredTurn = Effect.fn("runMonitoredTurn")(function* (idx: 1 | 2) {
          const turn = yield* acp.thread.startTurn(`turn ${idx}`);
          yield* Queue.take(started);
          const taskId = `task-monitor-${idx}`;
          yield* emit(
            acp.controller(),
            u.tc(`tool-call-monitor-${idx}`, `Monitor: turn ${idx}`, "execute", "pending", {
              rawInput: {},
            }),
            u.tcu(`tool-call-monitor-${idx}`, { status: "in_progress" }),
          );
          yield* applyMutation!({ sessionId: SESSION_ID, taskId, status: "running" });
          yield* emit(
            acp.controller(),
            u.tc(`tool-call-fetch-${idx}`, "get_command_or_subagent_output", "other", "pending", {
              rawInput: { task_id: taskId },
            }),
            u.done(`tool-call-fetch-${idx}`, {
              rawOutput: {
                output: idx === 1 ? "MONITOR_LISTING_TOKEN" : "MONITOR_LISTING_TOKEN_2",
              },
            }),
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            wrapRuntime: (runtime) => ({
              ...runtime,
              handleSessionUpdate: (handler) =>
                Effect.sync(() => {
                  sessionUpdateHandler = handler;
                }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
              prompt: () => Deferred.await(promptGate),
            }),
          }),
        },
        selfInvocation,
        continuationRequests: {
          offer: (request) =>
            Effect.sync(() => {
              continuationRequests.push(request);
            }),
        },
      });
      const threadId = ThreadId.make("thread-acp-wake-report-while-queued");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-wake-report-while-queued"),
        modelSelection,
        runtimePolicy,
      });
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const awaitTerminal = (ordinal: number) =>
        Effect.gen(function* () {
          const providerTurnId = idAllocator.derive.providerTurn({
            driver: ACP_TEST_DRIVER,
            nativeTurnId: acpScopedNativeId(instanceId, `mock-session-1:turn:${ordinal}`),
          });
          while (true) {
            const event = yield* Queue.take(events);
            if (event.type === "turn.terminal" && event.providerTurnId === providerTurnId) {
              return event.status;
            }
          }
        });
      yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      yield* Deferred.succeed(promptGate, { stopReason: "end_turn" });
      assert.equal(yield* awaitTerminal(1), "completed");
      if (applyMutation === undefined || sessionUpdateHandler === undefined) {
        return yield* Effect.die("extensions and session handler must be wired");
      }
      const endCommand = (taskId: string, label: string) =>
        applyMutation!({
          sessionId: "mock-session-1",
          taskId,
          status: "completed",
          report: { kind: "command", label },
        });
      const agentText = (text: string) =>
        sessionUpdateHandler!({
          sessionId: "mock-session-1",
          update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } },
        });

      yield* endCommand("task-a", "sleep a");
      yield* agentText("A_DONE");
      assert.lengthOf(continuationRequests, 1);
      assert.equal(continuationRequests[0]?.notification?.summary, 'Command "sleep a" finished');
      yield* endCommand("task-b", "sleep b");
      assert.lengthOf(continuationRequests, 1);

      yield* runtime.startTurn(
        makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now: yield* DateTime.now,
          ordinal: 2,
          messageCreatedBy: "agent",
          messageCreationSource: "provider",
          messageText: "Background task completed.",
        }),
      );
      yield* TestClock.adjust("3 seconds");
      assert.equal(yield* awaitTerminal(2), "completed");

      yield* agentText("B_DONE");
      assert.lengthOf(continuationRequests, 2);
      assert.deepEqual(continuationRequests[1]?.notification, {
        source: { kind: "command" },
        outcome: "completed",
        summary: 'Command "sleep b" finished',
      });
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([
    { status: "completed" as const, exitCode: 0 },
    { status: "failed" as const, exitCode: 1 },
  ])(
    "retains early Grok $status command completion across sparse notifications and replayed ACKs",
    ({ status, exitCode }) =>
      Effect.gen(function* () {
        const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const selfInvocation = yield* resolveSelfInvocation();
        const mockAgentPath = yield* bundledMockAgentPath;
        type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
        let sessionUpdateHandler: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
        let taskCompleted:
          | ((payload: unknown) => Effect.Effect<void, EffectAcpErrors.AcpError>)
          | undefined;
        const promptStarted = yield* Deferred.make<void>();
        const promptGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
        const continuationOffered = yield* Deferred.make<void>();
        const continuationRequests: Array<ProviderContinuationRequests.ProviderContinuationRequest> =
          [];
        const instanceId = ProviderInstanceId.make("acp-test");
        const grokFlavor = makeGrokAcpAdapterFlavor(
          {
            instanceId,
            settings: DEFAULT_GROK_SETTINGS,
            environment: {},
            hostPlatform: yield* HostProcess.Platform,
            selfInvocation,
          },
          yield* HostProcess.HomeDirectory,
        );
        const adapter = yield* makeAcpAdapterV2({
          instanceId,
          selfInvocation,
          flavor: {
            driver: ACP_TEST_DRIVER,
            capabilities: AcpProviderCapabilitiesV2,
            enablePostSettleContinuation: true,
            deferFinalizeForBackgroundWork: true,
            normalizeToolCall: grokFlavor.normalizeToolCall!,
            extractBackgroundTaskId: grokFlavor.extractBackgroundTaskId!,
            isBackgroundCommandTool: grokFlavor.isBackgroundCommandTool!,
            registerExtensions: ({ runtime, applyBackgroundTaskMutation }) =>
              registerXAiBackgroundTaskTracking(runtime, applyBackgroundTaskMutation),
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              wrapRuntime: (runtime) => ({
                ...runtime,
                handleSessionUpdate: (handler) =>
                  Effect.sync(() => {
                    sessionUpdateHandler = handler;
                  }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
                handleExtNotification: (method, schema, handler) =>
                  Effect.sync(() => {
                    if (method === "x.ai/task_completed") {
                      taskCompleted = (payload) =>
                        handler(Schema.decodeUnknownSync(schema)(payload));
                    }
                  }).pipe(Effect.andThen(runtime.handleExtNotification(method, schema, handler))),
                prompt: () =>
                  Deferred.succeed(promptStarted, undefined).pipe(
                    Effect.andThen(Deferred.await(promptGate)),
                  ),
              }),
            }),
          },
          continuationRequests: {
            offer: (request) =>
              Effect.sync(() => continuationRequests.push(request)).pipe(
                Effect.andThen(Deferred.succeed(continuationOffered, undefined)),
                Effect.asVoid,
              ),
          },
        });
        const threadId = ThreadId.make("thread-acp-early-command");
        const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
          runtimeMode: "full-access",
          interactionMode: "default",
          cwd: process.cwd(),
        });
        const modelSelection = { instanceId, model: "default" } as const;
        const runtime = yield* adapter.openSession({
          threadId,
          providerSessionId: ProviderSessionId.make("provider-session-acp-early-command"),
          modelSelection,
          runtimePolicy,
        });
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
        yield* runtime.events.pipe(
          Stream.runForEach((event) => Queue.offer(events, event)),
          Effect.forkScoped,
        );
        const providerThread = yield* runtime.ensureThread({
          threadId,
          modelSelection,
          runtimePolicy,
        });
        const now = yield* DateTime.now;
        const turnInput = makeTurnInput({
          threadId,
          providerThread,
          instanceId,
          runtimePolicy,
          now,
          ordinal: 1,
        });
        yield* runtime.startTurn(turnInput).pipe(Effect.forkScoped);
        yield* Deferred.await(promptStarted);
        assert.isDefined(sessionUpdateHandler);
        assert.isDefined(taskCompleted);
        const update = (update: EffectAcpSchema.SessionUpdate) =>
          sessionUpdateHandler!({ sessionId: "mock-session-1", update });
        const complete = (taskId: string, snapshot?: { output?: string; exit_code?: number }) =>
          taskCompleted!({
            sessionId: "mock-session-1",
            update: { sessionUpdate: "task_completed", task_id: taskId, task_snapshot: snapshot },
          });
        for (const taskId of ["early", "blocker"]) {
          yield* update({
            sessionUpdate: "tool_call",
            toolCallId: taskId,
            title: `Run ${taskId}`,
            kind: "execute",
            status: "completed",
            rawInput: { command: `echo ${taskId}` },
            rawOutput: { type: "BackgroundTaskStarted", task_id: taskId },
          });
        }
        // Progress removes the ACK carrying the task identity before a reportless completion.
        yield* update({
          sessionUpdate: "tool_call_update",
          toolCallId: "early",
          status: "in_progress",
          rawOutput: { type: "Text", text: "Command progress" },
        });
        yield* complete("early", { exit_code: exitCode, output: "EARLY_BG_DONE\n" });
        // The real decoder treats this exit-code-free duplicate as completed, even after failure.
        yield* complete("early");
        assert.lengthOf(continuationRequests, 0);

        yield* update({
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "EARLY_SUCCESS_DONE" },
        });

        let backgroundItem: ProviderAdapter.ProviderAdapterV2Event | undefined;
        let checkpoint = 0;
        const assertCommand = Effect.fnUntraced(function* (expectedStatus: string, output: string) {
          const title = `Checkpoint ${++checkpoint}`;
          // A later tool event fences the emitted updates without waiting for a terminal that may never come.
          yield* update({ sessionUpdate: "tool_call_update", toolCallId: "blocker", title });
          while (true) {
            const event = yield* Queue.take(events);
            if (event.type !== "turn_item.updated") continue;
            if (event.turnItem.nativeItemRef?.nativeId === "early") backgroundItem = event;
            if (
              event.turnItem.nativeItemRef?.nativeId === "blocker" &&
              event.turnItem.title === title
            )
              break;
          }
          assert.equal(backgroundItem?.type, "turn_item.updated");
          if (backgroundItem?.type !== "turn_item.updated") return;
          assert.equal(backgroundItem.turnItem.status, expectedStatus);
          assert.equal(backgroundItem.turnItem.type, "command_execution");
          if (backgroundItem.turnItem.type === "command_execution") {
            assert.equal(backgroundItem.turnItem.output ?? "", output);
          }
        });
        yield* Deferred.succeed(promptGate, { stopReason: "end_turn" });
        while (true) {
          const event = yield* Queue.take(events);
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.nativeItemRef?.nativeId === "early"
          )
            backgroundItem = event;
          if (event.type !== "turn.terminal") continue;
          assert.equal(event.status, "completed", "the running blocker does not hold the root");
          break;
        }
        yield* assertCommand(status, "EARLY_BG_DONE\n");
        assert.lengthOf(continuationRequests, 0, "the running blocker defers the wake");

        const replayAck = () =>
          update({
            sessionUpdate: "tool_call_update",
            toolCallId: "early",
            status: "completed",
            rawOutput: { type: "BackgroundTaskStarted", task_id: "early" },
          });
        yield* replayAck();
        yield* assertCommand(status, "EARLY_BG_DONE\n");
        // Sparse ACP updates must retain the command result after projection replaces the ACK.
        for (const sparseStatus of ["completed", "in_progress"] as const) {
          yield* update({
            sessionUpdate: "tool_call_update",
            toolCallId: "early",
            status: sparseStatus,
          });
          yield* assertCommand(status, "EARLY_BG_DONE\n");
        }
        if (status === "completed") {
          for (const output of ["", "UPDATED_OUTPUT\n"]) {
            yield* complete("early", { output });
            yield* replayAck();
            yield* assertCommand(status, output);
          }
        }
        yield* complete("blocker", { exit_code: 0, output: "BLOCKER_DONE\n" });
        while (true) {
          const event = yield* Queue.take(events);
          if (event.type !== "turn_item.updated") continue;
          if (event.turnItem.nativeItemRef?.nativeId !== "blocker") continue;
          if (event.turnItem.status !== "completed") continue;
          assert.equal(event.turnItem.runId, turnInput.runId, "the row stays on its run");
          if (event.turnItem.type === "command_execution") {
            assert.equal(event.turnItem.output, "BLOCKER_DONE\n");
          }
          break;
        }
        yield* complete("early");
        yield* complete("blocker");
        assert.lengthOf(
          continuationRequests,
          0,
          "a task completion without native wake output must not replace the root answer",
        );
        assert.isTrue(yield* runtime.hasPendingBackgroundWork!);

        yield* update({
          sessionUpdate: "agent_thought_chunk",
          content: { type: "text", text: "Preparing the background report" },
        });
        yield* complete("early");
        assert.lengthOf(continuationRequests, 0, "reasoning alone is not a result-bearing wake");
        yield* update({
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "LATE_NATIVE_ANSWER" },
        });
        yield* Deferred.await(continuationOffered);
        assert.lengthOf(
          continuationRequests,
          1,
          "duplicate completions must not offer another continuation",
        );
      }).pipe(Effect.provide(layerTest)),
  );

  // A dev server started as a background shell never exits, so it must not hold the root turn.
  const startGrokBackgroundShellTurn = Effect.fnUntraced(function* (name: string) {
    const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const path = yield* Path.Path;
    const selfInvocation = yield* resolveSelfInvocation();
    const mockAgentPath = yield* path.fromFileUrl(
      new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
    );
    type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
    let sessionUpdateHandler: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
    let taskCompleted:
      | ((payload: unknown) => Effect.Effect<void, EffectAcpErrors.AcpError>)
      | undefined;
    const promptStarted = yield* Deferred.make<void>();
    const promptGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
    const promptHeld = yield* Deferred.make<void>();
    const finalizeScheduled = yield* Deferred.make<Duration.Input>();
    const instanceId = ProviderInstanceId.make("acp-test");
    const grokFlavor = makeGrokAcpAdapterFlavor(
      {
        instanceId,
        settings: DEFAULT_GROK_SETTINGS,
        environment: {},
        hostPlatform: yield* HostProcess.Platform,
        selfInvocation,
      },
      yield* HostProcess.HomeDirectory,
    );
    const adapter = yield* makeAcpAdapterV2({
      instanceId,
      selfInvocation,
      testHooks: {
        afterPromptSettledWithBackgroundWork: () =>
          Deferred.succeed(promptHeld, undefined).pipe(Effect.asVoid),
        onDeferredFinalizeScheduled: (debounce) =>
          Deferred.succeed(finalizeScheduled, debounce).pipe(Effect.asVoid),
      },
      flavor: {
        driver: ACP_TEST_DRIVER,
        capabilities: AcpProviderCapabilitiesV2,
        enablePostSettleContinuation: true,
        deferFinalizeForBackgroundWork: grokFlavor.deferFinalizeForBackgroundWork!,
        normalizeToolCall: grokFlavor.normalizeToolCall!,
        extractBackgroundTaskId: grokFlavor.extractBackgroundTaskId!,
        isBackgroundCommandTool: grokFlavor.isBackgroundCommandTool!,
        isPersistentBackgroundTool: grokFlavor.isPersistentBackgroundTool!,
        registerExtensions: ({ runtime, applyBackgroundTaskMutation }) =>
          registerXAiBackgroundTaskTracking(runtime, applyBackgroundTaskMutation),
        makeRuntime: makeMockRuntime({
          childProcessSpawner,
          mockAgentPath,
          wrapRuntime: (runtime) => ({
            ...runtime,
            handleSessionUpdate: (handler) =>
              Effect.sync(() => {
                sessionUpdateHandler = handler;
              }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
            handleExtNotification: (method, schema, handler) =>
              Effect.sync(() => {
                if (method === "x.ai/task_completed") {
                  taskCompleted = (payload) => handler(Schema.decodeUnknownSync(schema)(payload));
                }
              }).pipe(Effect.andThen(runtime.handleExtNotification(method, schema, handler))),
            prompt: () =>
              Deferred.succeed(promptStarted, undefined).pipe(
                Effect.andThen(Deferred.await(promptGate)),
              ),
          }),
        }),
      },
    });
    const threadId = ThreadId.make(`thread-acp-${name}`);
    const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
      runtimeMode: "full-access",
      interactionMode: "default",
      cwd: process.cwd(),
    });
    const modelSelection = { instanceId, model: "default" } as const;
    const runtime = yield* adapter.openSession({
      threadId,
      providerSessionId: ProviderSessionId.make(`provider-session-acp-${name}`),
      modelSelection,
      runtimePolicy,
    });
    const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
    yield* runtime.events.pipe(
      Stream.runForEach((event) => Queue.offer(events, event)),
      Effect.forkScoped,
    );
    const providerThread = yield* runtime.ensureThread({
      threadId,
      modelSelection,
      runtimePolicy,
    });
    const turnInput = makeTurnInput({
      threadId,
      providerThread,
      instanceId,
      runtimePolicy,
      now: yield* DateTime.now,
    });
    yield* runtime.startTurn(turnInput).pipe(Effect.forkScoped);
    yield* Deferred.await(promptStarted);
    assert.isDefined(sessionUpdateHandler);
    assert.isDefined(taskCompleted);
    const update = (update: EffectAcpSchema.SessionUpdate) =>
      sessionUpdateHandler!({ sessionId: "mock-session-1", update });
    const complete = (taskId: string, snapshot?: { output?: string; exit_code?: number }) =>
      taskCompleted!({
        sessionId: "mock-session-1",
        update: { sessionUpdate: "task_completed", task_id: taskId, task_snapshot: snapshot },
      });
    const startDevServer = Effect.gen(function* () {
      yield* update({
        sessionUpdate: "tool_call",
        toolCallId: "call-dev-server",
        title: "run_terminal_command",
        kind: "execute",
        status: "in_progress",
        rawInput: { command: "vp run dev" },
      });
      yield* update({
        sessionUpdate: "tool_call_update",
        toolCallId: "call-dev-server",
        status: "completed",
        rawOutput: {
          type: "BackgroundTaskStarted",
          task_id: "call-dev-server",
          task_type: "bash",
          status: "running",
          command: "vp run dev",
        },
      });
    });
    /** Settles the prompt and returns the dev server rows emitted up to the turn terminal. */
    const settle = Effect.gen(function* () {
      const rows: Array<OrchestrationV2TurnItem> = [];
      const takeTerminal = Effect.gen(function* () {
        while (true) {
          const event = yield* Queue.take(events);
          if (
            event.type === "turn_item.updated" &&
            event.turnItem.nativeItemRef?.nativeId === "call-dev-server"
          )
            rows.push(event.turnItem);
          if (event.type === "turn.terminal") return event.status;
        }
      });
      yield* Deferred.succeed(promptGate, { stopReason: "end_turn" });
      const status = yield* Effect.raceAll([
        takeTerminal,
        Deferred.await(finalizeScheduled).pipe(
          Effect.flatMap(TestClock.adjust),
          Effect.andThen(takeTerminal),
        ),
        // The hold never ends on its own, so report it instead of waiting forever.
        Deferred.await(promptHeld).pipe(Effect.as("held open by the background shell")),
      ]);
      return { status, rows };
    });
    /** Dev server rows emitted before a usage update fences them. */
    const takeRows = Effect.gen(function* () {
      yield* update({ sessionUpdate: "usage_update", used: 10, size: 100 });
      const rows: Array<OrchestrationV2TurnItem> = [];
      while (true) {
        const event = yield* Queue.take(events);
        if (event.type === "provider_thread.updated") return rows;
        if (
          event.type === "turn_item.updated" &&
          event.turnItem.nativeItemRef?.nativeId === "call-dev-server"
        )
          rows.push(event.turnItem);
      }
    });
    return { update, complete, startDevServer, settle, takeRows, runId: turnInput.runId };
  });

  it.effect("completes a settled Grok turn while a background shell keeps running", () =>
    Effect.gen(function* () {
      const harness = yield* startGrokBackgroundShellTurn("grok-dev-server");
      yield* harness.startDevServer;
      yield* harness.update({
        sessionUpdate: "agent_message_chunk",
        content: { type: "text", text: "The dev server is running." },
      });
      assert.equal((yield* harness.settle).status, "completed");
    }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  it.effect("keeps a streaming Grok background shell running on its run after settling", () =>
    Effect.gen(function* () {
      const harness = yield* startGrokBackgroundShellTurn("grok-dev-server-progress");
      yield* harness.startDevServer;
      // Progress replaces the BackgroundTaskStarted output that carried the task identity.
      yield* harness.update({
        sessionUpdate: "tool_call_update",
        toolCallId: "call-dev-server",
        status: "in_progress",
        rawOutput: { type: "Text", text: "VITE ready\n" },
      });
      const settled = yield* harness.settle;
      assert.equal(settled.status, "completed");
      assert.notInclude(
        settled.rows.map((row) => row.status),
        "completed",
        "the running dev server was finalized as a foreground tool",
      );

      yield* harness.update({
        sessionUpdate: "tool_call_update",
        toolCallId: "call-dev-server",
        status: "in_progress",
        rawOutput: { type: "Text", text: "VITE ready\nhmr update\n" },
      });
      yield* harness.complete("call-dev-server", { exit_code: 0, output: "DEV_SERVER_DONE\n" });
      const row = (yield* harness.takeRows).at(-1);
      assert.equal(row?.status, "completed");
      assert.equal(row?.runId, harness.runId);
      assert.equal(row?.type === "command_execution" ? row.output : undefined, "DEV_SERVER_DONE\n");
    }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  it.effect("applies a richer Grok background shell failure after a sparse completion", () =>
    Effect.gen(function* () {
      const harness = yield* startGrokBackgroundShellTurn("grok-dev-server-failure");
      yield* harness.startDevServer;
      assert.equal((yield* harness.settle).status, "completed");

      yield* harness.complete("call-dev-server");
      yield* harness.complete("call-dev-server", { exit_code: 1, output: "EADDRINUSE\n" });
      const row = (yield* harness.takeRows).at(-1);
      assert.equal(row?.status, "failed");
      assert.equal(row?.runId, harness.runId);
      assert.equal(row?.type === "command_execution" ? row.output : undefined, "EADDRINUSE\n");
    }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  it.effect("persists context usage the agent reports after its prompt settles", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const path = yield* Path.Path;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* path.fromFileUrl(
        new URL("../../../scripts/acp-mock-agent.ts", import.meta.url),
      );
      type RuntimeService = AcpSessionRuntime.AcpSessionRuntime["Service"];
      let sessionUpdateHandler: Parameters<RuntimeService["handleSessionUpdate"]>[0] | undefined;
      const promptStarted = yield* Deferred.make<void>();
      const promptGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        selfInvocation,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            wrapRuntime: (runtime) => ({
              ...runtime,
              handleSessionUpdate: (handler) =>
                Effect.sync(() => {
                  sessionUpdateHandler = handler;
                }).pipe(Effect.andThen(runtime.handleSessionUpdate(handler))),
              prompt: () =>
                Deferred.succeed(promptStarted, undefined).pipe(
                  Effect.andThen(Deferred.await(promptGate)),
                ),
            }),
          }),
        },
      });
      const threadId = ThreadId.make("thread-acp-late-usage");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-late-usage"),
        modelSelection,
        runtimePolicy,
      });
      const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event>();
      yield* runtime.events.pipe(
        Stream.runForEach((event) => Queue.offer(events, event)),
        Effect.forkScoped,
      );
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      yield* runtime
        .startTurn(
          makeTurnInput({
            threadId,
            providerThread,
            instanceId,
            runtimePolicy,
            now: yield* DateTime.now,
          }),
        )
        .pipe(Effect.forkScoped);
      yield* Deferred.await(promptStarted);
      const update = (update: EffectAcpSchema.SessionUpdate) =>
        sessionUpdateHandler!({ sessionId: "mock-session-1", update });
      yield* update({
        sessionUpdate: "agent_message_chunk",
        content: { type: "text", text: "OK" },
      });
      yield* Deferred.succeed(promptGate, { stopReason: "end_turn" });
      while ((yield* Queue.take(events)).type !== "turn.terminal");

      // Kimi Code 2.6.2 sends its usage_update just after answering session/prompt.
      yield* update({ sessionUpdate: "usage_update", used: 13101, size: 1048576 });
      let late: ProviderAdapter.ProviderAdapterV2Event;
      do late = yield* Queue.take(events);
      while (late.type !== "provider_thread.updated");
      assert.deepInclude(late.providerThread.contextUsage, { usedTokens: 13101 });
      // With no run left to receive it, only a session-scoped update reaches the projection.
      assert.isTrue(late.sessionScoped);
      // It is written straight to the projection, so it must not revive the settled turn.
      assert.equal(late.providerThread.status, "idle");
    }).pipe(Effect.provide(layerTest), Effect.scoped),
  );

  it.live("durably poisons start and resume when required hard teardown is unavailable", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          restartRuntimeAfterInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            environment: { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" },
            protocolEvents,
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-missing-hard-teardown");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-missing-hard-teardown"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 1 }),
        )
        .pipe(Effect.forkScoped);
      yield* Stream.fromQueue(protocolEvents).pipe(
        Stream.filter(
          (event) =>
            event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
        ),
        Stream.runHead,
      );
      const providerTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
      });
      const interruptExit = yield* runtime
        .interruptTurn({ providerThread, providerTurnId, requestRuntimeRestart: true })
        .pipe(Effect.exit);
      if (Exit.isSuccess(interruptExit)) assert.fail("missing hard teardown must fail interrupt");
      assert.include(Cause.pretty(interruptExit.cause), "session is poisoned");

      const startExit = yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 2 }),
        )
        .pipe(Effect.exit);
      if (Exit.isSuccess(startExit)) assert.fail("poisoned session must reject startTurn");
      assert.include(Cause.pretty(startExit.cause), "session is poisoned");
      const resumeExit = yield* runtime
        .resumeThread({ providerThread, modelSelection, runtimePolicy })
        .pipe(Effect.exit);
      if (Exit.isSuccess(resumeExit)) assert.fail("poisoned session must reject resumeThread");
      assert.include(Cause.pretty(resumeExit.cause), "session is poisoned");
    }).pipe(Effect.provide(layerTest)),
  );

  it.live("holds concurrent startTurn behind successful hard teardown and reloads once", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const teardownStarted = yield* Deferred.make<void>();
      const releaseTeardown = yield* Deferred.make<void>();
      let runtimeOrdinalSeen = 0;
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          restartRuntimeAfterInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            ownDetachedProcessGroup: true,
            processGroupPlatform: "win32",
            windowsProcessTreeTerminator: () =>
              Deferred.succeed(teardownStarted, undefined).pipe(
                Effect.andThen(Deferred.await(releaseTeardown)),
              ),
            environment: (runtimeOrdinal) => {
              runtimeOrdinalSeen = runtimeOrdinal;
              return runtimeOrdinal === 1 ? { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" } : {};
            },
            protocolEvents,
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-concurrent-hard-teardown");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-concurrent-hard-teardown"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 1 }),
        )
        .pipe(Effect.forkScoped);
      yield* Effect.yieldNow;
      yield* Effect.yieldNow;
      yield* Effect.yieldNow;
      const providerTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
      });
      yield* pollProtocolMethods(protocolEvents);
      const interruptFiber = yield* runtime
        .interruptTurn({ providerThread, providerTurnId, requestRuntimeRestart: true })
        .pipe(Effect.forkScoped);
      yield* Deferred.await(teardownStarted);
      const startFiber = yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 2 }),
        )
        .pipe(Effect.forkScoped);
      yield* Effect.yieldNow;
      yield* Effect.yieldNow;
      assert.isUndefined(startFiber.pollUnsafe());
      assert.equal(runtimeOrdinalSeen, 1);
      const methodsDuringTeardown = yield* pollProtocolMethods(protocolEvents);
      assert.notInclude(methodsDuringTeardown, "session/resume");
      assert.notInclude(methodsDuringTeardown, "session/prompt");

      yield* Deferred.succeed(releaseTeardown, undefined);
      yield* Fiber.join(interruptFiber);
      yield* Fiber.join(startFiber);
      assert.equal(runtimeOrdinalSeen, 2);
      const replacementMethods = yield* pollProtocolMethods(protocolEvents);
      assert.equal(replacementMethods.filter((method) => method === "session/resume").length, 1);
      if (!replacementMethods.includes("session/prompt")) {
        yield* Stream.fromQueue(protocolEvents).pipe(
          Stream.filter(
            (event) =>
              event.direction === "outgoing" && rawProtocolMethod(event) === "session/prompt",
=======
            u.msg(`Monitor ${idx} listing ready in-turn.`),
          );
          yield* applyMutation!({ sessionId: SESSION_ID, taskId, status: "completed" });
          assert.lengthOf(acp.offers, 0);
          yield* Deferred.succeed(gates[idx - 1]!, END_TURN);
          assert.equal((yield* turn.awaitTerminal()).status, "completed");
        });

        yield* runMonitoredTurn(1);
        yield* emit(
          acp.controller(),
          u.user(
            '<monitor-event taskId="task-monitor-1">Monitor "task-monitor-1" ended</monitor-event>',
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          ),
          u.thought("Already summarized."),
          u.msg("Already summarized above."),
        );
        yield* Effect.yieldNow;
        assert.lengthOf(acp.offers, 0);
        assert.isFalse(yield* pendingWork);

<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
  it.live("lets a caller abandon Stop while hard teardown stalls, and finishes the teardown", () =>
    Effect.gen(function* () {
      const childProcessSpawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const idAllocator = yield* IdAllocator.IdAllocatorV2;
      const selfInvocation = yield* resolveSelfInvocation();
      const mockAgentPath = yield* bundledMockAgentPath;
      const protocolEvents = yield* Queue.bounded<EffectAcpProtocol.AcpProtocolLogEvent>(256);
      const teardownStarted = yield* Deferred.make<void>();
      const releaseTeardown = yield* Deferred.make<void>();
      let runtimeOrdinalSeen = 0;
      const instanceId = ProviderInstanceId.make("acp-test");
      const adapter = yield* makeAcpAdapterV2({
        instanceId,
        flavor: {
          driver: ACP_TEST_DRIVER,
          capabilities: AcpProviderCapabilitiesV2,
          interruptPromptOnCancel: true,
          restartRuntimeAfterInterrupt: true,
          terminateRuntimeProcessGroupOnInterrupt: true,
          makeRuntime: makeMockRuntime({
            childProcessSpawner,
            mockAgentPath,
            ownDetachedProcessGroup: true,
            processGroupPlatform: "win32",
            windowsProcessTreeTerminator: () =>
              Deferred.succeed(teardownStarted, undefined).pipe(
                Effect.andThen(Deferred.await(releaseTeardown)),
              ),
            environment: (runtimeOrdinal) => {
              runtimeOrdinalSeen = runtimeOrdinal;
              return runtimeOrdinal === 1 ? { VIBECODINGER_ACP_HANG_PROMPT_FOREVER: "1" } : {};
            },
            protocolEvents,
          }),
        },
        selfInvocation,
      });
      const threadId = ThreadId.make("thread-acp-abandoned-hard-teardown");
      const runtimePolicy = ProviderAdapter.ProviderAdapterV2RuntimePolicy.make({
        runtimeMode: "full-access",
        interactionMode: "default",
        cwd: process.cwd(),
      });
      const modelSelection = { instanceId, model: "default" } as const;
      const runtime = yield* adapter.openSession({
        threadId,
        providerSessionId: ProviderSessionId.make("provider-session-acp-abandoned-hard-teardown"),
        modelSelection,
        runtimePolicy,
      });
      const providerThread = yield* runtime.ensureThread({
        threadId,
        modelSelection,
        runtimePolicy,
      });
      const now = yield* DateTime.now;
      yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 1 }),
        )
        .pipe(Effect.forkScoped);
      const providerTurnId = idAllocator.derive.providerTurn({
        driver: ACP_TEST_DRIVER,
        nativeTurnId: acpScopedNativeId(instanceId, "mock-session-1:turn:1"),
      });
      yield* pollProtocolMethods(protocolEvents);
      const interruptFiber = yield* runtime
        .interruptTurn({ providerThread, providerTurnId, requestRuntimeRestart: true })
        .pipe(Effect.forkScoped);
      yield* Deferred.await(teardownStarted);

      // The session manager's Stop timeout interrupts this call; it must not wait for teardown.
      yield* Fiber.interrupt(interruptFiber);

      const startFiber = yield* runtime
        .startTurn(
          makeTurnInput({ threadId, providerThread, instanceId, runtimePolicy, now, ordinal: 2 }),
        )
        .pipe(Effect.forkScoped);
      yield* Deferred.succeed(releaseTeardown, undefined);
      yield* Fiber.join(startFiber);
      assert.equal(runtimeOrdinalSeen, 2);
      const replacementMethods = yield* pollProtocolMethods(protocolEvents);
      assert.equal(replacementMethods.filter((method) => method === "session/resume").length, 1);
    }).pipe(Effect.provide(layerTest)),
=======
        yield* runMonitoredTurn(2);
        assert.lengthOf(acp.offers, 0);
        assert.isFalse(yield* pendingWork);
      }).pipe(Effect.provide(layerTest)),
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
  );

  it.effect(
    "durably poisons start and resume when required hard teardown is unavailable (including mid-prompt with preserveRuntimeOnSettledInterrupt)",
    () =>
      Effect.gen(function* () {
        const acp = yield* openAcpHarness({
          flavor: {
            restartRuntimeAfterInterrupt: true,
<<<<<<< 6ef5051389445a19307a2f6c82cf586154f71cd2
            extractSubagentUpdate: (toolCall) =>
              toolCall.toolCallId !== "tool-call-generic-1"
                ? undefined
                : subagentPhase === "spawn"
                  ? {
                      nativeTaskId: "task-generic-1",
                      prompt: "background subagent",
                      title: "background subagent",
                      model: null,
                      status: "running",
                      childSessionId: null,
                      result: null,
                    }
                  : {
                      nativeTaskId: "task-generic-1",
                      prompt: "",
                      title: null,
                      model: null,
                      status: "completed",
                      childSessionId: null,
                      result: "SUB_DONE",
                    },
            makeRuntime: makeMockRuntime({
              childProcessSpawner,
              mockAgentPath,
              environment: { VIBECODINGER_ACP_EMIT_GENERIC_TOOL_PLACEHOLDERS: "1" },
            }),
=======
            restartRuntimeOnEveryInterrupt: true,
            terminateRuntimeProcessGroupOnInterrupt: true,
            preserveRuntimeOnSettledInterrupt: true,
>>>>>>> becf0d29d27aaa1c9b4b9f67a2dfbc0105a3f023
          },
          runtime: { onPrompt: () => Effect.never },
        });
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* t1.awaitStarted();
        for (const eff of [
          t1.interrupt(),
          acp.thread.startTurn("turn 2"),
          acp.harness.session.resumeThread({
            providerThread: acp.thread.currentProviderThread(),
            modelSelection: acp.modelSelection,
            runtimePolicy: acp.runtimePolicy,
          }),
        ]) {
          const exit = yield* Effect.exit(eff);
          assert.isTrue(Exit.isFailure(exit));
          if (Exit.isFailure(exit)) assert.include(Cause.pretty(exit.cause), "session is poisoned");
        }
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each(["joined", "abandoned"] as const)(
    "hard teardown completes and reloads once when caller Stop is %s",
    (mode) =>
      Effect.gen(function* () {
        const teardownStarted = yield* Deferred.make<void>();
        const releaseTeardown = yield* Deferred.make<void>();
        let resumeCalls = 0;
        const onReopen = (id: string) => {
          resumeCalls += 1;
          return Effect.succeed(acpStartResult(id));
        };
        const acp = yield* openAcpHarness({
          flavor: {
            interruptPromptOnCancel: true,
            restartRuntimeAfterInterrupt: true,
            terminateRuntimeProcessGroupOnInterrupt: true,
          },
          runtime: (index) => ({
            sessionId: `mock-session-${index + 1}`,
            terminateProcessGroup: Deferred.succeed(teardownStarted, undefined).pipe(
              Effect.andThen(Deferred.await(releaseTeardown)),
            ),
            onLoadSession: onReopen,
            onResumeSession: onReopen,
            onPrompt: index === 0 ? () => Effect.never : () => Effect.succeed(END_TURN),
          }),
        });
        const t1 = yield* acp.thread.startTurn("turn 1");
        yield* t1.awaitStarted();
        const interruptFiber = yield* t1
          .interrupt({ requestRuntimeRestart: true })
          .pipe(Effect.forkScoped);
        yield* Deferred.await(teardownStarted);

        if (mode === "abandoned") yield* Fiber.interrupt(interruptFiber);
        const startFiber = yield* acp.thread.startTurn("turn 2").pipe(Effect.forkScoped);
        if (mode === "joined") {
          yield* Effect.yieldNow;
          yield* Effect.yieldNow;
          assert.isUndefined(startFiber.pollUnsafe());
          assert.equal(acp.spawnCount(), 1);
          assert.equal(resumeCalls, 0);
        }
        yield* Deferred.succeed(releaseTeardown, undefined);
        if (mode === "joined") {
          yield* Fiber.join(interruptFiber);
          assert.isTrue(
            Exit.isSuccess(yield* Effect.exit(t1.interrupt({ requestRuntimeRestart: true }))),
          );
        }
        assert.equal((yield* (yield* Fiber.join(startFiber)).awaitTerminal()).status, "completed");
        assert.equal(acp.spawnCount(), 2);
        assert.equal(resumeCalls, 1);
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "delivers MCP appContext once per session, skips slash commands, and resends after unsuccessful turns, compaction, or runtime restart",
    () =>
      Effect.gen(function* () {
        let cancelCalled: Deferred.Deferred<void> | undefined;
        const prompts: Array<string> = [];
        const queued: Array<
          | { readonly _tag: "immediate"; readonly response: EffectAcpSchema.PromptResponse }
          | {
              readonly _tag: "gated";
              readonly started: Deferred.Deferred<void>;
              readonly gate: Deferred.Deferred<EffectAcpSchema.PromptResponse>;
            }
        > = [];
        const acp = yield* openAcpHarness({
          flavor: { restartRuntimeAfterInterrupt: true },
          runtime: () => ({
            onCancel: () =>
              cancelCalled
                ? Deferred.succeed(cancelCalled, undefined).pipe(Effect.asVoid)
                : Effect.void,
            onPrompt: Effect.fn("appCtx.onPrompt")(function* (payload) {
              prompts.push(promptText(payload));
              const next = queued.shift();
              if (!next) return END_TURN;
              if (next._tag === "immediate") return next.response;
              yield* Deferred.succeed(next.started, undefined);
              return yield* Deferred.await(next.gate);
            }),
          }),
        });
        const noteSetAt = "2026-11-23T14:02:17.000Z";
        const tag = (note: string) =>
          `<external_mcp_app_item-1 updated_at="${noteSetAt}">${note}</external_mcp_app_item-1>`;
        const ctx = (note: string) => [{ key: "mcp_app_item-1", text: note, updatedAt: noteSetAt }];
        const runTurn = Effect.fn("appCtx.turn")(function* (
          text: string,
          note: string,
          response?: EffectAcpSchema.PromptResponse,
        ) {
          if (response) queued.push({ _tag: "immediate", response });
          const { terminal } = yield* acp.thread.turn(text, { appContext: ctx(note) });
          return { prompt: prompts.at(-1) ?? "", status: terminal.status };
        });
        const runInterrupted = Effect.fn("appCtx.int")(function* (
          text: string,
          note: string,
          restart: boolean,
          stopReason: "end_turn" | "cancelled",
        ) {
          const started = yield* Deferred.make<void>();
          const gate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
          cancelCalled = yield* Deferred.make<void>();
          queued.push({ _tag: "gated", started, gate });
          const turn = yield* acp.thread.startTurn(text, { appContext: ctx(note) });
          yield* Deferred.await(started);
          const prompt = prompts.at(-1) ?? "";
          const intFiber = yield* turn
            .interrupt(restart ? { requestRuntimeRestart: true } : undefined)
            .pipe(Effect.forkScoped);
          yield* Deferred.await(cancelCalled);
          yield* Deferred.succeed(gate, { stopReason });
          yield* Fiber.join(intFiber);
          yield* turn.awaitTerminal();
          return prompt;
        });

        assert.include(
          (yield* runTurn("Refused", "Created Jira issue PROJ-42", { stopReason: "refusal" }))
            .prompt,
          tag("Created Jira issue PROJ-42"),
        );
        assert.include(
          yield* runInterrupted("Interrupted", "Created Jira issue PROJ-42", false, "end_turn"),
          tag("Created Jira issue PROJ-42"),
        );
        const slash = yield* runTurn("  /repro-skill", "Created Jira issue PROJ-42");
        assert.equal(slash.status, "completed");
        assert.notInclude(slash.prompt, "external_mcp_app_item-1");

        assert.include(
          (yield* runTurn("What did the app report?", "Created Jira issue PROJ-42")).prompt,
          tag("Created Jira issue PROJ-42"),
        );
        assert.notInclude(
          (yield* runTurn("Follow up", "Created Jira issue PROJ-42")).prompt,
          "external_mcp_app_item-1",
        );
        assert.include(
          (yield* runTurn("Updated", "Updated Jira issue PROJ-43")).prompt,
          tag("Updated Jira issue PROJ-43"),
        );
        assert.notInclude(
          (yield* runTurn("Second follow up", "Updated Jira issue PROJ-43")).prompt,
          "external_mcp_app_item-1",
        );

        yield* acp.controller().emitSessionUpdate(u.compact("compact-app-context", "completed"));
        assert.include(
          (yield* runTurn("After compaction", "Updated Jira issue PROJ-43")).prompt,
          tag("Updated Jira issue PROJ-43"),
        );
        assert.notInclude(
          (yield* runTurn("Already resent", "Updated Jira issue PROJ-43")).prompt,
          "external_mcp_app_item-1",
        );

        yield* runInterrupted("Trigger restart", "Updated Jira issue PROJ-43", true, "cancelled");
        const postRestart = yield* runTurn("After restart", "Updated Jira issue PROJ-43");
        assert.isAbove(acp.spawnCount(), 1);
        assert.include(postRestart.prompt, tag("Updated Jira issue PROJ-43"));
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each([false, true])("negotiates WAV audio separately from images (%s)", (audio) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const host = yield* ProviderHost.ProviderHost;
      const acp = yield* openAcpHarness({
        runtime: {
          initializeResult: acpInit({ agentCapabilities: { promptCapabilities: { audio } } }),
        },
      });
      const screenshot = {
        type: "image",
        id: "screenshot-1",
        name: "screenshot.png",
        mimeType: "image/png",
        sizeBytes: 8,
      } as const;
      const screenshotPath = host.resolveAttachmentPath(screenshot);
      if (screenshotPath === null) return assert.fail("expected screenshot path");
      yield* fs.writeFile(
        screenshotPath,
        Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a),
      );
      const bytes = Buffer.from(
        "524946462600000057415645666d74201000000001000100803e0000007d00000200100064617461020000000000",
        "hex",
      );
      const recording = {
        type: "file",
        id: "recording",
        name: "voice.wav",
        mimeType: "audio/wav",
        sizeBytes: bytes.length,
      } as const;
      const recordingPath = host.resolveAttachmentPath(recording);
      if (recordingPath === null) return assert.fail("expected a recording path");
      yield* fs.writeFile(recordingPath, bytes);
      const mislabeled = { ...recording, id: "mislabeled", name: "other.wav" };
      const mislabeledPath = host.resolveAttachmentPath(mislabeled);
      if (mislabeledPath === null) return assert.fail("expected a mislabeled file path");
      yield* fs.writeFile(mislabeledPath, Buffer.alloc(bytes.length));
      // A WAV full of padding must leave the entire inline budget for the recording.
      const padding = Buffer.alloc(10 * 1024 * 1024);
      padding.write("RIFF");
      padding.writeUInt32LE(padding.length - 8, 4);
      padding.write("WAVEJUNK", 8);
      padding.writeUInt32LE(padding.length - 20, 16);
      const empty = { ...recording, id: "no-audio", name: "empty.wav", sizeBytes: padding.length };
      const emptyPath = host.resolveAttachmentPath(empty);
      if (emptyPath === null) return assert.fail("expected an empty WAV path");
      yield* fs.writeFile(emptyPath, padding);
      assert.equal(
        (yield* acp.thread.turn("What is in this screenshot?", {
          attachments: [screenshot, mislabeled, empty, recording],
        })).terminal.status,
        "completed",
      );
      const blocks = acp.controller().prompts()[0]?.prompt ?? [];
      assert.deepEqual(
        blocks.filter((block) => block.type !== "text"),
        audio ? [{ type: "audio", mimeType: "audio/wav", data: bytes.toString("base64") }] : [],
      );
      if (audio) {
        const index = blocks.findIndex((block) => block.type === "audio");
        assert.deepEqual(blocks[index - 1], {
          type: "text",
          text: `[Audio from ${recordingPath}]`,
        });
      }
      const text = blocks
        .flatMap((block) => (block.type === "text" ? [block.text] : []))
        .join("\n");
      assert.include(text, `[Attached image "screenshot.png" is saved at: ${screenshotPath}]`);
      assert.include(text, `[Attached file "voice.wav" is saved at: ${recordingPath}]`);
      assert.include(text, `[Attached file "empty.wav" is saved at: ${emptyPath}]`);
    }).pipe(Effect.provide(layerTest)),
  );

  it.effect.each(["refused", "stopped", "superseded"] as const)(
    "marks a prompt steer with the flavor's _meta and handles %s outcome",
    (outcome) =>
      Effect.gen(function* () {
        const sent: Array<{ readonly text: string; readonly meta: unknown }> = [];
        const firstStarted = yield* Deferred.make<void>();
        const firstGate = yield* Deferred.make<EffectAcpSchema.PromptResponse>();
        const steerSent = yield* Deferred.make<void>();
        const releaseSteer = yield* Deferred.make<void>();
        const acp = yield* openAcpHarness({
          flavor: { steersWithPrompt: () => true, steerPromptMeta: { agent: { steer: true } } },
          runtime: {
            onPrompt: Effect.fn("steerMeta.onPrompt")(function* (payload, _o, ctrl) {
              sent.push({ text: promptText(payload), meta: payload._meta });
              if (sent.length === 1) {
                yield* Deferred.succeed(firstStarted, undefined);
                return yield* Deferred.await(firstGate);
              }
              if (payload._meta !== undefined) {
                yield* Deferred.succeed(steerSent, undefined);
                yield* Deferred.await(releaseSteer);
                if (outcome === "superseded") {
                  yield* Deferred.succeed(firstGate, { stopReason: "cancelled" });
                  yield* ctrl.emitSessionUpdate(u.msg("after the steer", "reply"));
                  return END_TURN;
                }
                yield* Deferred.succeed(firstGate, {
                  stopReason: outcome === "stopped" ? "cancelled" : "end_turn",
                });
                return yield* acpRequestError({
                  code: -32600,
                  message: "No active turn to steer",
                  method: "session/prompt",
                });
              }
              return END_TURN;
            }),
          },
        });
        assert.isTrue(
          acp.harness.session.providerSession.capabilities.turns.supportsActiveSteering,
        );
        const t1 = yield* acp.thread.startTurn("Start");
        yield* Deferred.await(firstStarted);
        yield* t1.steer("Also say PINEAPPLE");
        yield* Deferred.await(steerSent);
        const stop = outcome === "stopped" ? yield* Effect.forkChild(t1.interrupt()) : undefined;
        if (stop) yield* Effect.yieldNow;
        yield* Deferred.succeed(releaseSteer, undefined);
        const terminal = yield* t1.awaitTerminal();
        if (stop) yield* Fiber.join(stop);
        assert.equal(terminal.status, outcome === "stopped" ? "interrupted" : "completed");
        if (outcome === "superseded")
          assert.isTrue(
            acp.eventsOf("message.updated").some((e) => e.message.text.includes("after the steer")),
          );
        assert.deepEqual(
          sent.slice(1).map((p) => [p.text, p.meta]),
          [
            ["Also say PINEAPPLE", { agent: { steer: true } }],
            ...(outcome === "refused" ? [["Also say PINEAPPLE", undefined]] : []),
          ],
        );
      }).pipe(Effect.provide(layerTest)),
  );

  it.effect(
    "delivers changed appContext on native flavor.steering and preserves undelivered notes on failure",
    () =>
      Effect.gen(function* () {
        const prompts: Array<string> = [];
        const steeredTexts: Array<string> = [];
        const steerOutcomes: Array<
          | { readonly _tag: "accept" }
          | { readonly _tag: "fail" }
          | {
              readonly _tag: "waitId";
              readonly steerId: string;
              readonly sent: Deferred.Deferred<void>;
            }
        > = [];
        const promptGates: Array<{
          readonly started: Deferred.Deferred<void>;
          readonly gate: Deferred.Deferred<EffectAcpSchema.PromptResponse>;
        }> = [];
        const queueGate = () =>
          Effect.gen(function* () {
            const entry = {
              started: yield* Deferred.make<void>(),
              gate: yield* Deferred.make<EffectAcpSchema.PromptResponse>(),
            };
            promptGates.push(entry);
            return entry;
          });
        const acp = yield* openAcpHarness({
          flavor: {
            capabilities: {
              ...AcpProviderCapabilitiesV2,
              turns: { ...AcpProviderCapabilitiesV2.turns, supportsActiveSteering: true },
            },
            steering: {
              send: (_r, _s, text) =>
                Effect.gen(function* () {
                  steeredTexts.push(text);
                  const outcome = steerOutcomes.shift() ?? { _tag: "accept" as const };
                  if (outcome._tag === "fail")
                    return yield* acpRequestError({
                      code: -32603,
                      message: "Steering rejected",
                      method: "_test/steer",
                    });
                  if (outcome._tag === "waitId") {
                    yield* Deferred.succeed(outcome.sent, undefined);
                    return outcome.steerId;
                  }
                  return undefined;
                }),
              injectedSteerId: (n) =>
                n.update.sessionUpdate === "session_info_update"
                  ? (n.update._meta as { readonly injectedSteerId?: string } | undefined)
                      ?.injectedSteerId
                  : undefined,
            },
          },
          runtime: {
            onPrompt: Effect.fn("nativeSteerAppCtx.onPrompt")(function* (payload) {
              prompts.push(promptText(payload));
              const next = promptGates.shift();
              if (!next) return END_TURN;
              yield* Deferred.succeed(next.started, undefined);
              return yield* Deferred.await(next.gate);
            }),
          },
        });
        const tag = (note: string) => `<external_mcp_app_item-1>${note}</external_mcp_app_item-1>`;
        const ctx = (note: string) => [{ key: "mcp_app_item-1", text: note }];

        const g1 = yield* queueGate();
        const t1 = yield* acp.thread.startTurn("Start native turn 1", {
          appContext: ctx("Note A"),
        });
        yield* Deferred.await(g1.started);
        assert.include(prompts.at(-1) ?? "", tag("Note A"));

        yield* t1.steer("Keep working", { appContext: ctx("Note A") });
        assert.equal(steeredTexts.at(-1), "Keep working");
        yield* t1.steer("/status", { appContext: ctx("Note B") });
        assert.equal(steeredTexts.at(-1), "/status");

        steerOutcomes.push({ _tag: "fail" });
        assert.isTrue(
          Exit.isFailure(yield* Effect.exit(t1.steer("Failed", { appContext: ctx("Note B") }))),
        );
        assert.include(steeredTexts.at(-1) ?? "", tag("Note B"));
        yield* t1.steer("Retry Note B", { appContext: ctx("Note B") });
        assert.include(steeredTexts.at(-1) ?? "", tag("Note B"));
        yield* t1.steer("After Note B", { appContext: ctx("Note B") });
        assert.equal(steeredTexts.at(-1), "After Note B");
        yield* Deferred.succeed(g1.gate, END_TURN);
        yield* t1.awaitTerminal();

        const g2 = yield* queueGate();
        const t2 = yield* acp.thread.startTurn("Start native turn 2", {
          appContext: ctx("Note B"),
        });
        yield* Deferred.await(g2.started);
        assert.notInclude(prompts.at(-1) ?? "", "external_mcp_app_item-1");
        const droppedSent = yield* Deferred.make<void>();
        steerOutcomes.push({ _tag: "waitId", steerId: "steer-dropped-1", sent: droppedSent });
        const droppedFiber = yield* t2
          .steer("Dropped steer", { appContext: ctx("Note C") })
          .pipe(Effect.exit, Effect.forkScoped);
        yield* Deferred.await(droppedSent);
        yield* Deferred.succeed(g2.gate, END_TURN);
        assert.isTrue(Exit.isFailure(yield* Fiber.join(droppedFiber)));
        yield* t2.awaitTerminal();

        const g3 = yield* queueGate();
        const t3 = yield* acp.thread.startTurn("Start native turn 3", {
          appContext: ctx("Note C"),
        });
        yield* Deferred.await(g3.started);
        assert.include(prompts.at(-1) ?? "", tag("Note C"));
        const injectedSent = yield* Deferred.make<void>();
        steerOutcomes.push({ _tag: "waitId", steerId: "steer-injected-1", sent: injectedSent });
        const injectedFiber = yield* t3
          .steer("Injected steer", { appContext: ctx("Note D") })
          .pipe(Effect.forkScoped);
        yield* Deferred.await(injectedSent);
        yield* acp.controller().emitSessionUpdate({
          sessionUpdate: "session_info_update",
          _meta: { injectedSteerId: "steer-injected-1" },
        });
        yield* Fiber.join(injectedFiber);
        assert.include(steeredTexts.at(-1) ?? "", tag("Note D"));
        yield* Deferred.succeed(g3.gate, END_TURN);
        yield* t3.awaitTerminal();

        yield* acp.thread.turn("Start native turn 4", { appContext: ctx("Note D") });
        assert.notInclude(prompts.at(-1) ?? "", "external_mcp_app_item-1");
      }).pipe(Effect.provide(layerTest)),
  );
});
