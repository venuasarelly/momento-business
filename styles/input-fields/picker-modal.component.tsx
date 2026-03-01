import { ReactNode } from "react";
import { Platform } from "react-native";
import Drawer from "@/styles/drawer.component";
import sharedConstants from "@/shared/constants";

const { save } = sharedConstants;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onSave?: () => void;
  isDate?: boolean;
  children: ReactNode;
}

const PickerModal = ({
  isOpen,
  onClose,
  title,
  onSave,
  isDate,
  children,
}: Props) => {
  const buttonText = isDate ? save : undefined;
  const onPress = isDate ? onSave : onClose;

  return Platform.OS === "android" && isDate ? (
    children
  ) : (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      buttonText={buttonText}
      onPress={onPress}
    >
      {children}
    </Drawer>
  );
};

export default PickerModal;
