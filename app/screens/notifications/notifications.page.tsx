import FilterTag from "@/styles/filters/filter-tag.component";
import { Text } from "@/styles/text.component";
import { useEffect, useState } from "react";
import { View, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import constants from "./constants";
import Notification from "./notification.component";
import { INotification } from "@/shared/types";
import { useUserStore } from "@/store/user.store";
import NotificationModal from "./notification-modal.component";
import patchNotification from "@/utils/api/notifications/patch-notification";

const { title, unread, all, noNotificationsText } = constants;

const NotificationsScreen = () => {
  const {
    notifications,
    unreadNotifications,
    fetchNotifications,
    fetchUnreadNotifications,
  } = useUserStore();

  const [isUnreadTab, setIsUnreadTab] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<
    INotification | undefined
  >(undefined);

  useEffect(() => {
    if (!notifications) fetchNotifications();
    if (!unreadNotifications) fetchUnreadNotifications();
  }, []);

  useEffect(() => {
    setIsUnreadTab(!!unreadNotifications?.length);
  }, [unreadNotifications]);

  const onTabSelect = (tab: boolean) => () => {
    setIsUnreadTab(tab);
  };

  const onCloseNotificationModal = () => {
    setSelectedNotification(undefined);
  };

  const onNotificationPress = async (notification: INotification) => {
    setSelectedNotification(notification);
    if (!notification.is_read) {
      await patchNotification(notification.id);
      fetchUnreadNotifications();
    }
  };

  const currentNotifications = isUnreadTab
    ? unreadNotifications
    : notifications;

  return (
    <View className="flex h-full bg-background relative">
      <View className="flex h-full pt-4">
        <SafeAreaView>
          <View className="px-4">
            <Text text={title} bold size="text-xxxl" />
          </View>
        </SafeAreaView>

        {!!unreadNotifications?.length && (
          <View className="flex-row gap-2 px-4 mt-4">
            <FilterTag
              isSelected={isUnreadTab}
              name={unread(unreadNotifications.length)}
              onPress={onTabSelect(true)}
              id={1}
            />
            <FilterTag
              isSelected={!isUnreadTab}
              name={all}
              onPress={onTabSelect(false)}
              id={2}
            />
          </View>
        )}

        {currentNotifications?.length === 0 ? (
          <View className="flex-1 justify-center items-center px-4">
            <Text
              text={noNotificationsText}
              className="text-textSecondary"
              size="text-2xl"
              semiBold
            />
          </View>
        ) : (
          <FlatList
            data={currentNotifications}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Notification notification={item} onPress={onNotificationPress} />
            )}
            ItemSeparatorComponent={() => (
              <View className="h-[1px] w-full bg-gray" />
            )}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
            showsVerticalScrollIndicator={true}
            className="flex-1"
          />
        )}
      </View>

      <NotificationModal
        notification={selectedNotification}
        onClose={onCloseNotificationModal}
      />
    </View>
  );
};

export default NotificationsScreen;