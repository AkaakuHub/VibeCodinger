import { useAtomValue } from "@effect/atom-react";
import { MULTIPLE_ACCOUNTS_FAQ_URL } from "@vibecodinger/client-runtime/new-provider";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type { ProviderDriverKind } from "@vibecodinger/contracts/providerInstance";
import { T, Var } from "gt-react";
import { InfoIcon } from "lucide-react";

import { providersIgnoringCheckedAtAtom } from "../../state/server";
import { Alert, AlertDescription } from "../ui/alert";

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
const MULTIPLE_ACCOUNTS_FAQ_URL =
  "https://github.com/AkaakuHub/VibeCodinger/blob/main/docs/user/faq.md#can-i-add-a-bunch-of-accounts-for-one-provider";

=======
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
const PROVIDER_NAMES = new Map<string, string>([
  ["codex", "Codex"],
  ["claudeAgent", "Claude"],
]);

/** Shown while adding a Claude or Codex account when the environment already has one signed in. */
export function MultipleAccountsNote({
  environmentId,
  driver,
}: {
  readonly environmentId: EnvironmentId;
  readonly driver: ProviderDriverKind;
}) {
  const providerName = PROVIDER_NAMES.get(driver);
  const hasSignedInAccount = useAtomValue(
    providersIgnoringCheckedAtAtom(environmentId),
    (providers) =>
      providerName !== undefined &&
      providers.some(
        (provider) => provider.driver === driver && provider.auth.status === "authenticated",
      ),
  );
  if (!hasSignedInAccount) return null;
  return (
    <Alert variant="info" role="note">
      <InfoIcon aria-hidden />
      <AlertDescription>
        <p>
          <T>
            We do not recommend managing multiple <Var>{providerName}</Var> accounts in
            VibeCodinger.{" "}
            <a
              href={MULTIPLE_ACCOUNTS_FAQ_URL}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              More info
            </a>
          </T>
        </p>
      </AlertDescription>
    </Alert>
  );
}
