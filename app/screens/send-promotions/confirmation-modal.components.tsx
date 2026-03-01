import PopupModal from "@/styles/modals/popup-modal.component";
import constants from "./constants";
import { IPromotionType } from "@/shared/types";
import { View, Text as ReactText } from "react-native";
import { Text } from "@/styles/text.component";
import { useUserStore } from "@/store/user.store";
import { getShortDate } from "@/utils/helpers/date-helpers";
import Button, { EButtonType } from "@/styles/buttons/button.component";

const { GHOST_PRIMARY, PRIMARY } = EButtonType;

const {
  confirmPromotionTitle,
  confirmPromotionSubtitle,
  promotionContent,
  givesYou,
  waitingToSeeYou,
  validUntil,
  approveEndSubmit,
  backAndCancel,
} = constants;

interface Props {
  selectedPromotion?: IPromotionType;
  description?: string;
  selectedDate?: Date;
  visible: boolean;
  onSubmit: () => void;
  onClose: () => void;
  submitButtonLoading: boolean;
}

const ConfirmationModal = ({
  selectedPromotion,
  description,
  selectedDate,
  visible,
  onSubmit,
  onClose,
  submitButtonLoading,
}: Props) => {
  const { user } = useUserStore();
  if (!selectedPromotion || !description || !selectedDate || !user)
    return <></>;

  const { description: promotionTypeDescription } = selectedPromotion;

  return (
    <PopupModal title={confirmPromotionTitle} visible={visible}>
      <View className={"gap-8"}>
        <Text text={confirmPromotionSubtitle} center />
        <View className={"gap-4"}>
          <Text text={promotionContent} bold />
          <View className={"gap-1 items-start"}>
            <Text text={promotionTypeDescription} size={"text-lg"} />
            <ReactText className={"text-lg text-left"}>
              <ReactText className={"font-assistantBold"}>
                {user.name}
              </ReactText>
              {givesYou}
              <ReactText className={"text-primary"}> {description}</ReactText>
            </ReactText>
            <Text text={waitingToSeeYou} size={"text-lg"} />
            <ReactText className={"text-lg"}>
              {validUntil}
              <ReactText className={"text-primary"}>
                {getShortDate(selectedDate, "/")}
              </ReactText>
            </ReactText>
          </View>
        </View>
        <View className={"gap-3"}>
          <Button
            label={approveEndSubmit}
            onPress={onSubmit}
            type={PRIMARY}
            loading={submitButtonLoading}
          />
          <Button
            label={backAndCancel}
            onPress={onClose}
            type={GHOST_PRIMARY}
          />
        </View>
      </View>
    </PopupModal>
  );
};

export default ConfirmationModal;
