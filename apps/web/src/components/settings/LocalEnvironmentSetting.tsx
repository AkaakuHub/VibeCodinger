import { thrownErrorMessage } from "@vibecodinger/client-runtime/errors";

import { useMessages, T, useGT } from "gt-react";
import { useState } from "react";

import { isLocalEnvironmentDisabled } from "../../localEnvironment";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Switch } from "../ui/switch";
import { SettingsRow } from "./settingsLayout";
import { useSearchableSetting } from "./settingsSearch";

// Toggling relaunches desktop; the switch reflects startup state.
export function LocalEnvironmentSetting() {
  const m = useMessages();
  const searchableSetting = useSearchableSetting();
  const gt = useGT();
  const setEnabled = window.desktopBridge?.setLocalEnvironmentEnabled;
  const [enabled] = useState(() => !isLocalEnvironmentDisabled());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!setEnabled) return null;

  const applyChange = async () => {
    setIsUpdating(true);
    setError(null);
    try {
      await setEnabled(!enabled);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? (thrownErrorMessage(cause, m) ?? cause.message)
          : gt`Couldn't change this setting.`,
      );
      setIsUpdating(false);
    }
  };

  return (
    <>
      <SettingsRow
        {...searchableSetting("local-environment")}
        description={
          enabled
<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1
            ? gt(
                "Run agents on this computer. Turn off to use VibeCodinger only with remote environments.",
              )
            : gt("Turned off. Agents only run in remote environments.")
=======
            ? gt`Run agents on this computer. Turn off to use T3 Code only with remote environments.`
            : gt`Turned off. Agents only run in remote environments.`
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31
        }
        control={
          <Switch
            checked={enabled}
            disabled={isUpdating}
            onCheckedChange={() => setConfirmOpen(true)}
            aria-label={gt`Local environment`}
          />
        }
      />
      <AlertDialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (isUpdating) return;
          setConfirmOpen(open);
          if (!open) setError(null);
        }}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {enabled ? gt`Turn off local environment?` : gt`Turn on local environment?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {enabled
<<<<<<< 0e2826a7e09ed1b8013da747fd328652c5ec2be1
                ? gt(
                    "VibeCodinger will restart without running a server on this computer. Any agents and terminals running here will stop, and other devices will no longer be able to connect to this computer. Your projects, history, and remote environments are unaffected.",
                  )
                : gt(
                    "VibeCodinger will restart and start running a server on this computer again.",
                  )}
=======
                ? gt`T3 Code will restart without running a server on this computer. Any agents and terminals running here will stop, and other devices will no longer be able to connect to this computer. Your projects, history, and remote environments are unaffected.`
                : gt`T3 Code will restart and start running a server on this computer again.`}
>>>>>>> a00a90ffbc42066add2694458b2d3e52f7d3ca31
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error ? <p className="px-6 pb-4 text-sm text-destructive">{error}</p> : null}
          <AlertDialogFooter>
            <AlertDialogClose disabled={isUpdating} render={<Button variant="outline" />}>
              <T>Cancel</T>
            </AlertDialogClose>
            <Button
              variant={enabled ? "destructive" : "default"}
              disabled={isUpdating}
              onClick={() => void applyChange()}
            >
              {isUpdating ? (
                <>
                  <Spinner size="sm" />
                  <T>Restarting…</T>
                </>
              ) : enabled ? (
                gt`Restart and turn off`
              ) : (
                gt`Restart and turn on`
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
