import type { EnvironmentId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import type {
  OrchestrationV2GetNativeChildWorkResult,
  OrchestrationV2NativeChildStep,
  OrchestrationV2NativeChildWork,
} from "@vibecodinger/contracts/orchestrationV2";
import { T, useGT } from "gt-react";
import { ListTreeIcon, RefreshCwIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { orchestrationEnvironment } from "../../state/orchestration";
import { useEnvironmentQuery } from "../../state/query";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "../ui/dialog";

const stepLabel = (type: string) => {
  const words = type.toLowerCase().replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** Read-only view of what a provider-native subagent's children did. Loads only while open. */
export function NativeChildWorkDialog(props: {
  readonly environmentId: EnvironmentId;
  readonly threadId: ThreadId;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>
        <ListTreeIcon />
        <span className="@max-[420px]/composer-surface:sr-only">
          <T>Subagent work</T>
        </span>
      </Button>
      <DialogPopup className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            <T>Subagent work</T>
          </DialogTitle>
          <DialogDescription>
            <T>Read only. These subagents cannot take messages.</T>
          </DialogDescription>
        </DialogHeader>
        {open ? <NativeChildWorkContent {...props} /> : null}
      </DialogPopup>
    </Dialog>
  );
}

function NativeChildWorkContent(props: {
  readonly environmentId: EnvironmentId;
  readonly threadId: ThreadId;
}) {
  const query = useEnvironmentQuery<OrchestrationV2GetNativeChildWorkResult, unknown>(
    orchestrationEnvironment.nativeChildWork({
      environmentId: props.environmentId,
      input: { threadId: props.threadId },
    }),
  );
  const children = query.data?.children;
  return (
    <>
      <DialogPanel>
        {query.error !== null ? (
          <p className="text-sm text-destructive-foreground">{query.error}</p>
        ) : children === undefined ? (
          <p className="text-sm text-muted-foreground">
            <T>Loading…</T>
          </p>
        ) : children.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            <T>The provider has no record of which subagents this call started.</T>
          </p>
        ) : (
          children.map((child) => <NativeChild key={child.conversationId} child={child} />)
        )}
      </DialogPanel>
      <DialogFooter variant="bare">
        <Button size="sm" variant="outline" disabled={query.isPending} onClick={query.refresh}>
          <T>Refresh</T>
        </Button>
      </DialogFooter>
    </>
  );
}

const LIVE_POLL_INTERVAL_MS = 3_000;

/** Inline view of a provider-native subagent's child transcript in the chat timeline. */
export function NativeChildWorkInline(props: {
  readonly environmentId: EnvironmentId;
  readonly threadId: ThreadId;
  readonly live: boolean;
}) {
  const query = useEnvironmentQuery<OrchestrationV2GetNativeChildWorkResult, unknown>(
    orchestrationEnvironment.nativeChildWork({
      environmentId: props.environmentId,
      input: { threadId: props.threadId },
    }),
  );
  const { refresh } = query;
  // oxlint-disable-next-line vibecodinger/no-unreasoned-state-sync -- polls native child transcript on disk while the provider-native subagent is active and tab is visible
  useEffect(() => {
    if (!props.live) return;
    const poll = () => {
      if (document.hidden) return;
      refresh();
    };
    const timer = window.setInterval(poll, LIVE_POLL_INTERVAL_MS);
    const onVisibilityChange = () => {
      if (!document.hidden) refresh();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [props.live, refresh]);

  const children = query.data?.children;
  if (query.error !== null) {
    return (
      <div className="my-3 rounded-lg border border-border/60 bg-card/40 p-3">
        <p className="text-sm text-destructive-foreground">{query.error}</p>
      </div>
    );
  }
  if (children === undefined || children.length === 0) {
    return null;
  }
  const singleChild = children.length === 1;
  return (
    <div className="my-3 flex min-w-0 flex-col gap-3 rounded-lg border border-border/60 bg-card/40 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          <T>Subagent work</T>
        </span>
        <Button size="xs" variant="ghost" disabled={query.isPending} onClick={query.refresh}>
          <RefreshCwIcon className="size-3" />
          <T>Refresh</T>
        </Button>
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        {children.map((child) => (
          <NativeChild key={child.conversationId} child={child} hidePrompt={singleChild} />
        ))}
      </div>
    </div>
  );
}

function NativeChild(props: {
  readonly child: OrchestrationV2NativeChildWork;
  readonly hidePrompt?: boolean;
}) {
  const { child, hidePrompt = false } = props;
  const gt = useGT();
  const role = child.role || gt`Subagent`;
  return (
    <section aria-label={role} className="flex min-w-0 flex-col gap-2">
      <h3 className="text-sm font-medium text-foreground">{role}</h3>
      {hidePrompt ? null : (
        <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">
          {child.prompt}
        </p>
      )}
      {child.truncated ? (
        <p className="text-xs text-muted-foreground">
          <T>Earlier steps are not shown.</T>
        </p>
      ) : null}
      {child.steps === null ? (
        <p className="text-xs text-muted-foreground">
          <T>No transcript yet.</T>
        </p>
      ) : (
        <ol className="m-0 flex list-none flex-col gap-2 border-s ps-3">
          {child.steps.map((step) => (
            <NativeChildStep key={step.index} step={step} />
          ))}
        </ol>
      )}
    </section>
  );
}

function NativeChildStep(props: { readonly step: OrchestrationV2NativeChildStep }) {
  const { step } = props;
  return (
    <li className="flex min-w-0 flex-col gap-1">
      <span className="text-xs font-medium text-muted-foreground">
        {stepLabel(step.type)}
        {step.status !== null && step.status !== "DONE" ? ` · ${stepLabel(step.status)}` : ""}
      </span>
      {step.toolCalls.length === 0 ? null : (
        <code className="whitespace-pre-wrap break-all text-xs text-foreground">
          {step.toolCalls.map((call) => `${call.name} ${call.input}`).join("\n")}
        </code>
      )}
      {step.text === null ? null : (
        <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words font-mono text-xs text-foreground">
          {step.text}
        </pre>
      )}
    </li>
  );
}
