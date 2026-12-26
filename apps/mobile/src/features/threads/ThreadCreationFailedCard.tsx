import { T, useGT } from "gt-react-native";
import { Button } from "../../components/ui/Button";
import { View } from "react-native";

import { AppText as Text } from "../../components/ui/AppText";

export function ThreadCreationFailedCard(props: {
  readonly reason: string;
  readonly onEditTask: () => void;
}) {
  const gt = useGT();
  return (
    <View className="gap-2.5 rounded-[20px] border border-border-subtle bg-card-alt p-4">
<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
      <Text className="font-vc-bold text-2xs uppercase tracking-[1.1px] text-danger-foreground">
        <T>Could not start task</T>
=======
      <Text className="font-t3-bold text-2xs tracking-[1.1px] text-danger-foreground">
        {gt`Could not start task`.toUpperCase()}
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
      </Text>
      <Text className="font-sans text-sm leading-normal text-foreground-secondary">
        {props.reason}
      </Text>
      <Text className="font-sans text-xs leading-normal text-foreground-secondary">
        <T>Your prompt was kept in the project draft.</T>
      </Text>
      <View className="flex-row">
        <Button label={gt`Edit task`} tone="primary" onPress={props.onEditTask} />
      </View>
    </View>
  );
}
