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
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
        className="text-2xs font-vc-bold tracking-[0.8px] uppercase text-foreground-muted"
=======
        className="text-2xs font-t3-bold tracking-[0.8px] text-foreground-muted"
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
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
