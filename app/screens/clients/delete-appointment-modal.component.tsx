import { useState } from "react";
import { View } from "react-native";
import PopupModal from "@/styles/modals/popup-modal.component";
import { Text } from "@/styles/text.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import InputField from "@/styles/input-fields/input-field.component";

const { GHOST_PRIMARY, PRIMARY } = EButtonType;

interface Props {
  visible: boolean;
  onClose: () => void;
  onConfirm: (cancelReason?: string) => Promise<void>;
  appointmentDetails: string;
}

const DeleteAppointmentModal = ({
  visible,
  onClose,
  onConfirm,
  appointmentDetails,
}: Props) => {
  const [cancelReason, setCancelReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    try {
      setIsLoading(true);
      await onConfirm(cancelReason.trim() || undefined);
      onClose();
      setCancelReason("");
    } catch (error) {
      console.error("Error deleting appointment:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setCancelReason("");
  };

  return (
    <PopupModal
      title="ביטול תור"
      visible={visible}
      onClose={handleClose}
    >
      <View className={"gap-6"}>
        <Text 
          text={`האם אתה בטוח שברצונך לבטל את התור?`} 
          center 
          size={"text-lg"}
        />
        <Text 
          text={appointmentDetails} 
          center 
          bold 
          color="#666"
        />
        <InputField
          label="סיבת ביטול (אופציונלי)"
          placeholder="הזן סיבה לביטול התור..."
          value={cancelReason}
          onChange={setCancelReason}
          multiline
          className="min-h-20"
        />
        <View className={"gap-3"}>
          <Button
            label="ביטול התור"
            onPress={handleConfirm}
            type={PRIMARY}
            loading={isLoading}
            className="bg-red-500"
          />
          <Button
            label="חזרה"
            onPress={handleClose}
            type={GHOST_PRIMARY}
          />
        </View>
      </View>
    </PopupModal>
  );
};

export default DeleteAppointmentModal;
