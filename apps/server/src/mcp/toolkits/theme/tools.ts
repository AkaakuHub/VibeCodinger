import { OrchestratorMcpFailure } from "@vibecodinger/contracts/orchestratorMcp";
import { EnvironmentThemeFile, EnvironmentThemeId } from "@vibecodinger/contracts/server";
import { DefaultThemePreference } from "@vibecodinger/contracts/settings";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import * as EnvironmentTheme from "../../../environmentTheme.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";
import * as ThreadCommandExecutor from "../../../orchestration-v2/ThreadCommandExecutor.ts";
import * as ThreadManagementService from "../../../orchestration-v2/ThreadManagementService.ts";

const Appearance = Schema.Literals(["light", "dark", "system"]);
const SidebarRowLayout = Schema.Record(Schema.String, Schema.Array(Schema.String));

const shared = {
  failure: OrchestratorMcpFailure,
  failureMode: "return" as const,
  dependencies: [
    McpInvocationContext.McpInvocationContext,
    ThreadManagementService.ThreadManagementService,
    EnvironmentTheme.EnvironmentThemeService,
    ThreadCommandExecutor.ThreadCommandExecutor,
  ],
};

const ThemeReadTool = Tool.make("vc_theme_read", {
  ...shared,
  description:
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
    "Read VibeCodinger's own themes and the guide to restyle it: color roles and CSS selectors. Call before `vc_theme_set`.",
=======
    "Read T3 Code's own themes, sidebar row layout, and the guide to change them: color roles, CSS selectors, row items. Call before `t3_theme_set`.",
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
  parameters: Schema.Struct({
    themeId: Schema.optionalKey(
      EnvironmentThemeId.annotate({ description: "Also return this published theme's file." }),
    ),
  }),
  success: Schema.Struct({
    current: DefaultThemePreference,
    sidebarRowLayout: SidebarRowLayout,
    builtIn: Schema.Array(Schema.String),
    published: Schema.Array(
      Schema.Struct({
        id: EnvironmentThemeId,
        name: Schema.String,
        hasCss: Schema.Boolean,
        hasBackground: Schema.Boolean,
      }),
    ),
    theme: Schema.optionalKey(EnvironmentThemeFile),
    themesDir: Schema.String,
    guide: Schema.String,
  }),
})
  .annotate(Tool.Readonly, true)
  .annotate(Tool.Destructive, false);

const ThemeSetTool = Tool.make("vc_theme_set", {
  ...shared,
  description:
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
    "Restyle VibeCodinger itself, only when the user asks. With `theme`, publish it as `themeId` (same id updates it) and switch this server's web app and this machine's desktop app to it, not remote desktop apps. Without `theme`, switch to a built-in or published `themeId`. `appearance` sets light, dark, or system mode. Live full-access or default caller thread only.",
=======
    "Restyle T3 Code itself, only when the user asks. With `theme`, publish it as `themeId` (same id updates it) and switch this server's web app and this machine's desktop app to it, not remote desktop apps. Without `theme`, switch to a built-in or published `themeId`. `appearance` sets light, dark, or system mode. `sidebarRowLayout` arranges thread rows in the sidebar and mobile list; see `t3_theme_read`'s guide. Live full-access or default caller thread only.",
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
  parameters: Schema.Struct({
    themeId: Schema.optionalKey(EnvironmentThemeId),
    theme: Schema.optionalKey(EnvironmentThemeFile),
    appearance: Schema.optionalKey(Appearance),
    sidebarRowLayout: Schema.optionalKey(SidebarRowLayout),
  }),
  success: Schema.Struct({
    themeId: Schema.optionalKey(EnvironmentThemeId),
    appearance: Schema.optionalKey(Appearance),
    published: Schema.Boolean,
  }),
}).annotate(Tool.Destructive, true);

export const ThemeToolkit = Toolkit.make(ThemeReadTool, ThemeSetTool);
