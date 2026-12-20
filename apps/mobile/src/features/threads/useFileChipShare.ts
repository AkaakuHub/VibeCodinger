import * as Dialog from "../../components/ui/Dialog";
import { errorDisplayMessage } from "@vibecodinger/client-runtime/errors";
import { resolveAssetUrl } from "@vibecodinger/client-runtime/state/assets";
import type { EnvironmentId, ThreadId } from "@vibecodinger/contracts";
import * as Option from "effect/Option";
import { useGT } from "gt-react-native";
import { m } from "../../i18n/messages";
import { useEffect, useRef } from "react";

import { beginForegroundHandoff } from "../../lib/foreground-handoff";
import {
  downloadAttachmentForPreview,
  downloadAndShareAttachment,
} from "../../lib/attachmentDownload";
import { assetEnvironment } from "../../state/assets";
import { usePreparedConnection } from "../../state/session";
import { useAtomQueryRunner } from "../../state/use-atom-query-runner";
import { fileChipShareSource, type FileChipTarget } from "./fileChipMenu";

export function useFileChipShare(
  environmentId: EnvironmentId,
  threadId: ThreadId,
  sourceIdentifier: string,
) {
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

  return (target: FileChipTarget, saveToFolder: boolean) => {
    const source = fileChipShareSource(target, threadId);
    if (!source || requestRef.current) return;
    const request = new AbortController();
    requestRef.current = request;
    void (async () => {
      if (httpBaseUrl === null) throw new Error(gt("Reconnect to the environment and try again."));
      const destination = saveToFolder ? await chooseDownloadFolder() : null;
      if (request.signal.aborted || (saveToFolder && !destination)) return;
      const result = await createUrl(
        { environmentId, input: { resource: source.resource } },
        { signal: request.signal },
      );
      if (request.signal.aborted) return;
      const url =
        result._tag === "Success" ? resolveAssetUrl(httpBaseUrl, result.value.relativeUrl) : null;
      if (url === null)
        throw new Error(gt("The file could not be loaded. Reconnect and try again."));
      if (destination) {
        const file = await downloadAttachmentForPreview({
          url,
          attachment: source,
          signal: request.signal,
        });
        if (!file) return;
        await copyToFolder(file.uri, destination).finally(file.dispose);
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
            gt("Could not share file"),
            errorDisplayMessage(error, m) ?? gt("Try again."),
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
