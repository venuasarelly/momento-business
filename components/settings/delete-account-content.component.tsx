import { useState } from "react";
import { View } from "react-native";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ETextColor, Text } from "@/styles/text.component";
import InputField from "@/styles/input-fields/input-field.component";
import { ISettingsDrawerContentProps } from "./settings-menu.component";
import constants from "./settings.constants";

const {
  endTitle,
  deleteAccountSubtitle,
  deleteReasonTitle,
  deletePlaceholder,
} = constants;

const DeleteAccountContent = ({
  onClose,
  setFocusedInputRef,
}: ISettingsDrawerContentProps) => {
  const [deleteReason, setDeleteReason] = useState("");

  const onEnd = () => {
    // TODO - delete account
    onClose();
  };

  return (
    <View className={"pt-2 pb-6 gap-8"}>
      <Text
        text={deleteAccountSubtitle}
        semiBold
        color={ETextColor.SECONDARY}
        size={"text-sm"}
      />
      <View className={"gap-2"}>
        <InputField
          label={deleteReasonTitle}
          placeholder={deletePlaceholder}
          onChange={setDeleteReason}
          value={deleteReason}
          multiline
          setFocusedInputRef={setFocusedInputRef}
        />
        <Button
          label={endTitle}
          onPress={onEnd}
          type={EButtonType.GHOST_PRIMARY}
        />
      </View>
    </View>
  );
};

export default DeleteAccountContent;
