import { useEffect } from "react";
import { I18nManager, View } from "react-native";
import {
  createStackNavigator,
  StackAnimationName,
} from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { GestureDirection } from "@react-navigation/stack/lib/typescript/commonjs/src/types";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { hideAsync } from "expo-splash-screen";
import Bugsnag from "@bugsnag/expo";
import LoginFlowModal from "@/components/login/login-flow-modal.component";
import NavBar from "@/components/nav-bar/nav-bar.component";
import CalendarPage from "@/components/calendar-page/calendar.page";
import LastPushPopup from "@/components/login/last-push-popup.component";
import PendingAppointments from "@/components/pending-appointments/pending-appointments.component";
import { IContact } from "@/shared/models";
import routes from "@/shared/routes";
import { IPromotion, ITimeSlot } from "@/shared/types";
import { useUserStore } from "@/store/user.store";
import ClientScreen from "./screens/clients/client/client.page";
import ClientsScreen from "./screens/clients/clients.page";
import NotificationsScreen from "./screens/notifications/notifications.page";
import CreateAppointment from "./screens/create-appointment/create-appointment.screen";
import LaunchScreen from "./screens/Launch/launch";
import AddClient from "./screens/clients/add-client.page";
import MyBusinessScreen from "./screens/my-business/my-business";

import FilterClients from "./screens/clients/filter-clients.page";
import AvailabilityActions from "./screens/availability-actions/availability-actions.screen";
import EditBusiness from "./screens/my-business/edit-business/edit-business.component";
import UpdatePromotionExpiration from "./screens/update-promotion-expiration/update-promotion-expiration.screen";
import SendPromotions from "./screens/send-promotions/send-promotions.screen";
import linking from "./linking";

export type RootStackParamList = {
  [routes.launchScreen]: undefined;
  [routes.mainTabs]: undefined;
  [routes.login]: undefined;
  [routes.clients]: undefined;
  [routes.client]: { contact: IContact; fetchContacts: () => void };
  [routes.calendar]: { timestamp: number } | undefined;
  [routes.myBusiness]: undefined;
  [routes.notifications]: undefined;
  [routes.filterClients]: undefined;
  [routes.addClient]:
    | { contact: IContact; onComplete?: (contacts: IContact[], newClient?: IContact) => void }
    | undefined;
  [routes.createAppointment]:
    | {
        event?: ITimeSlot;
        date?: Date;
        startHour?: string;
        contact?: IContact;
        onBack?: () => void;
      }
    | undefined;
  [routes.availabilityActions]:
    | {
        onBack: () => void;
        date?: Date;
      }
    | undefined;
  [routes.editBusiness]: undefined;
  [routes.updatePromotionExpiration]:
    | {
        onBack: () => void;
        onSubmit: () => Promise<void>;
        contactName: string;
        promotion: IPromotion;
      }
    | undefined;
  [routes.sendPromotions]:
    | {
        userIds: number[];
        onSubmit: () => Promise<void>;
      }
    | undefined;
};

export type RootTabParamList = {
  [routes.calendarStack]: undefined;
  [routes.myBusinessStack]: undefined;
  [routes.notificationsStack]: undefined;
  [routes.clientsStack]: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const screenOptions = {
  headerShown: false,
  animation: "slide_from_right" as StackAnimationName,
  gestureEnabled: true,
  gestureDirection: "horizontal-inverted" as GestureDirection,
};

const ClientsStack = () => (
  <Stack.Navigator screenOptions={screenOptions}>
    <Stack.Screen name={routes.clients} component={ClientsScreen} />
    <Stack.Screen name={routes.client} component={ClientScreen} />
    <Stack.Screen name={routes.filterClients} component={FilterClients} />
  </Stack.Navigator>
);

const CalendarStack = () => (
  <Stack.Navigator screenOptions={screenOptions}>
    <Stack.Screen name={routes.calendar} component={CalendarPage} />
  </Stack.Navigator>
);

const MyBusinessStack = () => (
  <Stack.Navigator screenOptions={screenOptions}>
    <Stack.Screen name={routes.myBusiness} component={MyBusinessScreen} />
    <Stack.Screen name={routes.editBusiness} component={EditBusiness} />
  </Stack.Navigator>
);

const NotificationsStack = () => (
  <Stack.Navigator screenOptions={screenOptions}>
    <Stack.Screen name={routes.notifications} component={NotificationsScreen} />
  </Stack.Navigator>
);

const MainTabs = () => (
  <View className={"flex-1 relative"}>
    <Tab.Navigator
      tabBar={(props) => <NavBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name={routes.calendarStack}
        component={CalendarStack}
        options={{ title: "יומן" }}
      />
      <Tab.Screen
        name={routes.myBusinessStack}
        component={MyBusinessStack}
        options={{ title: "העסק שלי" }}
      />
      <Tab.Screen
        name={routes.notificationsStack}
        component={NotificationsStack}
        options={{ title: "התראות" }}
      />
      <Tab.Screen
        name={routes.clientsStack}
        component={ClientsStack}
        options={{ title: "לקוחות" }}
      />
    </Tab.Navigator>
    <LastPushPopup />
    <PendingAppointments />
  </View>
);

export default function App() {
  const { user } = useUserStore();
  const Stack = createStackNavigator();
  const [loaded, error] = useFonts({
    "Assistant-Bold": require("../assets/fonts/Assistant-Bold.ttf"),
    "Assistant-ExtraBold": require("../assets/fonts/Assistant-ExtraBold.ttf"),
    "Assistant-ExtraLight": require("../assets/fonts/Assistant-ExtraLight.ttf"),
    "Assistant-Light": require("../assets/fonts/Assistant-Light.ttf"),
    "Assistant-Medium": require("../assets/fonts/Assistant-Medium.ttf"),
    "Assistant-Regular": require("../assets/fonts/Assistant-Regular.ttf"),
    "Assistant-SemiBold": require("../assets/fonts/Assistant-SemiBold.ttf"),
  });

  useEffect(() => {
    if (!I18nManager.isRTL) {
      I18nManager.forceRTL(true);
      I18nManager.allowRTL(true);
    }
    if (loaded || error) {
      hideAsync();
    }

    Bugsnag.start({ apiKey: process.env.EXPO_PUBLIC_BUGSNAG_KEY });
  }, [loaded, error]);

  useEffect(() => {
    user &&
      Bugsnag.addOnError(function (event) {
        event.setUser(user.id.toString(), undefined, user.name);
      });
  }, [user]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <NavigationContainer linking={linking}>
      <View
        style={{ direction: "rtl" }}
        className={"flex-1 bg-background relative"}
      >
        <Stack.Navigator screenOptions={screenOptions}>
          <Stack.Screen name={routes.launchScreen} component={LaunchScreen} />
          <Stack.Screen name={routes.mainTabs} component={MainTabs} />
          <Stack.Screen name={routes.login} component={LoginFlowModal} />
          <Stack.Screen
            name={routes.createAppointment}
            component={CreateAppointment}
          />
          <Stack.Screen
            name={routes.availabilityActions}
            component={AvailabilityActions}
          />
          <Stack.Screen
            name={routes.updatePromotionExpiration}
            component={UpdatePromotionExpiration}
          />
          <Stack.Screen
            name={routes.sendPromotions}
            component={SendPromotions}
          />
          <Stack.Screen name={routes.addClient} component={AddClient} />
        </Stack.Navigator>
      </View>
    </NavigationContainer>
  );
}
