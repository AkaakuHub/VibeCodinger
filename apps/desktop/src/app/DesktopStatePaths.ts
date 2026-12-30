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
<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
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
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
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
