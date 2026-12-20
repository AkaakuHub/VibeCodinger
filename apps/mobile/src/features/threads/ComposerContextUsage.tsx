import {
  contextWindowMeter,
  deriveLatestContextWindowSnapshot,
  latestProviderTurnTokenUsage,
} from "@vibecodinger/client-runtime/state/context-window";
import type { ScopedThreadRef } from "@vibecodinger/contracts";
import { useGT, useLocale } from "gt-react-native";
import { View } from "react-native";

import { AppText } from "../../components/ui/AppText";
import { ListSection } from "../../components/ui/ListSection";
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
  const { maxTokens: max, used: percent, tick, tone } = contextWindowMeter(usage);
  const label = gt("Context window");
  const fill =
    tone === "error"
      ? "bg-danger-foreground"
      : tone === "warning"
        ? "bg-warning-foreground"
        : "bg-foreground-muted";
  return (
    <ListSection>
      <View className="gap-2.5 px-4 py-3">
        <View className="flex-row flex-wrap justify-between gap-x-3 gap-y-1">
          <AppText textRole="body" className="text-foreground">
            {label}
          </AppText>
          <AppText textRole="footnote" className="self-center tabular-nums text-foreground-muted">
            {max === null ? used : `${used} / ${max.toLocaleString(locale)}`}
            {percent === null ? null : ` · ${percent}%`}
          </AppText>
        </View>
        {percent === null ? null : (
          <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={label}
            accessibilityValue={{ min: 0, max: 100, now: percent }}
            className="relative my-1 h-1.5 justify-center rounded-full bg-border"
          >
            <View className={`h-full rounded-full ${fill}`} style={{ width: `${percent}%` }} />
            {tick === null ? null : (
              <View
                className="absolute h-3 w-0.5 rounded-full bg-foreground"
                style={{ left: `${tick}%` }}
              />
            )}
          </View>
        )}
      </View>
    </ListSection>
  );
}
