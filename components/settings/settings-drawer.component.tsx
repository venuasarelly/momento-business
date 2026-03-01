import { useEffect, useState } from "react";
import { TextInput } from "react-native";
import Drawer from "@/styles/drawer.component";
import { ESettingsDrawerContentType } from "@/shared/types";
import LogoutContent from "./logout-content.component";
import SettingsMenu from "./settings-menu.component";
import constants from "./settings.constants";
import DeleteAccountValidationContent from "./delete-account-validation-content.component";
import DeleteAccountContent from "./delete-account-content.component";

const { SETTINGS_MENU, LOGOUT, DELETE_ACCOUNT_VALIDATION, DELETE_ACCOUNT } =
  ESettingsDrawerContentType;
const {
  logoutTitle,
  settingsTitle,
  deleteAccountValidationTitle,
  deleteAccountTitle,
} = constants;

const renderMap = {
  [SETTINGS_MENU]: { Content: SettingsMenu, title: settingsTitle },
  [LOGOUT]: { Content: LogoutContent, title: logoutTitle },
  [DELETE_ACCOUNT_VALIDATION]: {
    Content: DeleteAccountValidationContent,
    title: deleteAccountValidationTitle,
  },
  [DELETE_ACCOUNT]: {
    Content: DeleteAccountContent,
    title: deleteAccountTitle,
  },
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsDrawer = ({ isOpen, onClose }: Props) => {
  const [settingsDrawerContentType, setSettingsDrawerContentType] =
    useState(SETTINGS_MENU);
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  useEffect(() => {
    !isOpen && setSettingsDrawerContentType(SETTINGS_MENU);
  }, [isOpen]);

  const renderData = renderMap[settingsDrawerContentType];
  const { Content, title } = renderData;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      closeButton={false}
      focusedInputRef={focusedInputRef}
    >
      <Content
        setSettingsDrawerContentType={setSettingsDrawerContentType}
        onClose={onClose}
        setFocusedInputRef={setFocusedInputRef}
      />
    </Drawer>
  );
};

export default SettingsDrawer;
