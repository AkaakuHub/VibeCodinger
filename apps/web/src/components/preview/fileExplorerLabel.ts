<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f
import type {
  ExecutionEnvironmentPlatformOs,
  FileManagerRevealKind,
} from "@vibecodinger/contracts";
import { msg } from "gt-react";
=======
import type { ExecutionEnvironmentPlatformOs, FileManagerRevealKind } from "@vibecodinger/contracts";
import { mSource, msg } from "gt-react";
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621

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
