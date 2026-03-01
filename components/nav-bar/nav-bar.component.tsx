import { useState } from "react";
import { Dimensions, View } from "react-native";
import { useNavigationState } from "@react-navigation/native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import clsx from "clsx";
import Menu from "@/styles/menu.components";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import Tooltip from "@/styles/tooltip";
import NavBackgroundIcon from "@/assets/icons/nav-background-icon.svg";
import IconButton from "@/styles/buttons/icon-button.component";
import PlusIcon from "@/assets/icons/plus-icon.svg";
import constants from "./constants";
import NavList from "./nav-list.component";
import { useLayoutStore } from "@/store/layout.store";

const { leftTabs, rightTabs, getMenuOptions } = constants;
const { white } = colors;
const { width, height } = Dimensions.get("window");

const NavBar = ({ state, navigation }: BottomTabBarProps) => {
  const { showNavBar } = useLayoutStore();
  const [isTooltipVisible, setTooltipVisible] = useState(false);
  const navState = useNavigationState((state) => state);

  const currentTabState = navState?.routes[navState.index]?.state;
  //@ts-ignore
  const currentScreen = currentTabState?.routes[currentTabState.index];

  if (currentScreen?.state?.index > 0 || !showNavBar) return <></>;

  const onPlusClick = () => {
    setTooltipVisible((prev) => !prev);
  };

  const closeTooltip = () => setTooltipVisible(false);

  const menuOptions = getMenuOptions(navigation, closeTooltip);

  return (
    <>
      {isTooltipVisible && (
        <View
          className={"absolute top-0 left-0 z-40"}
          style={{ width, height }}
          onTouchStart={closeTooltip}
        />
      )}
      <View className={"absolute w-full bottom-10 px-4"}>
        <NavBackgroundIcon
          width={width - 28}
          height={(50 / 342) * (width - 28)}
          preserveAspectRatio="none"
        />
      </View>
      <View
        className={"absolute w-full bottom-10 px-6 flex-row justify-center"}
      >
        <NavList tabs={leftTabs} navigation={navigation} state={state} />
        <View className="relative w-20 h-16 flex items-center justify-center">
          <Tooltip
            isVisible={isTooltipVisible}
            content={<Menu items={menuOptions} />}
            tooltipWidth={width - 32}
          >
            <View
              className={
                "absolute -top-16 z-50 w-16 h-16  items-center justify-center"
              }
            >
              <View
                className={clsx(
                  isTooltipVisible ? "rotate-45" : "rotate-0",
                  "transition-transform duration-300",
                )}
                style={shadows.shadowXl}
              >
                <IconButton
                  onPress={onPlusClick}
                  Icon={PlusIcon}
                  bgColor={white}
                />
              </View>
            </View>
          </Tooltip>
        </View>
        <NavList
          tabs={rightTabs}
          navigation={navigation}
          state={state}
          addToIndex={2}
        />
      </View>
    </>
  );
};

export default NavBar;
