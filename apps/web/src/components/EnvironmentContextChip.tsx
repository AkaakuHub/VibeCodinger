<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
import {
  type EnvironmentContextRecord,
  resolveEnvironmentMachineKind,
} from "@vibecodinger/contracts";
=======
import type { EnvironmentContextRecord } from "@vibecodinger/contracts/composerContext";
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407

import { useGT } from "gt-react";

import { useEnvironmentLabel, useEnvironmentMachine } from "~/state/environments";
import { ContextChip, ContextChipLabel } from "./ContextChip";
import { EnvironmentMachineIcon } from "./EnvironmentMachineIcon";
import { SharedTooltipTrigger } from "./ui/shared-tooltip";

/**
 * Inline chip for a mentioned machine, in the composer and in sent messages. Prefers the
 * name this client knows the machine by, and draws it with its machine icon.
 */
export function EnvironmentContextChip(props: {
  record: Pick<EnvironmentContextRecord, "environmentId" | "label">;
  copyMarkdown?: string;
}) {
  const gt = useGT();
  const knownLabel = useEnvironmentLabel(props.record.environmentId);
  const machineKind = useEnvironmentMachine(props.record.environmentId);
  const label = knownLabel?.trim() || props.record.label;
  return (
    <SharedTooltipTrigger
      render={
        <ContextChip
          kind="environment"
          tabIndex={0}
          aria-label={gt`Machine, ${{ label }}`}
          data-markdown-copy={props.copyMarkdown}
        >
          <EnvironmentMachineIcon kind={machineKind} />
          <ContextChipLabel>{label}</ContextChipLabel>
        </ContextChip>
      }
<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
      label={environment ? gt("VibeCodinger environment") : gt("Machine not in this app")}
=======
      label={knownLabel !== null ? gt`T3 Code environment` : gt`Machine not in this app`}
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407
    />
  );
}
