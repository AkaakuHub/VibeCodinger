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
<<<<<<< 5e4e5b1c5d9235f83d677912e748afd5b366713f
        className="text-2xs font-vc-bold tracking-[0.8px] uppercase text-foreground-muted"
=======
        className="text-2xs font-t3-bold tracking-[0.8px] text-foreground-muted"
>>>>>>> 41c5e2aee46366bc8dc4446bd0f7f91d13a78f6f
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
