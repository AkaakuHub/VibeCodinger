<<<<<<< 64ec65060d382df695e6ab565f513499d805cce1
import {
  type EnvironmentContextRecord,
  resolveEnvironmentMachineKind,
} from "@vibecodinger/contracts";
=======
import type { EnvironmentContextRecord } from "@vibecodinger/contracts";
>>>>>>> 3b7fd8f0c4c782137a573a2841b251734a1b8e0e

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
<<<<<<< 64ec65060d382df695e6ab565f513499d805cce1
      label={environment ? gt("VibeCodinger environment") : gt("Machine not in this app")}
=======
      label={knownLabel !== null ? gt`T3 Code environment` : gt`Machine not in this app`}
>>>>>>> 3b7fd8f0c4c782137a573a2841b251734a1b8e0e
    />
  );
}
