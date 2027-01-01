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
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
        className="text-2xs font-vc-bold tracking-[0.8px] uppercase text-foreground-muted"
=======
        className="text-2xs font-t3-bold tracking-[0.8px] text-foreground-muted"
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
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
