import { useGT } from "gt-react";
import { AuthPreviewOperateScope } from "@vibecodinger/contracts/auth";
import type { ScopedThreadRef } from "@vibecodinger/contracts/environment";
import type { PreviewAnnotationPayload } from "@vibecodinger/contracts/ipc";

import type { ComposerImageAttachment } from "~/composerDraftStore";
import { usePreviewAvailable } from "~/browser/previewRuntime";
import { useEnvironmentScope } from "~/state/session";

import { PreviewPanelShell, type PreviewPanelMode } from "./PreviewPanelShell";
import { PreviewView } from "./PreviewView";

interface Props {
  mode: PreviewPanelMode;
  threadRef: ScopedThreadRef;
  tabId?: string | null;
  configuredUrls?: ReadonlyArray<string> | undefined;
  visible: boolean;
  onSendAnnotation?: (
    annotation: PreviewAnnotationPayload,
    image: ComposerImageAttachment | null,
  ) => void;
}

export function PreviewPanel({
  mode,
  threadRef,
  tabId,
  configuredUrls,
  visible,
  onSendAnnotation,
}: Props) {
  const available = usePreviewAvailable(threadRef.environmentId);
  const gt = useGT();
  const canOperatePreview = useEnvironmentScope(threadRef.environmentId, AuthPreviewOperateScope);
  if (!canOperatePreview || !available) {
    return (
      <PreviewPanelShell mode={mode}>
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <p className="max-w-sm text-sm text-muted-foreground">
            {canOperatePreview
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
              ? gt("Preview is only available in the VibeCodinger desktop app.")
              : gt("Pair this client again with preview access to control browser previews.")}
=======
              ? gt`Preview is only available in the T3 Code desktop app.`
              : gt`Pair this client again with preview access to control browser previews.`}
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
          </p>
        </div>
      </PreviewPanelShell>
    );
  }

  return (
    <PreviewPanelShell mode={mode}>
      <PreviewView
        threadRef={threadRef}
        {...(tabId !== undefined ? { tabId } : {})}
        configuredUrls={configuredUrls}
        visible={visible}
        {...(onSendAnnotation ? { onSendAnnotation } : {})}
      />
    </PreviewPanelShell>
  );
}
