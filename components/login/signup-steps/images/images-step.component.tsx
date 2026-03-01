import { useState } from "react";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import patchUser from "@/utils/api/users/patch-user";
import { IUserRequest } from "@/shared/types";
import constants from "../../login.constants";
import {
  constructFilesToUpload,
  constructImagesToSend,
} from "./upload-images-helpers";
import ImagesStepContent, { IFiles } from "./images-step-content.component";
import TitleAndText from "@/styles/title-and-text.coomponent";

const { imagesTitle, imagesText, signup, totalSteps } = constants;

const ImagesStep = () => {
  const { setLoginModal } = useLoginStore();
  const { setUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [signupRequest, setSignupRequest] = useState<IUserRequest>({});
  const [files, setFiles] = useState<IFiles>({
    profile: null,
    attachments: [],
  });

  const onNextClick = async () => {
    setLoading(true);
    const filesToUpload = constructFilesToUpload(files);
    const requestWithImages = await constructImagesToSend(
      signupRequest ?? {},
      filesToUpload,
      files,
    );

    return patchUser({ ...requestWithImages })
      .then((res) => {
        setLoginModal(ELoginModalType.CALENDAR);
        setUser(res);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const onSkip = () => setLoginModal(ELoginModalType.CALENDAR);

  const isNextDisabled = !files.profile;

  return (
    <StepWrapper
      text={signup}
      stepNumber={10}
      totalSteps={totalSteps}
      onNext={onNextClick}
      onBack={() => setLoginModal(ELoginModalType.PAYMENT)}
      onSkip={onSkip}
      isNextLoading={loading}
      isNextDisabled={isNextDisabled}
      error={error}
    >
      <>
        <TitleAndText title={imagesTitle} text={imagesText} />
        <ImagesStepContent
          files={files}
          setFiles={setFiles}
          signupRequest={signupRequest}
          setSignupRequest={setSignupRequest}
        />
      </>
    </StepWrapper>
  );
};

export default ImagesStep;
