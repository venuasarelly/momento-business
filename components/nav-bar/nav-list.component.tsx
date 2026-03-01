import { TouchableOpacity, View } from "react-native";
import { SvgProps } from "react-native-svg";
import {
  NavigationHelpers,
  ParamListBase,
  TabNavigationState,
} from "@react-navigation/native";
import { BottomTabNavigationEventMap } from "@react-navigation/bottom-tabs";
import clsx from "clsx";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import routes from "@/shared/routes";
import { useUserStore } from "@/store/user.store";
import { Text } from "@/styles/text.component";
import { useEffect } from "react";

const { white } = colors;

interface Props {
  tabs: {
    name: string;
    Icon: React.FC<SvgProps>;
  }[];
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>;
  state: TabNavigationState<ParamListBase>;
  addToIndex?: number;
}

const NavList = ({ tabs, navigation, state, addToIndex = 0 }: Props) => {
  const { unreadNotifications, fetchUnreadNotifications, user } =
    useUserStore();

  useEffect(() => {
    if (!unreadNotifications) fetchUnreadNotifications();
  }, [user]);

  return (
    <View className={"flex-1 h-16 flex-row items-center justify-between px-6"}>
      {tabs.map((tab, index) => {
        const { Icon, name } = tab;
        const isActive = state.index === index + addToIndex;

        const showBadge =
          name === routes.notificationsStack &&
          Array.isArray(unreadNotifications) &&
          unreadNotifications.length > 0;

        return (
          <TouchableOpacity
            key={name}
            onPress={() => navigation.navigate(name)}
            className={clsx(
              "flex items-center justify-center h-[29px]",
              isActive && "border-b border-solid border-primary pb-2",
            )}
          >
            <View style={isActive && shadows.glow} className="relative">
              <Icon color={white} width={24} height={24} />
              {showBadge && (
                <View
                  className={
                    "absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
                  }
                >
                  <Text
                    text={`${Math.min(unreadNotifications.length, 99)}`}
                    className="text-white text-xs"
                    semiBold
                  />
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default NavList;
