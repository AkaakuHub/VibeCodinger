<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
import type {
  ExecutionEnvironmentPlatformOs,
  FileManagerRevealKind,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { FileManagerRevealKind } from "@vibecodinger/contracts/editor";
import type { ExecutionEnvironmentPlatformOs } from "@vibecodinger/contracts/environment";
import { mSource, msg } from "gt-react";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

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
