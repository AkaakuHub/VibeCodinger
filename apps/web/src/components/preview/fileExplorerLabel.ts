<<<<<<< d25e59fda5d6f95c94e81777cf98523ae70466ce
import type {
  ExecutionEnvironmentPlatformOs,
  FileManagerRevealKind,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { ExecutionEnvironmentPlatformOs, FileManagerRevealKind } from "@vibecodinger/contracts";
import { mSource, msg } from "gt-react";
>>>>>>> ed2e057c53face85ea08f87011c79c282a6c8ee8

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
