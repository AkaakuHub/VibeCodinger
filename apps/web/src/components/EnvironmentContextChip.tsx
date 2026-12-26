<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
import {
  type EnvironmentContextRecord,
  resolveEnvironmentMachineKind,
} from "@vibecodinger/contracts";
=======
import type { EnvironmentContextRecord } from "@vibecodinger/contracts/composerContext";
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f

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
<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
      label={environment ? gt("VibeCodinger environment") : gt("Machine not in this app")}
=======
      label={knownLabel !== null ? gt`T3 Code environment` : gt`Machine not in this app`}
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f
    />
  );
}
