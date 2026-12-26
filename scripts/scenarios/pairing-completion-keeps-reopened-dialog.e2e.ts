import { expect } from "e2e";

import { test, WEB } from "./vc.ts";

test(
  "Finishing a pairing link leaves a reopened Create link dialog open",
  WEB,
  async ({ vc, app, browser, screen }) => {
    await vc.project("demo");
    const pairingToken = "**/api/auth/pairing-token";
    const requested = Promise.withResolvers<void>();
    const release = Promise.withResolvers<void>();
    await browser.route(pairingToken, async (route) => {
      if (route.request.method !== "POST") return route.fallback();
      requested.resolve();
      await release.promise;
      await route.continue();
    });

<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
    await vc.open("/settings/access");
    const authorizedClients = browser.locator("#authorized-clients");
    const open = authorizedClients.getByRole("button", "Create link", { exact: true });
=======
    await t3.open("/settings/access");
    const clients = browser.locator("#all-clients");
    const open = clients.getByRole("button", "Create link", { exact: true });
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
    const dialog = screen.getByRole("dialog", "Create pairing link", { exact: true });
    // A closing popup keeps its role until its exit animation ends; only an open one has data-open.
    const openDialog = browser
      .locator('[data-slot="dialog-popup"][data-open]')
      .getByRole("heading", "Create pairing link", { exact: true });
    const label = "Waiting tablet";
    try {
      await open.tap();
      await dialog.getByPlaceholder("e.g. Living room iPad").fill(label);
      await dialog.getByRole("button", "Create link", { exact: true }).tap();
      await requested.promise;
      await browser.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await open.tap();
      await openDialog.waitFor();

      release.resolve();
      await clients.getByText(label, { exact: true }).waitFor();
      await app.screenshot("after-first-link-finishes");
      await expect(openDialog).toBeVisible();
    } finally {
      release.resolve();
      await browser.unroute(pairingToken);
    }
  },
);
