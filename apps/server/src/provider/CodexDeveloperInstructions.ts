import type { AgentFeedbackMode } from "@vibecodinger/contracts/settings";
import type { V2AdditionalContextEntry } from "effect-codex-app-server/schema";
import { buildRuntimeInstructions } from "@vibecodinger/provider-core/server/runtimeInstructions";

import {
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
  VIBECODINGER_BROWSER_TOOL_INSTRUCTIONS,
  VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS,
  VIBECODINGER_ORCHESTRATION_SECTIONS,
=======
  T3_CODE_BROWSER_TOOL_INSTRUCTIONS,
  T3_CODE_DEVICE_TOOL_INSTRUCTIONS,
  t3CodeOrchestrationSections,
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
} from "@vibecodinger/provider-core/server/orchestrationInstructions";

/** Codex silently truncates additionalContext values over 1,000 tokens, counted as UTF-8 bytes / 4. */
export const CODEX_ADDITIONAL_CONTEXT_VALUE_MAX_BYTES = 4_000;

export interface VibeCodingerToolAvailability {
  readonly browser: boolean;
  readonly device: boolean;
  readonly nativeSubagents?: boolean;
  readonly homeWidgets?: boolean;
  /** Its brief comes with its messages, so it gets none of the general sections. */
  readonly captain?: boolean;
}

const normalizeAvailability = (
  availability: boolean | VibeCodingerToolAvailability,
): VibeCodingerToolAvailability =>
  typeof availability === "boolean" ? { browser: availability, device: false } : availability;

/** Instructions for unavailable tools would steer the model away from its remaining automation. */
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
const toolInstructions = (availability: boolean | VibeCodingerToolAvailability): string => {
  const tools = normalizeAvailability(availability);
  return [
    tools.browser ? VIBECODINGER_BROWSER_TOOL_INSTRUCTIONS : "",
    tools.device ? VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS : "",
=======
const toolInstructions = (tools: T3CodeToolAvailability): string =>
  [
    tools.browser ? T3_CODE_BROWSER_TOOL_INSTRUCTIONS : "",
    tools.device ? T3_CODE_DEVICE_TOOL_INSTRUCTIONS : "",
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
  ]
    .filter(Boolean)
    .join("\n\n");

export interface CodexRuntimeInfo {
  readonly agentFeedback?: AgentFeedbackMode;
  readonly model: string;
  readonly modelName?: string | undefined;
  readonly reasoningEffort?: string | undefined;
}

/** Keep this outside collaboration mode; model-catalog mode text overrides client developer_instructions. */
export function buildCodexAdditionalContext(
  runtime: CodexRuntimeInfo,
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
  toolsAvailable: boolean | VibeCodingerToolAvailability = true,
): Record<string, V2TurnStartParams__AdditionalContextEntry> {
  const tools = toolInstructions(toolsAvailable);
  // Split values to fit per-entry caps; number keys because Codex emits them in key order.
  return {
    ...Object.fromEntries(
      VIBECODINGER_ORCHESTRATION_SECTIONS.map((section, index) => [
        `vibe_codinger_orchestration_${String(index + 1).padStart(2, "0")}`,
=======
  toolsAvailable: boolean | T3CodeToolAvailability = true,
): Record<string, V2AdditionalContextEntry> {
  const availability = normalizeAvailability(toolsAvailable);
  const captain = availability.captain === true;
  const tools = captain ? "" : toolInstructions(availability);
  // Split values to fit per-entry caps; number keys because Codex emits them in key order.
  return {
    ...Object.fromEntries(
      (captain
        ? []
        : t3CodeOrchestrationSections(availability.nativeSubagents, {
            themeRouting: true,
            widgetRouting: availability.homeWidgets === true,
          })
      ).map((section, index) => [
        `t3_code_orchestration_${String(index + 1).padStart(2, "0")}`,
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
        { kind: "application" as const, value: section },
      ]),
    ),
    vibe_codinger_runtime: {
      kind: "application",
      value: buildRuntimeInstructions({
        harness: "Codex",
        ...runtime,
        pullRequestLinking: !captain,
      }),
    },
    ...(tools ? { vibe_codinger_tools: { kind: "application", value: tools } } : {}),
  };
}
