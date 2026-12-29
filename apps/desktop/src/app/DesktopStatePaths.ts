import * as Option from "effect/Option";

export type JoinPath = (first: string, ...segments: string[]) => string;

function normalizeConfiguredBaseDir(appDataHome: Option.Option<string>): Option.Option<string> {
  if (Option.isNone(appDataHome)) {
    return Option.none();
  }
  const trimmed = appDataHome.value.trim();
  return trimmed.length > 0 ? Option.some(trimmed) : Option.none();
}

export function resolveDesktopBaseDir(input: {
  readonly homeDirectory: string;
  readonly joinPath: JoinPath;
  readonly appDataHome: Option.Option<string>;
}): string {
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
  return Option.getOrElse(normalizeConfiguredBaseDir(input.appDataHome), () =>
    input.joinPath(input.homeDirectory, ".vibecodinger"),
  );
=======
  const configured = normalizeConfiguredBaseDir(input.t3Home);
  if (Option.isNone(configured)) return input.joinPath(input.homeDirectory, ".t3");
  const baseDir = configured.value;
  // Same rule as the server's resolveBaseDir, or the two would keep their state in different folders.
  if (baseDir === "~") return input.homeDirectory;
  if (baseDir.startsWith("~/") || baseDir.startsWith("~\\")) {
    return input.joinPath(input.homeDirectory, baseDir.slice(2));
  }
  return baseDir;
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f
}

export function resolveDesktopStateDir(input: {
  readonly baseDir: string;
  readonly isDevelopment: boolean;
  readonly joinPath: JoinPath;
  readonly appDataHome: Option.Option<string>;
}): string {
  const useDevSubdir =
    input.isDevelopment && Option.isNone(normalizeConfiguredBaseDir(input.appDataHome));
  return input.joinPath(input.baseDir, useDevSubdir ? "dev" : "userdata");
}
