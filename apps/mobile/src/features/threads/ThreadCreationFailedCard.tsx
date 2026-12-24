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
<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
      <Text className="font-vc-bold text-2xs uppercase tracking-[1.1px] text-danger-foreground">
        <T>Could not start task</T>
=======
      <Text className="font-t3-bold text-2xs tracking-[1.1px] text-danger-foreground">
        {gt`Could not start task`.toUpperCase()}
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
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
