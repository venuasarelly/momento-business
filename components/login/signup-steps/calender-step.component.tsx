import { useState } from "react";
import { View } from "react-native";
import Button from "@/styles/buttons/button.component";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import TitleAndText from "@/styles/title-and-text.coomponent";
import AppleIcon from "@/assets/icons/apple-icon.svg";
import GoogleIcon from "@/assets/icons/google-icon.svg";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import constants from "../login.constants";

const {
  signup,
  totalSteps,
  calendarText,
  calendarTitle,
  connectApple,
  connectGoogle,
} = constants;

const CalendarStep = () => {
  const { setLoginModal } = useLoginStore();
  const [error, setError] = useState(false);

  const onGoogleClick = () => {
    // TODO
    setLoginModal(ELoginModalType.FINISH);
  };

  const onAppleClick = () => {
    // TODO
    setLoginModal(ELoginModalType.FINISH);
  };

  return (
    <StepWrapper
      text={signup}
      stepNumber={11}
      totalSteps={totalSteps}
      error={error}
    >
      <View className={"flex items-center gap-8"}>
        <TitleAndText title={calendarTitle} text={calendarText} />
        <View className={"flex flex-col gap-4 w-full h-52"}>
          <Button
            label={connectGoogle}
            onPress={onGoogleClick}
            icon={<GoogleIcon />}
            buttonsRow
          />
          <Button
            label={connectApple}
            onPress={onAppleClick}
            icon={<AppleIcon />}
            buttonsRow
          />
        </View>
      </View>
    </StepWrapper>
  );
};

export default CalendarStep;
