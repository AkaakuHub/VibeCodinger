import { useAtomValue } from "@effect/atom-react";
import * as Atom from "effect/reactivity/Atom";
import { msg, useMessages } from "gt-react";
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
import { m } from "~/i18n/messages";
import type {
  EnvironmentId,
  ProviderInstanceId,
  ServerProvider,
  UsageLimitSourceSnapshots,
} from "@vibecodinger/contracts";
import {
  collectProviderUsageLimits,
  hasProviderUsageLimits,
} from "@vibecodinger/shared/usageLimits";
=======

import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type { ProviderInstanceId } from "@vibecodinger/contracts/providerInstance";
import type { UsageLimitSourceSnapshots } from "@vibecodinger/contracts/providerUsageLimits";
import type { ServerProvider } from "@vibecodinger/contracts/server";
import { collectProviderUsageLimits, hasProviderUsageLimits } from "@vibecodinger/shared/usageLimits";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
import { useState } from "react";
import { useStableCallback } from "../../hooks/useStableCallback";
import { appAtomRegistry } from "../../rpc/atomRegistry";
import { serverEnvironment } from "../../state/server";
import { toastManager } from "../ui/toast";
import { usageLimitsBannerItem } from "./ComposerUsageLimits";

const noLiveProvidersAtom = Atom.make<ReadonlyArray<ServerProvider> | null>(null);

/** Keep opened data live. Retain hidden panels during reconnect; clear when quota-spending work resumes. */
export function useUsageLimitsPanel(input: {
  readonly environmentId: EnvironmentId;
  readonly providerEnvironmentId: EnvironmentId | undefined;
  readonly threadKey: string;
  readonly panelKey: string | null;
  readonly providerInstanceId: ProviderInstanceId | null;
  readonly model: string | null;
  readonly providerDriver: ServerProvider["driver"] | null;
  readonly providers: readonly ServerProvider[];
  readonly sources: UsageLimitSourceSnapshots;
}) {
  const {
    environmentId,
    providerEnvironmentId,
    threadKey,
    panelKey,
    providerInstanceId,
    model,
    providerDriver,
    providers,
    sources,
  } = input;
  const messages = useMessages();
  const [panel, setPanel] = useState<{
    readonly key: string;
    readonly threadKey: string;
    readonly now: number;
  } | null>(null);
  if (panel !== null && panelKey !== null && panel.key !== panelKey) {
    setPanel(null);
  }
  const activePanel =
    panel !== null && panelKey !== null && panel.key === panelKey && providerInstanceId !== null
      ? panel
      : null;
  // `providers` ignores checkedAt; read the raw timestamps only while the panel is open.
  const liveProvidersAtom =
    providerEnvironmentId === undefined
      ? null
      : serverEnvironment.providersValueAtom(providerEnvironmentId);
  const liveProviders =
    useAtomValue(
      activePanel !== null && liveProvidersAtom !== null ? liveProvidersAtom : noLiveProvidersAtom,
    ) ?? providers;
  const report =
    activePanel !== null && providerInstanceId !== null
      ? collectProviderUsageLimits(
          providerInstanceId,
          liveProviders,
          sources,
          activePanel.now,
          model,
        )
      : null;
  const banner =
    report !== null && activePanel !== null
      ? // A fresh id per opening: the stack keeps the last dismissed id as "exiting".
        usageLimitsBannerItem(
          `usage-limits:${activePanel.key}:${activePanel.now}`,
          report,
          environmentId,
          () => setPanel(null),
          messages,
        )
      : null;
  // Intercept /usage-limits only when Limits has selected-provider data.
  const offered =
    providerDriver !== null && hasProviderUsageLimits(providerDriver, providers, sources);

  const open = useStableCallback(() => {
    const now = Date.now();
    const live =
      (liveProvidersAtom === null ? null : appAtomRegistry.get(liveProvidersAtom)) ?? providers;
    const nextReport =
      providerInstanceId !== null && panelKey !== null
        ? collectProviderUsageLimits(providerInstanceId, live, sources, now, model)
        : null;
    if (nextReport && panelKey !== null) {
      setPanel({ key: panelKey, threadKey, now });
      return true;
    }
    setPanel(null);
    toastManager.add({
      type: "info",
      title: messages(msg("Usage limits are unavailable for this provider")),
    });
    return false;
  });
  // Async responses may clear only their originating thread's panel.
  const clearFor = useStableCallback((originThreadKey: string) =>
    setPanel((current) =>
      current !== null && current.threadKey === originThreadKey ? null : current,
    ),
  );

  return { banner, offered, open, clearFor };
}
