import { Platform, ViewStyle } from "react-native";
import colors from "@/styles/theme/colors";

const { shadow, white } = colors;

const shadows: Record<string, ViewStyle | undefined> = {
  shadowSm: Platform.select<ViewStyle>({
    ios: {
      shadowColor: shadow,
      shadowOffset: { width: 2, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    android: { elevation: 2 },
  }),
  shadowMd: Platform.select<ViewStyle>({
    ios: {
      shadowColor: shadow,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
    },
    android: { elevation: 4 },
  }),
  shadowLg: Platform.select<ViewStyle>({
    ios: {
      shadowColor: shadow,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
    },
    android: { elevation: 6 },
  }),
  shadowXl: Platform.select<ViewStyle>({
    ios: {
      shadowColor: shadow,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.4,
      shadowRadius: 8,
    },
    android: { elevation: 10 },
  }),
  glow: Platform.select<ViewStyle>({
    ios: {
      shadowColor: white,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 1,
      shadowRadius: 10,
    },
    android: undefined,
  }),
};

export default shadows;
