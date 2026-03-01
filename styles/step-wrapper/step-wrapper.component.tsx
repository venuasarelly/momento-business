import { ReactElement, useState } from "react";
import { Pressable, View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import colors from "@/styles/theme/colors";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import sharedConstants from "@/shared/constants";
import XIcon from "@/assets/icons/x-icon.svg";
import Stepper from "./stepper.component";
import StopSignupDrawer from "./stop-signup-drawer.component";

const { skip, requestFailed, next, back } = sharedConstants;

interface Props {
  text: string;
  stepNumber: number;
  totalSteps: number;
  onNext?: () => Promise<void>;
  onBack?: () => void;
  onSkip?: () => void;
  children: ReactElement;
  isNextDisabled?: boolean;
  showStepper?: boolean;
  isNextLoading?: boolean;
  error?: boolean;
}

const StepWrapper = ({
  text,
  stepNumber,
  totalSteps,
  onNext,
  onBack,
  onSkip,
  children,
  isNextDisabled,
  showStepper = true,
  isNextLoading,
  error = false,
}: Props) => {
  const { setLoginModal } = useLoginStore();
  const [stopSignupOpen, setStopSignupOpen] = useState(false);

  const onModalClose = () => {
    if (stepNumber > 2) {
      setStopSignupOpen(true);
    } else {
      setLoginModal(ELoginModalType.LOGIN_OR_SIGNUP);
    }
  };

  const showPrevAndNext = !!onNext && !!onBack;
  const isSkipLoading = isNextLoading && !onNext;

  return (
    <View className={"flex gap-4 h-full p-4 justify-between"}>
      <View className={"flex gap-2"}>
        <Pressable
          onPress={onModalClose}
          className={"flex flex-row gap-2 items-center self-start"}
        >
          <XIcon color={colors.textPrimary} />
          <Text text={text} semiBold />
        </Pressable>
        {showStepper && (
          <Stepper currentStep={stepNumber} totalSteps={totalSteps} />
        )}
        {children}
      </View>
      <View className={"flex gap-1 items-center"}>
        {error && (
          <Text
            className={"text-xs"}
            text={requestFailed}
            color={ETextColor.DANGER}
          />
        )}
        <View className={"flex flex-row gap-4 w-full"}>
          {onBack && (
            <Button
              label={back}
              onPress={onBack}
              buttonsRow={showPrevAndNext}
            />
          )}
          {onNext && (
            <Button
              label={next}
              type={EButtonType.PRIMARY}
              onPress={onNext}
              disabled={isNextDisabled}
              buttonsRow={showPrevAndNext}
              loading={isNextLoading}
            />
          )}
        </View>
        {onSkip && (
          <Button
            type={EButtonType.GHOST}
            label={skip}
            onPress={onSkip}
            loading={isSkipLoading}
          />
        )}
      </View>
      {stopSignupOpen && (
        <StopSignupDrawer
          isOpen={stopSignupOpen}
          onClose={() => setStopSignupOpen(false)}
          onSave={onNext}
        />
      )}
    </View>
  );
};

export default StepWrapper;
