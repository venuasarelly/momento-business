import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "@/app/app";
import { Text } from "@/styles/text.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ENotificationAction, INotification } from "@/shared/types";
import PopupModal from "@/styles/modals/popup-modal.component";
import constants from "./constants";
import routes from "@/shared/routes";

const { notificationButtonTitles } = constants;
const {
  SHOW_CALENDAR,
  SHOW_CLIENTS,
  SHOW_PENDING_APPOINTMENTS,
  SHOW_STATISTICS,
} = ENotificationAction;

const {
  mainTabs,
  calendarStack,
  calendar,
  clientsStack,
  clients,
  myBusinessStack,
  myBusiness,
} = routes;

interface Props {
  notification?: INotification;
  onClose: () => void;
}

const NotificationModal = ({ notification, onClose }: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { body, title, type, payload } = notification ?? {};

  const buttonTitle = type ? notificationButtonTitles[type.action] : null;

  const onActionClick = () => {
    const { timestamp } = payload ?? {};

    switch (type?.action) {
      case SHOW_CALENDAR:
        navigation.navigate(mainTabs as any, {
          screen: calendarStack,
          params: {
            screen: calendar,
            ...(timestamp && {
              params: {
                timestamp: +timestamp,
              },
            }),
          },
        });
        onClose();
        break;
      case SHOW_CLIENTS:
        navigation.navigate(mainTabs as any, {
          screen: clientsStack,
          params: {
            screen: clients,
          },
        });
        onClose();
        break;
      case SHOW_STATISTICS:
        navigation.navigate(mainTabs as any, {
          screen: myBusinessStack,
          params: {
            screen: myBusiness,
          },
        });
        onClose();
        break;
      case SHOW_PENDING_APPOINTMENTS:
        onClose();
        break;
      default:
        onClose();
        break;
    }
  };

  return (
    <PopupModal visible={!!notification} title={title ?? ""} onClose={onClose}>
      <View className={"gap-8"}>
        {body && <Text text={body} className={"text-center"} />}
        {buttonTitle && (
          <Button
            type={EButtonType.PRIMARY}
            label={buttonTitle}
            onPress={onActionClick}
          />
        )}
      </View>
    </PopupModal>
  );
};

export default NotificationModal;
