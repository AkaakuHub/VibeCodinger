<<<<<<< 64ec65060d382df695e6ab565f513499d805cce1
import type {
  ExecutionEnvironmentPlatformOs,
  FileManagerRevealKind,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { ExecutionEnvironmentPlatformOs, FileManagerRevealKind } from "@vibecodinger/contracts";
import { mSource, msg } from "gt-react";
>>>>>>> 3b7fd8f0c4c782137a573a2841b251734a1b8e0e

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
