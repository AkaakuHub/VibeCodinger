import { View } from "react-native";

import { AppText, AppTextInput, type AppTextInputProps } from "../../components/ui/AppText";
import { cn } from "../../lib/cn";

type ConnectionFormFieldProps = Omit<AppTextInputProps, "accessibilityLabel" | "className"> & {
  readonly label: string;
  readonly className?: string;
};

export function ConnectionFormField({ label, className, ...inputProps }: ConnectionFormFieldProps) {
  return (
    <View collapsable={false} className={cn("gap-1.5", className)}>
      <AppText
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
        className="text-2xs font-vc-bold tracking-[0.8px] uppercase text-foreground-muted"
=======
        className="text-2xs font-t3-bold tracking-[0.8px] text-foreground-muted"
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
      >
        {label.toUpperCase()}
      </AppText>
      <AppTextInput
        {...inputProps}
        accessibilityLabel={label}
        className="rounded-[14px] px-4 py-3.5"
      />
    </View>
  );
}
