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
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
        className="text-2xs font-vc-bold tracking-[0.8px] uppercase text-foreground-muted"
=======
        className="text-2xs font-t3-bold tracking-[0.8px] text-foreground-muted"
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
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
