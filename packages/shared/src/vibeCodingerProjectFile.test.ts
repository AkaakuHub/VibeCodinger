import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";

<<<<<<< f330fe47de6363f9185ad3d005013a9f1b7f2913:packages/shared/src/vibeCodingerProjectFile.test.ts
import {
  parseVibeCodingerProjectFile,
  VibeCodingerProjectFileFromJson,
} from "./vibeCodingerProjectFile.ts";
=======
import { T3ProjectFileFromJson } from "./t3ProjectFile.ts";
>>>>>>> be117e332d8c6c6d4091f896099211c333879ed2:packages/shared/src/t3ProjectFile.test.ts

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
<<<<<<< f330fe47de6363f9185ad3d005013a9f1b7f2913:packages/shared/src/vibeCodingerProjectFile.test.ts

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
>>>>>>> be117e332d8c6c6d4091f896099211c333879ed2:packages/shared/src/t3ProjectFile.test.ts
