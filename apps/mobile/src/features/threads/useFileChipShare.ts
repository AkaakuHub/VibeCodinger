import * as Dialog from "../../components/ui/Dialog";
import { errorDisplayMessage } from "@vibecodinger/client-runtime/errors";
import { resolveAssetUrl } from "@vibecodinger/client-runtime/state/assets";
import { settlePromise, squashAtomCommandFailure } from "@vibecodinger/client-runtime/state/runtime";
import type { EnvironmentId, ThreadId } from "@vibecodinger/contracts/baseSchemas";
import * as Option from "effect/Option";
import * as AsyncResult from "effect/reactivity/AsyncResult";
import * as Haptics from "expo-haptics";
import { useMessages, msg, useGT } from "gt-react-native";

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
import { beginForegroundHandoff } from "../../lib/foreground-handoff";
import {
  downloadAttachmentForPreview,
  downloadAndShareAttachment,
} from "../../lib/attachmentDownload";
=======
import { useEffect, useRef } from "react";
import { AccessibilityInfo, Platform, ToastAndroid } from "react-native";

import {
  downloadAndShareAttachment,
  downloadAttachmentForPreview,
} from "../../lib/attachmentDownload";
import { mediaLibraryKind, saveToMediaLibrary } from "../../lib/saveToMediaLibrary";
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
import { assetEnvironment } from "../../state/assets";
import { usePreparedConnection } from "../../state/session";
import { useAtomQueryRunner } from "../../state/use-atom-query-runner";
import { fileChipShareSource, type FileChipTarget } from "./fileChipMenu";

export function useFileChipShare(
  environmentId: EnvironmentId,
  threadId: ThreadId,
  sourceIdentifier: string,
  onSavedToPhotos?: () => void,
) {
  const m = useMessages();
  const gt = useGT();
  const connection = usePreparedConnection(environmentId);
  const httpBaseUrl = Option.isSome(connection) ? connection.value.httpBaseUrl : null;
  const createUrl = useAtomQueryRunner(assetEnvironment.createUrl, {
    refresh: true,
    reportFailure: false,
  });
  const requestRef = useRef<AbortController | null>(null);
  // oxlint-disable-next-line vibecodinger/no-unreasoned-state-sync -- aborts the in-flight file share download when the component unmounts
  useEffect(() => () => requestRef.current?.abort(), []);

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
  return (target: FileChipTarget, saveToFolder: boolean) => {
=======
  return (target: FileChipTarget, mode: "share" | "save-to-library" = "share") => {
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
    const source = fileChipShareSource(target, threadId);
    if (!source || requestRef.current) return;
    const libraryKind = mode === "save-to-library" ? mediaLibraryKind(source.mimeType) : null;
    if (mode === "save-to-library" && libraryKind === null) return;
    const request = new AbortController();
    requestRef.current = request;
    void (async () => {
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
      if (httpBaseUrl === null) throw new Error(gt("Reconnect to the environment and try again."));
      const destination = saveToFolder ? await chooseDownloadFolder() : null;
      if (request.signal.aborted || (saveToFolder && !destination)) return;
=======
      if (httpBaseUrl === null) throw new Error(gt`Reconnect to the environment and try again.`);
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
      const result = await createUrl(
        { environmentId, input: { resource: source.resource } },
        { signal: request.signal },
      );
      if (request.signal.aborted) return;
      const url =
        result._tag === "Success" ? resolveAssetUrl(httpBaseUrl, result.value.relativeUrl) : null;
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
      if (url === null)
        throw new Error(gt("The file could not be loaded. Reconnect and try again."));
      if (destination) {
=======
      if (url === null) throw new Error(gt`The file could not be loaded. Reconnect and try again.`);
      if (mode === "save-to-library") {
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
        const file = await downloadAttachmentForPreview({
          url,
          attachment: source,
          signal: request.signal,
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
        });
        if (!file) return;
        await copyToFolder(file.uri, destination).finally(file.dispose);
=======
          background: libraryKind === "video",
        });
        if (!file) return;
        const saved = request.signal.aborted
          ? null
          : await settlePromise(() => saveToMediaLibrary(file.uri, source.mimeType, source.name));
        file.dispose();
        if (saved === null) return;
        if (AsyncResult.isFailure(saved)) throw squashAtomCommandFailure(saved);
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        if (Platform.OS === "android") {
          const folder = libraryKind === "video" ? "Movies/T3 Code" : "Pictures/T3 Code";
          ToastAndroid.show(gt`Saved to ${{ folder }}`, ToastAndroid.SHORT);
        } else if (Platform.OS === "ios") {
          if (onSavedToPhotos) onSavedToPhotos();
          else AccessibilityInfo.announceForAccessibility(m(msg("Saved to Photos")));
        }
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
        return;
      }
      await downloadAndShareAttachment({
        url,
        attachment: source,
        signal: request.signal,
        sourceIdentifier,
      });
    })()
      .catch((error: unknown) => {
        if (!request.signal.aborted) {
          Dialog.alert(
            mode === "save-to-library"
              ? libraryKind === "video"
                ? gt`Could not save video`
                : gt`Could not save image`
              : gt`Could not share file`,
            errorDisplayMessage(error, m) ?? gt`Try again.`,
          );
        }
      })
      .finally(() => {
        if (requestRef.current === request) {
          requestRef.current = null;
        }
      });
  };
}

async function chooseDownloadFolder() {
  const { Directory } = await import("expo-file-system");
  const finish = beginForegroundHandoff();
  try {
    return await Directory.pickDirectoryAsync();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ERR_PICKER_CANCELLED")
      return null;
    throw error;
  } finally {
    finish();
  }
}

async function copyToFolder(uri: string, destination: import("expo-file-system").Directory) {
  const { File } = await import("expo-file-system");
  await new File(uri).copy(destination);
}
