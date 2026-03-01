import { NavigationHelpers, ParamListBase } from "@react-navigation/native";
import { BottomTabNavigationEventMap } from "@react-navigation/bottom-tabs";
import routes from "@/shared/routes";
import CalendarIcon from "@/assets/icons/calendar-icon.svg";
import CalendarAddIcon from "@/assets/icons/calendar-add-icon.svg";
import AddUserIcon from "@/assets/icons/add-user-icon.svg";
import AddTimeIcon from "@/assets/icons/add-time-icon.svg";
import GraphIcon from "@/assets/icons/graph-icon.svg";
import BellIcon from "@/assets/icons/bell-icon.svg";
import GroupIcon from "@/assets/icons/group-icon.svg";

const { calendarStack, clientsStack, myBusinessStack, notificationsStack } =
  routes;

const constants = {
  leftTabs: [
    { name: calendarStack, Icon: CalendarIcon },
    { name: myBusinessStack, Icon: GraphIcon },
  ],
  rightTabs: [
    { name: notificationsStack, Icon: BellIcon },
    { name: clientsStack, Icon: GroupIcon },
  ],
  getMenuOptions: (
    navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>,
    closeMenu: () => void,
  ) => [
    {
      name: "הוספת לקוח.ה חדש.ה",
      Icon: AddUserIcon,
      onPress: () => {
        navigation.navigate(routes.addClient);
        closeMenu();
      },
    },
    {
      name: "הוספת תור ידני",
      Icon: CalendarAddIcon,
      onPress: () => {
        navigation.navigate(routes.createAppointment);
        closeMenu();
      },
    },
    {
      name: "שינוי שעות פתיחה חד פעמי / הפסקה",
      Icon: AddTimeIcon,
      onPress: () => {
        navigation.navigate(routes.availabilityActions);
        closeMenu();
      },
    },
  ],
};

export default constants;
