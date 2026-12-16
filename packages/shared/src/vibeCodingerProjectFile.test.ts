import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";

<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f:packages/shared/src/vibeCodingerProjectFile.test.ts
import {
  parseVibeCodingerProjectFile,
  VibeCodingerProjectFileFromJson,
} from "./vibeCodingerProjectFile.ts";
=======
import { T3ProjectFileFromJson } from "./t3ProjectFile.ts";
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621:packages/shared/src/t3ProjectFile.test.ts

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
<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f:packages/shared/src/vibeCodingerProjectFile.test.ts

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
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621:packages/shared/src/t3ProjectFile.test.ts
