import { useAtomValue } from "@effect/atom-react";
import type { ScopedThreadRef } from "@vibecodinger/contracts";
import { collectProviderUsageLimits } from "@vibecodinger/shared/usageLimits";
import { AsyncResult } from "effect/reactivity";
import { useGT } from "gt-react-native";
import { useState } from "react";
import { Modal, Pressable, ScrollView, Switch, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "../../components/ui/AppText";
import { mobilePreferencesAtom, saveMobilePreferences } from "../../state/preferences";
import { previewEnvironment } from "../../state/preview";
import { useEnvironmentQuery } from "../../state/query";
import { serverEnvironment } from "../../state/server";
import { useAtomCommand } from "../../state/use-atom-command";
import { useThreadSelection } from "../../state/use-thread-selection";
import { ComposerContextUsage } from "./ComposerContextUsage";
import { ComposerUsageLimits } from "./ComposerUsageLimits";
import type { ThreadGitControlsProps } from "./ThreadGitControls";
import { ThreadSideChatsRow } from "./ThreadSideChatsRow";

export function ThreadInfoSheet(props: {
  readonly target: ScopedThreadRef;
  readonly git: ThreadGitControlsProps;
  readonly cwd: string | null;
  readonly environment: string;
  readonly onClose: () => void;
}) {
  const gt = useGT();
  const [editing, setEditing] = useState(false);
  const [openedAt] = useState(Date.now);
  const prefs = useAtomValue(mobilePreferencesAtom);
  const save = useAtomCommand(saveMobilePreferences);
  const choices = AsyncResult.isSuccess(prefs) ? prefs.value.threadDetailsItems : undefined;
  const { selectedThread, selectedEnvironmentRuntime } = useThreadSelection();
  const config = selectedEnvironmentRuntime?.serverConfig;
  const { environmentId, threadId } = props.target;
  const servers = useEnvironmentQuery(
    choices?.servers === false
      ? null
      : previewEnvironment.discoveredServers({ environmentId, input: {} }),
  );
  const schedules = useEnvironmentQuery(
    choices?.automations === false
      ? null
      : serverEnvironment.scheduledTasksLive({ environmentId, input: {} }),
  );
  const { git, onClose } = props;
  const status = git.gitStatus;
  const report =
    selectedThread && choices?.usage !== false
      ? collectProviderUsageLimits(
          selectedThread.modelSelection.instanceId,
          config?.providers ?? [],
          config?.usageLimitSources ?? [],
          openedAt,
          selectedThread.modelSelection.model,
        )
      : null;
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
  const row = (key: keyof typeof labels, value: string | null | undefined, action?: () => void) =>
    value && choices?.[key] !== false ? (
      <Pressable
        disabled={!action}
        accessibilityRole={action ? "button" : undefined}
        onPress={action}
        className="gap-1 py-2"
      >
        <AppText className="font-medium text-foreground">{labels[key]}</AppText>
        <AppText selectable={!action} className="text-foreground-muted">
          {value}
        </AppText>
      </Pressable>
    ) : null;
  return (
    <Modal animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView className="flex-1 bg-screen">
        <View className="flex-row items-center justify-between gap-2 px-4 py-3">
          <AppText className="flex-1 text-lg font-semibold text-foreground">
            {gt("Thread details")}
          </AppText>
          <Pressable accessibilityRole="button" hitSlop={8} onPress={() => setEditing(!editing)}>
            <AppText className="text-primary">{editing ? gt("Done") : gt("Customize")}</AppText>
          </Pressable>
          <Pressable accessibilityRole="button" hitSlop={8} onPress={onClose}>
            <AppText className="text-foreground">{gt("Close")}</AppText>
          </Pressable>
        </View>
        <ScrollView key={String(editing)} contentContainerClassName="gap-3 px-4 pb-8">
          {editing ? (
            <>
              {Object.entries(labels).map(([key, label]) => (
                <View key={key} className="flex-row items-center justify-between gap-2">
                  <AppText className="flex-1 text-foreground">{label}</AppText>
                  <Switch
                    accessibilityLabel={label}
                    disabled={!AsyncResult.isSuccess(prefs)}
                    value={choices?.[key] !== false}
                    onValueChange={(value) =>
                      void save({
                        transform: (current) => ({
                          threadDetailsItems: { ...current.threadDetailsItems, [key]: value },
                        }),
                      })
                    }
                  />
                </View>
              ))}
              <Pressable
                accessibilityRole="button"
                onPress={() => void save({ threadDetailsItems: {} })}
              >
                <AppText className="py-3 text-foreground">{gt("Reset to defaults")}</AppText>
              </Pressable>
            </>
          ) : (
            <>
              {choices?.context !== false ? (
                <ComposerContextUsage threadRef={props.target} />
              ) : null}
              {report ? (
                <ComposerUsageLimits
                  report={report}
                  environmentId={environmentId}
                  maxHeight={320}
                  onClose={onClose}
                />
              ) : null}
              {row("environment", [props.environment, props.cwd].filter(Boolean).join("\n"))}
              {git.canOpenFiles && git.onOpenFilesInspector
                ? row("openIn", gt("Open files"), () => {
                    onClose();
                    git.onOpenFilesInspector?.();
                  })
                : null}
              {row("scripts", git.projectScripts.map((s) => s.name).join("\n"))}
              {row(
                "branch",
                [status?.refName ?? git.currentBranch, status?.pr ? `#${status.pr.number}` : null]
                  .filter(Boolean)
                  .join(" · "),
              )}
              {status?.isRepo && git.onOpenGitInspector
                ? row("gitActions", git.gitOperationLabel ?? "Git", () => {
                    onClose();
                    git.onOpenGitInspector?.();
                  })
                : null}
              {status?.isRepo ? row("changes", String(status.workingTree.files.length)) : null}
              {row(
                "servers",
                servers.data?.servers
                  .filter(
                    (s) => s.terminal?.threadId === threadId || s.agent?.threadId === threadId,
                  )
                  .map((s) => s.url)
                  .join("\n"),
              )}
              {row(
                "automations",
                schedules.data?.tasks
                  .filter((t) => t.threadId === threadId)
                  .map((t) => t.title)
                  .join("\n"),
              )}
              {row("lineage", selectedThread?.lineage.parentThreadId)}
              {choices?.sideChats !== false ? (
                <ThreadSideChatsRow environmentId={environmentId} threadId={threadId} />
              ) : null}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
