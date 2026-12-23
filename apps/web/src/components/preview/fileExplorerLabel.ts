<<<<<<< 0a86ad0c43b14c23404162c8248e80750ec8a0ef
import type {
  ExecutionEnvironmentPlatformOs,
  FileManagerRevealKind,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { ExecutionEnvironmentPlatformOs, FileManagerRevealKind } from "@vibecodinger/contracts";
import { mSource, msg } from "gt-react";
>>>>>>> 9d72d4c57bc4fc7a2fd8e398513ef9064d55482f

import type { MessageResolver } from "~/i18n/messages";

/** Components pass `useMessages()` so labels follow a language switch. */
export function revealInFileExplorerLabel(
  platform: string,
  resolve: MessageResolver = mSource,
): string {
  const normalized = platform.toLowerCase();
  if (normalized.includes("mac")) return resolve(msg("Reveal in Finder"));
  if (normalized.includes("win")) return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}

export function revealInFileExplorerLabelForOs(
  os: ExecutionEnvironmentPlatformOs,
  resolve: MessageResolver = mSource,
): string {
  if (os === "darwin") return resolve(msg("Reveal in Finder"));
  if (os === "windows") return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}

export function revealInFileExplorerLabelForKind(
  kind: FileManagerRevealKind,
  resolve: MessageResolver = mSource,
): string {
  if (kind === "finder") return resolve(msg("Reveal in Finder"));
  if (kind === "file-explorer") return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}
