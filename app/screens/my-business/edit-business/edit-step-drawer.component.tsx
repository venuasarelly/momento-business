import { useRef, useState, useMemo } from "react";
import { TextInput, View } from "react-native";
import constants from "@/components/login/login.constants";
import AvailabilityStepContent from "@/components/login/signup-steps/availability/availability-step-content.component";
import BusinessDetailsStepContent from "@/components/login/signup-steps/business-details/business-details-step-content.component";
import ServicesStepContent from "@/components/login/signup-steps/services/services-step-content.component";
import { IAvailability, IServiceFull, IUserRequest } from "@/shared/types";
import { ELoginModalType } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import { validateEditStep } from "@/utils/helpers/validation-helpers";
import Drawer from "@/styles/drawer.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ETextColor, Text } from "@/styles/text.component";

const { businessDetails, openingHours, services } = constants;

interface Props {
  type: Partial<ELoginModalType> | null;
  signupRequest: IUserRequest;
  setSignupRequest: React.Dispatch<
    React.SetStateAction<IUserRequest | undefined>
  >;
  servicesRequest: IServiceFull[];
  setServicesRequest: React.Dispatch<React.SetStateAction<IServiceFull[]>>;
  availability: IAvailability[];
  setAvailability: React.Dispatch<React.SetStateAction<IAvailability[]>>;
  setError: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
}

const EditStepDrawer = ({
  type,
  signupRequest,
  setSignupRequest,
  servicesRequest,
  setServicesRequest,
  availability,
  setAvailability,
  setError,
  onClose,
}: Props) => {
  const { user } = useUserStore();
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  const { disabled: isCloseDisabled, message: validationMessage } = useMemo(() => {
    if (!type) return { disabled: false, message: "" };
    
    const validation = validateEditStep(
      type,
      signupRequest,
      user || undefined,
      servicesRequest,
      availability
    );
    
    return {
      disabled: !validation.isValid,
      message: validation.message,
    };
  }, [type, signupRequest, user, servicesRequest, availability]);

  const content = {
    [ELoginModalType.BUSINESS_DETAILS]: {
      title: businessDetails,
      content: (
        <BusinessDetailsStepContent
          signupRequest={signupRequest}
          setSignupRequest={setSignupRequest}
          setError={setError}
          setFocusedInputRef={setFocusedInputRef}
        />
      ),
    },
    [ELoginModalType.AVAILABILITY]: {
      title: openingHours,
      content: (
        <AvailabilityStepContent
          availability={availability}
          setAvailability={setAvailability}
          setError={setError}
        />
      ),
    },
    [ELoginModalType.SERVICES]: {
      title: services,
      content: (
        <ServicesStepContent
          servicesRequest={servicesRequest}
          setServicesRequest={setServicesRequest}
          setFocusedInputRef={setFocusedInputRef}
        />
      ),
    },
  };

  //@ts-ignore
  const data = type && content[type];

  const handleClose = () => {
    if (!isCloseDisabled) {
      onClose();
    }
  };

  return (
    <Drawer
      isOpen={!!type}
      onClose={handleClose}
      title={data?.title}
      fullHeight
      focusedInputRef={focusedInputRef}
      closeButton={false}
    >
      <>
        {type && data?.content}
        {validationMessage && (
          <View className={"px-4 pb-2"}>
            <Text
              className={"text-xs text-center"}
              text={validationMessage}
              color={ETextColor.DANGER}
            />
          </View>
        )}
        <Button
          label="סגירה ושמירה"
          onPress={handleClose}
          type={EButtonType.PRIMARY}
          disabled={isCloseDisabled}
        />
      </>
    </Drawer>
  );
};

export default EditStepDrawer;
