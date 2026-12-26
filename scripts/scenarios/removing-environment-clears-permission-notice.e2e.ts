import { expect } from "e2e";
import * as Schema from "effect/Schema";

import { SECOND_HOME, startSecondServer } from "./second-server.ts";
import { makeState, runPromise, test, WEB } from "./vc.ts";

const decodePairing = Schema.decodeEffect(
  Schema.fromJsonString(Schema.Struct({ credential: Schema.String })),
);

test(
  "Removing a connection clears its permission update notice",
  WEB,
  async ({ vc, app, screen }) => {
    await vc.project("demo");
    const server = startSecondServer(app.baseUrl ?? "");
    try {
      const { host } = await server.ready;
      const { cli } = makeState(SECOND_HOME);
      const issued = await runPromise(
        cli(["auth", "pairing", "create", "--scope", "orchestration:read", "--json"]),
      );
      const { credential } = await runPromise(decodePairing(issued.stdout));

<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
      await vc.open("/settings/connections");
=======
      await t3.open("/settings/connections");
      await screen.getByRole("button", "List", { exact: true }).tap();
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f
      await screen.getByRole("button", "Add environment").tap();
      const dialog = screen.getByRole("dialog");
      await dialog.getByPlaceholder("backend.example.com").fill(host);
      await dialog.getByPlaceholder("PAIRCODE").fill(credential);
      await dialog.getByRole("button", "Add environment").tap();

      const notice = screen.getByText("Permissions have changed for Scenario", { exact: true });
      await notice.waitFor({ timeout: 60_000 });
      const actions = screen.getByRole("button", "More actions for Scenario");
      await actions.press("Enter");
      await screen.getByRole("menuitem", "Remove from this device…").press("Enter");
      await screen.getByRole("button", "Confirm").press("Enter");
      await actions.waitFor({ state: "hidden" });

      await app.screenshot("after-removing-connection");
      await expect(notice).toBeHidden();
    } finally {
      await server.stop();
    }
  },
);
