import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getItemAsync } from "expo-secure-store";
import * as Linking from "expo-linking";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "@/app/app";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import routes from "@/shared/routes";
import { useMetaStore } from "@/store/meta.store";
import { ELinkActionType } from "@/shared/types";
import { useLayoutStore } from "@/store/layout.store";

const {
  login,
  mainTabs,
  myBusinessStack,
  myBusiness,
  clientsStack,
  clients,
  calendarStack,
  calendar,
} = routes;

const { CLIENTS, STATISTICS, PENDING_APPOINTMENTS, CALENDAR } = ELinkActionType;

const LaunchScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { getUserData } = useUserStore();
  const { setLoginModal } = useLoginStore();
  const { fetchMeta } = useMetaStore();
  const { setShowPendingAppointments } = useLayoutStore();

  const checkAuth = async () => {
    try {
      const token = await getItemAsync("x-auth-token");

      if (token && token.length > 0) {
        await getUserData();
        handleDeepLink();
      } else {
        setLoginModal(ELoginModalType.LOGIN_OR_SIGNUP);
        navigation.replace(login);
      }
    } catch (error) {
      console.error("Error checking auth token:", error);
      setLoginModal(ELoginModalType.LOGIN_OR_SIGNUP);
      navigation.replace(login);
    }
  };

  useEffect(() => {
    fetchMeta();
    checkAuth();
  }, []);

  const handleDeepLink = async () => {
    const url = await Linking.getInitialURL();

    navigation.replace(mainTabs);
    if (!url) return;

    const parsed = Linking.parse(url);
    const { path, queryParams } = parsed;
    const timestamp = queryParams?.timestamp;

    const pathSegment = path?.replace("/", "");

    if (pathSegment === STATISTICS) {
      navigation.navigate(mainTabs as any, {
        screen: myBusinessStack,
        params: {
          screen: myBusiness,
        },
      });
    } else if (pathSegment === CLIENTS) {
      navigation.navigate(mainTabs as any, {
        screen: clientsStack,
        params: {
          screen: clients,
        },
      });
    } else if (pathSegment === PENDING_APPOINTMENTS) {
      setShowPendingAppointments(true);
    } else if (pathSegment === CALENDAR && !!timestamp) {
      navigation.navigate(mainTabs as any, {
        screen: calendarStack,
        params: {
          screen: calendar,
          params: {
            timestamp: +timestamp,
          },
        },
      });
    }
  };

  return (
    <View className={"flex-1 items-center justify-center bg-white"}>
      <ActivityIndicator size={"large"} color={colors.primary} />
      <Text
        className={"text-lg mt-4"}
        bold
        text={"Checking Authentication..."}
      />
    </View>
  );
};

export default LaunchScreen;
