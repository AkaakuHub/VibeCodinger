import { NATIVE_WORKSPACE_COLUMNS_SUPPORTED } from "../native/NativeWorkspaceColumns";
import Constants from "expo-constants";
import { useGT } from "gt-react-native";
import { useState } from "react";
import { Platform, View } from "react-native";

import { AppText as Text } from "./ui/AppText";
import { VcWordmark } from "./VcWordmark";
import { IPAD_HOME_TITLE_OFFSET } from "../lib/layoutMetrics";
import { resolveMobileStageLabel } from "../lib/mobileBranding";
import { useAndroidControlSizing } from "./ui/useAndroidControlSizing";

const BRAND_MAX_FONT_SCALE = 1.4;
const WORDMARK_NAME = "VibeCodinger";

export function brandTitleOffset(): number {
  if (Platform.OS !== "ios") return 0;
  return Platform.isPad && !NATIVE_WORKSPACE_COLUMNS_SUPPORTED ? IPAD_HOME_TITLE_OFFSET : 0;
}

export function CompactBrandTitle(
  props: {
    readonly allowFontScaling?: boolean;
    readonly accessibilityLabel?: string;
    /** Fills the row and hides the stage badge when the full title does not fit. */
    readonly fit?: boolean;
  } = {},
) {
  const gt = useGT();
  const stageLabel = resolveMobileStageLabel(Constants.expoConfig?.extra?.appVariant);
  const titleOffset = brandTitleOffset();
  const { scale } = useAndroidControlSizing();
  const [availableWidth, setAvailableWidth] = useState<number | null>(null);
  // Measured only while the badge shows, so hiding it does not make it look like it fits.
  const [fullWidth, setFullWidth] = useState<number | null>(null);
  const showStage =
    stageLabel !== null &&
    (!props.fit || availableWidth === null || fullWidth === null || fullWidth <= availableWidth);

  const title = (
    <View
      onLayout={
        props.fit && showStage ? (event) => setFullWidth(event.nativeEvent.layout.width) : undefined
      }
      aria-level={1}
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
      accessibilityLabel={props.accessibilityLabel ?? gt("VibeCodinger, Threads")}
=======
      accessibilityLabel={props.accessibilityLabel ?? gt`T3 Code, Threads`}
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
      accessible
      role="heading"
      className="flex-row items-center gap-1.5"
      style={[
        { marginLeft: titleOffset },
        Platform.OS === "android" && { gap: 5.25 * scale },
        props.fit && { flexShrink: 0 },
      ]}
    >
      <VcWordmark colorClassName="accent-icon" height={Math.round(15 * scale)} />
      {/* A logo beside a fixed-size wordmark: it may grow with Dynamic Type, not crowd the bar. */}
      <Text
        allowFontScaling={props.allowFontScaling}
        maxFontSizeMultiplier={BRAND_MAX_FONT_SCALE}
        className="font-vc-medium text-foreground-muted"
        style={{ fontSize: 16 * scale, letterSpacing: -0.5 * scale }}
      >
        {WORDMARK_NAME}
      </Text>
      {showStage ? (
        <View
          className="rounded-full bg-subtle px-1.5 py-0.5"
          style={
            Platform.OS === "android"
              ? { paddingHorizontal: 5.25 * scale, paddingVertical: 1.75 * scale }
              : undefined
          }
        >
          <Text
            allowFontScaling={props.allowFontScaling}
            maxFontSizeMultiplier={BRAND_MAX_FONT_SCALE}
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
            className="font-vc-bold text-foreground-muted uppercase"
=======
            className="font-t3-bold text-foreground-muted"
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
            style={{ fontSize: 9 * scale, letterSpacing: 0.9 * scale }}
          >
            {stageLabel.toUpperCase()}
          </Text>
        </View>
      ) : null}
    </View>
  );

  return props.fit ? (
    <View
      className="min-w-0 flex-1 flex-row items-center"
      onLayout={
        stageLabel !== null
          ? (event) => setAvailableWidth(event.nativeEvent.layout.width)
          : undefined
      }
    >
      {title}
    </View>
  ) : (
    title
  );
}
