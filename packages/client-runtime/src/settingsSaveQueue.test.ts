import { ProjectId } from "@vibecodinger/contracts/baseSchemas";
import { ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import { DEFAULT_SERVER_SETTINGS } from "@vibecodinger/contracts/settings";
import { applyServerSettingsPatch } from "@vibecodinger/shared/serverSettings";
import { expect, it } from "vite-plus/test";

import { droppedSettingKeys } from "./settingsSaveQueue.ts";

it("reports a tool approval revoke only when the server kept the approval", () => {
  const approval = {
    projectId: ProjectId.make("project"),
    instanceId: ProviderInstanceId.make("codex"),
    server: "t3-code" as const,
    tool: "read_file",
  };
  const previous = { ...DEFAULT_SERVER_SETTINGS, codexMcpToolApprovals: [approval] };
  const patch = { revokeCodexMcpToolApprovals: [approval] };

  expect(
    droppedSettingKeys({ previous, patch }, applyServerSettingsPatch(previous, patch)),
  ).toEqual([]);
  expect(droppedSettingKeys({ previous, patch }, previous)).toEqual([
    "revokeCodexMcpToolApprovals",
  ]);
});
