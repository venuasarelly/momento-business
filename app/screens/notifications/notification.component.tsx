import { TouchableOpacity, View } from "react-native";
import { INotification } from "@/shared/types";
import { ETextColor, Text } from "@/styles/text.component";
import { formatRelativeTime } from "@/utils/helpers/date-helpers";
import BellIcon from "@/assets/icons/bell-icon.svg";

interface Props {
  notification: INotification;
  onPress: (notification: INotification) => void;
}

const Notification = ({ notification, onPress }: Props) => {
  const { title, body, created_at, is_read } = notification;

  const onNotificationPress = () => onPress(notification);

  return (
    <TouchableOpacity
      className={"flex-row items-center gap-4 p-4 ps-0 w-full"}
      onPress={onNotificationPress}
    >
      <View className={`p-2 rounded-full ${is_read ? "bg-gray" : "bg-primary"}`}>
        <BellIcon width={20} height={20} color={is_read ? "#666" : "white"} />
      </View>
      <View className={"gap-1.5 flex-1"}>
        <Text text={title} bold={!is_read} />
        <Text
          text={body}
          color={ETextColor.SECONDARY}
          semiBold
          numberOfLines={1}
        />
        <Text
          text={formatRelativeTime(created_at)}
          color={ETextColor.SECONDARY}
          size={"text-xs"}
        />
      </View>
    </TouchableOpacity>
  );
};

export default Notification;
