import { useGT } from "gt-react-native";
import { ScreenScrollView as ScrollView } from "../../components/ui/ScreenScrollView";
import { useNavigation } from "@react-navigation/native";
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import type { EnvironmentId } from "@vibecodinger/contracts";
=======
import { useAtomValue } from "@effect/atom-react";
import { managedRelaySessionAtom } from "@vibecodinger/client-runtime/relay";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import { useRef, useState } from "react";
import { View } from "react-native";
import { RefreshControl } from "../../components/ui/RefreshControl";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText as Text } from "../../components/ui/AppText";

import { SettingsScreen } from "./components/SettingsScreen";
import { LocalEnvironmentList } from "../connection/LocalEnvironmentList";
import { PullRequestRoutingSettings } from "../connection/PullRequestRoutingSettings";
import { useUniwindTheme } from "../../lib/useUniwindTheme";
import { useRemoteConnections } from "../../state/use-remote-environment-registry";
import {
  applyShowcaseLocalEnvironmentDisplayUrls,
  resolveShowcaseEnvironmentUpdateDisplayUrl,
} from "../showcase/showcaseEnvironmentRows";

const SHOWCASE_ENABLED = process.env.EXPO_PUBLIC_SHOWCASE === "1";

export function SettingsEnvironmentsRouteScreen() {
  const gt = useGT();
  const {
    connectedEnvironments,
    onReconnectEnvironment,
    onRemoveEnvironmentPress,
    onSetEnvironmentEnabled,
    onSetEnvironmentPinned,
    onUpdateEnvironment,
  } = useRemoteConnections();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
  const directEnvironments = connectedEnvironments.filter(
    (environment) => !environment.isRelayManaged,
=======
  const environmentSections = splitEnvironmentSections({
    connectedEnvironments,
    cloudEnvironments: null,
  });
  const localEnvironments = SHOWCASE_ENABLED
    ? applyShowcaseLocalEnvironmentDisplayUrls(environmentSections.localEnvironments)
    : environmentSections.localEnvironments;
  const connectedCloudEnvironments = SHOWCASE_ENABLED
    ? SHOWCASE_CONNECTED_CLOUD_ENVIRONMENTS
    : environmentSections.connectedCloudEnvironments;
  const pinnedEnvironments = [
    ...localEnvironments.filter((environment) => environment.isPinned),
    ...connectedCloudEnvironments.filter((environment) => environment.isPinned),
  ];
  const unpinnedLocalEnvironments = localEnvironments.filter(
    (environment) => !environment.isPinned,
  );
  const unpinnedCloudEnvironments = connectedCloudEnvironments.filter(
    (environment) => !environment.isPinned,
  );
  const headerIconColor = useUniwindTheme()["--color-icon"];
  const relaySession = useAtomValue(managedRelaySessionAtom);
  const refreshRelayEnvironments = useAtomCommand(
    relayEnvironmentDiscovery.refresh,
    "relay environment refresh",
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
  );
  const localEnvironments = SHOWCASE_ENABLED
    ? applyShowcaseLocalEnvironmentDisplayUrls(directEnvironments)
    : directEnvironments;
  const headerIconColor = useUniwindTheme()["--color-icon"];
  const openEnvironment = (environmentId: EnvironmentId) => {
    navigation.navigate("SettingsEnvironmentDetail", { environmentId });
  };
  const handleUpdateEnvironment = (
    environmentId: EnvironmentId,
    updates: { readonly displayUrl: string },
  ) => {
    if (!SHOWCASE_ENABLED) return onUpdateEnvironment(environmentId, updates);
    const actualEnvironment = directEnvironments.find(
      (environment) => environment.environmentId === environmentId,
    );
    const presentedEnvironment = localEnvironments.find(
      (environment) => environment.environmentId === environmentId,
    );
    return onUpdateEnvironment(environmentId, {
      ...updates,
      displayUrl:
        actualEnvironment && presentedEnvironment
          ? resolveShowcaseEnvironmentUpdateDisplayUrl({
              actualDisplayUrl: actualEnvironment.displayUrl,
              presentedDisplayUrl: presentedEnvironment.displayUrl,
              submittedDisplayUrl: updates.displayUrl,
            })
          : updates.displayUrl,
    });
  };

  return (
    <SettingsScreen
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
      title={gt("Environments")}
=======
      title={gt`Environments`}
      refresh={
        relaySession
          ? {
              accessibilityLabel: gt`Refresh cloud environments`,
              disabled: isRefreshingCloud,
              onPress: () => void refreshCloudEnvironments(),
            }
          : undefined
      }
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
      actions={[
        {
          accessibilityLabel: gt`Add environment`,
          icon: "plus",
          tintColor: headerIconColor,
          onPress: () => navigation.navigate("SettingsEnvironmentNew"),
        },
      ]}
    >
      <ScrollView
        alwaysBounceVertical
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="px-5 pt-4"
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 18) + 18,
        }}
      >
        {pinnedEnvironments.length > 0 ? (
          <View collapsable={false} className="mb-5 gap-3">
            <View className="px-1">
              <Text className="text-sm font-t3-bold text-foreground-muted">
                {gt({ context: "section heading for pinned environments" })`Pinned`.toUpperCase()}
              </Text>
            </View>
            <LocalEnvironmentList
              environments={pinnedEnvironments}
              expandedId={null}
              onToggle={openEnvironment}
              opensDetails
              onReconnect={onReconnectEnvironment}
              onRemove={onRemoveEnvironmentPress}
              onSetEnabled={onSetEnvironmentEnabled}
              onSetPinned={onSetEnvironmentPinned}
              onUpdate={handleUpdateEnvironment}
            />
          </View>
        ) : null}

        {/* Its empty state would claim nothing is connected while saved T3 Connect rows are listed below. */}
        {unpinnedLocalEnvironments.length > 0 ||
        (pinnedEnvironments.length === 0 && connectedCloudEnvironments.length === 0) ? (
          <View collapsable={false} className={pinnedEnvironments.length > 0 ? "gap-3" : undefined}>
            {pinnedEnvironments.length > 0 ? (
              <View className="px-1">
                <Text className="text-sm font-t3-bold text-foreground-muted">
                  {gt({
                    context: "section heading for unpinned environments",
                  })`Other environments`.toUpperCase()}
                </Text>
              </View>
            ) : null}
            <LocalEnvironmentList
              environments={unpinnedLocalEnvironments}
              expandedId={null}
              onToggle={openEnvironment}
              opensDetails
              onReconnect={onReconnectEnvironment}
              onRemove={onRemoveEnvironmentPress}
              onSetEnabled={onSetEnvironmentEnabled}
              onSetPinned={onSetEnvironmentPinned}
              onUpdate={handleUpdateEnvironment}
            />
          </View>
        ) : null}

<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
=======
        {/* Keep connected relays visible and removable without cloud config or sign-in; this component gates discovery. */}
        <CloudEnvironmentRows
          connectedCloudEnvironments={unpinnedCloudEnvironments}
          onOpenEnvironment={openEnvironment}
          onSetEnvironmentEnabled={onSetEnvironmentEnabled}
          onSetEnvironmentPinned={onSetEnvironmentPinned}
          onRemoveEnvironment={onRemoveEnvironmentPress}
          {...(SHOWCASE_ENABLED
            ? {
                showcaseAvailableEnvironments: SHOWCASE_AVAILABLE_CLOUD_ENVIRONMENTS,
                showcaseSignedIn: true,
              }
            : {})}
        />
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
        <PullRequestRoutingSettings />
      </ScrollView>
    </SettingsScreen>
  );
}
