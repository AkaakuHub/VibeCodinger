import { View } from "react-native";

import { AppActivityIndicator } from "../../components/ui/AppActivityIndicator";
import { AppText as Text } from "../../components/ui/AppText";
import { cn } from "../../lib/cn";

export function FilePreviewLoading(props: {
  readonly message: string;
  readonly background?: "sheet" | "card";
}) {
  return (
    <View
      className={cn(
        "flex-1 items-center justify-center gap-3 px-6",
        props.background === "card" ? "bg-card" : "bg-sheet",
      )}
    >
      <AppActivityIndicator />
      <Text className="text-center text-sm text-foreground-muted">{props.message}</Text>
    </View>
  );
}

export function FilePreviewNotice(props: { readonly title?: string; readonly children: string }) {
  return (
    <View className="border-b border-warning-border bg-warning px-4 py-2">
      {props.title ? (
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
        <Text className="text-2xs font-vc-bold uppercase text-warning-foreground">
          {props.title}
=======
        <Text className="text-2xs font-t3-bold text-warning-foreground">
          {props.title.toUpperCase()}
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
        </Text>
      ) : null}
      <Text className="text-xs leading-snug text-warning-foreground">{props.children}</Text>
    </View>
  );
}
