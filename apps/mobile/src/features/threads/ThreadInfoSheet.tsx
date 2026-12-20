import type { ScopedThreadRef } from "@vibecodinger/contracts";
import { collectProviderUsageLimits } from "@vibecodinger/shared/usageLimits";
import type { ThreadDetailsItemId } from "@vibecodinger/shared/threadDetailsItems";
import { useGT } from "gt-react-native";
import { useState } from "react";
import { Modal, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { FitSheet } from "../../components/ui/FitSheet";
import { ListRow } from "../../components/ui/ListRow";
import { ListRowLayout } from "../../components/ui/ListRowLayout";
import { ListSection } from "../../components/ui/ListSection";
import { SheetHeader } from "../../components/ui/SheetHeader";
import { previewEnvironment } from "../../state/preview";
import { useEnvironmentQuery } from "../../state/query";
import { serverEnvironment } from "../../state/server";
import { useThreadSelection } from "../../state/use-thread-selection";
import {
  ThreadDetailsAppearanceSection,
  useThreadDetailsPreferences,
} from "../settings/appearance/sections/ThreadDetailsAppearanceSection";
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
  const { labels, isVisible } = useThreadDetailsPreferences();
  const { selectedThread, selectedEnvironmentRuntime } = useThreadSelection();
  const config = selectedEnvironmentRuntime?.serverConfig;
  const { environmentId, threadId } = props.target;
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
  const { git, onClose } = props;
  const status = git.gitStatus;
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
    row("environment", [props.environment, props.cwd].filter(Boolean).join("\n")),
    git.canOpenFiles && git.onOpenFilesInspector
      ? row("openIn", gt("Open files"), () => {
          onClose();
          git.onOpenFilesInspector?.();
        })
      : null,
    row("scripts", git.projectScripts.map((script) => script.name).join("\n")),
    row(
      "branch",
      [status?.refName ?? git.currentBranch, status?.pr ? `#${status.pr.number}` : null]
        .filter(Boolean)
        .join(" · "),
    ),
    status?.isRepo && git.onOpenGitInspector
      ? row("gitActions", git.gitOperationLabel ?? "Git", () => {
          onClose();
          git.onOpenGitInspector?.();
        })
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
    row("lineage", selectedThread?.lineage.parentThreadId),
  ].filter((item) => item !== null);
  return (
    <Modal animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaProvider style={{ flex: 1 }}>
        <SafeAreaView className="flex-1 bg-sheet" edges={["top", "left", "right"]}>
          <FitSheet
            key={String(editing)}
            contentContainerClassName="gap-3 px-5 pt-4"
            header={
              <SheetHeader
                presentation="inline"
                title={editing ? gt("Customize") : gt("Thread details")}
                onClose={onClose}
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
                confirm={
                  editing ? { label: gt("Done"), onPress: () => setEditing(false) } : undefined
                }
              />
            }
          >
            {editing ? (
              <ThreadDetailsAppearanceSection showTitle={false} />
            ) : (
              <>
                {isVisible("context") ? <ComposerContextUsage threadRef={props.target} /> : null}
                {report ? (
                  <ComposerUsageLimits report={report} environmentId={environmentId} />
                ) : null}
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
                {isVisible("sideChats") ? (
                  <ThreadSideChatsRow environmentId={environmentId} threadId={threadId} />
                ) : null}
              </>
            )}
          </FitSheet>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}
