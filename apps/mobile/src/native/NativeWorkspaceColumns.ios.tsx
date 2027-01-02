import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";
import { useDeadlinePassed } from "../lib/clock";
import type { NativeLayoutMetrics } from "../lib/reserved-regions";
import { knownWithoutHinge } from "./deviceHinge";
import { useNativeLayoutMetrics, useNativeLayoutMetricsDeadline } from "./native-layout-metrics";

export { NATIVE_METRICS_TIMEOUT_MS } from "./native-layout-metrics";

const nativeControls = requireOptionalNativeModule<{
  readonly supportsWorkspaceColumns?: boolean;
  readonly ViewPrototypes?: { readonly VibeCodingerNativeControls_LayoutMetrics?: unknown };
}>("VibeCodingerNativeControls");
export const NATIVE_WORKSPACE_COLUMNS_SUPPORTED =
  Platform.OS === "ios" && Platform.isPad && nativeControls?.supportsWorkspaceColumns === true;

/** Whether a window with these metrics lays the workspace out in UIKit columns. */
export function nativeWorkspaceColumnsSupportedFor(metrics: NativeLayoutMetrics | null) {
  return (
    NATIVE_WORKSPACE_COLUMNS_SUPPORTED ||
    (nativeControls?.supportsWorkspaceColumns === true && metrics?.hasHinge === true)
  );
}

export function useNativeWorkspaceColumnsReady() {
  const metrics = useNativeLayoutMetrics();
  const metricsDeadline = useNativeLayoutMetricsDeadline();
  const waiting =
    !(Platform.OS === "ios" && Platform.isPad) &&
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
    !!nativeControls?.ViewPrototypes?.VibeCodingerNativeControls_LayoutMetrics &&
    metrics === null;
=======
    !!nativeControls?.ViewPrototypes?.T3NativeControls_LayoutMetrics &&
    metrics === null &&
    !knownWithoutHinge();
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
  // Without metrics by the deadline, use the compact navigator rather than staying blank.
  const timedOut = useDeadlinePassed(waiting ? metricsDeadline : null);
  return !waiting || timedOut;
}

export function useNativeWorkspaceColumnsSupported() {
  return nativeWorkspaceColumnsSupportedFor(useNativeLayoutMetrics());
}
