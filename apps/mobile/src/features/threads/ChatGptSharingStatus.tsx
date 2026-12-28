import * as Dialog from "../../components/ui/Dialog";
import type { ServerProvider } from "@vibecodinger/contracts/server";
import { CHATGPT_USAGE_URL, usesChatGptSharing } from "@vibecodinger/shared/usageLimits";
import { T, useGT } from "gt-react-native";
import { Pressable, View } from "react-native";
import { tryOpenExternalUrl } from "../../lib/openExternalUrl";
import { AppText as Text } from "../../components/ui/AppText";
import { ProviderIcon } from "../../components/ProviderIcon";

export function ChatGptSharingStatus({ provider }: { provider: ServerProvider | null }) {
  const gt = useGT();
  if (!usesChatGptSharing(provider)) return null;
  return (
    <View className="flex-row items-center justify-between gap-3 px-3 py-1">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={gt`ChatGPT token sharing is active`}
        className="min-h-11 flex-row items-center gap-2"
        onPress={() => {
          Dialog.alert(
            gt`ChatGPT sharing is on`,
            [
              provider?.auth.email,
              gt`Eligible usage uses your ChatGPT plan. Credit settings and limits are managed in ChatGPT.`,
              gt`Fast and Ultrafast are unavailable with this ChatGPT connection. Use an existing Codex CLI login for speed options your account supports.`,
            ]
              .filter(Boolean)
              .join("\n\n"),
          );
        }}
      >
        <ProviderIcon provider="codex" size={14} />
        <Text className="text-xs text-foreground-muted">
          <T>Using ChatGPT plan</T>
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="link"
        className="min-h-11 justify-center"
        onPress={() => void tryOpenExternalUrl(CHATGPT_USAGE_URL)}
      >
<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
        <Text className="text-xs font-vc-medium text-primary">
=======
        <Text className="text-xs font-t3-medium text-primary-text">
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407
          <T>Manage usage</T>
        </Text>
      </Pressable>
    </View>
  );
}
