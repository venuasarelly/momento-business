import { useState } from "react";
import { View } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import sharedConstants from "@/shared/constants";
import postLogout from "@/utils/api/users/post-logout";
import { useUserStore } from "@/store/user.store";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import routes from "@/shared/routes";
import { RootStackParamList } from "@/app/app";
import { ESettingsDrawerContentType } from "@/shared/types";
import { ISettingsDrawerContentProps } from "./settings-menu.component";
import constants from "./settings.constants";

const { logout } = constants;
const { cancel } = sharedConstants;

const LogoutContent = ({
  setSettingsDrawerContentType,
  onClose,
}: ISettingsDrawerContentProps) => {
  const [logoutLoading, setLogoutLoading] = useState(false);
  const { resetUser } = useUserStore();
  const { setLoginModal, setSelectedSubcategories, setServices } =
    useLoginStore();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const onLogout = async () => {
    setLogoutLoading(true);
    await postLogout();
    setLogoutLoading(false);
    resetUser();
    setSelectedSubcategories([]);
    setServices(null);
    onClose();
    setLoginModal(ELoginModalType.LOGIN_OR_SIGNUP);
    navigation.replace(routes.login);
  };

  const onCancel = () =>
    setSettingsDrawerContentType(ESettingsDrawerContentType.SETTINGS_MENU);

  return (
    <View className={"py-6 gap-4"}>
      <Button
        label={logout}
        onPress={onLogout}
        type={EButtonType.PRIMARY}
        loading={logoutLoading}
      />
      <Button label={cancel} onPress={onCancel} />
    </View>
  );
};

export default LogoutContent;
