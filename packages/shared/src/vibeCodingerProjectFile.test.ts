import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";

<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1:packages/shared/src/vibeCodingerProjectFile.test.ts
import {
  parseVibeCodingerProjectFile,
  VibeCodingerProjectFileFromJson,
} from "./vibeCodingerProjectFile.ts";
=======
import { T3ProjectFileFromJson } from "./t3ProjectFile.ts";
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31:packages/shared/src/t3ProjectFile.test.ts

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
<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1:packages/shared/src/vibeCodingerProjectFile.test.ts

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
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31:packages/shared/src/t3ProjectFile.test.ts
