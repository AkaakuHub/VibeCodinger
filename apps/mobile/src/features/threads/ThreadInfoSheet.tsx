import type { ScopedThreadRef } from "@vibecodinger/contracts";
import { collectProviderUsageLimits } from "@vibecodinger/shared/usageLimits";
import type { ThreadDetailsItemId } from "@vibecodinger/shared/threadDetailsItems";
import { useGT } from "gt-react-native";
import { useState } from "react";
import { Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ListRow } from "../../components/ui/ListRow";
import { ListRowLayout } from "../../components/ui/ListRowLayout";
import { ListSection } from "../../components/ui/ListSection";
import { ScreenScrollView } from "../../components/ui/ScreenScrollView";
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
    return (
      <ListSection>
        {action ? (
          <ListRow label={labels[id]} description={value} onPress={action} />
        ) : (
          <ListRowLayout label={labels[id]} description={value} />
        )}
      </ListSection>
    );
  };
  return (
    <Modal animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView className="flex-1 bg-sheet">
        <SheetHeader
          presentation="inline"
          title={editing ? gt("Customize") : gt("Thread details")}
          onClose={onClose}
          confirm={{
            label: editing ? gt("Done") : gt("Customize"),
            onPress: () => setEditing(!editing),
          }}
        />
        <ScreenScrollView
          key={String(editing)}
          className="flex-1"
          contentContainerClassName="gap-3 px-5 pt-4 pb-8"
        >
          {editing ? (
            <ThreadDetailsAppearanceSection showTitle={false} />
          ) : (
            <>
              {isVisible("context") ? <ComposerContextUsage threadRef={props.target} /> : null}
              {report ? (
                <ComposerUsageLimits report={report} environmentId={environmentId} />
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
              {isVisible("sideChats") ? (
                <ThreadSideChatsRow environmentId={environmentId} threadId={threadId} />
              ) : null}
            </>
          )}
        </ScreenScrollView>
      </SafeAreaView>
    </Modal>
  );
}
