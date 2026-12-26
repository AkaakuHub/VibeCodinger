import { McpAttachmentInput } from "./input.ts";
import {
  AgentAttachmentCreateUploadUrlInput,
  AttachmentCreateUploadUrlResult,
  AttachmentDeleteInput,
} from "@vibecodinger/contracts/assets";
import { MessageId, RunId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import { OrchestrationV2RunStatus } from "@vibecodinger/contracts/orchestrationV2";
import {
  OrchestratorMcpClientRequestId,
  OrchestratorMcpFailure,
} from "@vibecodinger/contracts/orchestratorMcp";
import * as Digest from "effect/crypto/Digest";
import * as SecureRandom from "effect/crypto/SecureRandom";
import * as FileSystem from "effect/FileSystem";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import * as ServerSecretStore from "../../../auth/ServerSecretStore.ts";
import * as ServerConfig from "../../../config.ts";
import * as DocumentText from "../../../provider/DocumentText.ts";
import * as ThreadManagementService from "../../../orchestration-v2/ThreadManagementService.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";

const shared = {
  failure: OrchestratorMcpFailure,
  failureMode: "return" as const,
  dependencies: [
    McpInvocationContext.McpInvocationContext,
    ThreadManagementService.ThreadManagementService,
    ServerConfig.ServerConfig,
    ServerSecretStore.ServerSecretStore,
    FileSystem.FileSystem,
    SecureRandom.SecureRandom,
  ],
};
const AttachmentUploadTool = Tool.make("vc_attachment_prepare_upload", {
  ...shared,
  description:
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
    "Get an upload URL. POST the file's exact bytes to `uploadUrl` (else this server's `relativeUrl`), then send via `vc_thread_send_attachments` with the returned `attachmentId`.",
  parameters: Schema.Struct({ upload: AttachmentCreateUploadUrlInput }),
=======
    "Get an upload URL. POST the file's exact bytes to `uploadUrl` (else this server's `relativeUrl`), then send via `t3_thread_send_attachments` with the returned `attachmentId`.",
  parameters: Schema.Struct({ upload: AgentAttachmentCreateUploadUrlInput }),
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
  success: Schema.Struct({
    ...AttachmentCreateUploadUrlResult.fields,
    uploadUrl: Schema.optionalKey(Schema.String),
  }),
}).annotate(Tool.Destructive, true);
const AttachmentDiscardTool = Tool.make("vc_attachment_discard", {
  ...shared,
  description: "Discard a pending upload (not a sent attachment).",
  parameters: AttachmentDeleteInput,
  success: Schema.Struct({}),
}).annotate(Tool.Destructive, true);
const AttachmentSendTool = Tool.make("vc_thread_send_attachments", {
  ...shared,
  dependencies: [...shared.dependencies, DocumentText.DocumentText, Digest.Digest],
  description:
    "Send attachments to a thread within your mode limits. Retry with the same `clientRequestId`. Success confirms T3 accepted it.",
  parameters: Schema.Struct({
    threadId: Schema.optional(ThreadId),
    clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
    message: Schema.optional(Schema.String.check(Schema.isMaxLength(120000))),
    attachments: Schema.Array(McpAttachmentInput).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(8),
    ),
  }),
  success: Schema.Struct({
    threadId: ThreadId,
    messageId: MessageId,
    runId: RunId,
    status: OrchestrationV2RunStatus,
  }),
})
  .annotate(Tool.Destructive, true)
  .annotate(Tool.OpenWorld, true);
export const AttachmentToolkit = Toolkit.make(
  AttachmentUploadTool,
  AttachmentDiscardTool,
  AttachmentSendTool,
);
