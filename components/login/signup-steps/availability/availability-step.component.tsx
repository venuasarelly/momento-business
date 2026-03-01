import { useEffect, useState } from "react";
import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import postAvailability from "@/utils/api/availability/post-availability";
import getAvailability from "@/utils/api/availability/get-availability";
import { IAvailability } from "@/shared/types";
import constants from "../../login.constants";
import AvailabilityStepContent from "./availability-step-content.component";

const { openingHours, openingHoursText, signup, totalSteps } = constants;

const AvailabilityStep = () => {
  const { setLoginModal } = useLoginStore();
  const [availability, setAvailability] = useState<IAvailability[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    getAvailability().then((res) => setAvailability(res));
  }, []);

  const onSave = async () => {
    if (!availability?.length) {
      setLoginModal(ELoginModalType.PAYMENT);
      return;
    }

    setLoading(true);
    return postAvailability(availability)
      .then(() => {
        setLoginModal(ELoginModalType.PAYMENT);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const onSkip = () => setLoginModal(ELoginModalType.PAYMENT);

  return (
    <StepWrapper
      text={signup}
      stepNumber={8}
      totalSteps={totalSteps}
      onBack={() => setLoginModal(ELoginModalType.SERVICES)}
      onNext={onSave}
      onSkip={onSkip}
      isNextLoading={loading}
      error={error}
    >
      <>
        <TitleAndText title={openingHours} text={openingHoursText} />
        <AvailabilityStepContent
          availability={availability}
          setAvailability={setAvailability}
          setError={setError}
        />
      </>
    </StepWrapper>
  );
};

export default AvailabilityStep;
