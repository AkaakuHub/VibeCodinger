import type { LinkedPrompt } from "@vibecodinger/shared/promptLinks";
import { type M, mSource, msg, plural, part } from "gt-react";

import {
  composerDraftHasUserContent,
  composerTargetKey,
  type ComposerThreadTarget,
  resolveComposerDraftKey,
  useComposerDraftStore,
} from "~/composerDraftStore";
import { discardComposerDraftContent } from "~/lib/discardComposerDraft";

import { countPreparingComposerImages } from "../chat/preparingComposerImages";
import { toastManager } from "../ui/toast";

export function warnAboutHiddenCharacters(prompt: LinkedPrompt, m: M): void {
  if (prompt.hiddenCharacters === 0) return;
  toastManager.add({
    type: "warning",
    title: m(msg("This prompt had hidden characters, it may be malicious")),
    description: m(
<<<<<<< 64ec65060d382df695e6ab565f513499d805cce1
      msg(
        "{count, plural, one {VibeCodinger removed {count} hidden character. Read the prompt before you send it.} other {VibeCodinger removed {count} hidden characters. Read the prompt before you send it.}}",
=======
      msg`${plural(
>>>>>>> 3b7fd8f0c4c782137a573a2841b251734a1b8e0e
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
  m: M = mSource,
): void {
  warnAboutHiddenCharacters(prompt, m);
  const place = () => {
    useComposerDraftStore.getState().setPrompt(target, prompt.text);
    toastManager.add({
      type: "info",
      title: m(msg("Prompt added from a link")),
      description: [m(msg("Read it before you send.")), ...notes].join(" "),
    });
  };
  const store = useComposerDraftStore.getState();
  const draft = store.getComposerDraft(target);
  const existing = draft?.prompt ?? "";
  // Same keys discardComposerDraftContent cancels: the composer may key them by the draft id.
  const draftKey = resolveComposerDraftKey(store, target);
  const preparingImages =
    countPreparingComposerImages(composerTargetKey(target)) +
    (draftKey === null ? 0 : countPreparingComposerImages(draftKey));
  if (
    (existing.trim().length === 0 || existing === prompt.text) &&
    !composerDraftHasUserContent(draft && { ...draft, prompt: "" }) &&
    preparingImages === 0
  ) {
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
        discardComposerDraftContent(target);
        place();
      },
    },
  });
}
