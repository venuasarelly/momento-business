import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import constants from "../../login.constants";
import SubcategoryStepContent from "./subcategory-step-content.component";

const { subcategoryTitle, subcategoryText, signup, totalSteps } = constants;

const SubcategoryStep = () => {
  const { setLoginModal, selectedSubcategories } = useLoginStore();
  const { user } = useUserStore();

  const onUpdateSubcategory = async () => {
    setLoginModal(ELoginModalType.SERVICES);
  };

  const userCategory = user?.category;

  return (
    <StepWrapper
      text={signup}
      stepNumber={6}
      totalSteps={totalSteps}
      onBack={() => setLoginModal(ELoginModalType.CATEGORY)}
      onNext={onUpdateSubcategory}
      isNextDisabled={!selectedSubcategories.length}
    >
      <>
        <TitleAndText
          title={subcategoryTitle(userCategory?.name!)}
          text={subcategoryText}
        />
        <SubcategoryStepContent />
      </>
    </StepWrapper>
  );
};

export default SubcategoryStep;
