import { useAtomValue } from "@effect/atom-react";
import {
  hasSignedInAccount,
  MULTIPLE_ACCOUNTS_FAQ_URL,
} from "@vibecodinger/client-runtime/new-provider";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type { ProviderDriverKind } from "@vibecodinger/contracts/providerInstance";
import { T, Var } from "gt-react";
import { ExternalLinkIcon, InfoIcon } from "lucide-react";

import { providersIgnoringCheckedAtAtom } from "../../state/server";
import { Alert, AlertDescription } from "../ui/alert";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb

const MULTIPLE_ACCOUNTS_FAQ_URL =
  "https://github.com/AkaakuHub/VibeCodinger/blob/main/docs/user/faq.md#can-i-add-a-bunch-of-accounts-for-one-provider";

const PROVIDER_NAMES = new Map<string, string>([
  ["codex", "Codex"],
  ["claudeAgent", "Claude"],
]);
=======
import { InlineButton } from "../ui/button";
import { providerClients } from "./providerDriverMeta";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd

/** Shown while adding a Claude or Codex account when the environment already has one signed in. */
export function MultipleAccountsNote({
  environmentId,
  driver,
}: {
  readonly environmentId: EnvironmentId;
  readonly driver: ProviderDriverKind;
}) {
  const show = useAtomValue(providersIgnoringCheckedAtAtom(environmentId), (providers) =>
    hasSignedInAccount([{ providers }], driver),
  );
  if (!show) return null;
  return (
    <Alert variant="info" role="note">
      <InfoIcon aria-hidden />
      <AlertDescription>
        <p>
          <T>
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
            We do not recommend managing multiple <Var>{providerName}</Var> accounts in
            VibeCodinger.{" "}
            <a
              href={MULTIPLE_ACCOUNTS_FAQ_URL}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
=======
            We do not recommend managing multiple{" "}
            <Var>{providerClients.get(driver)?.label ?? driver}</Var> accounts in T3 Code.{" "}
            <InlineButton
              render={<a href={MULTIPLE_ACCOUNTS_FAQ_URL} target="_blank" rel="noreferrer" />}
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
            >
              More info
              <ExternalLinkIcon aria-hidden className="size-3" />
            </InlineButton>
          </T>
        </p>
      </AlertDescription>
    </Alert>
  );
}
