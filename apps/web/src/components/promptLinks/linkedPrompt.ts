import type { LinkedPrompt } from "@vibecodinger/shared/promptLinks";
import { msg, plural, part } from "gt-react";

import { type ComposerThreadTarget, useComposerDraftStore } from "~/composerDraftStore";
import { m } from "~/i18n/messages";

import { toastManager } from "../ui/toast";

export function warnAboutHiddenCharacters(prompt: LinkedPrompt): void {
  if (prompt.hiddenCharacters === 0) return;
  toastManager.add({
    type: "warning",
    title: m(msg("This prompt had hidden characters, it may be malicious")),
    description: m(
<<<<<<< f330fe47de6363f9185ad3d005013a9f1b7f2913
      msg(
        "{count, plural, one {VibeCodinger removed {count} hidden character. Read the prompt before you send it.} other {VibeCodinger removed {count} hidden characters. Read the prompt before you send it.}}",
=======
      msg`${plural(
>>>>>>> be117e332d8c6c6d4091f896099211c333879ed2
        { count: prompt.hiddenCharacters },
        {
          one: part`T3 Code removed ${{ count: prompt.hiddenCharacters }} hidden character. Read the prompt before you send it.`,
          other: part`T3 Code removed ${{ count: prompt.hiddenCharacters }} hidden characters. Read the prompt before you send it.`,
        },
      )}`,
    ),
    timeout: 0,
  });
}

export function placeLinkedPrompt(
  target: ComposerThreadTarget,
  prompt: LinkedPrompt,
  notes: ReadonlyArray<string> = [],
): void {
  warnAboutHiddenCharacters(prompt);
  const place = () => {
    useComposerDraftStore.getState().setPrompt(target, prompt.text);
    toastManager.add({
      type: "info",
      title: m(msg("Prompt added from a link")),
      description: [m(msg("Read it before you send.")), ...notes].join(" "),
    });
  };
  const existing = useComposerDraftStore.getState().getComposerDraft(target)?.prompt ?? "";
  if (existing.trim().length === 0 || existing === prompt.text) {
    place();
    return;
  }
  const id = toastManager.add({
    type: "info",
    title: m(msg("Linked prompt ready")),
    description: m(msg("This thread already has a draft. Replace it with the linked prompt?")),
    timeout: 0,
    actionProps: {
      children: m(msg("Replace draft")),
      onClick: () => {
        toastManager.close(id);
        place();
      },
    },
  });
}
