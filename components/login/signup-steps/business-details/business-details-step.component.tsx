import { useState } from "react";
import { View, TextInput } from "react-native";
import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import patchUser from "@/utils/api/users/patch-user";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import { IUserRequest } from "@/shared/types";
import { validateBusinessDetails } from "@/utils/helpers/validation-helpers";
import constants from "../../login.constants";
import BusinessDetailsStepContent from "./business-details-step-content.component";

const { signup, totalSteps, businessDetails, businessDetailsText } = constants;

const BusinessDetailsStep = () => {
  const { setLoginModal } = useLoginStore();
  const { user, setUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [signupRequest, setSignupRequest] = useState<IUserRequest>();
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  const onNextClick = async () => {
    return signupRequest
      ? (setLoading(true),
        patchUser(signupRequest)
          .then((res) => {
            setLoginModal(ELoginModalType.CATEGORY);
            setUser(res);
          })
          .catch(() => setError(true))
          .finally(() => setLoading(false)))
      : setLoginModal(ELoginModalType.CATEGORY);
  };

  const isNextDisabled = !validateBusinessDetails(signupRequest, user || undefined).isValid;

  return (
    <StepWrapper
      text={signup}
      stepNumber={4}
      totalSteps={totalSteps}
      onBack={() => setLoginModal(ELoginModalType.DETAILS)}
      onNext={onNextClick}
      isNextDisabled={isNextDisabled}
      isNextLoading={loading}
      error={error}
    >
      <View className={"items-center gap-4 w-full max-h-[88%]"}>
        <TitleAndText title={businessDetails} text={businessDetailsText} />
        <BusinessDetailsStepContent
          signupRequest={signupRequest}
          setSignupRequest={setSignupRequest}
          setError={setError}
          setFocusedInputRef={setFocusedInputRef}
        />
      </View>
    </StepWrapper>
  );
};

export default BusinessDetailsStep;
