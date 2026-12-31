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
<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
      <Text className="font-vc-bold text-2xs uppercase tracking-[1.1px] text-danger-foreground">
        <T>Could not start task</T>
=======
      <Text className="font-t3-bold text-2xs tracking-[1.1px] text-danger-foreground">
        {gt`Could not start task`.toUpperCase()}
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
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
