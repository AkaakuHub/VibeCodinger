import { assert, describe, it } from "@effect/vitest";

import {
  VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS,
  VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH,
  VIBECODINGER_ORCHESTRATION_INSTRUCTIONS,
  vcAcpPromptWithInstructions,
  vcOrchestrationPrompt,
  vcOrchestrationSystemPrompt,
} from "./orchestrationInstructions.ts";

describe("T3 device instructions", () => {
  it("route device work through device_open and give Claude the line that loads the tools", () => {
<<<<<<< 96e915e134692e7c60dcd81e325414045a452bfe
    for (const intent of ["`device_list`", "`device_open`", "`agent-device`", "ssh", "`hostId`"]) {
      assert.include(VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS, intent);
    }
    assert.notInclude(VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS, "ToolSearch");
=======
    for (const intent of [
      "`device_list`",
      "`device_open`",
      "`agent-device`",
      "ssh",
      "`hostId`",
      "`deviceId`",
    ]) {
      assert.include(T3_CODE_DEVICE_TOOL_INSTRUCTIONS, intent);
    }
    // device_open rejects `id`, which is only device_list's field for the device.
    assert.notInclude(T3_CODE_DEVICE_TOOL_INSTRUCTIONS, "`id`");
    assert.notInclude(T3_CODE_DEVICE_TOOL_INSTRUCTIONS, "ToolSearch");
>>>>>>> 1729d1611ffea3b902c564e60a0da8ec6ea55c08
    const loadLine =
      " Load them with ToolSearch `select:mcp__vibe-codinger__device_list,mcp__vibe-codinger__device_open,mcp__vibe-codinger__device_screenshot,mcp__vibe-codinger__device_close`.";
    assert.include(VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH, loadLine);
    assert.equal(
      VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH.replace(loadLine, ""),
      VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS,
    );
  });

  it("open the app before the returned command's snapshots, screenshots and input", () => {
    assert.include(
      VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS,
      "its snapshots, screenshots and input need `open <app>` first,",
    );
  });

  it("keep the failure rule from taking over or closing a session another thread holds", () => {
    // agent-device's DEVICE_IN_USE advice is to rerun with the owner's --session or close it first.
    assert.include(
<<<<<<< 96e915e134692e7c60dcd81e325414045a452bfe
      VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS,
      "follow its advice once, but never reuse or close another session; if it still fails,",
=======
      T3_CODE_DEVICE_TOOL_INSTRUCTIONS,
      "follow its advice once, but never reuse or close another session unless the user explicitly asked; if it still fails,",
>>>>>>> 1729d1611ffea3b902c564e60a0da8ec6ea55c08
    );
  });

  it("reach OpenCode and Cursor only when the session holds device access", () => {
    assert.include(vcOrchestrationSystemPrompt(true, true), VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS);
    assert.notInclude(vcOrchestrationSystemPrompt(true, false), "## VibeCodinger devices");
    assert.isUndefined(vcOrchestrationSystemPrompt(false, true));

    const firstRun = (hasDeviceTools: boolean) =>
      vcOrchestrationPrompt({
        prompt: "Check the login screen.",
        hasVibeCodingerMcp: true,
        hasDeviceTools,
        orchestrationDelivered: false,
        deviceInstructionsDelivered: false,
      });
    assert.include(firstRun(true), VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS);
    assert.notInclude(firstRun(false), "## VibeCodinger devices");

    const laterRun = (deviceInstructionsDelivered: boolean) =>
      vcOrchestrationPrompt({
        prompt: "Check the login screen.",
        hasVibeCodingerMcp: true,
        hasDeviceTools: true,
        orchestrationDelivered: true,
        deviceInstructionsDelivered,
      });
    assert.include(laterRun(false), VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS);
    assert.notInclude(laterRun(false), VIBECODINGER_ORCHESTRATION_INSTRUCTIONS.trim());
    assert.equal(laterRun(true), "Check the login screen.");

    // A provider's own guidance reaches a conversation that already had the rest.
    const providerRun = (providerInstructionsDelivered: boolean) =>
      vcOrchestrationPrompt({
        prompt: "Check the login screen.",
        hasVibeCodingerMcp: true,
        hasDeviceTools: false,
        orchestrationDelivered: true,
        deviceInstructionsDelivered: false,
        providerInstructions: "Mark awaited shells.",
        providerInstructionsDelivered,
      });
    assert.include(providerRun(false), "Mark awaited shells.");
    assert.notInclude(providerRun(false), VIBECODINGER_ORCHESTRATION_INSTRUCTIONS.trim());
    assert.equal(providerRun(true), "Check the login screen.");
  });

  it("reach ACP agents again when device access changes mid-thread", () => {
    const state = {
      interactionMode: "default",
      hasVibeCodingerMcp: true,
      hasDeviceTools: false,
    } as const;
    const withDevices = vcAcpPromptWithInstructions({
      prompt: "Check the login screen.",
      state: { ...state, hasDeviceTools: true },
      previousState: state,
    });
    assert.include(withDevices, VIBECODINGER_DEVICE_TOOL_INSTRUCTIONS);
    assert.equal(
      vcAcpPromptWithInstructions({ prompt: "Again.", state, previousState: state }),
      "Again.",
    );
<<<<<<< 96e915e134692e7c60dcd81e325414045a452bfe
    assert.notInclude(
      vcAcpPromptWithInstructions({ prompt: "Hi.", state }),
      "## VibeCodinger devices",
    );
=======
    assert.notInclude(t3AcpPromptWithInstructions({ prompt: "Hi.", state }), "## T3 Code devices");
    const withProxy = t3AcpPromptWithInstructions({
      prompt: "Render a chart.",
      state: { ...state, toolExposure: "deferred-proxy" },
    });
    assert.include(withProxy, "including `delegate_task`");
    assert.include(withProxy, "tool_call({ name, arguments })");
    assert.notInclude(t3AcpPromptWithInstructions({ prompt: "Hi.", state }), "tool_call(");
>>>>>>> 1729d1611ffea3b902c564e60a0da8ec6ea55c08
  });
});
