import {
  deriveLatestContextWindowSnapshot,
  latestProviderTurnTokenUsage,
} from "@vibecodinger/client-runtime/state/context-window";
import type { ScopedThreadRef } from "@vibecodinger/contracts";
import { useGT, useLocale } from "gt-react-native";
import { View } from "react-native";

import { AppText } from "../../components/ui/AppText";
import { useQuietThreadStructure } from "../../state/use-thread-detail";

export function ComposerContextUsage(props: { readonly threadRef: ScopedThreadRef | null }) {
  const gt = useGT();
  const locale = useLocale();
  const projection = useQuietThreadStructure(props.threadRef)?.projection;
  if (!projection) return null;
  const active = projection.providerThreads.find(
    (thread) => thread.id === projection.thread.activeProviderThreadId,
  );
  const usage = deriveLatestContextWindowSnapshot(
    projection.visibleTurnItems,
    latestProviderTurnTokenUsage(projection.providerTurns, projection, active),
    active,
  );
  if (!usage) return null;
  const used = usage.usedTokens.toLocaleString(locale);
  const maximum = usage.maxTokens?.toLocaleString(locale);
  const percent =
    usage.usedPercentage === null
      ? null
      : Math.round(Math.max(0, Math.min(100, usage.usedPercentage)));
  return (
    <View className="flex-row flex-wrap justify-between gap-2">
      <AppText className="text-foreground">{gt("Context window")}</AppText>
      <AppText className="tabular-nums text-foreground">
        {used}
        {maximum ? ` / ${maximum}` : null}
        {percent !== null ? ` · ${percent}%` : null}
      </AppText>
    </View>
  );
}
