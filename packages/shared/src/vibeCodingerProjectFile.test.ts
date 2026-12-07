import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";

<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81:packages/shared/src/vibeCodingerProjectFile.test.ts
import {
  parseVibeCodingerProjectFile,
  VibeCodingerProjectFileFromJson,
} from "./vibeCodingerProjectFile.ts";
=======
import { T3ProjectFileFromJson } from "./t3ProjectFile.ts";
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412:packages/shared/src/t3ProjectFile.test.ts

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
<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81:packages/shared/src/vibeCodingerProjectFile.test.ts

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
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412:packages/shared/src/t3ProjectFile.test.ts
