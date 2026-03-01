import {
  Keyboard,
  Modal,
  Platform,
  SafeAreaView,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import PhoneStep from "./shared/phone-step.component";
import LoginSignup from "./login-signup.component";
import OTPStep from "./shared/otp-step.component";
import DetailsStep from "./signup-steps/details-step.component";
import BusinessDetailsStep from "./signup-steps/business-details/business-details-step.component";
import CategoryStep from "./signup-steps/category/category-step.component";
import SubcategoryStep from "./signup-steps/subcategories/subcategory-step.component";
import ServicesStep from "./signup-steps/services/services-step.component";
import AvailabilityStep from "./signup-steps/availability/availability-step.component";
import PaymentStep from "./signup-steps/payment-step.component";
import ImagesStep from "./signup-steps/images/images-step.component";
import CalendarStep from "./signup-steps/calender-step.component";
import FinishSignup from "./signup-steps/finish-signup.component.tsx";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useEffect, useRef } from "react";

const {
  LOGIN_OR_SIGNUP,
  PHONE,
  OTP,
  DETAILS,
  BUSINESS_DETAILS,
  CATEGORY,
  SUBCATEGORY,
  SERVICES,
  AVAILABILITY,
  PAYMENT,
  IMAGES,
  CALENDAR,
  FINISH,
} = ELoginModalType;

const LoginFlowModal = () => {
  const { loginModal } = useLoginStore();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollToPosition(0, 0, false);
    }, 100);
    return () => clearTimeout(timer);
  }, [loginModal]);
  const renderComponent = {
    [LOGIN_OR_SIGNUP]: <LoginSignup />,
    [PHONE]: <PhoneStep />,
    [OTP]: <OTPStep />,
    [DETAILS]: <DetailsStep />,
    [BUSINESS_DETAILS]: <BusinessDetailsStep />,
    [CATEGORY]: <CategoryStep />,
    [SUBCATEGORY]: <SubcategoryStep />,
    [SERVICES]: <ServicesStep />,
    [AVAILABILITY]: <AvailabilityStep />,
    [PAYMENT]: <PaymentStep />,
    [IMAGES]: <ImagesStep />,
    [CALENDAR]: <CalendarStep />,
    [FINISH]: <FinishSignup />,
  };

  if (Platform.OS === "android") {
    return (
      <Modal visible={!!loginModal}>
        <SafeAreaView>{loginModal && renderComponent[loginModal]}</SafeAreaView>
      </Modal>
    );
  }

  return (
    <SafeAreaView className={"h-full"}>
      <TouchableWithoutFeedback
        onPress={Keyboard.dismiss}
        accessible={false}
        className={"h-full"}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          scrollEnabled={false}
          enableOnAndroid={true}
          extraScrollHeight={20}
          keyboardShouldPersistTaps={"handled"}
          contentContainerClassName={"flex-1"}
          enableAutomaticScroll={true}
          resetScrollToCoords={{ x: 0, y: 0 }}
          enableResetScrollToCoords={false}
        >
          <View className={"h-full"}>
            {loginModal && renderComponent[loginModal]}
          </View>
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};
export default LoginFlowModal;
