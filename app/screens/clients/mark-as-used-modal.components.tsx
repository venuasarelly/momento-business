import Button, { EButtonType } from "@/styles/buttons/button.component";
import PopupModal from "@/styles/modals/popup-modal.component";
import { View } from "react-native";
import constants from "./constants";
import { Text } from "@/styles/text.component";
import { useState } from "react";

const { PRIMARY, GHOST_PRIMARY } = EButtonType;
const {
  markAsUsedModalTitle,
  markMultiplePromotions,
  cancelAndClose,
  markAsUsedModalSubtitle,
} = constants;

interface Props {
  visible: boolean;
  count: number;
  onClose: () => void;
  onMarkAsUsed: () => Promise<void>;
}

const MarkAsUsedModal = ({ visible, count, onClose, onMarkAsUsed }: Props) => {
  const [markAsUsedLoading, setMarkAsUsedLoading] = useState(false);

  const onSubmit = async () => {
    try {
      setMarkAsUsedLoading(true);
      await onMarkAsUsed();
      onClose();
    } catch (error) {
      console.error("error", error);
    } finally {
      setMarkAsUsedLoading(false);
    }
  };

  return (
    <PopupModal title={markAsUsedModalTitle(count)} visible={visible}>
      <View className={"gap-8"}>
        <Text text={markAsUsedModalSubtitle} center />
        <View className={"gap-3"}>
          <Button
            label={markMultiplePromotions}
            onPress={onSubmit}
            type={PRIMARY}
            loading={markAsUsedLoading}
          />
          <Button
            label={cancelAndClose}
            type={GHOST_PRIMARY}
            onPress={onClose}
          />
        </View>
      </View>
    </PopupModal>
  );
};

export default MarkAsUsedModal;
