<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
import { AgentFeedbackKind, AgentFeedbackTrace } from "@vibecodinger/contracts";
import { resolveVibeCodingerMcpToolId } from "@vibecodinger/shared/vibeCodingerMcpToolPresentation";
=======
import { AgentFeedbackKind, AgentFeedbackTrace } from "@vibecodinger/contracts/agentFeedback";
import { resolveT3McpToolId } from "@vibecodinger/shared/t3McpToolPresentation";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Struct from "effect/Struct";

// Code points, as the scrubber caps them, so a valid input stays a valid report after redaction.
const FeedbackText = Schema.String.check(Schema.isMaxCodePoints(300));

/** Turns the outline of a requested report covers at least. */
export const FEEDBACK_TRACE_TURNS = 5;

const reportFields = {
  kind: AgentFeedbackKind,
  subject: Schema.String.annotate({
    description: "Tool name, `vibecodinger` command, or `general`.",
  }),
  expected: FeedbackText,
  actual: FeedbackText,
  workaround: FeedbackText.annotate({ description: "What you did instead, or empty." }),
  // Annotate before the default: an annotation after it never reaches the JSON schema.
  userRequested: Schema.Boolean.annotate({ description: "The user asked for this report." }).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(false)),
  ),
};

export const FeedbackInput = Schema.Struct({
  ...reportFields,
  turns: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1))
    .annotate({
      description: "How many recent turns, counting this one, the problem spans.",
    })
    .pipe(Schema.withDecodingDefaultKey(Effect.succeed(1))),
});

export const FeedbackTrace = AgentFeedbackTrace;
export type FeedbackTrace = AgentFeedbackTrace;

const storedFields = {
  id: Schema.String,
  threadId: Schema.NullOr(Schema.String),
  createdAt: Schema.String,
  source: Schema.Literals(["mcp", "cli"]),
  sent: Schema.Boolean,
};

export const FeedbackReport = Schema.Struct({
  ...reportFields,
  ...storedFields,
  trace: Schema.NullOr(FeedbackTrace),
});

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
/** What `vc_feedback` answers: the report, with only the size of what its trace attached. */
=======
export const automaticFeedbackNote = (sent: boolean) =>
  sent
    ? "Queued metadata for delivery, including kind and subject. The report text (expected, actual, workaround), threadId, id and createdAt stayed local. No conversation was sent."
    : "Saved locally. Nothing was sent.";

/** The local report and delivery status for automatic feedback. */
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
export const FeedbackSubmitResult = Schema.Struct({
  ...reportFields,
  ...storedFields,
  note: Schema.optionalKey(Schema.String),
  trace: Schema.NullOr(FeedbackTrace.mapFields(Struct.omit(["entries"]))),
});

export const FEEDBACK_AWAITING_APPROVAL_NOTE =
  "The user sees this report in a card and chooses there whether to send it and whether to include the conversation. Nothing is sent until they do, and you will not learn their choice. Do not wait for it or send it another way. Call again only if the user asks to change it; that shows a new card.";

/** What `vc_feedback` answers for a requested report: shown to the user, not yet sent. */
export const FeedbackAwaitingApproval = Schema.Struct({
  status: Schema.Literal("awaiting_approval"),
  note: Schema.String,
});
export type FeedbackAwaitingApproval = typeof FeedbackAwaitingApproval.Type;

export const FEEDBACK_OFF_MESSAGE =
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
  "Agent feedback is off. Turn it on in VibeCodinger under Settings > Labs, then try again.";
=======
  "Agent feedback is off. Turn it on in T3 Code under Settings > Maintenance, then try again.";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

export class FeedbackOffError extends Schema.TaggedError<FeedbackOffError>()(
  "FeedbackOffError",
  {},
) {
  override get message() {
    return FEEDBACK_OFF_MESSAGE;
  }
}

export type FeedbackSource = "mcp" | "cli";

// Requested reports count when their card is shown, unprompted ones when stored.
export const MAX_REPORTS_PER_TURN = 3;
// Reports from no turn, such as `vibecodinger feedback`, have no turn to count in.
export const MAX_REPORTS_OUTSIDE_TURNS_PER_HOUR = 10;

// One machine sends a problem (a subject and the failed call it follows) once in this long, so a
// day's reports of a problem count machines. Repeats are kept here and not sent.
export const REPEAT_REPORT_WINDOW_HOURS = 24;

export class FeedbackLimitError extends Schema.TaggedError<FeedbackLimitError>()(
  "FeedbackLimitError",
  { scope: Schema.Literals(["turn", "hour", "cards"]) },
) {
  override get message() {
    switch (this.scope) {
      case "turn":
        return `This turn already sent ${MAX_REPORTS_PER_TURN} agent feedback reports; nothing was sent.`;
      case "cards":
        return `This turn already showed the user ${MAX_REPORTS_PER_TURN} agent feedback reports to approve; nothing was shown.`;
      case "hour":
        return `This machine already sent ${MAX_REPORTS_OUTSIDE_TURNS_PER_HOUR} agent feedback reports outside a turn in the last hour; nothing was sent.`;
    }
  }
}

export class FeedbackNotRequestedError extends Schema.TaggedError<FeedbackNotRequestedError>()(
  "FeedbackNotRequestedError",
  { source: Schema.Literals(["mcp", "cli"]) },
) {
  override get message() {
    return this.source === "cli"
      ? "Agent feedback is set to When I ask: ask your agent in a thread to send it, so you can approve what is sent."
      : "Agent feedback is set to When I ask: send a report only when the user asks for one.";
  }
}

export class FeedbackStorageError extends Schema.TaggedError<FeedbackStorageError>()(
  "FeedbackStorageError",
  { cause: Schema.Defect() },
) {
  override get message() {
    return "Could not save agent feedback.";
  }
}

/** The MCP client label `vibecodinger feedback` signs in with, so its reports count as `cli`. */
export const FEEDBACK_CLI_CLIENT_LABEL = "vibecodinger feedback cli";

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
/** Listed `vibecodinger` command paths a report may name. A CLI test keeps this in step with binCli. */
export const VIBECODINGER_CLI_COMMANDS: ReadonlyArray<string> = [
  "vibecodinger",
  "vibecodinger help",
  "vibecodinger serve",
  "vibecodinger app",
  "vibecodinger pair",
  "vibecodinger auth",
  "vibecodinger auth pairing",
  "vibecodinger auth pairing create",
  "vibecodinger auth pairing list",
  "vibecodinger auth pairing revoke",
  "vibecodinger auth session",
  "vibecodinger auth session issue",
  "vibecodinger auth session list",
  "vibecodinger auth session revoke",
  "vibecodinger environment",
  "vibecodinger environment link",
  "vibecodinger environment list",
  "vibecodinger environment unlink",
  "vibecodinger browser",
  "vibecodinger browser setup",
  "vibecodinger project",
  "vibecodinger project add",
  "vibecodinger project remove",
  "vibecodinger project rename",
  "vibecodinger thread",
  "vibecodinger thread list",
  "vibecodinger thread start",
  "vibecodinger thread send",
  "vibecodinger thread show",
  "vibecodinger feedback",
  "vibecodinger feedback list",
  "vibecodinger workflow",
  "vibecodinger workflow start",
  "vibecodinger workflow list",
  "vibecodinger workflow show",
  "vibecodinger workflow resume",
  "vibecodinger workflow cancel",
  "vibecodinger workflow signal",
  "vibecodinger workflow withdraw",
  "vibecodinger workflow questions",
  "vibecodinger workflow hooks",
  "vibecodinger workflow store",
  "vibecodinger workflow store list",
  "vibecodinger workflow store set",
  "vibecodinger workflow store delete",
  "vibecodinger up",
  "vibecodinger status",
  "vibecodinger service",
  "vibecodinger service install",
  "vibecodinger service restart",
  "vibecodinger service uninstall",
  "vibecodinger service status",
  "vibecodinger service protect",
  "vibecodinger update",
  "vibecodinger install",
  "vibecodinger uninstall",
  "vibecodinger theme",
  "vibecodinger theme set",
  "vibecodinger theme clear",
  "vibecodinger theme show",
  "vibecodinger trace",
  "vibecodinger trace summary",
  "vibecodinger doctor",
  "vibecodinger policy",
  "vibecodinger policy show",
  "vibecodinger policy check",
  "vibecodinger policy templates",
  "vibecodinger policy settings",
  "vibecodinger triage",
=======
/** Listed `t3` command paths a report may name. */
const T3_CLI_COMMANDS: ReadonlyArray<string> = [
  "t3",
  "t3 help",
  "t3 serve",
  "t3 app",
  "t3 pair",
  "t3 auth",
  "t3 auth connect-device",
  "t3 auth connect-device approve",
  "t3 auth connect-device list",
  "t3 auth connect-device revoke",
  "t3 auth pairing",
  "t3 auth pairing create",
  "t3 auth pairing list",
  "t3 auth pairing revoke",
  "t3 auth session",
  "t3 auth session issue",
  "t3 auth session list",
  "t3 auth session revoke",
  "t3 environment",
  "t3 environment name",
  "t3 environment link",
  "t3 environment list",
  "t3 environment unlink",
  "t3 mcp",
  "t3 mcp url",
  "t3 browser",
  "t3 browser open",
  "t3 browser setup",
  "t3 project",
  "t3 project add",
  "t3 project remove",
  "t3 project rename",
  "t3 thread",
  "t3 thread list",
  "t3 thread start",
  "t3 thread send",
  "t3 thread show",
  "t3 thread configure",
  "t3 thread settle",
  "t3 thread unsettle",
  "t3 usage",
  "t3 usage limits",
  "t3 usage tokens",
  "t3 usage cost",
  "t3 feedback",
  "t3 feedback list",
  "t3 workflow",
  "t3 workflow start",
  "t3 workflow list",
  "t3 workflow show",
  "t3 workflow resume",
  "t3 workflow cancel",
  "t3 workflow signal",
  "t3 workflow withdraw",
  "t3 workflow questions",
  "t3 workflow hooks",
  "t3 workflow store",
  "t3 workflow store list",
  "t3 workflow store set",
  "t3 workflow store delete",
  "t3 up",
  "t3 status",
  "t3 service",
  "t3 service install",
  "t3 service restart",
  "t3 service uninstall",
  "t3 service status",
  "t3 service protect",
  "t3 update",
  "t3 install",
  "t3 uninstall",
  "t3 theme",
  "t3 theme set",
  "t3 theme clear",
  "t3 theme show",
  "t3 trace",
  "t3 trace summary",
  "t3 doctor",
  "t3 policy",
  "t3 policy show",
  "t3 policy check",
  "t3 policy templates",
  "t3 policy settings",
  "t3 policy sign",
  "t3 triage",
  "t3 connect",
  "t3 connect link",
  "t3 connect login",
  "t3 connect logout",
  "t3 connect publish",
  "t3 connect request",
  "t3 connect request status",
  "t3 connect request cancel",
  "t3 connect status",
  "t3 connect unlink",
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
];

export type FeedbackInput = typeof FeedbackInput.Type;
export type FeedbackReport = typeof FeedbackReport.Type;

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
export const FEEDBACK_SUBJECT_MESSAGE =
  "Set subject to the exact tool name, the vibecodinger command, or `general`.";

// The shared resolver knows the presented tools; the prefix covers the rest, such as these.
// Codex also registers `vibe-codinger-direct` for T3 tools it keeps out of Code Mode.
const VIBECODINGER_PREFIX =
  /^(?:mcp__vibe[-_]?codinger(?:[-_]direct)?__|vibe[-_]?codinger(?:[-_]direct)?[.:/])/iu;
=======
// The shared resolver knows the presented tools; the prefix covers the rest, such as these.
// Codex also registers `t3-code-direct` for T3 tools it keeps out of Code Mode.
const T3_PREFIX = /^(?:mcp[-_]{1,2})?t3[-_]?code(?:[-_]direct)?(?:_{1,2}|[.:/])/iu;
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

/** The bare name of a registered T3 tool however a provider prefixed it, else undefined. */
export const resolveVibeCodingerToolName = (name: string, toolNames: ReadonlyArray<string>) => {
  const tool = resolveVibeCodingerMcpToolId(name) ?? name.replace(VIBECODINGER_PREFIX, "");
  if (toolNames.includes(tool)) return tool;
  // OpenCode 2 prefixes tools with `vibe-codinger-<thread>_`, underscores and all: the longest name wins.
  if (!/^vibe-codinger-/iu.test(name)) return undefined;
  return toolNames
    .filter((candidate) => name.endsWith(`_${candidate}`))
    .toSorted((a, b) => b.length - a.length)[0];
};

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
/** The stored subject, or undefined when the value names no T3 tool, `vibecodinger` command, or `general`. */
export const resolveFeedbackSubject = (value: string, toolNames: ReadonlyArray<string>) => {
  const subject = value.trim();
  if (subject === "general" || VIBECODINGER_CLI_COMMANDS.includes(subject)) return subject;
  return resolveVibeCodingerToolName(subject, toolNames);
=======
/**
 * The stored subject: a T3 tool, a `t3` command, or `general` for anything else. An agent names
 * what it had trouble with, such as a bundled CLI; refusing that loses the report, and storing it
 * would send its free text.
 */
export const resolveFeedbackSubject = (value: string, toolNames: ReadonlyArray<string>) => {
  const subject = value.trim();
  if (T3_CLI_COMMANDS.includes(subject)) return subject;
  return resolveT3ToolName(subject, toolNames) ?? "general";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
};
