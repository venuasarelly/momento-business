import { useState } from "react";
import { Linking, View, Text as NativeText } from "react-native";
import CheckBox from "@/styles/checkbox.component";
import TitleAndText from "@/styles/title-and-text.coomponent";
import { ETextColor, Text } from "@/styles/text.component";
import PhoneInput from "@/styles/input-fields/phone-input.component";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import getCode from "@/utils/api/users/get-code";
import sharedConstants from "@/shared/constants";
import constants from "../login.constants";
import { ESettingsItemKey } from "@/shared/types";
import { useMetaStore } from "@/store/meta.store";

const { PRIVACY_POLICY, TERMS_OF_USE } = ESettingsItemKey;
const { whatsYourPhone, phoneText, consentText, login, signup, totalSteps } =
  constants;
const { requestFailed } = sharedConstants;

const PhoneStep = () => {
  const { isSignup, setLoginModal, setFullPhoneNumber } = useLoginStore();
  const { settings } = useMetaStore();
  const [phone, setPhone] = useState<string>();
  const [agreeToConditions, setAgreeToConditions] = useState(false);
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);

  const onAgree = () => setAgreeToConditions((prev) => !prev);

  const onPhoneChange = (text: string) => {
    setShowError(false);
    setPhone(text);
  };

  const onNext = async () => {
    console.log("next")
    if (!phone) return;
    setFullPhoneNumber(phone);
    setLoading(true);
   getCode(phone)
  .then((res) => {
    console.log("API RESPONSE:", res);
    setLoginModal(ELoginModalType.OTP);
  })
  .catch((err) => {
    console.log("API ERROR:", err);
    setShowError(true);
  })
  .finally(() => setLoading(false));
  };

  const onLinkClick = (key: ESettingsItemKey) => () => {
    const data = settings.find((item) => item.key === key);
    const link = data?.value;
    link &&
      Linking.openURL(link).catch((err) =>
        console.warn("Failed to open link:", err),
      );
  };

  const title = isSignup ? signup : login;
  const isNextDisabled = !phone || phone?.length !== 10 || (isSignup && !agreeToConditions);

  return (
    <StepWrapper
      text={title}
      stepNumber={1}
      totalSteps={totalSteps}
      onNext={onNext}
      isNextDisabled={isNextDisabled}
      showStepper={isSignup}
      isNextLoading={loading}
    >
      <View className={"flex items-center gap-8 w-full"}>
        <TitleAndText title={whatsYourPhone} text={phoneText} />
        <PhoneInput phone={phone} onChangePhone={onPhoneChange} />
        {showError && (
          <Text
            text={requestFailed}
            color={ETextColor.DANGER}
            size={"text-sm"}
          />
        )}
        {isSignup && (
          <View className={"flex-row items-center gap-2 px-4"}>
            <CheckBox selected={agreeToConditions} onPress={onAgree} />
            <NativeText className={"text-base text-left"}>
              {"אני מאשר/ת שקראתי את "}
              <NativeText
                className={"text-base underline"}
                onPress={onLinkClick(PRIVACY_POLICY)}
              >
                מדיניות הפרטיות
              </NativeText>
              {" ואת "}
              <NativeText
                className={"text-base underline"}
                onPress={onLinkClick(TERMS_OF_USE)}
              >
                תנאי השימוש
              </NativeText>
            </NativeText>
          </View>
        )}
      </View>
    </StepWrapper>
  );
};

export default PhoneStep;
