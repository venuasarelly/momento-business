import { RootStackParamList } from "@/app/app";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import constants from "./constants";
import { View } from "react-native";
import { Text } from "@/styles/text.component";
import GroupIcon from "@/assets/icons/gray-group-icon.svg";
import Stepper from "@/styles/step-wrapper/stepper.component";
import { useEffect, useState } from "react";
import SelectPromotion from "./select-promotion.component";
import { IPromotionType } from "@/shared/types";
import EditPromotion from "./edit-promotion.component";
import ConfirmationModal from "./confirmation-modal.components";
import { IPostPromotionsRequest } from "@/shared/requests";
import { getShortTimestamp } from "@/utils/helpers/date-helpers";
import postPromotions from "@/utils/api/promotions/post-promotions";

const { title } = constants;

const stepsContent = [SelectPromotion, EditPromotion];

const SendPromotions = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPromotion, setSelectedPromotion] = useState<IPromotionType>();
  const [description, setDescription] = useState<string>();
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [submitButtonLoading, setSubmitButtonLoading] = useState(false);
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "SendPromotions">>();
  const params = route.params;
  const userIds = params?.userIds;
  const onSubmit = params?.onSubmit;

  useEffect(() => {
    setDescription(undefined);
    setSelectedDate(undefined);
  }, [selectedPromotion]);

  const handleBack = () => {
    navigation.goBack();
  };

  const onNextStep = () => setCurrentStep(currentStep + 1);
  const onPrevStep = () => setCurrentStep(currentStep - 1);

  const openConfirmModal = () => setConfirmModalVisible(true);
  const closeConfirmModal = () => setConfirmModalVisible(false);

  const onSubmitPress = async () => {
    try {
      if (!userIds || !selectedPromotion || !description || !selectedDate)
        return;

      setSubmitButtonLoading(true);
      const requestBody: IPostPromotionsRequest = {
        user_ids: userIds,
        details: description,
        type_id: selectedPromotion.id,
        expires_at: getShortTimestamp(selectedDate),
      };
      await postPromotions(requestBody);
      await onSubmit?.();
      navigation.goBack();
      setSubmitButtonLoading(false);
    } catch (error) {
      console.log("error", error);
    }
  };

  const Content = stepsContent[currentStep - 1];

  return (
    <ScreenWithBackWrapper
      title={title}
      onBack={handleBack}
      leftSideRender={
        <View
          className={
            "flex-row gap-2 items-center px-2.5 py-1 bg-grayBackground rounded-3xl"
          }
        >
          <GroupIcon />
          <Text text={userIds?.length.toString() || ""} semiBold />
        </View>
      }
    >
      <View className={"gap-8 mt-5 px-5"}>
        <Stepper currentStep={currentStep} totalSteps={2} />
        <Content
          selectedPromotion={selectedPromotion}
          setSelectedPromotion={setSelectedPromotion}
          onNext={onNextStep}
          onSend={openConfirmModal}
          onBack={onPrevStep}
          description={description}
          setDescription={setDescription}
          selectedDate={selectedDate}
          setDate={setSelectedDate}
        />
        <ConfirmationModal
          visible={confirmModalVisible}
          description={description}
          selectedDate={selectedDate}
          selectedPromotion={selectedPromotion}
          onSubmit={onSubmitPress}
          onClose={closeConfirmModal}
          submitButtonLoading={submitButtonLoading}
        />
      </View>
    </ScreenWithBackWrapper>
  );
};

export default SendPromotions;
