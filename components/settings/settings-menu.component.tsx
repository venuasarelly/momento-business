import { TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "@/app/app";
import Menu from "@/styles/menu.components";
import { ESettingsDrawerContentType } from "@/shared/types";
import routes from "@/shared/routes";
import constants from "./settings.constants";

const { LOGOUT, DELETE_ACCOUNT_VALIDATION } = ESettingsDrawerContentType;
const { settingsMenuOptions } = constants;

export interface ISettingsDrawerContentProps {
  setSettingsDrawerContentType: (type: ESettingsDrawerContentType) => void;
  onClose: () => void;
  setFocusedInputRef?: React.Dispatch<
    React.SetStateAction<React.RefObject<TextInput> | undefined>
  >;
}

const SettingsMenu = ({
  setSettingsDrawerContentType,
  onClose,
}: ISettingsDrawerContentProps) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const onLogoutPress = () => {
    setSettingsDrawerContentType(LOGOUT);
  };

  const onDeleteAccountPress = () => {
    setSettingsDrawerContentType(DELETE_ACCOUNT_VALIDATION);
  };

  const onEditPress = () => {
    onClose();
    navigation.navigate(routes.editBusiness);
  };

  const settingsMenuDrawerItems = settingsMenuOptions(
    onEditPress,
    onLogoutPress,
    onDeleteAccountPress,
  );

  return <Menu items={settingsMenuDrawerItems} />;
};

export default SettingsMenu;
