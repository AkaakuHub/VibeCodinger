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
<<<<<<< 99f44138aa44c5de8b81ebb42e654907302dce0a
        <Text className="text-2xs font-vc-bold uppercase text-warning-foreground">
          {props.title}
=======
        <Text className="text-2xs font-t3-bold text-warning-foreground">
          {props.title.toUpperCase()}
>>>>>>> 59e60f3c2d76fc5821e65c1aff80daae0fcd0407
        </Text>
      ) : null}
      <Text className="text-xs leading-snug text-warning-foreground">{props.children}</Text>
    </View>
  );
}
