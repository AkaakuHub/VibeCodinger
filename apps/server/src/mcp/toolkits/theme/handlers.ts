import { OrchestratorMcpFailure } from "@vibecodinger/contracts/orchestratorMcp";
import {
  DEFAULT_STORED_SIDEBAR_ROW_LAYOUT,
  SIDEBAR_ROW_LAYOUT_GUIDE,
  sidebarRowLayoutProblem,
} from "@vibecodinger/shared/sidebarRowLayout";
import { THEME_GUIDE } from "@vibecodinger/shared/themeCss";
import { MOBILE_THEME_IDS } from "@vibecodinger/shared/themePalettes";
import * as Effect from "effect/Effect";
import * as Struct from "effect/Struct";
import * as EnvironmentTheme from "../../../environmentTheme.ts";
import * as ThreadCommandExecutor from "../../../orchestration-v2/ThreadCommandExecutor.ts";
import * as McpInvocationContext from "../../McpInvocationContext.ts";
import * as McpToolAccess from "../../McpToolAccess.ts";
import { unavailable } from "../../threadAccess.ts";
import { ThemeToolkit } from "./tools.ts";

export const layer = McpToolAccess.toLayer(ThemeToolkit, {
  vc_theme_read: McpToolAccess.reads(({ themeId }) =>
    Effect.gen(function* () {
      const themes = yield* EnvironmentTheme.EnvironmentThemeService;
      const {
        current,
        sidebarRowLayout,
        themesDir,
        themes: published,
        theme,
      } = yield* themes.read(themeId).pipe(
        Effect.catchTags({
          EnvironmentThemeRefusedError: (error) =>
            Effect.fail(
              new OrchestratorMcpFailure({ code: "invalid_request", message: error.message }),
            ),
          ServerSettingsError: () => Effect.fail(unavailable()),
        }),
      );
      return {
        current,
        // Written out, so an agent moving one item knows where the others are.
        sidebarRowLayout:
          Object.keys(sidebarRowLayout).length > 0
            ? sidebarRowLayout
            : DEFAULT_STORED_SIDEBAR_ROW_LAYOUT,
        builtIn: MOBILE_THEME_IDS,
        published: published.map(({ id, name, css, background }) => ({
          id,
          name,
          hasCss: Boolean(css),
          hasBackground: background !== undefined,
        })),
        ...(theme === undefined ? {} : { theme: Struct.omit(theme, ["id", "background"]) }),
        themesDir,
        guide: `${THEME_GUIDE}\n\n${SIDEBAR_ROW_LAYOUT_GUIDE}`,
      };
    }),
  ),
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
  vc_theme_set: McpToolAccess.writesEnvironment(({ themeId, theme, appearance }, check) =>
    Effect.gen(function* () {
      const input =
        themeId !== undefined
          ? { themeId, theme, appearance }
          : theme === undefined && appearance !== undefined
            ? { appearance }
            : undefined;
      if (input === undefined) {
        return yield* new OrchestratorMcpFailure({
          code: "invalid_request",
          message: "Give `themeId`, `appearance`, or both. `theme` needs a `themeId`.",
=======
  t3_theme_set: McpToolAccess.writesEnvironment(
    ({ themeId, theme, appearance, sidebarRowLayout }, check) =>
      Effect.gen(function* () {
        if (
          (themeId === undefined && theme !== undefined) ||
          (themeId === undefined && appearance === undefined && sidebarRowLayout === undefined)
        ) {
          return yield* new OrchestratorMcpFailure({
            code: "invalid_request",
            message:
              "Give `themeId`, `appearance`, `sidebarRowLayout`, or several. `theme` needs a `themeId`.",
          });
        }
        const layoutProblem =
          sidebarRowLayout === undefined ? null : sidebarRowLayoutProblem(sidebarRowLayout);
        if (layoutProblem !== null) {
          return yield* new OrchestratorMcpFailure({
            code: "invalid_request",
            message: `\`sidebarRowLayout\` was not set: ${layoutProblem}`,
          });
        }
        const input =
          themeId === undefined
            ? { appearance, sidebarRowLayout }
            : { themeId, theme, appearance, sidebarRowLayout };
        const scope = yield* McpInvocationContext.McpInvocationContext;
        const executor = yield* ThreadCommandExecutor.ThreadCommandExecutor;
        const themes = yield* EnvironmentTheme.EnvironmentThemeService;
        const set = Effect.gen(function* () {
          // The turn may have ended, or the thread's modes changed, while this waited for the lock.
          yield* check;
          yield* themes.apply(input).pipe(
            Effect.catchTags({
              EnvironmentThemeRefusedError: (error) =>
                Effect.fail(
                  new OrchestratorMcpFailure({ code: "invalid_request", message: error.message }),
                ),
              EnvironmentThemeNotSelectedError: () => Effect.fail(unavailable()),
            }),
          );
          return {
            ...(themeId === undefined ? {} : { themeId }),
            ...(appearance === undefined ? {} : { appearance }),
            published: theme !== undefined,
          };
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
        });
        return yield* scope.thread === undefined
          ? set
          : executor.withLock(scope.thread.threadId, set);
      }),
  ),
});
