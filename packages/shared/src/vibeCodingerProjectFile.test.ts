import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";

<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670:packages/shared/src/vibeCodingerProjectFile.test.ts
import {
  parseVibeCodingerProjectFile,
  VibeCodingerProjectFileFromJson,
} from "./vibeCodingerProjectFile.ts";
=======
import { T3ProjectFileFromJson } from "./t3ProjectFile.ts";
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c:packages/shared/src/t3ProjectFile.test.ts

const decodeJson = Schema.decodeUnknownSync(VibeCodingerProjectFileFromJson);

describe("VibeCodingerProjectFileFromJson", () => {
  it("decodes lenient JSONC with comments and trailing commas", () => {
    const decoded = decodeJson(`{
      // team scripts
      "iconPath": "assets/logo.svg",
      "scripts": [
        { "name": "Dev", "command": "pnpm dev", "stopOnSettle": true, },
      ],
    }`);

    expect(decoded.iconPath).toBe("assets/logo.svg");
    expect(decoded.scripts?.[0]).toEqual({ name: "Dev", command: "pnpm dev", stopOnSettle: true });
  });
});
<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670:packages/shared/src/vibeCodingerProjectFile.test.ts

describe("parseVibeCodingerProjectFile", () => {
  it("reads project defaults from JSONC with a URL in a block comment", () => {
    expect(
      parseVibeCodingerProjectFile(`{
        /* See https://raw.githubusercontent.com/AkaakuHub/VibeCodinger/main/docs/schema/vibecodinger.json */
        "defaultThreadEnvMode": "worktree"
      }`),
    ).toEqual({ defaultThreadEnvMode: "worktree" });
  });
});
=======
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c:packages/shared/src/t3ProjectFile.test.ts
