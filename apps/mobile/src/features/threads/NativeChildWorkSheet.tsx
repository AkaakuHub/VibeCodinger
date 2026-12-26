import type { EnvironmentId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import type {
  OrchestrationV2GetNativeChildWorkResult,
  OrchestrationV2NativeChildWork,
} from "@vibecodinger/contracts/orchestrationV2";
import { T, useGT } from "gt-react-native";
import { useEffect } from "react";
import { AppState, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText as Text } from "../../components/ui/AppText";
import { Button } from "../../components/ui/Button";
import { Sheet } from "../../components/ui/Sheet";
import { orchestrationEnvironment } from "../../state/orchestration";
import { useEnvironmentQuery } from "../../state/query";

const stepLabel = (type: string) => {
  const words = type.toLowerCase().replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** Read-only view of what a provider-native subagent's children did. Mount only while open. */
export function NativeChildWorkSheet(props: {
  readonly environmentId: EnvironmentId;
  readonly threadId: ThreadId;
  readonly onClose: () => void;
}) {
  const gt = useGT();
  const insets = useSafeAreaInsets();
  const query = useEnvironmentQuery<OrchestrationV2GetNativeChildWorkResult, unknown>(
    orchestrationEnvironment.nativeChildWork({
      environmentId: props.environmentId,
      input: { threadId: props.threadId },
    }),
  );
  const children = query.data?.children;
  return (
    <Sheet title={gt`Subagent work`} onClose={props.onClose}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          gap: 16,
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: Math.max(20, insets.bottom),
        }}
      >
        <Text className="font-sans text-xs text-foreground-secondary">
          <T>Read only. These subagents cannot take messages.</T>
        </Text>
        {query.error !== null ? (
          <Text selectable className="font-sans text-sm text-danger-foreground">
            {query.error}
          </Text>
        ) : children === undefined ? (
          <Text className="font-sans text-sm text-foreground-secondary">
            <T>Loading…</T>
          </Text>
        ) : children.length === 0 ? (
          <Text className="font-sans text-sm text-foreground-secondary">
            <T>The provider has no record of which subagents this call started.</T>
          </Text>
        ) : (
          children.map((child) => <NativeChild key={child.conversationId} child={child} />)
        )}
        <View className="flex-row justify-end">
          <Button
            label={gt`Refresh`}
            tone="secondary"
            disabled={query.isPending}
            onPress={query.refresh}
          />
        </View>
      </ScrollView>
    </Sheet>
  );
}

const LIVE_POLL_INTERVAL_MS = 3_000;

/** Inline view of a provider-native subagent's child transcript in the thread feed. */
export function NativeChildWorkInline(props: {
  readonly environmentId: EnvironmentId;
  readonly threadId: ThreadId;
  readonly live: boolean;
}) {
  const gt = useGT();
  const query = useEnvironmentQuery<OrchestrationV2GetNativeChildWorkResult, unknown>(
    orchestrationEnvironment.nativeChildWork({
      environmentId: props.environmentId,
      input: { threadId: props.threadId },
    }),
  );
  const { refresh } = query;
  // oxlint-disable-next-line vibecodinger/no-unreasoned-state-sync -- polls native child transcript while the provider-native subagent is active and app is foregrounded
  useEffect(() => {
    if (!props.live) return;
    const timer = setInterval(() => {
      if (AppState.currentState !== "active") return;
      refresh();
    }, LIVE_POLL_INTERVAL_MS);
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") refresh();
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [props.live, refresh]);

  const children = query.data?.children;
  if (query.error !== null) {
    return (
      <View className="my-3 rounded-xl border border-border-subtle bg-surface-subtle p-3">
        <Text selectable className="font-sans text-sm text-danger-foreground">
          {query.error}
        </Text>
      </View>
    );
  }
  if (children === undefined || children.length === 0) {
    return null;
  }
  const singleChild = children.length === 1;
  return (
    <View className="my-3 gap-3 rounded-xl border border-border-subtle bg-surface-subtle p-3">
      <View className="flex-row items-center justify-between gap-2">
        <Text className="font-vc-bold text-xs text-foreground-secondary">
          <T>Subagent work</T>
        </Text>
        <Button
          label={gt("Refresh")}
          tone="secondary"
          disabled={query.isPending}
          onPress={query.refresh}
        />
      </View>
      <View className="gap-4">
        {children.map((child) => (
          <NativeChild key={child.conversationId} child={child} hidePrompt={singleChild} />
        ))}
      </View>
    </View>
  );
}

function NativeChild(props: {
  readonly child: OrchestrationV2NativeChildWork;
  readonly hidePrompt?: boolean;
}) {
  const gt = useGT();
  const { child, hidePrompt = false } = props;
  return (
    <View className="gap-2">
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
      <Text className="font-vc-bold text-sm text-foreground">{child.role || gt("Subagent")}</Text>
      {hidePrompt ? null : (
        <Text selectable className="font-sans text-sm text-foreground-secondary">
          {child.prompt}
        </Text>
      )}
=======
      <Text className="font-t3-bold text-sm text-foreground">{child.role || gt`Subagent`}</Text>
      <Text selectable className="font-sans text-sm text-foreground-secondary">
        {child.prompt}
      </Text>
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
      {child.truncated ? (
        <Text className="font-sans text-xs text-foreground-secondary">
          <T>Earlier steps are not shown.</T>
        </Text>
      ) : null}
      {child.steps === null ? (
        <Text className="font-sans text-xs text-foreground-secondary">
          <T>No transcript yet.</T>
        </Text>
      ) : (
        <View className="gap-2 border-l border-border ps-3">
          {child.steps.map((step) => (
            <View key={step.index} className="gap-1">
              <Text className="font-vc-bold text-xs text-foreground-secondary">
                {stepLabel(step.type)}
                {step.status !== null && step.status !== "DONE"
                  ? ` · ${stepLabel(step.status)}`
                  : ""}
              </Text>
              {step.toolCalls.length === 0 ? null : (
                <Text selectable className="font-mono text-xs text-foreground">
                  {step.toolCalls.map((call) => `${call.name} ${call.input}`).join("\n")}
                </Text>
              )}
              {step.text === null ? null : (
                <Text selectable className="font-mono text-xs text-foreground">
                  {step.text}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
