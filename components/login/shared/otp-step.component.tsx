import { useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { OtpInput } from "react-native-otp-entry";
import tw from "tailwind-react-native-classnames";
import { setItemAsync } from "expo-secure-store";
import { RootStackParamList } from "@/app/app";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import TitleAndText from "@/styles/title-and-text.coomponent";
import colors from "@/styles/theme/colors";
import { ETextColor, Text } from "@/styles/text.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import validateCode from "@/utils/api/users/validate-code";
import getCode from "@/utils/api/users/get-code";
import sharedConstants from "@/shared/constants";
import routes from "@/shared/routes";
import constants from "../login.constants";

const {
  otpOnTheWay,
  codeSentTo,
  enterCodeHere,
  login,
  signup,
  changePhone,
  didntReceive,
  totalSteps,
} = constants;
const { requestFailed } = sharedConstants;

const OTPStep = () => {
  const { primary, grayBackground, gray } = colors;
  const { isSignup, setLoginModal, fullPhoneNumber, setFullPhoneNumber } =
    useLoginStore();
  const { getUserData } = useUserStore();
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingGetCode, setLoadingGetCode] = useState(false);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const onNext = (otp: string) => {
    setLoading(true);
    console.log("ok fine")
    validateCode(fullPhoneNumber!, otp)
      .then(async (res) => {
        // Headers are now a plain object (normalized to lowercase)
        console.log(res,"res of otp")
        const token = res.headers?.["x-auth-token"];
        
        if (__DEV__) {
          console.log("🔑 Token extraction attempt:");
          console.log("  Headers object:", res.headers);
          console.log("  Token found:", token);
        }
        
        if (token) {
          await setItemAsync("x-auth-token", token);
          if (__DEV__) {
            console.log("✅ Token stored successfully");
          }
        } else {
          if (__DEV__) {
            console.log("❌ Token not found in headers");
          }
          setShowError(true);
          return;
        }
        
        if (isSignup) {
          setLoginModal(ELoginModalType.DETAILS);
        } else {
          setLoginModal(null);
          navigation.navigate(routes.mainTabs);
        }
        getUserData();
      })
      .catch((err) => {
        console.log({ err });
        setShowError(true);
      })
      .finally(() => setLoading(false));
  };

  const onChangePhone = () => {
    setLoginModal(ELoginModalType.PHONE);
    setFullPhoneNumber(null);
  };

  const onResendCode = () => {
    setLoadingGetCode(true);
    fullPhoneNumber &&
      getCode(fullPhoneNumber)
        .catch((err) => {
          console.log({ err });
          setShowError(true);
        })
        .finally(() => setLoadingGetCode(false));
  };

  const title = isSignup ? signup : login;
  const text = (
    <View className={"flex flex-row gap-2 flex-wrap justify-center"}>
      <Text text={codeSentTo} />
      <Text text={fullPhoneNumber!} semiBold />
      <Text text={enterCodeHere} />
    </View>
  );

  return (
    <StepWrapper
      text={title}
      stepNumber={2}
      totalSteps={totalSteps}
      showStepper={isSignup}
    >
      <View className={"flex items-center gap-8 w-full"}>
        <TitleAndText title={otpOnTheWay} text={text} />
        <View className={"flex flex-col items-center w-full gap-2"}>
          <OtpInput
            numberOfDigits={6}
            focusColor={primary}
            type={"numeric"}
            onFilled={onNext}
            onTextChange={() => setShowError(false)}
            theme={{
              containerStyle: tw.style("flex flex-row", {
                direction: "ltr",
              }),
              pinCodeContainerStyle: {
                backgroundColor: grayBackground,
                borderColor: gray,
              },
            }}
          />
          {showError && (
            <Text
              text={requestFailed}
              color={ETextColor.DANGER}
              size={"text-sm"}
            />
          )}
          <Button
            label={changePhone}
            type={EButtonType.GHOST}
            onPress={onChangePhone}
            loading={loading}
          />
        </View>
        <Button
          label={didntReceive}
          type={EButtonType.GHOST_PRIMARY}
          onPress={onResendCode}
          disabled={loading}
          loading={loadingGetCode}
        />
      </View>
    </StepWrapper>
  );
};

export default OTPStep;
