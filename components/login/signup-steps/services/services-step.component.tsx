import { useState } from "react";
import { View } from "react-native";
import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { IServiceFull, IServiceRequest } from "@/shared/types";
import postServices from "@/utils/api/services/post-services";
import { validateServices } from "@/utils/helpers/validation-helpers";
import constants from "../../login.constants";
import { prepareServices } from "./services-helpers";
import ServicesStepContent from "./services-step-content.component";

const { servicesTitle, servicesText, signup, totalSteps } = constants;

const ServicesStep = () => {
  const { setLoginModal, services, setServices } = useLoginStore();
  const { user } = useUserStore();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [servicesRequest, setServicesRequest] = useState<IServiceFull[]>(
    services ?? [],
  );

  const onSaveServices = async () => {
    setLoading(true);
    return postServices(prepareServices(servicesRequest))
      .then((res) => {
        setLoginModal(ELoginModalType.AVAILABILITY);
        setServices(res);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const userCategory = user?.category;
  const isNextDisabled = !validateServices(servicesRequest).isValid;

  return (
    <StepWrapper
      text={signup}
      stepNumber={7}
      totalSteps={totalSteps}
      onBack={() => setLoginModal(ELoginModalType.SUBCATEGORY)}
      onNext={onSaveServices}
      isNextDisabled={isNextDisabled}
      error={error}
      isNextLoading={loading}
    >
      <View className={"max-h-[88%]"}>
        <TitleAndText
          title={servicesTitle(userCategory?.name!)}
          text={servicesText}
        />
        <ServicesStepContent
          servicesRequest={servicesRequest}
          setServicesRequest={setServicesRequest}
        />
      </View>
    </StepWrapper>
  );
};

export default ServicesStep;
