import { StackActions, useNavigation, type StaticScreenProps } from "@react-navigation/native";
import { DEFAULT_SERVER_SETTINGS, type ScopedThreadRef } from "@vibecodinger/contracts";
import { collectProviderUsageLimits } from "@vibecodinger/shared/usageLimits";
import { resolveProjectScripts } from "@vibecodinger/shared/projectScripts";
import type { ThreadDetailsItemId } from "@vibecodinger/shared/threadDetailsItems";
import { useGT } from "gt-react-native";
import { useState } from "react";
import { View } from "react-native";

import { FitSheet } from "../../components/ui/FitSheet";
import { ListRow } from "../../components/ui/ListRow";
import { ListRowLayout } from "../../components/ui/ListRowLayout";
import { ListSection } from "../../components/ui/ListSection";
import { SheetHeader } from "../../components/ui/SheetHeader";
import { previewEnvironment } from "../../state/preview";
import { useEnvironmentQuery } from "../../state/query";
import { serverEnvironment } from "../../state/server";
import { useSelectedThreadGitState } from "../../state/use-selected-thread-git-state";
import { useSelectedThreadWorktree } from "../../state/use-selected-thread-worktree";
import { vcsEnvironment } from "../../state/vcs";
import { useThreadSelection } from "../../state/use-thread-selection";
import {
  ThreadDetailsAppearanceSection,
  useThreadDetailsPreferences,
} from "../settings/appearance/sections/ThreadDetailsAppearanceSection";
import { ComposerContextUsage } from "./ComposerContextUsage";
import { ComposerUsageLimits } from "./ComposerUsageLimits";
import { useThreadTurnSubagents } from "./ThreadAgentsSheet";
import { ThreadSideChatsRow } from "./ThreadSideChatsRow";

export function ThreadInfoSheet({ route }: StaticScreenProps<ScopedThreadRef>) {
  const navigation = useNavigation();
  const gt = useGT();
  const [editing, setEditing] = useState(false);
  const [openedAt] = useState(Date.now);
  const { labels, isVisible } = useThreadDetailsPreferences();
  const {
    selectedThread,
    selectedThreadProject,
    selectedEnvironmentConnection,
    selectedEnvironmentRuntime,
  } = useThreadSelection();
  const { selectedThreadCwd: cwd } = useSelectedThreadWorktree();
  const { gitOperationLabel } = useSelectedThreadGitState();
  const config = selectedEnvironmentRuntime?.serverConfig;
  const { environmentId, threadId } = route.params;
  const turnSubagents = useThreadTurnSubagents(
    editing || !isVisible("lineage") ? null : route.params,
  );
  const subagents = turnSubagents?.subagents ?? [];
  const { data: status } = useEnvironmentQuery(
    !editing &&
      cwd !== null &&
      (isVisible("branch") || isVisible("gitActions") || isVisible("changes"))
      ? vcsEnvironment.status({ environmentId, input: { cwd } })
      : null,
  );
  const scripts = selectedThreadProject
    ? resolveProjectScripts(config?.settings ?? DEFAULT_SERVER_SETTINGS, selectedThreadProject)
    : [];
  const servers = useEnvironmentQuery(
    editing || !isVisible("servers")
      ? null
      : previewEnvironment.discoveredServers({ environmentId, input: {} }),
  );
  const schedules = useEnvironmentQuery(
    editing || !isVisible("automations")
      ? null
      : serverEnvironment.scheduledTasksLive({ environmentId, input: {} }),
  );
  const report =
    selectedThread && !editing && isVisible("usage")
      ? collectProviderUsageLimits(
          selectedThread.modelSelection.instanceId,
          config?.providers ?? [],
          config?.usageLimitSources ?? [],
          openedAt,
          selectedThread.modelSelection.model,
        )
      : null;
  const row = (id: ThreadDetailsItemId, value: string | null | undefined, action?: () => void) => {
    if (!value || !isVisible(id)) return null;
    return { id, value, action };
  };
  const rows = [
    row(
      "environment",
      [selectedEnvironmentConnection?.environmentLabel ?? environmentId, cwd]
        .filter(Boolean)
        .join("\n"),
    ),
    selectedThreadProject?.workspaceRoot && cwd
      ? row("openIn", gt("Open files"), () =>
          navigation.dispatch(StackActions.replace("ThreadFiles", route.params)),
        )
      : null,
    row("scripts", scripts.map((script) => script.name).join("\n")),
    row(
      "branch",
      [status?.refName ?? selectedThread?.branch, status?.pr ? `#${status.pr.number}` : null]
        .filter(Boolean)
        .join(" · "),
    ),
    status?.isRepo
      ? row("gitActions", gitOperationLabel ?? "Git", () =>
          navigation.dispatch(StackActions.replace("GitOverview", route.params)),
        )
      : null,
    status?.isRepo ? row("changes", String(status.workingTree.files.length)) : null,
    row(
      "servers",
      servers.data?.servers
        .filter(
          (server) => server.terminal?.threadId === threadId || server.agent?.threadId === threadId,
        )
        .map((server) => server.url)
        .join("\n"),
    ),
    row(
      "automations",
      schedules.data?.tasks
        .filter((task) => task.threadId === threadId)
        .map((task) => task.title)
        .join("\n"),
    ),
    selectedThread?.lineage.parentThreadId
      ? row("lineage", selectedThread.lineage.parentThreadId, () =>
          navigation.dispatch(
            StackActions.replace("Thread", {
              environmentId,
              threadId: selectedThread.lineage.parentThreadId!,
            }),
          ),
        )
      : null,
  ].filter((item) => item !== null);
  return (
    <FitSheet
      key={String(editing)}
      showsVerticalScrollIndicator={false}
      header={
        <SheetHeader
          title={editing ? gt("Customize") : gt("Thread details")}
          onClose={() => navigation.goBack()}
          actions={
            editing
              ? undefined
              : [
                  {
                    icon: "slider.horizontal.3",
                    accessibilityLabel: gt("Customize"),
                    onPress: () => setEditing(true),
                  },
                ]
          }
          confirm={editing ? { label: gt("Done"), onPress: () => setEditing(false) } : undefined}
        />
      }
    >
      {editing ? (
        <ThreadDetailsAppearanceSection showTitle={false} />
      ) : (
        <>
          {isVisible("context") ? <ComposerContextUsage threadRef={route.params} /> : null}
          {report ? <ComposerUsageLimits report={report} environmentId={environmentId} /> : null}
          {rows.length > 0 ? (
            <ListSection>
              {rows.map(({ id, value, action }, index) => (
                <View
                  key={id}
                  className={index === 0 ? undefined : "border-t border-border-subtle"}
                >
                  {action ? (
                    <ListRow label={labels[id]} description={value} onPress={action} />
                  ) : (
                    <ListRowLayout
                      label={labels[id]}
                      description={id === "changes" ? undefined : value}
                      detail={id === "changes" ? value : undefined}
                    />
                  )}
                </View>
              ))}
            </ListSection>
          ) : null}
          {isVisible("lineage") && subagents.length > 0 ? (
            <ListSection>
              {subagents.map((subagent, index) => {
                const label = subagent.title ?? gt("Subagent");
                const childThreadId = subagent.childThreadId;
                const onPress =
                  childThreadId !== null
                    ? () =>
                        navigation.dispatch(
                          StackActions.replace("Thread", {
                            environmentId,
                            threadId: childThreadId,
                          }),
                        )
                    : () => navigation.dispatch(StackActions.replace("ThreadAgents", route.params));
                return (
                  <View
                    key={subagent.id}
                    className={index === 0 ? undefined : "border-t border-border-subtle"}
                  >
                    <ListRow label={label} description={subagent.status} onPress={onPress} />
                  </View>
                );
              })}
            </ListSection>
          ) : null}
          {isVisible("sideChats") ? (
            <ThreadSideChatsRow environmentId={environmentId} threadId={threadId} />
          ) : null}
        </>
      )}
    </FitSheet>
  );
}
