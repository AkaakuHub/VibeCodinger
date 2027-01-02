// oxlint-disable effecttsgo/node-builtin-import -- Runs before the CLI's Effect runtime loads.
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { enableRuntimeCompileCache } from "../../../scripts/lib/compile-cache.ts";

export function enableCliCompileCache(): void {
  try {
    const xdgCacheHome = process.env.XDG_CACHE_HOME;
    const cacheRoot =
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
      process.env.XDG_CACHE_HOME ||
      // oxlint-disable-next-line vibecodinger/no-global-process-runtime -- Runs before the CLI's Effect runtime loads.
      (process.platform === "linux" ? NodePath.join(NodeOS.homedir(), ".cache") : NodeOS.tmpdir());
    const directory = NodePath.join(cacheRoot, "vibecodinger", "compile-cache");
=======
      // The XDG spec ignores relative paths.
      xdgCacheHome && NodePath.isAbsolute(xdgCacheHome)
        ? xdgCacheHome
        : // oxlint-disable-next-line vibecodinger/no-global-process-runtime -- Runs before the CLI's Effect runtime loads.
          process.platform === "linux"
          ? NodePath.join(NodeOS.homedir(), ".cache")
          : NodeOS.tmpdir();
    const directory = NodePath.join(cacheRoot, "t3code", "compile-cache");
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
    if (process.env.APPIMAGE) {
      // AppImage paths change each launch. Older shims cached anyway, filling Node's engine folders.
      for (const entry of NodeFS.readdirSync(directory, { withFileTypes: true })) {
        if (entry.isDirectory() && /^v\d/.test(entry.name)) {
          NodeFS.rmSync(NodePath.join(directory, entry.name), { recursive: true, force: true });
        }
      }
      return;
    }
    enableRuntimeCompileCache(directory);
  } catch {}
}
