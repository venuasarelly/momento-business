import { useEffect, useState } from "react";
import { TextInput, View } from "react-native";
import Drawer from "@/styles/drawer.component";
import InputField from "@/styles/input-fields/input-field.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ETextColor, Text } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import constants from "../../login.constants";

const { serviceMessageField, addServiceNote, addServiceNoteText } = constants;
const { add } = sharedConstants;

interface Props {
  message?: string;
  onAddMessage: (message: string) => void;
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
}

const MessageDrawer = ({
  message,
  onAddMessage,
  isOpen,
  onClose,
  serviceName,
}: Props) => {
  const [messageValue, setMessageValue] = useState(message ?? "");
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  useEffect(() => {
    setMessageValue(message ?? "");
  }, [isOpen]);

  const onSave = () => {
    onAddMessage(messageValue);
    onClose();
  };

  return (
    <Drawer
      title={addServiceNote}
      isOpen={isOpen}
      onClose={onClose}
      focusedInputRef={focusedInputRef}
    >
      <View className={"flex gap-4"}>
        <View className={"flex flex-row"}>
          <Text text={addServiceNoteText} />
          <Text text={serviceName} color={ETextColor.PRIMARY} semiBold />
        </View>
        <InputField
          label={serviceMessageField.label}
          placeholder={serviceMessageField.placeholder}
          value={messageValue}
          onChange={setMessageValue}
          multiline
          setFocusedInputRef={setFocusedInputRef}
        />
        <Button type={EButtonType.PRIMARY} label={add} onPress={onSave} />
      </View>
    </Drawer>
  );
};

export default MessageDrawer;
