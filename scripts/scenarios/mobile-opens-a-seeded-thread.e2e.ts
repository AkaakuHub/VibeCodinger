import { expect } from "e2e";

import { IOS, test } from "./vc-mobile.ts";

test(
  "The iOS app opens a seeded thread, its details, and display settings",
  IOS,
  async ({ vc, app, screen }) => {
    const project = await vc.project("demo");
    await vc.thread({ project, title: "Earlier work", messages: ["first", "second"] });
    await vc.open();

    const thread = screen.getByText("Earlier work", { exact: false }).first();
    await expect(thread).toBeVisible({ timeout: 120_000 });
    await app.screenshot("home");

    await thread.tap();
    await expect(screen.getByText("second fixture turn complete", { exact: false })).toBeVisible();
    await app.screenshot("thread");

    await screen.getByRole("button", "Thread details").tap();
    const environment = screen.getByText("Environment and worktree", { exact: true });
    await expect(environment).toBeVisible();
    await app.screenshot("thread-details");

    await screen.getByRole("button", "Customize").tap();
    await expect(screen.getByRole("switch", "Environment and worktree")).toBeVisible();
    await app.screenshot("thread-details-settings");

    await screen.getByRole("button", "Done").tap();
    await expect(environment).toBeVisible();
  },
);
