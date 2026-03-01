import { View } from "react-native";
import { ESettingsDrawerContentType } from "@/shared/types";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ISettingsDrawerContentProps } from "./settings-menu.component";
import constants from "./settings.constants";
import { ETextColor, Text } from "@/styles/text.component";

const {
  continueToDeleteTitle,
  keepActiveTitle,
  deleteAccountValidationSubtitle,
} = constants;
const { SETTINGS_MENU, DELETE_ACCOUNT } = ESettingsDrawerContentType;

const DeleteAccountValidationContent = ({
  setSettingsDrawerContentType,
}: ISettingsDrawerContentProps) => {
  const onContinueToDelete = () => {
    setSettingsDrawerContentType(DELETE_ACCOUNT);
  };

  const onCancel = () => setSettingsDrawerContentType(SETTINGS_MENU);

  return (
    <View className={"pt-2 pb-6 gap-8"}>
      <Text
        text={deleteAccountValidationSubtitle}
        semiBold
        color={ETextColor.SECONDARY}
        size={"text-sm"}
      />
      <View className={"gap-4"}>
        <Button
          label={continueToDeleteTitle}
          onPress={onContinueToDelete}
          type={EButtonType.PRIMARY}
        />
        <Button label={keepActiveTitle} onPress={onCancel} />
      </View>
    </View>
  );
};

export default DeleteAccountValidationContent;
