import { useAtomValue } from "@effect/atom-react";
import {
  THREAD_DETAILS_DEFAULTS,
  type ThreadDetailsItemId,
} from "@vibecodinger/shared/threadDetailsItems";
import { AsyncResult } from "effect/reactivity";
import { useGT } from "gt-react-native";
import { View } from "react-native";

import { ListActionRow } from "../../../../components/ui/ListActionRow";
import { ListSection } from "../../../../components/ui/ListSection";
import { mobilePreferencesAtom, saveMobilePreferences } from "../../../../state/preferences";
import { useAtomCommand } from "../../../../state/use-atom-command";
import { SettingsSwitchRow } from "../../components/SettingsSwitchRow";

const items = Object.keys(THREAD_DETAILS_DEFAULTS) as ThreadDetailsItemId[];

export function useThreadDetailsPreferences() {
  const gt = useGT();
  const preferences = useAtomValue(mobilePreferencesAtom);
  const ready = AsyncResult.isSuccess(preferences);
  const choices = ready ? preferences.value.threadDetailsItems : undefined;
  const labels = {
    context: gt("Context window"),
    usage: gt("Usage limits"),
    environment: gt("Environment and worktree"),
    openIn: gt("Open in editor"),
    scripts: gt("Project scripts"),
    branch: gt("Branch and pull request"),
    gitActions: gt("Git actions"),
    changes: gt("Changes"),
    servers: gt("Servers"),
    automations: gt("Automations"),
    lineage: gt("Lineage"),
    sideChats: gt("Side chats"),
  };
  return {
    ready,
    labels,
    isVisible: (id: ThreadDetailsItemId) => choices?.[id] ?? THREAD_DETAILS_DEFAULTS[id],
  };
}

export function ThreadDetailsAppearanceSection({
  showTitle = true,
}: {
  readonly showTitle?: boolean;
}) {
  const gt = useGT();
  const { labels, ready, isVisible } = useThreadDetailsPreferences();
  const save = useAtomCommand(saveMobilePreferences);

  return (
    <ListSection title={showTitle ? gt("Thread details") : undefined}>
      {items.map((id, index) => (
        <View key={id} className={index === 0 ? undefined : "border-t border-border-subtle"}>
          <SettingsSwitchRow
            label={labels[id]}
            disabled={!ready}
            value={isVisible(id)}
            onValueChange={(value) =>
              void save({
                transform: (current) => {
                  const choices = { ...current.threadDetailsItems };
                  if (value === THREAD_DETAILS_DEFAULTS[id]) {
                    delete choices[id];
                  } else {
                    choices[id] = value;
                  }
                  return { threadDetailsItems: choices };
                },
              })
            }
          />
        </View>
      ))}
      <View className="border-t border-border-subtle">
        <ListActionRow
          label={gt("Reset to defaults")}
          disabled={!ready || items.every((id) => isVisible(id) === THREAD_DETAILS_DEFAULTS[id])}
          onPress={() => void save({ threadDetailsItems: {} })}
        />
      </View>
    </ListSection>
  );
}
