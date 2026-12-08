import Constants from "expo-constants";
import { Image } from "expo-image";
import { msg, T, useMessages } from "gt-react-native";
import { View } from "react-native";

import { AppText as Text } from "./ui/AppText";
import { VIBECODINGER_BRAND_MARK_SOURCE } from "./brandAssets";

const appVariant = Constants.expoConfig?.extra?.appVariant;
const DEFAULT_STAGE_LABEL =
  appVariant === "development"
    ? msg({ context: "app release stage badge" })`Dev`
    : appVariant === "preview"
      ? msg({ context: "app release stage badge" })`Preview`
      : null;

export function BrandMark(props: { readonly compact?: boolean; readonly stageLabel?: string }) {
  const m = useMessages();
  const compact = props.compact ?? false;
  const iconSize = compact ? 32 : 44;
  const stageLabel = props.stageLabel ?? (DEFAULT_STAGE_LABEL ? m(DEFAULT_STAGE_LABEL) : null);

  return (
    <View className="flex-row items-center gap-3">
      <Image
        source={VIBECODINGER_BRAND_MARK_SOURCE}
        accessibilityIgnoresInvertColors
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: compact ? 10 : 14,
        }}
      />
      <View className="gap-1">
        <View className="flex-row items-center gap-2">
<<<<<<< f330fe47de6363f9185ad3d005013a9f1b7f2913
          <Text className="text-lg font-vc-bold tracking-[-0.4px] text-foreground">
            VibeCodinger
          </Text>
          <View className="rounded-full bg-subtle px-2 py-1">
            <Text className="text-3xs font-vc-bold tracking-[1.1px] uppercase text-foreground-muted">
              {stageLabel}
            </Text>
          </View>
=======
          <Text className="text-lg font-t3-bold tracking-[-0.4px] text-foreground">T3 Code</Text>
          {stageLabel ? (
            <View className="rounded-full bg-subtle px-2 py-1">
              <Text className="text-3xs font-t3-bold tracking-[1.1px] uppercase text-foreground-muted">
                {stageLabel}
              </Text>
            </View>
          ) : null}
>>>>>>> be117e332d8c6c6d4091f896099211c333879ed2
        </View>
        {!compact ? (
          <Text className="text-xs font-medium text-foreground-muted">
            <T>Mobile control surface for your live coding environments</T>
          </Text>
        ) : null}
      </View>
    </View>
  );
}
