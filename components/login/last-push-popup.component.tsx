import { useEffect, useState } from "react";
import { Pressable, View, Dimensions } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import { RootStackParamList } from "@/app/app";
import routes from "@/shared/routes";
import constants from "./login.constants";

const { lastPush, lastPushText } = constants;
const screenHeight = Dimensions.get("window").height;

const LastPushPopup = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { user } = useUserStore();
  const { setLoginModal, setIsSignup } = useLoginStore();
  const [percentage, setPercentage] = useState<number>();
  const [loginState, setLoginState] = useState<ELoginModalType | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  const offsetY = useSharedValue(0);

  const getPercentage = () => {
    if (!user?.name) {
      setLoginState(ELoginModalType.DETAILS);
      return 3 / 11;
    } else if (!user?.display_phone) {
      setLoginState(ELoginModalType.BUSINESS_DETAILS);
      return 4 / 11;
    } else if (!user?.category?.id) {
      setLoginState(ELoginModalType.CATEGORY);
      return 5 / 11;
    } else if (!user?.services_group_by_categories.length) {
      setLoginState(ELoginModalType.SUBCATEGORY);
      return 6 / 11;
      // } else if (!user?.availability.length) {
      //   setLoginState(ELoginModalType.AVAILABILITY);
      //   return 7 / 11;
    } else if (!user.payment_methods.length) {
      setLoginState(ELoginModalType.PAYMENT);
      return 8 / 11;
    } else if (!user?.images?.length) {
      setLoginState(ELoginModalType.IMAGES);
      return 0.85;
      // } else if (!user.profile?.url) {
      //   setLoginState(ELoginModalType.IMAGES);
      //   return 9 / 11;
      // }  else if (??) {
      // setLoginState(ELoginModalType.CALENDAR);
      //   // TODO how do i know that he connected a calendar??
      //   return 10 / 11;
    } else {
      return 1;
    }
  };

  const onPress = () => {
    setIsSignup(true);
    setLoginModal(loginState);
    navigation.replace(routes.login);
  };

  const hidePopup = () => {
    setIsVisible(false);
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY < 0) {
        offsetY.value = event.translationY;
      }
    })
    .onEnd(() => {
      if (offsetY.value < -80) {
        offsetY.value = withTiming(-screenHeight, {}, () => {
          runOnJS(hidePopup)();
        });
      } else {
        offsetY.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offsetY.value }],
  }));

  useEffect(() => {
    if (!user) return;
    const p = getPercentage() * 100;
    setPercentage(Math.ceil(p));
  }, [user]);

  if (!percentage || percentage === 100 || !isVisible) return null;

  const strokeWidth = 8;
  const size = 80;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((percentage ?? 0) / 100) * circumference;

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        className={
          "absolute top-16 bg-white z-10 flex flex-row justify-between items-center w-[90%] right-6 rounded-lg p-3"
        }
        style={[shadows.shadowMd, animatedStyle]}
      >
        <Pressable className={"max-w-[75%]"} onPress={onPress}>
          <Text text={lastPush} bold />
          <Text text={lastPushText} color={ETextColor.SECONDARY} />
        </Pressable>
        <View className={"items-center justify-center"}>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={colors.grayBackground}
              strokeWidth={strokeWidth}
              fill={"none"}
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={colors.primary}
              strokeWidth={strokeWidth}
              fill={"none"}
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
              strokeLinecap={"round"}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </Svg>
          <Text
            className={"absolute"}
            text={`${percentage}%`}
            color={ETextColor.PRIMARY}
            bold
          />
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

export default LastPushPopup;
