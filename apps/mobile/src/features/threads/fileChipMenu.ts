import { formatFilePathForClipboard } from "@vibecodinger/client-runtime/media-actions";
import { fileBasename } from "@vibecodinger/shared/path";
import type { ThreadId } from "@vibecodinger/contracts/baseSchemas";
import { resolveMarkdownLinkPresentation } from "../../lib/markdownLinks";
import type { MarkdownFileContextMenu } from "../../native/SelectableMarkdownText.types";
import { hostPreviewMimeTypeFromExtension } from "@vibecodinger/shared/filePreview";
import { mSource, msg } from "gt-react-native";

import type { MessageResolver } from "../../i18n/messages";

import {
  isAbsolutePath,
  resolveFileLinkPath,
  resolveWorkspaceFilePath,
  resolveWorkspaceRelativeFilePath,
} from "../files/filePath";

export interface FileChipTarget {
  readonly fullPath?: string;
  readonly relativePath?: string;
}

export function fileChipClipboardPath(
  target: FileChipTarget,
  action: "copy-full-path" | "copy-relative-path",
): string | undefined {
  const path = action === "copy-full-path" ? target.fullPath : target.relativePath;
  return path === undefined ? undefined : formatFilePathForClipboard(path, target.fullPath);
}

export function resolveFileChipTarget(
  href: string,
  workspaceRoot: string | null | undefined,
  homeDirectory?: string,
): FileChipTarget | null {
  const presentation = resolveMarkdownLinkPresentation(href);
  if (presentation.kind !== "file") return null;
  const path = resolveFileLinkPath(workspaceRoot, presentation.path, homeDirectory);
  if (path === null) return null;
  const relativePath = resolveWorkspaceRelativeFilePath(workspaceRoot, path);
  const fullPath = isAbsolutePath(path)
    ? path
    : workspaceRoot && relativePath
      ? resolveWorkspaceFilePath(workspaceRoot, relativePath)
      : undefined;
  if (!fullPath && !relativePath) return null;
  return {
    ...(fullPath ? { fullPath } : {}),
    ...(relativePath ? { relativePath } : {}),
  };
}

function fileChipMetadata(target: FileChipTarget) {
  const path = target.fullPath ?? target.relativePath;
  if (!path) return null;
  const name = fileBasename(path);
  const dot = name.lastIndexOf(".");
  const mimeType = dot < 0 ? null : hostPreviewMimeTypeFromExtension(name.slice(dot));
  return { path, name, mimeType: mimeType ?? "application/octet-stream" };
}

/** Use literal resolved paths so encoded filename characters are not decoded twice. */
export function fileChipShareSource(target: FileChipTarget, threadId: ThreadId) {
  const metadata = fileChipMetadata(target);
  return metadata
    ? {
        name: metadata.name,
        mimeType: metadata.mimeType,
        resource: {
          _tag: "media-file" as const,
          threadId,
          path: metadata.path,
          disposition: "attachment" as const,
        },
      }
    : null;
}

export function fileChipMenu(
  target: FileChipTarget,
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
  resolve: MessageResolver = m,
  separateSave = false,
=======
  resolve: MessageResolver = mSource,
  resolveLibraryKind?: (mimeType: string) => "image" | "video" | null,
  /** Whether a turn of the thread changed the file, so its diff can open at it. */
  canOpenInDiff = false,
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
): MarkdownFileContextMenu {
  const metadata = fileChipMetadata(target);
  const libraryKind = metadata ? (resolveLibraryKind?.(metadata.mimeType) ?? null) : null;
  return {
    title: target.fullPath ?? target.relativePath ?? "",
    actions: [
      ...(canOpenInDiff ? [{ id: "open-in-diff", title: resolve(msg("Open diff")) }] : []),
      ...(target.fullPath ? [{ id: "copy-full-path", title: resolve(msg("Copy full path")) }] : []),
      ...(target.relativePath
        ? [{ id: "copy-relative-path", title: resolve(msg("Copy relative path")) }]
        : []),
      { id: "open-file", title: resolve(msg("Open in file viewer")) },
      ...(libraryKind !== null
        ? [
            {
              id: "save-to-library",
              title:
                libraryKind === "video" ? resolve(msg("Save video")) : resolve(msg("Save image")),
            },
          ]
        : []),
      ...(metadata
        ? [
            {
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
              id: "download",
              title: resolve(msg("Download", { $context: "verb" })),
=======
              id: "save",
              title:
                libraryKind !== null
                  ? resolve(msg({ context: "verb, opens the system share sheet" })`Share`)
                  : resolve(msg("Save or share")),
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
            },
            ...(separateSave ? [{ id: "save", title: resolve(msg("Save or share")) }] : []),
          ]
        : []),
    ],
  };
}
